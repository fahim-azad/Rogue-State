var ux=Object.defineProperty;var dx=(i,e,t)=>e in i?ux(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ne=(i,e,t)=>dx(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var ud={exports:{}},la={},dd={exports:{}},Tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function hx(){if(Am)return Tt;Am=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.iterator;function g(U){return U===null||typeof U!="object"?null:(U=p&&U[p]||U["@@iterator"],typeof U=="function"?U:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function S(U,Q,xe){this.props=U,this.context=Q,this.refs=w,this.updater=xe||x}S.prototype.isReactComponent={},S.prototype.setState=function(U,Q){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,Q,"setState")},S.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function y(){}y.prototype=S.prototype;function I(U,Q,xe){this.props=U,this.context=Q,this.refs=w,this.updater=xe||x}var A=I.prototype=new y;A.constructor=I,M(A,S.prototype),A.isPureReactComponent=!0;var E=Array.isArray,z=Object.prototype.hasOwnProperty,T={current:null},P={key:!0,ref:!0,__self:!0,__source:!0};function k(U,Q,xe){var q,pe={},V=null,le=null;if(Q!=null)for(q in Q.ref!==void 0&&(le=Q.ref),Q.key!==void 0&&(V=""+Q.key),Q)z.call(Q,q)&&!P.hasOwnProperty(q)&&(pe[q]=Q[q]);var te=arguments.length-2;if(te===1)pe.children=xe;else if(1<te){for(var ge=Array(te),ye=0;ye<te;ye++)ge[ye]=arguments[ye+2];pe.children=ge}if(U&&U.defaultProps)for(q in te=U.defaultProps,te)pe[q]===void 0&&(pe[q]=te[q]);return{$$typeof:i,type:U,key:V,ref:le,props:pe,_owner:T.current}}function b(U,Q){return{$$typeof:i,type:U.type,key:Q,ref:U.ref,props:U.props,_owner:U._owner}}function C(U){return typeof U=="object"&&U!==null&&U.$$typeof===i}function F(U){var Q={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(xe){return Q[xe]})}var W=/\/+/g;function H(U,Q){return typeof U=="object"&&U!==null&&U.key!=null?F(""+U.key):Q.toString(36)}function ie(U,Q,xe,q,pe){var V=typeof U;(V==="undefined"||V==="boolean")&&(U=null);var le=!1;if(U===null)le=!0;else switch(V){case"string":case"number":le=!0;break;case"object":switch(U.$$typeof){case i:case e:le=!0}}if(le)return le=U,pe=pe(le),U=q===""?"."+H(le,0):q,E(pe)?(xe="",U!=null&&(xe=U.replace(W,"$&/")+"/"),ie(pe,Q,xe,"",function(ye){return ye})):pe!=null&&(C(pe)&&(pe=b(pe,xe+(!pe.key||le&&le.key===pe.key?"":(""+pe.key).replace(W,"$&/")+"/")+U)),Q.push(pe)),1;if(le=0,q=q===""?".":q+":",E(U))for(var te=0;te<U.length;te++){V=U[te];var ge=q+H(V,te);le+=ie(V,Q,xe,ge,pe)}else if(ge=g(U),typeof ge=="function")for(U=ge.call(U),te=0;!(V=U.next()).done;)V=V.value,ge=q+H(V,te++),le+=ie(V,Q,xe,ge,pe);else if(V==="object")throw Q=String(U),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return le}function ue(U,Q,xe){if(U==null)return U;var q=[],pe=0;return ie(U,q,"","",function(V){return Q.call(xe,V,pe++)}),q}function se(U){if(U._status===-1){var Q=U._result;Q=Q(),Q.then(function(xe){(U._status===0||U._status===-1)&&(U._status=1,U._result=xe)},function(xe){(U._status===0||U._status===-1)&&(U._status=2,U._result=xe)}),U._status===-1&&(U._status=0,U._result=Q)}if(U._status===1)return U._result.default;throw U._result}var he={current:null},B={transition:null},ae={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:B,ReactCurrentOwner:T};function J(){throw Error("act(...) is not supported in production builds of React.")}return Tt.Children={map:ue,forEach:function(U,Q,xe){ue(U,function(){Q.apply(this,arguments)},xe)},count:function(U){var Q=0;return ue(U,function(){Q++}),Q},toArray:function(U){return ue(U,function(Q){return Q})||[]},only:function(U){if(!C(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},Tt.Component=S,Tt.Fragment=t,Tt.Profiler=o,Tt.PureComponent=I,Tt.StrictMode=s,Tt.Suspense=h,Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,Tt.act=J,Tt.cloneElement=function(U,Q,xe){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var q=M({},U.props),pe=U.key,V=U.ref,le=U._owner;if(Q!=null){if(Q.ref!==void 0&&(V=Q.ref,le=T.current),Q.key!==void 0&&(pe=""+Q.key),U.type&&U.type.defaultProps)var te=U.type.defaultProps;for(ge in Q)z.call(Q,ge)&&!P.hasOwnProperty(ge)&&(q[ge]=Q[ge]===void 0&&te!==void 0?te[ge]:Q[ge])}var ge=arguments.length-2;if(ge===1)q.children=xe;else if(1<ge){te=Array(ge);for(var ye=0;ye<ge;ye++)te[ye]=arguments[ye+2];q.children=te}return{$$typeof:i,type:U.type,key:pe,ref:V,props:q,_owner:le}},Tt.createContext=function(U){return U={$$typeof:c,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},Tt.createElement=k,Tt.createFactory=function(U){var Q=k.bind(null,U);return Q.type=U,Q},Tt.createRef=function(){return{current:null}},Tt.forwardRef=function(U){return{$$typeof:u,render:U}},Tt.isValidElement=C,Tt.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:se}},Tt.memo=function(U,Q){return{$$typeof:f,type:U,compare:Q===void 0?null:Q}},Tt.startTransition=function(U){var Q=B.transition;B.transition={};try{U()}finally{B.transition=Q}},Tt.unstable_act=J,Tt.useCallback=function(U,Q){return he.current.useCallback(U,Q)},Tt.useContext=function(U){return he.current.useContext(U)},Tt.useDebugValue=function(){},Tt.useDeferredValue=function(U){return he.current.useDeferredValue(U)},Tt.useEffect=function(U,Q){return he.current.useEffect(U,Q)},Tt.useId=function(){return he.current.useId()},Tt.useImperativeHandle=function(U,Q,xe){return he.current.useImperativeHandle(U,Q,xe)},Tt.useInsertionEffect=function(U,Q){return he.current.useInsertionEffect(U,Q)},Tt.useLayoutEffect=function(U,Q){return he.current.useLayoutEffect(U,Q)},Tt.useMemo=function(U,Q){return he.current.useMemo(U,Q)},Tt.useReducer=function(U,Q,xe){return he.current.useReducer(U,Q,xe)},Tt.useRef=function(U){return he.current.useRef(U)},Tt.useState=function(U){return he.current.useState(U)},Tt.useSyncExternalStore=function(U,Q,xe){return he.current.useSyncExternalStore(U,Q,xe)},Tt.useTransition=function(){return he.current.useTransition()},Tt.version="18.3.1",Tt}var Rm;function Oh(){return Rm||(Rm=1,dd.exports=hx()),dd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bm;function fx(){if(bm)return la;bm=1;var i=Oh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(u,h,f){var v,p={},g=null,x=null;f!==void 0&&(g=""+f),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(x=h.ref);for(v in h)s.call(h,v)&&!l.hasOwnProperty(v)&&(p[v]=h[v]);if(u&&u.defaultProps)for(v in h=u.defaultProps,h)p[v]===void 0&&(p[v]=h[v]);return{$$typeof:e,type:u,key:g,ref:x,props:p,_owner:o.current}}return la.Fragment=t,la.jsx=c,la.jsxs=c,la}var Pm;function px(){return Pm||(Pm=1,ud.exports=fx()),ud.exports}var K=px(),Dn=Oh(),Dl={},hd={exports:{}},Kn={},fd={exports:{}},pd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Im;function mx(){return Im||(Im=1,(function(i){function e(B,ae){var J=B.length;B.push(ae);e:for(;0<J;){var U=J-1>>>1,Q=B[U];if(0<o(Q,ae))B[U]=ae,B[J]=Q,J=U;else break e}}function t(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var ae=B[0],J=B.pop();if(J!==ae){B[0]=J;e:for(var U=0,Q=B.length,xe=Q>>>1;U<xe;){var q=2*(U+1)-1,pe=B[q],V=q+1,le=B[V];if(0>o(pe,J))V<Q&&0>o(le,pe)?(B[U]=le,B[V]=J,U=V):(B[U]=pe,B[q]=J,U=q);else if(V<Q&&0>o(le,J))B[U]=le,B[V]=J,U=V;else break e}}return ae}function o(B,ae){var J=B.sortIndex-ae.sortIndex;return J!==0?J:B.id-ae.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;i.unstable_now=function(){return l.now()}}else{var c=Date,u=c.now();i.unstable_now=function(){return c.now()-u}}var h=[],f=[],v=1,p=null,g=3,x=!1,M=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(B){for(var ae=t(f);ae!==null;){if(ae.callback===null)s(f);else if(ae.startTime<=B)s(f),ae.sortIndex=ae.expirationTime,e(h,ae);else break;ae=t(f)}}function E(B){if(w=!1,A(B),!M)if(t(h)!==null)M=!0,se(z);else{var ae=t(f);ae!==null&&he(E,ae.startTime-B)}}function z(B,ae){M=!1,w&&(w=!1,y(k),k=-1),x=!0;var J=g;try{for(A(ae),p=t(h);p!==null&&(!(p.expirationTime>ae)||B&&!F());){var U=p.callback;if(typeof U=="function"){p.callback=null,g=p.priorityLevel;var Q=U(p.expirationTime<=ae);ae=i.unstable_now(),typeof Q=="function"?p.callback=Q:p===t(h)&&s(h),A(ae)}else s(h);p=t(h)}if(p!==null)var xe=!0;else{var q=t(f);q!==null&&he(E,q.startTime-ae),xe=!1}return xe}finally{p=null,g=J,x=!1}}var T=!1,P=null,k=-1,b=5,C=-1;function F(){return!(i.unstable_now()-C<b)}function W(){if(P!==null){var B=i.unstable_now();C=B;var ae=!0;try{ae=P(!0,B)}finally{ae?H():(T=!1,P=null)}}else T=!1}var H;if(typeof I=="function")H=function(){I(W)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,ue=ie.port2;ie.port1.onmessage=W,H=function(){ue.postMessage(null)}}else H=function(){S(W,0)};function se(B){P=B,T||(T=!0,H())}function he(B,ae){k=S(function(){B(i.unstable_now())},ae)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(B){B.callback=null},i.unstable_continueExecution=function(){M||x||(M=!0,se(z))},i.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<B?Math.floor(1e3/B):5},i.unstable_getCurrentPriorityLevel=function(){return g},i.unstable_getFirstCallbackNode=function(){return t(h)},i.unstable_next=function(B){switch(g){case 1:case 2:case 3:var ae=3;break;default:ae=g}var J=g;g=ae;try{return B()}finally{g=J}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(B,ae){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var J=g;g=B;try{return ae()}finally{g=J}},i.unstable_scheduleCallback=function(B,ae,J){var U=i.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?U+J:U):J=U,B){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=J+Q,B={id:v++,callback:ae,priorityLevel:B,startTime:J,expirationTime:Q,sortIndex:-1},J>U?(B.sortIndex=J,e(f,B),t(h)===null&&B===t(f)&&(w?(y(k),k=-1):w=!0,he(E,J-U))):(B.sortIndex=Q,e(h,B),M||x||(M=!0,se(z))),B},i.unstable_shouldYield=F,i.unstable_wrapCallback=function(B){var ae=g;return function(){var J=g;g=ae;try{return B.apply(this,arguments)}finally{g=J}}}})(pd)),pd}var Lm;function gx(){return Lm||(Lm=1,fd.exports=mx()),fd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dm;function vx(){if(Dm)return Kn;Dm=1;var i=Oh(),e=gx();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)r+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(o[n]=r,n=0;n<r.length;n++)s.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},p={};function g(n){return h.call(p,n)?!0:h.call(v,n)?!1:f.test(n)?p[n]=!0:(v[n]=!0,!1)}function x(n,r,a,d){if(a!==null&&a.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return d?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,a,d){if(r===null||typeof r>"u"||x(n,r,a,d))return!0;if(d)return!1;if(a!==null)switch(a.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function w(n,r,a,d,m,_,R){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=d,this.attributeNamespace=m,this.mustUseProperty=a,this.propertyName=n,this.type=r,this.sanitizeURL=_,this.removeEmptyString=R}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];S[r]=new w(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(y,I);S[r]=new w(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(y,I);S[r]=new w(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(y,I);S[r]=new w(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,r,a,d){var m=S.hasOwnProperty(r)?S[r]:null;(m!==null?m.type!==0:d||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,a,m,d)&&(a=null),d||m===null?g(r)&&(a===null?n.removeAttribute(r):n.setAttribute(r,""+a)):m.mustUseProperty?n[m.propertyName]=a===null?m.type===3?!1:"":a:(r=m.attributeName,d=m.attributeNamespace,a===null?n.removeAttribute(r):(m=m.type,a=m===3||m===4&&a===!0?"":""+a,d?n.setAttributeNS(d,r,a):n.setAttribute(r,a))))}var E=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),T=Symbol.for("react.portal"),P=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),F=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),ie=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),B=Symbol.iterator;function ae(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var J=Object.assign,U;function Q(n){if(U===void 0)try{throw Error()}catch(a){var r=a.stack.trim().match(/\n( *(at )?)/);U=r&&r[1]||""}return`
`+U+n}var xe=!1;function q(n,r){if(!n||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(ce){var d=ce}Reflect.construct(n,[],r)}else{try{r.call()}catch(ce){d=ce}n.call(r.prototype)}else{try{throw Error()}catch(ce){d=ce}n()}}catch(ce){if(ce&&d&&typeof ce.stack=="string"){for(var m=ce.stack.split(`
`),_=d.stack.split(`
`),R=m.length-1,O=_.length-1;1<=R&&0<=O&&m[R]!==_[O];)O--;for(;1<=R&&0<=O;R--,O--)if(m[R]!==_[O]){if(R!==1||O!==1)do if(R--,O--,0>O||m[R]!==_[O]){var G=`
`+m[R].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=R&&0<=O);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?Q(n):""}function pe(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=q(n.type,!1),n;case 11:return n=q(n.type.render,!1),n;case 1:return n=q(n.type,!0),n;default:return""}}function V(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case P:return"Fragment";case T:return"Portal";case b:return"Profiler";case k:return"StrictMode";case H:return"Suspense";case ie:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case W:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return r=n.displayName||null,r!==null?r:V(n.type)||"Memo";case se:r=n._payload,n=n._init;try{return V(n(r))}catch{}}return null}function le(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return V(r);case 8:return r===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function te(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ge(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function ye(n){var r=ge(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),d=""+n[r];if(!n.hasOwnProperty(r)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var m=a.get,_=a.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return m.call(this)},set:function(R){d=""+R,_.call(this,R)}}),Object.defineProperty(n,r,{enumerable:a.enumerable}),{getValue:function(){return d},setValue:function(R){d=""+R},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Le(n){n._valueTracker||(n._valueTracker=ye(n))}function Je(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var a=r.getValue(),d="";return n&&(d=ge(n)?n.checked?"true":"false":n.value),n=d,n!==a?(r.setValue(n),!0):!1}function ot(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Y(n,r){var a=r.checked;return J({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Kt(n,r){var a=r.defaultValue==null?"":r.defaultValue,d=r.checked!=null?r.checked:r.defaultChecked;a=te(r.value!=null?r.value:a),n._wrapperState={initialChecked:d,initialValue:a,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function xt(n,r){r=r.checked,r!=null&&A(n,"checked",r,!1)}function pt(n,r){xt(n,r);var a=te(r.value),d=r.type;if(a!=null)d==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(d==="submit"||d==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Ct(n,r.type,a):r.hasOwnProperty("defaultValue")&&Ct(n,r.type,te(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function et(n,r,a){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var d=r.type;if(!(d!=="submit"&&d!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,a||r===n.value||(n.value=r),n.defaultValue=r}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Ct(n,r,a){(r!=="number"||ot(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ke=Array.isArray;function N(n,r,a,d){if(n=n.options,r){r={};for(var m=0;m<a.length;m++)r["$"+a[m]]=!0;for(a=0;a<n.length;a++)m=r.hasOwnProperty("$"+n[a].value),n[a].selected!==m&&(n[a].selected=m),m&&d&&(n[a].defaultSelected=!0)}else{for(a=""+te(a),r=null,m=0;m<n.length;m++){if(n[m].value===a){n[m].selected=!0,d&&(n[m].defaultSelected=!0);return}r!==null||n[m].disabled||(r=n[m])}r!==null&&(r.selected=!0)}}function L(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return J({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function oe(n,r){var a=r.value;if(a==null){if(a=r.children,r=r.defaultValue,a!=null){if(r!=null)throw Error(t(92));if(Ke(a)){if(1<a.length)throw Error(t(93));a=a[0]}r=a}r==null&&(r=""),a=r}n._wrapperState={initialValue:te(a)}}function Se(n,r){var a=te(r.value),d=te(r.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),r.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),d!=null&&(n.defaultValue=""+d)}function we(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function ve(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ye(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?ve(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var De,Be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,a,d,m){MSApp.execUnsafeLocalFunction(function(){return n(r,a,d,m)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=De.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function wt(n,r){if(r){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=r;return}}n.textContent=r}var Ae={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=["Webkit","ms","Moz","O"];Object.keys(Ae).forEach(function(n){Ve.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ae[r]=Ae[n]})});function rt(n,r,a){return r==null||typeof r=="boolean"||r===""?"":a||typeof r!="number"||r===0||Ae.hasOwnProperty(n)&&Ae[n]?(""+r).trim():r+"px"}function at(n,r){n=n.style;for(var a in r)if(r.hasOwnProperty(a)){var d=a.indexOf("--")===0,m=rt(a,r[a],d);a==="float"&&(a="cssFloat"),d?n.setProperty(a,m):n[a]=m}}var Ge=J({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Et(n,r){if(r){if(Ge[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function ht(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ut=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ke=null,me=null,_e=null;function Fe(n){if(n=Yo(n)){if(typeof ke!="function")throw Error(t(280));var r=n.stateNode;r&&(r=qa(r),ke(n.stateNode,n.type,r))}}function ze(n){me?_e?_e.push(n):_e=[n]:me=n}function ft(){if(me){var n=me,r=_e;if(_e=me=null,Fe(n),r)for(n=0;n<r.length;n++)Fe(r[n])}}function Vt(n,r){return n(r)}function on(){}var Pt=!1;function Wn(n,r,a){if(Pt)return n(r,a);Pt=!0;try{return Vt(n,r,a)}finally{Pt=!1,(me!==null||_e!==null)&&(on(),ft())}}function Un(n,r){var a=n.stateNode;if(a===null)return null;var d=qa(a);if(d===null)return null;a=d[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,r,typeof a));return a}var As=!1;if(u)try{var xr={};Object.defineProperty(xr,"passive",{get:function(){As=!0}}),window.addEventListener("test",xr,xr),window.removeEventListener("test",xr,xr)}catch{As=!1}function qi(n,r,a,d,m,_,R,O,G){var ce=Array.prototype.slice.call(arguments,3);try{r.apply(a,ce)}catch(Ee){this.onError(Ee)}}var $i=!1,Qr=null,Jr=!1,_r=null,Ra={onError:function(n){$i=!0,Qr=n}};function Rs(n,r,a,d,m,_,R,O,G){$i=!1,Qr=null,qi.apply(Ra,arguments)}function ba(n,r,a,d,m,_,R,O,G){if(Rs.apply(this,arguments),$i){if($i){var ce=Qr;$i=!1,Qr=null}else throw Error(t(198));Jr||(Jr=!0,_r=ce)}}function Ni(n){var r=n,a=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(a=r.return),n=r.return;while(n)}return r.tag===3?a:null}function Pa(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Ia(n){if(Ni(n)!==n)throw Error(t(188))}function Lc(n){var r=n.alternate;if(!r){if(r=Ni(n),r===null)throw Error(t(188));return r!==n?null:n}for(var a=n,d=r;;){var m=a.return;if(m===null)break;var _=m.alternate;if(_===null){if(d=m.return,d!==null){a=d;continue}break}if(m.child===_.child){for(_=m.child;_;){if(_===a)return Ia(m),n;if(_===d)return Ia(m),r;_=_.sibling}throw Error(t(188))}if(a.return!==d.return)a=m,d=_;else{for(var R=!1,O=m.child;O;){if(O===a){R=!0,a=m,d=_;break}if(O===d){R=!0,d=m,a=_;break}O=O.sibling}if(!R){for(O=_.child;O;){if(O===a){R=!0,a=_,d=m;break}if(O===d){R=!0,d=_,a=m;break}O=O.sibling}if(!R)throw Error(t(189))}}if(a.alternate!==d)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:r}function D(n){return n=Lc(n),n!==null?$(n):null}function $(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=$(n);if(r!==null)return r;n=n.sibling}return null}var de=e.unstable_scheduleCallback,fe=e.unstable_cancelCallback,Z=e.unstable_shouldYield,Pe=e.unstable_requestPaint,Re=e.unstable_now,qe=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,lt=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,$e=e.unstable_LowPriority,bt=e.unstable_IdlePriority,Nt=null,At=null;function Tn(n){if(At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var mt=Math.clz32?Math.clz32:Dt,Qe=Math.log,_i=Math.LN2;function Dt(n){return n>>>=0,n===0?32:31-(Qe(n)/_i|0)|0}var Cn=64,yi=4194304;function an(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ui(n,r){var a=n.pendingLanes;if(a===0)return 0;var d=0,m=n.suspendedLanes,_=n.pingedLanes,R=a&268435455;if(R!==0){var O=R&~m;O!==0?d=an(O):(_&=R,_!==0&&(d=an(_)))}else R=a&~m,R!==0?d=an(R):_!==0&&(d=an(_));if(d===0)return 0;if(r!==0&&r!==d&&(r&m)===0&&(m=d&-d,_=r&-r,m>=_||m===16&&(_&4194240)!==0))return r;if((d&4)!==0&&(d|=a&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=d;0<r;)a=31-mt(r),m=1<<a,d|=n[a],r&=~m;return d}function Ot(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function li(n,r){for(var a=n.suspendedLanes,d=n.pingedLanes,m=n.expirationTimes,_=n.pendingLanes;0<_;){var R=31-mt(_),O=1<<R,G=m[R];G===-1?((O&a)===0||(O&d)!==0)&&(m[R]=Ot(O,r)):G<=r&&(n.expiredLanes|=O),_&=~O}}function Zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function zn(){var n=Cn;return Cn<<=1,(Cn&4194240)===0&&(Cn=64),n}function ci(n){for(var r=[],a=0;31>a;a++)r.push(n);return r}function Xn(n,r,a){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-mt(r),n[r]=a}function La(n,r){var a=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var d=n.eventTimes;for(n=n.expirationTimes;0<a;){var m=31-mt(a),_=1<<m;r[m]=0,d[m]=-1,n[m]=-1,a&=~_}}function Dc(n,r){var a=n.entangledLanes|=r;for(n=n.entanglements;a;){var d=31-mt(a),m=1<<d;m&r|n[d]&r&&(n[d]|=r),a&=~m}}var zt=0;function sf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var of,kc,af,lf,cf,Nc=!1,Da=[],yr=null,Sr=null,Mr=null,Io=new Map,Lo=new Map,wr=[],Lg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function uf(n,r){switch(n){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":Mr=null;break;case"pointerover":case"pointerout":Io.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lo.delete(r.pointerId)}}function Do(n,r,a,d,m,_){return n===null||n.nativeEvent!==_?(n={blockedOn:r,domEventName:a,eventSystemFlags:d,nativeEvent:_,targetContainers:[m]},r!==null&&(r=Yo(r),r!==null&&kc(r)),n):(n.eventSystemFlags|=d,r=n.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),n)}function Dg(n,r,a,d,m){switch(r){case"focusin":return yr=Do(yr,n,r,a,d,m),!0;case"dragenter":return Sr=Do(Sr,n,r,a,d,m),!0;case"mouseover":return Mr=Do(Mr,n,r,a,d,m),!0;case"pointerover":var _=m.pointerId;return Io.set(_,Do(Io.get(_)||null,n,r,a,d,m)),!0;case"gotpointercapture":return _=m.pointerId,Lo.set(_,Do(Lo.get(_)||null,n,r,a,d,m)),!0}return!1}function df(n){var r=es(n.target);if(r!==null){var a=Ni(r);if(a!==null){if(r=a.tag,r===13){if(r=Pa(a),r!==null){n.blockedOn=r,cf(n.priority,function(){af(a)});return}}else if(r===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ka(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var a=zc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var d=new a.constructor(a.type,a);Ut=d,a.target.dispatchEvent(d),Ut=null}else return r=Yo(a),r!==null&&kc(r),n.blockedOn=a,!1;r.shift()}return!0}function hf(n,r,a){ka(n)&&a.delete(r)}function kg(){Nc=!1,yr!==null&&ka(yr)&&(yr=null),Sr!==null&&ka(Sr)&&(Sr=null),Mr!==null&&ka(Mr)&&(Mr=null),Io.forEach(hf),Lo.forEach(hf)}function ko(n,r){n.blockedOn===r&&(n.blockedOn=null,Nc||(Nc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,kg)))}function No(n){function r(m){return ko(m,n)}if(0<Da.length){ko(Da[0],n);for(var a=1;a<Da.length;a++){var d=Da[a];d.blockedOn===n&&(d.blockedOn=null)}}for(yr!==null&&ko(yr,n),Sr!==null&&ko(Sr,n),Mr!==null&&ko(Mr,n),Io.forEach(r),Lo.forEach(r),a=0;a<wr.length;a++)d=wr[a],d.blockedOn===n&&(d.blockedOn=null);for(;0<wr.length&&(a=wr[0],a.blockedOn===null);)df(a),a.blockedOn===null&&wr.shift()}var bs=E.ReactCurrentBatchConfig,Na=!0;function Ng(n,r,a,d){var m=zt,_=bs.transition;bs.transition=null;try{zt=1,Uc(n,r,a,d)}finally{zt=m,bs.transition=_}}function Ug(n,r,a,d){var m=zt,_=bs.transition;bs.transition=null;try{zt=4,Uc(n,r,a,d)}finally{zt=m,bs.transition=_}}function Uc(n,r,a,d){if(Na){var m=zc(n,r,a,d);if(m===null)eu(n,r,d,Ua,a),uf(n,d);else if(Dg(m,n,r,a,d))d.stopPropagation();else if(uf(n,d),r&4&&-1<Lg.indexOf(n)){for(;m!==null;){var _=Yo(m);if(_!==null&&of(_),_=zc(n,r,a,d),_===null&&eu(n,r,d,Ua,a),_===m)break;m=_}m!==null&&d.stopPropagation()}else eu(n,r,d,null,a)}}var Ua=null;function zc(n,r,a,d){if(Ua=null,n=j(d),n=es(n),n!==null)if(r=Ni(n),r===null)n=null;else if(a=r.tag,a===13){if(n=Pa(r),n!==null)return n;n=null}else if(a===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Ua=n,null}function ff(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qe()){case Xe:return 1;case lt:return 4;case dt:case $e:return 16;case bt:return 536870912;default:return 16}default:return 16}}var Er=null,Fc=null,za=null;function pf(){if(za)return za;var n,r=Fc,a=r.length,d,m="value"in Er?Er.value:Er.textContent,_=m.length;for(n=0;n<a&&r[n]===m[n];n++);var R=a-n;for(d=1;d<=R&&r[a-d]===m[_-d];d++);return za=m.slice(n,1<d?1-d:void 0)}function Fa(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Oa(){return!0}function mf(){return!1}function ei(n){function r(a,d,m,_,R){this._reactName=a,this._targetInst=m,this.type=d,this.nativeEvent=_,this.target=R,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(_):_[O]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Oa:mf,this.isPropagationStopped=mf,this}return J(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Oa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Oa)},persist:function(){},isPersistent:Oa}),r}var Ps={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oc=ei(Ps),Uo=J({},Ps,{view:0,detail:0}),zg=ei(Uo),Bc,Hc,zo,Ba=J({},Uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==zo&&(zo&&n.type==="mousemove"?(Bc=n.screenX-zo.screenX,Hc=n.screenY-zo.screenY):Hc=Bc=0,zo=n),Bc)},movementY:function(n){return"movementY"in n?n.movementY:Hc}}),gf=ei(Ba),Fg=J({},Ba,{dataTransfer:0}),Og=ei(Fg),Bg=J({},Uo,{relatedTarget:0}),Vc=ei(Bg),Hg=J({},Ps,{animationName:0,elapsedTime:0,pseudoElement:0}),Vg=ei(Hg),Gg=J({},Ps,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Wg=ei(Gg),Xg=J({},Ps,{data:0}),vf=ei(Xg),jg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $g(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=qg[n])?!!r[n]:!1}function Gc(){return $g}var Zg=J({},Uo,{key:function(n){if(n.key){var r=jg[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Fa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Yg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gc,charCode:function(n){return n.type==="keypress"?Fa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Fa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Kg=ei(Zg),Qg=J({},Ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xf=ei(Qg),Jg=J({},Uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gc}),ev=ei(Jg),tv=J({},Ps,{propertyName:0,elapsedTime:0,pseudoElement:0}),nv=ei(tv),iv=J({},Ba,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),rv=ei(iv),sv=[9,13,27,32],Wc=u&&"CompositionEvent"in window,Fo=null;u&&"documentMode"in document&&(Fo=document.documentMode);var ov=u&&"TextEvent"in window&&!Fo,_f=u&&(!Wc||Fo&&8<Fo&&11>=Fo),yf=" ",Sf=!1;function Mf(n,r){switch(n){case"keyup":return sv.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Is=!1;function av(n,r){switch(n){case"compositionend":return wf(r);case"keypress":return r.which!==32?null:(Sf=!0,yf);case"textInput":return n=r.data,n===yf&&Sf?null:n;default:return null}}function lv(n,r){if(Is)return n==="compositionend"||!Wc&&Mf(n,r)?(n=pf(),za=Fc=Er=null,Is=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return _f&&r.locale!=="ko"?null:r.data;default:return null}}var cv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ef(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!cv[n.type]:r==="textarea"}function Tf(n,r,a,d){ze(d),r=Xa(r,"onChange"),0<r.length&&(a=new Oc("onChange","change",null,a,d),n.push({event:a,listeners:r}))}var Oo=null,Bo=null;function uv(n){Gf(n,0)}function Ha(n){var r=Us(n);if(Je(r))return n}function dv(n,r){if(n==="change")return r}var Cf=!1;if(u){var Xc;if(u){var jc="oninput"in document;if(!jc){var Af=document.createElement("div");Af.setAttribute("oninput","return;"),jc=typeof Af.oninput=="function"}Xc=jc}else Xc=!1;Cf=Xc&&(!document.documentMode||9<document.documentMode)}function Rf(){Oo&&(Oo.detachEvent("onpropertychange",bf),Bo=Oo=null)}function bf(n){if(n.propertyName==="value"&&Ha(Bo)){var r=[];Tf(r,Bo,n,j(n)),Wn(uv,r)}}function hv(n,r,a){n==="focusin"?(Rf(),Oo=r,Bo=a,Oo.attachEvent("onpropertychange",bf)):n==="focusout"&&Rf()}function fv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ha(Bo)}function pv(n,r){if(n==="click")return Ha(r)}function mv(n,r){if(n==="input"||n==="change")return Ha(r)}function gv(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Si=typeof Object.is=="function"?Object.is:gv;function Ho(n,r){if(Si(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var a=Object.keys(n),d=Object.keys(r);if(a.length!==d.length)return!1;for(d=0;d<a.length;d++){var m=a[d];if(!h.call(r,m)||!Si(n[m],r[m]))return!1}return!0}function Pf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function If(n,r){var a=Pf(n);n=0;for(var d;a;){if(a.nodeType===3){if(d=n+a.textContent.length,n<=r&&d>=r)return{node:a,offset:r-n};n=d}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Pf(a)}}function Lf(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?Lf(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function Df(){for(var n=window,r=ot();r instanceof n.HTMLIFrameElement;){try{var a=typeof r.contentWindow.location.href=="string"}catch{a=!1}if(a)n=r.contentWindow;else break;r=ot(n.document)}return r}function Yc(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function vv(n){var r=Df(),a=n.focusedElem,d=n.selectionRange;if(r!==a&&a&&a.ownerDocument&&Lf(a.ownerDocument.documentElement,a)){if(d!==null&&Yc(a)){if(r=d.start,n=d.end,n===void 0&&(n=r),"selectionStart"in a)a.selectionStart=r,a.selectionEnd=Math.min(n,a.value.length);else if(n=(r=a.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var m=a.textContent.length,_=Math.min(d.start,m);d=d.end===void 0?_:Math.min(d.end,m),!n.extend&&_>d&&(m=d,d=_,_=m),m=If(a,_);var R=If(a,d);m&&R&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),n.removeAllRanges(),_>d?(n.addRange(r),n.extend(R.node,R.offset)):(r.setEnd(R.node,R.offset),n.addRange(r)))}}for(r=[],n=a;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<r.length;a++)n=r[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var xv=u&&"documentMode"in document&&11>=document.documentMode,Ls=null,qc=null,Vo=null,$c=!1;function kf(n,r,a){var d=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$c||Ls==null||Ls!==ot(d)||(d=Ls,"selectionStart"in d&&Yc(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Vo&&Ho(Vo,d)||(Vo=d,d=Xa(qc,"onSelect"),0<d.length&&(r=new Oc("onSelect","select",null,r,a),n.push({event:r,listeners:d}),r.target=Ls)))}function Va(n,r){var a={};return a[n.toLowerCase()]=r.toLowerCase(),a["Webkit"+n]="webkit"+r,a["Moz"+n]="moz"+r,a}var Ds={animationend:Va("Animation","AnimationEnd"),animationiteration:Va("Animation","AnimationIteration"),animationstart:Va("Animation","AnimationStart"),transitionend:Va("Transition","TransitionEnd")},Zc={},Nf={};u&&(Nf=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function Ga(n){if(Zc[n])return Zc[n];if(!Ds[n])return n;var r=Ds[n],a;for(a in r)if(r.hasOwnProperty(a)&&a in Nf)return Zc[n]=r[a];return n}var Uf=Ga("animationend"),zf=Ga("animationiteration"),Ff=Ga("animationstart"),Of=Ga("transitionend"),Bf=new Map,Hf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Tr(n,r){Bf.set(n,r),l(r,[n])}for(var Kc=0;Kc<Hf.length;Kc++){var Qc=Hf[Kc],_v=Qc.toLowerCase(),yv=Qc[0].toUpperCase()+Qc.slice(1);Tr(_v,"on"+yv)}Tr(Uf,"onAnimationEnd"),Tr(zf,"onAnimationIteration"),Tr(Ff,"onAnimationStart"),Tr("dblclick","onDoubleClick"),Tr("focusin","onFocus"),Tr("focusout","onBlur"),Tr(Of,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Go));function Vf(n,r,a){var d=n.type||"unknown-event";n.currentTarget=a,ba(d,r,void 0,n),n.currentTarget=null}function Gf(n,r){r=(r&4)!==0;for(var a=0;a<n.length;a++){var d=n[a],m=d.event;d=d.listeners;e:{var _=void 0;if(r)for(var R=d.length-1;0<=R;R--){var O=d[R],G=O.instance,ce=O.currentTarget;if(O=O.listener,G!==_&&m.isPropagationStopped())break e;Vf(m,O,ce),_=G}else for(R=0;R<d.length;R++){if(O=d[R],G=O.instance,ce=O.currentTarget,O=O.listener,G!==_&&m.isPropagationStopped())break e;Vf(m,O,ce),_=G}}}if(Jr)throw n=_r,Jr=!1,_r=null,n}function Gt(n,r){var a=r[ou];a===void 0&&(a=r[ou]=new Set);var d=n+"__bubble";a.has(d)||(Wf(r,n,2,!1),a.add(d))}function Jc(n,r,a){var d=0;r&&(d|=4),Wf(a,n,d,r)}var Wa="_reactListening"+Math.random().toString(36).slice(2);function Wo(n){if(!n[Wa]){n[Wa]=!0,s.forEach(function(a){a!=="selectionchange"&&(Sv.has(a)||Jc(a,!1,n),Jc(a,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Wa]||(r[Wa]=!0,Jc("selectionchange",!1,r))}}function Wf(n,r,a,d){switch(ff(r)){case 1:var m=Ng;break;case 4:m=Ug;break;default:m=Uc}a=m.bind(null,r,a,n),m=void 0,!As||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),d?m!==void 0?n.addEventListener(r,a,{capture:!0,passive:m}):n.addEventListener(r,a,!0):m!==void 0?n.addEventListener(r,a,{passive:m}):n.addEventListener(r,a,!1)}function eu(n,r,a,d,m){var _=d;if((r&1)===0&&(r&2)===0&&d!==null)e:for(;;){if(d===null)return;var R=d.tag;if(R===3||R===4){var O=d.stateNode.containerInfo;if(O===m||O.nodeType===8&&O.parentNode===m)break;if(R===4)for(R=d.return;R!==null;){var G=R.tag;if((G===3||G===4)&&(G=R.stateNode.containerInfo,G===m||G.nodeType===8&&G.parentNode===m))return;R=R.return}for(;O!==null;){if(R=es(O),R===null)return;if(G=R.tag,G===5||G===6){d=_=R;continue e}O=O.parentNode}}d=d.return}Wn(function(){var ce=_,Ee=j(a),Ce=[];e:{var Me=Bf.get(n);if(Me!==void 0){var Oe=Oc,We=n;switch(n){case"keypress":if(Fa(a)===0)break e;case"keydown":case"keyup":Oe=Kg;break;case"focusin":We="focus",Oe=Vc;break;case"focusout":We="blur",Oe=Vc;break;case"beforeblur":case"afterblur":Oe=Vc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=gf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=Og;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=ev;break;case Uf:case zf:case Ff:Oe=Vg;break;case Of:Oe=nv;break;case"scroll":Oe=zg;break;case"wheel":Oe=rv;break;case"copy":case"cut":case"paste":Oe=Wg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=xf}var je=(r&4)!==0,en=!je&&n==="scroll",ee=je?Me!==null?Me+"Capture":null:Me;je=[];for(var X=ce,re;X!==null;){re=X;var be=re.stateNode;if(re.tag===5&&be!==null&&(re=be,ee!==null&&(be=Un(X,ee),be!=null&&je.push(Xo(X,be,re)))),en)break;X=X.return}0<je.length&&(Me=new Oe(Me,We,null,a,Ee),Ce.push({event:Me,listeners:je}))}}if((r&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",Oe=n==="mouseout"||n==="pointerout",Me&&a!==Ut&&(We=a.relatedTarget||a.fromElement)&&(es(We)||We[Ki]))break e;if((Oe||Me)&&(Me=Ee.window===Ee?Ee:(Me=Ee.ownerDocument)?Me.defaultView||Me.parentWindow:window,Oe?(We=a.relatedTarget||a.toElement,Oe=ce,We=We?es(We):null,We!==null&&(en=Ni(We),We!==en||We.tag!==5&&We.tag!==6)&&(We=null)):(Oe=null,We=ce),Oe!==We)){if(je=gf,be="onMouseLeave",ee="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(je=xf,be="onPointerLeave",ee="onPointerEnter",X="pointer"),en=Oe==null?Me:Us(Oe),re=We==null?Me:Us(We),Me=new je(be,X+"leave",Oe,a,Ee),Me.target=en,Me.relatedTarget=re,be=null,es(Ee)===ce&&(je=new je(ee,X+"enter",We,a,Ee),je.target=re,je.relatedTarget=en,be=je),en=be,Oe&&We)t:{for(je=Oe,ee=We,X=0,re=je;re;re=ks(re))X++;for(re=0,be=ee;be;be=ks(be))re++;for(;0<X-re;)je=ks(je),X--;for(;0<re-X;)ee=ks(ee),re--;for(;X--;){if(je===ee||ee!==null&&je===ee.alternate)break t;je=ks(je),ee=ks(ee)}je=null}else je=null;Oe!==null&&Xf(Ce,Me,Oe,je,!1),We!==null&&en!==null&&Xf(Ce,en,We,je,!0)}}e:{if(Me=ce?Us(ce):window,Oe=Me.nodeName&&Me.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&Me.type==="file")var Ze=dv;else if(Ef(Me))if(Cf)Ze=mv;else{Ze=fv;var nt=hv}else(Oe=Me.nodeName)&&Oe.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(Ze=pv);if(Ze&&(Ze=Ze(n,ce))){Tf(Ce,Ze,a,Ee);break e}nt&&nt(n,Me,ce),n==="focusout"&&(nt=Me._wrapperState)&&nt.controlled&&Me.type==="number"&&Ct(Me,"number",Me.value)}switch(nt=ce?Us(ce):window,n){case"focusin":(Ef(nt)||nt.contentEditable==="true")&&(Ls=nt,qc=ce,Vo=null);break;case"focusout":Vo=qc=Ls=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,kf(Ce,a,Ee);break;case"selectionchange":if(xv)break;case"keydown":case"keyup":kf(Ce,a,Ee)}var it;if(Wc)e:{switch(n){case"compositionstart":var ct="onCompositionStart";break e;case"compositionend":ct="onCompositionEnd";break e;case"compositionupdate":ct="onCompositionUpdate";break e}ct=void 0}else Is?Mf(n,a)&&(ct="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ct="onCompositionStart");ct&&(_f&&a.locale!=="ko"&&(Is||ct!=="onCompositionStart"?ct==="onCompositionEnd"&&Is&&(it=pf()):(Er=Ee,Fc="value"in Er?Er.value:Er.textContent,Is=!0)),nt=Xa(ce,ct),0<nt.length&&(ct=new vf(ct,n,null,a,Ee),Ce.push({event:ct,listeners:nt}),it?ct.data=it:(it=wf(a),it!==null&&(ct.data=it)))),(it=ov?av(n,a):lv(n,a))&&(ce=Xa(ce,"onBeforeInput"),0<ce.length&&(Ee=new vf("onBeforeInput","beforeinput",null,a,Ee),Ce.push({event:Ee,listeners:ce}),Ee.data=it))}Gf(Ce,r)})}function Xo(n,r,a){return{instance:n,listener:r,currentTarget:a}}function Xa(n,r){for(var a=r+"Capture",d=[];n!==null;){var m=n,_=m.stateNode;m.tag===5&&_!==null&&(m=_,_=Un(n,a),_!=null&&d.unshift(Xo(n,_,m)),_=Un(n,r),_!=null&&d.push(Xo(n,_,m))),n=n.return}return d}function ks(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Xf(n,r,a,d,m){for(var _=r._reactName,R=[];a!==null&&a!==d;){var O=a,G=O.alternate,ce=O.stateNode;if(G!==null&&G===d)break;O.tag===5&&ce!==null&&(O=ce,m?(G=Un(a,_),G!=null&&R.unshift(Xo(a,G,O))):m||(G=Un(a,_),G!=null&&R.push(Xo(a,G,O)))),a=a.return}R.length!==0&&n.push({event:r,listeners:R})}var Mv=/\r\n?/g,wv=/\u0000|\uFFFD/g;function jf(n){return(typeof n=="string"?n:""+n).replace(Mv,`
`).replace(wv,"")}function ja(n,r,a){if(r=jf(r),jf(n)!==r&&a)throw Error(t(425))}function Ya(){}var tu=null,nu=null;function iu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var ru=typeof setTimeout=="function"?setTimeout:void 0,Ev=typeof clearTimeout=="function"?clearTimeout:void 0,Yf=typeof Promise=="function"?Promise:void 0,Tv=typeof queueMicrotask=="function"?queueMicrotask:typeof Yf<"u"?function(n){return Yf.resolve(null).then(n).catch(Cv)}:ru;function Cv(n){setTimeout(function(){throw n})}function su(n,r){var a=r,d=0;do{var m=a.nextSibling;if(n.removeChild(a),m&&m.nodeType===8)if(a=m.data,a==="/$"){if(d===0){n.removeChild(m),No(r);return}d--}else a!=="$"&&a!=="$?"&&a!=="$!"||d++;a=m}while(a);No(r)}function Cr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function qf(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(r===0)return n;r--}else a==="/$"&&r++}n=n.previousSibling}return null}var Ns=Math.random().toString(36).slice(2),zi="__reactFiber$"+Ns,jo="__reactProps$"+Ns,Ki="__reactContainer$"+Ns,ou="__reactEvents$"+Ns,Av="__reactListeners$"+Ns,Rv="__reactHandles$"+Ns;function es(n){var r=n[zi];if(r)return r;for(var a=n.parentNode;a;){if(r=a[Ki]||a[zi]){if(a=r.alternate,r.child!==null||a!==null&&a.child!==null)for(n=qf(n);n!==null;){if(a=n[zi])return a;n=qf(n)}return r}n=a,a=n.parentNode}return null}function Yo(n){return n=n[zi]||n[Ki],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Us(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function qa(n){return n[jo]||null}var au=[],zs=-1;function Ar(n){return{current:n}}function Wt(n){0>zs||(n.current=au[zs],au[zs]=null,zs--)}function Ht(n,r){zs++,au[zs]=n.current,n.current=r}var Rr={},An=Ar(Rr),jn=Ar(!1),ts=Rr;function Fs(n,r){var a=n.type.contextTypes;if(!a)return Rr;var d=n.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===r)return d.__reactInternalMemoizedMaskedChildContext;var m={},_;for(_ in a)m[_]=r[_];return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=m),m}function Yn(n){return n=n.childContextTypes,n!=null}function $a(){Wt(jn),Wt(An)}function $f(n,r,a){if(An.current!==Rr)throw Error(t(168));Ht(An,r),Ht(jn,a)}function Zf(n,r,a){var d=n.stateNode;if(r=r.childContextTypes,typeof d.getChildContext!="function")return a;d=d.getChildContext();for(var m in d)if(!(m in r))throw Error(t(108,le(n)||"Unknown",m));return J({},a,d)}function Za(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Rr,ts=An.current,Ht(An,n),Ht(jn,jn.current),!0}function Kf(n,r,a){var d=n.stateNode;if(!d)throw Error(t(169));a?(n=Zf(n,r,ts),d.__reactInternalMemoizedMergedChildContext=n,Wt(jn),Wt(An),Ht(An,n)):Wt(jn),Ht(jn,a)}var Qi=null,Ka=!1,lu=!1;function Qf(n){Qi===null?Qi=[n]:Qi.push(n)}function bv(n){Ka=!0,Qf(n)}function br(){if(!lu&&Qi!==null){lu=!0;var n=0,r=zt;try{var a=Qi;for(zt=1;n<a.length;n++){var d=a[n];do d=d(!0);while(d!==null)}Qi=null,Ka=!1}catch(m){throw Qi!==null&&(Qi=Qi.slice(n+1)),de(Xe,br),m}finally{zt=r,lu=!1}}return null}var Os=[],Bs=0,Qa=null,Ja=0,ui=[],di=0,ns=null,Ji=1,er="";function is(n,r){Os[Bs++]=Ja,Os[Bs++]=Qa,Qa=n,Ja=r}function Jf(n,r,a){ui[di++]=Ji,ui[di++]=er,ui[di++]=ns,ns=n;var d=Ji;n=er;var m=32-mt(d)-1;d&=~(1<<m),a+=1;var _=32-mt(r)+m;if(30<_){var R=m-m%5;_=(d&(1<<R)-1).toString(32),d>>=R,m-=R,Ji=1<<32-mt(r)+m|a<<m|d,er=_+n}else Ji=1<<_|a<<m|d,er=n}function cu(n){n.return!==null&&(is(n,1),Jf(n,1,0))}function uu(n){for(;n===Qa;)Qa=Os[--Bs],Os[Bs]=null,Ja=Os[--Bs],Os[Bs]=null;for(;n===ns;)ns=ui[--di],ui[di]=null,er=ui[--di],ui[di]=null,Ji=ui[--di],ui[di]=null}var ti=null,ni=null,Xt=!1,Mi=null;function ep(n,r){var a=mi(5,null,null,0);a.elementType="DELETED",a.stateNode=r,a.return=n,r=n.deletions,r===null?(n.deletions=[a],n.flags|=16):r.push(a)}function tp(n,r){switch(n.tag){case 5:var a=n.type;return r=r.nodeType!==1||a.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ti=n,ni=Cr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ti=n,ni=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(a=ns!==null?{id:Ji,overflow:er}:null,n.memoizedState={dehydrated:r,treeContext:a,retryLane:1073741824},a=mi(18,null,null,0),a.stateNode=r,a.return=n,n.child=a,ti=n,ni=null,!0):!1;default:return!1}}function du(n){return(n.mode&1)!==0&&(n.flags&128)===0}function hu(n){if(Xt){var r=ni;if(r){var a=r;if(!tp(n,r)){if(du(n))throw Error(t(418));r=Cr(a.nextSibling);var d=ti;r&&tp(n,r)?ep(d,a):(n.flags=n.flags&-4097|2,Xt=!1,ti=n)}}else{if(du(n))throw Error(t(418));n.flags=n.flags&-4097|2,Xt=!1,ti=n}}}function np(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ti=n}function el(n){if(n!==ti)return!1;if(!Xt)return np(n),Xt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!iu(n.type,n.memoizedProps)),r&&(r=ni)){if(du(n))throw ip(),Error(t(418));for(;r;)ep(n,r),r=Cr(r.nextSibling)}if(np(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(r===0){ni=Cr(n.nextSibling);break e}r--}else a!=="$"&&a!=="$!"&&a!=="$?"||r++}n=n.nextSibling}ni=null}}else ni=ti?Cr(n.stateNode.nextSibling):null;return!0}function ip(){for(var n=ni;n;)n=Cr(n.nextSibling)}function Hs(){ni=ti=null,Xt=!1}function fu(n){Mi===null?Mi=[n]:Mi.push(n)}var Pv=E.ReactCurrentBatchConfig;function qo(n,r,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var d=a.stateNode}if(!d)throw Error(t(147,n));var m=d,_=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===_?r.ref:(r=function(R){var O=m.refs;R===null?delete O[_]:O[_]=R},r._stringRef=_,r)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function tl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function rp(n){var r=n._init;return r(n._payload)}function sp(n){function r(ee,X){if(n){var re=ee.deletions;re===null?(ee.deletions=[X],ee.flags|=16):re.push(X)}}function a(ee,X){if(!n)return null;for(;X!==null;)r(ee,X),X=X.sibling;return null}function d(ee,X){for(ee=new Map;X!==null;)X.key!==null?ee.set(X.key,X):ee.set(X.index,X),X=X.sibling;return ee}function m(ee,X){return ee=zr(ee,X),ee.index=0,ee.sibling=null,ee}function _(ee,X,re){return ee.index=re,n?(re=ee.alternate,re!==null?(re=re.index,re<X?(ee.flags|=2,X):re):(ee.flags|=2,X)):(ee.flags|=1048576,X)}function R(ee){return n&&ee.alternate===null&&(ee.flags|=2),ee}function O(ee,X,re,be){return X===null||X.tag!==6?(X=rd(re,ee.mode,be),X.return=ee,X):(X=m(X,re),X.return=ee,X)}function G(ee,X,re,be){var Ze=re.type;return Ze===P?Ee(ee,X,re.props.children,be,re.key):X!==null&&(X.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===se&&rp(Ze)===X.type)?(be=m(X,re.props),be.ref=qo(ee,X,re),be.return=ee,be):(be=Tl(re.type,re.key,re.props,null,ee.mode,be),be.ref=qo(ee,X,re),be.return=ee,be)}function ce(ee,X,re,be){return X===null||X.tag!==4||X.stateNode.containerInfo!==re.containerInfo||X.stateNode.implementation!==re.implementation?(X=sd(re,ee.mode,be),X.return=ee,X):(X=m(X,re.children||[]),X.return=ee,X)}function Ee(ee,X,re,be,Ze){return X===null||X.tag!==7?(X=ds(re,ee.mode,be,Ze),X.return=ee,X):(X=m(X,re),X.return=ee,X)}function Ce(ee,X,re){if(typeof X=="string"&&X!==""||typeof X=="number")return X=rd(""+X,ee.mode,re),X.return=ee,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case z:return re=Tl(X.type,X.key,X.props,null,ee.mode,re),re.ref=qo(ee,null,X),re.return=ee,re;case T:return X=sd(X,ee.mode,re),X.return=ee,X;case se:var be=X._init;return Ce(ee,be(X._payload),re)}if(Ke(X)||ae(X))return X=ds(X,ee.mode,re,null),X.return=ee,X;tl(ee,X)}return null}function Me(ee,X,re,be){var Ze=X!==null?X.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Ze!==null?null:O(ee,X,""+re,be);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case z:return re.key===Ze?G(ee,X,re,be):null;case T:return re.key===Ze?ce(ee,X,re,be):null;case se:return Ze=re._init,Me(ee,X,Ze(re._payload),be)}if(Ke(re)||ae(re))return Ze!==null?null:Ee(ee,X,re,be,null);tl(ee,re)}return null}function Oe(ee,X,re,be,Ze){if(typeof be=="string"&&be!==""||typeof be=="number")return ee=ee.get(re)||null,O(X,ee,""+be,Ze);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case z:return ee=ee.get(be.key===null?re:be.key)||null,G(X,ee,be,Ze);case T:return ee=ee.get(be.key===null?re:be.key)||null,ce(X,ee,be,Ze);case se:var nt=be._init;return Oe(ee,X,re,nt(be._payload),Ze)}if(Ke(be)||ae(be))return ee=ee.get(re)||null,Ee(X,ee,be,Ze,null);tl(X,be)}return null}function We(ee,X,re,be){for(var Ze=null,nt=null,it=X,ct=X=0,gn=null;it!==null&&ct<re.length;ct++){it.index>ct?(gn=it,it=null):gn=it.sibling;var kt=Me(ee,it,re[ct],be);if(kt===null){it===null&&(it=gn);break}n&&it&&kt.alternate===null&&r(ee,it),X=_(kt,X,ct),nt===null?Ze=kt:nt.sibling=kt,nt=kt,it=gn}if(ct===re.length)return a(ee,it),Xt&&is(ee,ct),Ze;if(it===null){for(;ct<re.length;ct++)it=Ce(ee,re[ct],be),it!==null&&(X=_(it,X,ct),nt===null?Ze=it:nt.sibling=it,nt=it);return Xt&&is(ee,ct),Ze}for(it=d(ee,it);ct<re.length;ct++)gn=Oe(it,ee,ct,re[ct],be),gn!==null&&(n&&gn.alternate!==null&&it.delete(gn.key===null?ct:gn.key),X=_(gn,X,ct),nt===null?Ze=gn:nt.sibling=gn,nt=gn);return n&&it.forEach(function(Fr){return r(ee,Fr)}),Xt&&is(ee,ct),Ze}function je(ee,X,re,be){var Ze=ae(re);if(typeof Ze!="function")throw Error(t(150));if(re=Ze.call(re),re==null)throw Error(t(151));for(var nt=Ze=null,it=X,ct=X=0,gn=null,kt=re.next();it!==null&&!kt.done;ct++,kt=re.next()){it.index>ct?(gn=it,it=null):gn=it.sibling;var Fr=Me(ee,it,kt.value,be);if(Fr===null){it===null&&(it=gn);break}n&&it&&Fr.alternate===null&&r(ee,it),X=_(Fr,X,ct),nt===null?Ze=Fr:nt.sibling=Fr,nt=Fr,it=gn}if(kt.done)return a(ee,it),Xt&&is(ee,ct),Ze;if(it===null){for(;!kt.done;ct++,kt=re.next())kt=Ce(ee,kt.value,be),kt!==null&&(X=_(kt,X,ct),nt===null?Ze=kt:nt.sibling=kt,nt=kt);return Xt&&is(ee,ct),Ze}for(it=d(ee,it);!kt.done;ct++,kt=re.next())kt=Oe(it,ee,ct,kt.value,be),kt!==null&&(n&&kt.alternate!==null&&it.delete(kt.key===null?ct:kt.key),X=_(kt,X,ct),nt===null?Ze=kt:nt.sibling=kt,nt=kt);return n&&it.forEach(function(cx){return r(ee,cx)}),Xt&&is(ee,ct),Ze}function en(ee,X,re,be){if(typeof re=="object"&&re!==null&&re.type===P&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case z:e:{for(var Ze=re.key,nt=X;nt!==null;){if(nt.key===Ze){if(Ze=re.type,Ze===P){if(nt.tag===7){a(ee,nt.sibling),X=m(nt,re.props.children),X.return=ee,ee=X;break e}}else if(nt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===se&&rp(Ze)===nt.type){a(ee,nt.sibling),X=m(nt,re.props),X.ref=qo(ee,nt,re),X.return=ee,ee=X;break e}a(ee,nt);break}else r(ee,nt);nt=nt.sibling}re.type===P?(X=ds(re.props.children,ee.mode,be,re.key),X.return=ee,ee=X):(be=Tl(re.type,re.key,re.props,null,ee.mode,be),be.ref=qo(ee,X,re),be.return=ee,ee=be)}return R(ee);case T:e:{for(nt=re.key;X!==null;){if(X.key===nt)if(X.tag===4&&X.stateNode.containerInfo===re.containerInfo&&X.stateNode.implementation===re.implementation){a(ee,X.sibling),X=m(X,re.children||[]),X.return=ee,ee=X;break e}else{a(ee,X);break}else r(ee,X);X=X.sibling}X=sd(re,ee.mode,be),X.return=ee,ee=X}return R(ee);case se:return nt=re._init,en(ee,X,nt(re._payload),be)}if(Ke(re))return We(ee,X,re,be);if(ae(re))return je(ee,X,re,be);tl(ee,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,X!==null&&X.tag===6?(a(ee,X.sibling),X=m(X,re),X.return=ee,ee=X):(a(ee,X),X=rd(re,ee.mode,be),X.return=ee,ee=X),R(ee)):a(ee,X)}return en}var Vs=sp(!0),op=sp(!1),nl=Ar(null),il=null,Gs=null,pu=null;function mu(){pu=Gs=il=null}function gu(n){var r=nl.current;Wt(nl),n._currentValue=r}function vu(n,r,a){for(;n!==null;){var d=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,d!==null&&(d.childLanes|=r)):d!==null&&(d.childLanes&r)!==r&&(d.childLanes|=r),n===a)break;n=n.return}}function Ws(n,r){il=n,pu=Gs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(qn=!0),n.firstContext=null)}function hi(n){var r=n._currentValue;if(pu!==n)if(n={context:n,memoizedValue:r,next:null},Gs===null){if(il===null)throw Error(t(308));Gs=n,il.dependencies={lanes:0,firstContext:n}}else Gs=Gs.next=n;return r}var rs=null;function xu(n){rs===null?rs=[n]:rs.push(n)}function ap(n,r,a,d){var m=r.interleaved;return m===null?(a.next=a,xu(r)):(a.next=m.next,m.next=a),r.interleaved=a,tr(n,d)}function tr(n,r){n.lanes|=r;var a=n.alternate;for(a!==null&&(a.lanes|=r),a=n,n=n.return;n!==null;)n.childLanes|=r,a=n.alternate,a!==null&&(a.childLanes|=r),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Pr=!1;function _u(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lp(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function nr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Ir(n,r,a){var d=n.updateQueue;if(d===null)return null;if(d=d.shared,(It&2)!==0){var m=d.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),d.pending=r,tr(n,a)}return m=d.interleaved,m===null?(r.next=r,xu(d)):(r.next=m.next,m.next=r),d.interleaved=r,tr(n,a)}function rl(n,r,a){if(r=r.updateQueue,r!==null&&(r=r.shared,(a&4194240)!==0)){var d=r.lanes;d&=n.pendingLanes,a|=d,r.lanes=a,Dc(n,a)}}function cp(n,r){var a=n.updateQueue,d=n.alternate;if(d!==null&&(d=d.updateQueue,a===d)){var m=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var R={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?m=_=R:_=_.next=R,a=a.next}while(a!==null);_===null?m=_=r:_=_.next=r}else m=_=r;a={baseState:d.baseState,firstBaseUpdate:m,lastBaseUpdate:_,shared:d.shared,effects:d.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=r:n.next=r,a.lastBaseUpdate=r}function sl(n,r,a,d){var m=n.updateQueue;Pr=!1;var _=m.firstBaseUpdate,R=m.lastBaseUpdate,O=m.shared.pending;if(O!==null){m.shared.pending=null;var G=O,ce=G.next;G.next=null,R===null?_=ce:R.next=ce,R=G;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,O=Ee.lastBaseUpdate,O!==R&&(O===null?Ee.firstBaseUpdate=ce:O.next=ce,Ee.lastBaseUpdate=G))}if(_!==null){var Ce=m.baseState;R=0,Ee=ce=G=null,O=_;do{var Me=O.lane,Oe=O.eventTime;if((d&Me)===Me){Ee!==null&&(Ee=Ee.next={eventTime:Oe,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var We=n,je=O;switch(Me=r,Oe=a,je.tag){case 1:if(We=je.payload,typeof We=="function"){Ce=We.call(Oe,Ce,Me);break e}Ce=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=je.payload,Me=typeof We=="function"?We.call(Oe,Ce,Me):We,Me==null)break e;Ce=J({},Ce,Me);break e;case 2:Pr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,Me=m.effects,Me===null?m.effects=[O]:Me.push(O))}else Oe={eventTime:Oe,lane:Me,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Ee===null?(ce=Ee=Oe,G=Ce):Ee=Ee.next=Oe,R|=Me;if(O=O.next,O===null){if(O=m.shared.pending,O===null)break;Me=O,O=Me.next,Me.next=null,m.lastBaseUpdate=Me,m.shared.pending=null}}while(!0);if(Ee===null&&(G=Ce),m.baseState=G,m.firstBaseUpdate=ce,m.lastBaseUpdate=Ee,r=m.shared.interleaved,r!==null){m=r;do R|=m.lane,m=m.next;while(m!==r)}else _===null&&(m.shared.lanes=0);as|=R,n.lanes=R,n.memoizedState=Ce}}function up(n,r,a){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var d=n[r],m=d.callback;if(m!==null){if(d.callback=null,d=a,typeof m!="function")throw Error(t(191,m));m.call(d)}}}var $o={},Fi=Ar($o),Zo=Ar($o),Ko=Ar($o);function ss(n){if(n===$o)throw Error(t(174));return n}function yu(n,r){switch(Ht(Ko,r),Ht(Zo,n),Ht(Fi,$o),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Ye(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=Ye(r,n)}Wt(Fi),Ht(Fi,r)}function Xs(){Wt(Fi),Wt(Zo),Wt(Ko)}function dp(n){ss(Ko.current);var r=ss(Fi.current),a=Ye(r,n.type);r!==a&&(Ht(Zo,n),Ht(Fi,a))}function Su(n){Zo.current===n&&(Wt(Fi),Wt(Zo))}var qt=Ar(0);function ol(n){for(var r=n;r!==null;){if(r.tag===13){var a=r.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Mu=[];function wu(){for(var n=0;n<Mu.length;n++)Mu[n]._workInProgressVersionPrimary=null;Mu.length=0}var al=E.ReactCurrentDispatcher,Eu=E.ReactCurrentBatchConfig,os=0,$t=null,ln=null,pn=null,ll=!1,Qo=!1,Jo=0,Iv=0;function Rn(){throw Error(t(321))}function Tu(n,r){if(r===null)return!1;for(var a=0;a<r.length&&a<n.length;a++)if(!Si(n[a],r[a]))return!1;return!0}function Cu(n,r,a,d,m,_){if(os=_,$t=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,al.current=n===null||n.memoizedState===null?Nv:Uv,n=a(d,m),Qo){_=0;do{if(Qo=!1,Jo=0,25<=_)throw Error(t(301));_+=1,pn=ln=null,r.updateQueue=null,al.current=zv,n=a(d,m)}while(Qo)}if(al.current=dl,r=ln!==null&&ln.next!==null,os=0,pn=ln=$t=null,ll=!1,r)throw Error(t(300));return n}function Au(){var n=Jo!==0;return Jo=0,n}function Oi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?$t.memoizedState=pn=n:pn=pn.next=n,pn}function fi(){if(ln===null){var n=$t.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var r=pn===null?$t.memoizedState:pn.next;if(r!==null)pn=r,ln=n;else{if(n===null)throw Error(t(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},pn===null?$t.memoizedState=pn=n:pn=pn.next=n}return pn}function ea(n,r){return typeof r=="function"?r(n):r}function Ru(n){var r=fi(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var d=ln,m=d.baseQueue,_=a.pending;if(_!==null){if(m!==null){var R=m.next;m.next=_.next,_.next=R}d.baseQueue=m=_,a.pending=null}if(m!==null){_=m.next,d=d.baseState;var O=R=null,G=null,ce=_;do{var Ee=ce.lane;if((os&Ee)===Ee)G!==null&&(G=G.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),d=ce.hasEagerState?ce.eagerState:n(d,ce.action);else{var Ce={lane:Ee,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};G===null?(O=G=Ce,R=d):G=G.next=Ce,$t.lanes|=Ee,as|=Ee}ce=ce.next}while(ce!==null&&ce!==_);G===null?R=d:G.next=O,Si(d,r.memoizedState)||(qn=!0),r.memoizedState=d,r.baseState=R,r.baseQueue=G,a.lastRenderedState=d}if(n=a.interleaved,n!==null){m=n;do _=m.lane,$t.lanes|=_,as|=_,m=m.next;while(m!==n)}else m===null&&(a.lanes=0);return[r.memoizedState,a.dispatch]}function bu(n){var r=fi(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var d=a.dispatch,m=a.pending,_=r.memoizedState;if(m!==null){a.pending=null;var R=m=m.next;do _=n(_,R.action),R=R.next;while(R!==m);Si(_,r.memoizedState)||(qn=!0),r.memoizedState=_,r.baseQueue===null&&(r.baseState=_),a.lastRenderedState=_}return[_,d]}function hp(){}function fp(n,r){var a=$t,d=fi(),m=r(),_=!Si(d.memoizedState,m);if(_&&(d.memoizedState=m,qn=!0),d=d.queue,Pu(gp.bind(null,a,d,n),[n]),d.getSnapshot!==r||_||pn!==null&&pn.memoizedState.tag&1){if(a.flags|=2048,ta(9,mp.bind(null,a,d,m,r),void 0,null),mn===null)throw Error(t(349));(os&30)!==0||pp(a,r,m)}return m}function pp(n,r,a){n.flags|=16384,n={getSnapshot:r,value:a},r=$t.updateQueue,r===null?(r={lastEffect:null,stores:null},$t.updateQueue=r,r.stores=[n]):(a=r.stores,a===null?r.stores=[n]:a.push(n))}function mp(n,r,a,d){r.value=a,r.getSnapshot=d,vp(r)&&xp(n)}function gp(n,r,a){return a(function(){vp(r)&&xp(n)})}function vp(n){var r=n.getSnapshot;n=n.value;try{var a=r();return!Si(n,a)}catch{return!0}}function xp(n){var r=tr(n,1);r!==null&&Ci(r,n,1,-1)}function _p(n){var r=Oi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:n},r.queue=n,n=n.dispatch=kv.bind(null,$t,n),[r.memoizedState,n]}function ta(n,r,a,d){return n={tag:n,create:r,destroy:a,deps:d,next:null},r=$t.updateQueue,r===null?(r={lastEffect:null,stores:null},$t.updateQueue=r,r.lastEffect=n.next=n):(a=r.lastEffect,a===null?r.lastEffect=n.next=n:(d=a.next,a.next=n,n.next=d,r.lastEffect=n)),n}function yp(){return fi().memoizedState}function cl(n,r,a,d){var m=Oi();$t.flags|=n,m.memoizedState=ta(1|r,a,void 0,d===void 0?null:d)}function ul(n,r,a,d){var m=fi();d=d===void 0?null:d;var _=void 0;if(ln!==null){var R=ln.memoizedState;if(_=R.destroy,d!==null&&Tu(d,R.deps)){m.memoizedState=ta(r,a,_,d);return}}$t.flags|=n,m.memoizedState=ta(1|r,a,_,d)}function Sp(n,r){return cl(8390656,8,n,r)}function Pu(n,r){return ul(2048,8,n,r)}function Mp(n,r){return ul(4,2,n,r)}function wp(n,r){return ul(4,4,n,r)}function Ep(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function Tp(n,r,a){return a=a!=null?a.concat([n]):null,ul(4,4,Ep.bind(null,r,n),a)}function Iu(){}function Cp(n,r){var a=fi();r=r===void 0?null:r;var d=a.memoizedState;return d!==null&&r!==null&&Tu(r,d[1])?d[0]:(a.memoizedState=[n,r],n)}function Ap(n,r){var a=fi();r=r===void 0?null:r;var d=a.memoizedState;return d!==null&&r!==null&&Tu(r,d[1])?d[0]:(n=n(),a.memoizedState=[n,r],n)}function Rp(n,r,a){return(os&21)===0?(n.baseState&&(n.baseState=!1,qn=!0),n.memoizedState=a):(Si(a,r)||(a=zn(),$t.lanes|=a,as|=a,n.baseState=!0),r)}function Lv(n,r){var a=zt;zt=a!==0&&4>a?a:4,n(!0);var d=Eu.transition;Eu.transition={};try{n(!1),r()}finally{zt=a,Eu.transition=d}}function bp(){return fi().memoizedState}function Dv(n,r,a){var d=Nr(n);if(a={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null},Pp(n))Ip(r,a);else if(a=ap(n,r,a,d),a!==null){var m=On();Ci(a,n,d,m),Lp(a,r,d)}}function kv(n,r,a){var d=Nr(n),m={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null};if(Pp(n))Ip(r,m);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=r.lastRenderedReducer,_!==null))try{var R=r.lastRenderedState,O=_(R,a);if(m.hasEagerState=!0,m.eagerState=O,Si(O,R)){var G=r.interleaved;G===null?(m.next=m,xu(r)):(m.next=G.next,G.next=m),r.interleaved=m;return}}catch{}finally{}a=ap(n,r,m,d),a!==null&&(m=On(),Ci(a,n,d,m),Lp(a,r,d))}}function Pp(n){var r=n.alternate;return n===$t||r!==null&&r===$t}function Ip(n,r){Qo=ll=!0;var a=n.pending;a===null?r.next=r:(r.next=a.next,a.next=r),n.pending=r}function Lp(n,r,a){if((a&4194240)!==0){var d=r.lanes;d&=n.pendingLanes,a|=d,r.lanes=a,Dc(n,a)}}var dl={readContext:hi,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},Nv={readContext:hi,useCallback:function(n,r){return Oi().memoizedState=[n,r===void 0?null:r],n},useContext:hi,useEffect:Sp,useImperativeHandle:function(n,r,a){return a=a!=null?a.concat([n]):null,cl(4194308,4,Ep.bind(null,r,n),a)},useLayoutEffect:function(n,r){return cl(4194308,4,n,r)},useInsertionEffect:function(n,r){return cl(4,2,n,r)},useMemo:function(n,r){var a=Oi();return r=r===void 0?null:r,n=n(),a.memoizedState=[n,r],n},useReducer:function(n,r,a){var d=Oi();return r=a!==void 0?a(r):r,d.memoizedState=d.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},d.queue=n,n=n.dispatch=Dv.bind(null,$t,n),[d.memoizedState,n]},useRef:function(n){var r=Oi();return n={current:n},r.memoizedState=n},useState:_p,useDebugValue:Iu,useDeferredValue:function(n){return Oi().memoizedState=n},useTransition:function(){var n=_p(!1),r=n[0];return n=Lv.bind(null,n[1]),Oi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,a){var d=$t,m=Oi();if(Xt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=r(),mn===null)throw Error(t(349));(os&30)!==0||pp(d,r,a)}m.memoizedState=a;var _={value:a,getSnapshot:r};return m.queue=_,Sp(gp.bind(null,d,_,n),[n]),d.flags|=2048,ta(9,mp.bind(null,d,_,a,r),void 0,null),a},useId:function(){var n=Oi(),r=mn.identifierPrefix;if(Xt){var a=er,d=Ji;a=(d&~(1<<32-mt(d)-1)).toString(32)+a,r=":"+r+"R"+a,a=Jo++,0<a&&(r+="H"+a.toString(32)),r+=":"}else a=Iv++,r=":"+r+"r"+a.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Uv={readContext:hi,useCallback:Cp,useContext:hi,useEffect:Pu,useImperativeHandle:Tp,useInsertionEffect:Mp,useLayoutEffect:wp,useMemo:Ap,useReducer:Ru,useRef:yp,useState:function(){return Ru(ea)},useDebugValue:Iu,useDeferredValue:function(n){var r=fi();return Rp(r,ln.memoizedState,n)},useTransition:function(){var n=Ru(ea)[0],r=fi().memoizedState;return[n,r]},useMutableSource:hp,useSyncExternalStore:fp,useId:bp,unstable_isNewReconciler:!1},zv={readContext:hi,useCallback:Cp,useContext:hi,useEffect:Pu,useImperativeHandle:Tp,useInsertionEffect:Mp,useLayoutEffect:wp,useMemo:Ap,useReducer:bu,useRef:yp,useState:function(){return bu(ea)},useDebugValue:Iu,useDeferredValue:function(n){var r=fi();return ln===null?r.memoizedState=n:Rp(r,ln.memoizedState,n)},useTransition:function(){var n=bu(ea)[0],r=fi().memoizedState;return[n,r]},useMutableSource:hp,useSyncExternalStore:fp,useId:bp,unstable_isNewReconciler:!1};function wi(n,r){if(n&&n.defaultProps){r=J({},r),n=n.defaultProps;for(var a in n)r[a]===void 0&&(r[a]=n[a]);return r}return r}function Lu(n,r,a,d){r=n.memoizedState,a=a(d,r),a=a==null?r:J({},r,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var hl={isMounted:function(n){return(n=n._reactInternals)?Ni(n)===n:!1},enqueueSetState:function(n,r,a){n=n._reactInternals;var d=On(),m=Nr(n),_=nr(d,m);_.payload=r,a!=null&&(_.callback=a),r=Ir(n,_,m),r!==null&&(Ci(r,n,m,d),rl(r,n,m))},enqueueReplaceState:function(n,r,a){n=n._reactInternals;var d=On(),m=Nr(n),_=nr(d,m);_.tag=1,_.payload=r,a!=null&&(_.callback=a),r=Ir(n,_,m),r!==null&&(Ci(r,n,m,d),rl(r,n,m))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var a=On(),d=Nr(n),m=nr(a,d);m.tag=2,r!=null&&(m.callback=r),r=Ir(n,m,d),r!==null&&(Ci(r,n,d,a),rl(r,n,d))}};function Dp(n,r,a,d,m,_,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,_,R):r.prototype&&r.prototype.isPureReactComponent?!Ho(a,d)||!Ho(m,_):!0}function kp(n,r,a){var d=!1,m=Rr,_=r.contextType;return typeof _=="object"&&_!==null?_=hi(_):(m=Yn(r)?ts:An.current,d=r.contextTypes,_=(d=d!=null)?Fs(n,m):Rr),r=new r(a,_),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=hl,n.stateNode=r,r._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=_),r}function Np(n,r,a,d){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(a,d),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(a,d),r.state!==n&&hl.enqueueReplaceState(r,r.state,null)}function Du(n,r,a,d){var m=n.stateNode;m.props=a,m.state=n.memoizedState,m.refs={},_u(n);var _=r.contextType;typeof _=="object"&&_!==null?m.context=hi(_):(_=Yn(r)?ts:An.current,m.context=Fs(n,_)),m.state=n.memoizedState,_=r.getDerivedStateFromProps,typeof _=="function"&&(Lu(n,r,_,a),m.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&hl.enqueueReplaceState(m,m.state,null),sl(n,a,m,d),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function js(n,r){try{var a="",d=r;do a+=pe(d),d=d.return;while(d);var m=a}catch(_){m=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:r,stack:m,digest:null}}function ku(n,r,a){return{value:n,source:null,stack:a??null,digest:r??null}}function Nu(n,r){try{console.error(r.value)}catch(a){setTimeout(function(){throw a})}}var Fv=typeof WeakMap=="function"?WeakMap:Map;function Up(n,r,a){a=nr(-1,a),a.tag=3,a.payload={element:null};var d=r.value;return a.callback=function(){_l||(_l=!0,Zu=d),Nu(n,r)},a}function zp(n,r,a){a=nr(-1,a),a.tag=3;var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var m=r.value;a.payload=function(){return d(m)},a.callback=function(){Nu(n,r)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){Nu(n,r),typeof d!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})}),a}function Fp(n,r,a){var d=n.pingCache;if(d===null){d=n.pingCache=new Fv;var m=new Set;d.set(r,m)}else m=d.get(r),m===void 0&&(m=new Set,d.set(r,m));m.has(a)||(m.add(a),n=Qv.bind(null,n,r,a),r.then(n,n))}function Op(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Bp(n,r,a,d,m){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(r=nr(-1,1),r.tag=2,Ir(a,r,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Ov=E.ReactCurrentOwner,qn=!1;function Fn(n,r,a,d){r.child=n===null?op(r,null,a,d):Vs(r,n.child,a,d)}function Hp(n,r,a,d,m){a=a.render;var _=r.ref;return Ws(r,m),d=Cu(n,r,a,d,_,m),a=Au(),n!==null&&!qn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,ir(n,r,m)):(Xt&&a&&cu(r),r.flags|=1,Fn(n,r,d,m),r.child)}function Vp(n,r,a,d,m){if(n===null){var _=a.type;return typeof _=="function"&&!id(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(r.tag=15,r.type=_,Gp(n,r,_,d,m)):(n=Tl(a.type,null,d,r,r.mode,m),n.ref=r.ref,n.return=r,r.child=n)}if(_=n.child,(n.lanes&m)===0){var R=_.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(R,d)&&n.ref===r.ref)return ir(n,r,m)}return r.flags|=1,n=zr(_,d),n.ref=r.ref,n.return=r,r.child=n}function Gp(n,r,a,d,m){if(n!==null){var _=n.memoizedProps;if(Ho(_,d)&&n.ref===r.ref)if(qn=!1,r.pendingProps=d=_,(n.lanes&m)!==0)(n.flags&131072)!==0&&(qn=!0);else return r.lanes=n.lanes,ir(n,r,m)}return Uu(n,r,a,d,m)}function Wp(n,r,a){var d=r.pendingProps,m=d.children,_=n!==null?n.memoizedState:null;if(d.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(qs,ii),ii|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Ht(qs,ii),ii|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=_!==null?_.baseLanes:a,Ht(qs,ii),ii|=d}else _!==null?(d=_.baseLanes|a,r.memoizedState=null):d=a,Ht(qs,ii),ii|=d;return Fn(n,r,m,a),r.child}function Xp(n,r){var a=r.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(r.flags|=512,r.flags|=2097152)}function Uu(n,r,a,d,m){var _=Yn(a)?ts:An.current;return _=Fs(r,_),Ws(r,m),a=Cu(n,r,a,d,_,m),d=Au(),n!==null&&!qn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,ir(n,r,m)):(Xt&&d&&cu(r),r.flags|=1,Fn(n,r,a,m),r.child)}function jp(n,r,a,d,m){if(Yn(a)){var _=!0;Za(r)}else _=!1;if(Ws(r,m),r.stateNode===null)pl(n,r),kp(r,a,d),Du(r,a,d,m),d=!0;else if(n===null){var R=r.stateNode,O=r.memoizedProps;R.props=O;var G=R.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=hi(ce):(ce=Yn(a)?ts:An.current,ce=Fs(r,ce));var Ee=a.getDerivedStateFromProps,Ce=typeof Ee=="function"||typeof R.getSnapshotBeforeUpdate=="function";Ce||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(O!==d||G!==ce)&&Np(r,R,d,ce),Pr=!1;var Me=r.memoizedState;R.state=Me,sl(r,d,R,m),G=r.memoizedState,O!==d||Me!==G||jn.current||Pr?(typeof Ee=="function"&&(Lu(r,a,Ee,d),G=r.memoizedState),(O=Pr||Dp(r,a,O,d,Me,G,ce))?(Ce||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(r.flags|=4194308)):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=d,r.memoizedState=G),R.props=d,R.state=G,R.context=ce,d=O):(typeof R.componentDidMount=="function"&&(r.flags|=4194308),d=!1)}else{R=r.stateNode,lp(n,r),O=r.memoizedProps,ce=r.type===r.elementType?O:wi(r.type,O),R.props=ce,Ce=r.pendingProps,Me=R.context,G=a.contextType,typeof G=="object"&&G!==null?G=hi(G):(G=Yn(a)?ts:An.current,G=Fs(r,G));var Oe=a.getDerivedStateFromProps;(Ee=typeof Oe=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(O!==Ce||Me!==G)&&Np(r,R,d,G),Pr=!1,Me=r.memoizedState,R.state=Me,sl(r,d,R,m);var We=r.memoizedState;O!==Ce||Me!==We||jn.current||Pr?(typeof Oe=="function"&&(Lu(r,a,Oe,d),We=r.memoizedState),(ce=Pr||Dp(r,a,ce,d,Me,We,G)||!1)?(Ee||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(d,We,G),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(d,We,G)),typeof R.componentDidUpdate=="function"&&(r.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof R.componentDidUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=1024),r.memoizedProps=d,r.memoizedState=We),R.props=d,R.state=We,R.context=G,d=ce):(typeof R.componentDidUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Me===n.memoizedState||(r.flags|=1024),d=!1)}return zu(n,r,a,d,_,m)}function zu(n,r,a,d,m,_){Xp(n,r);var R=(r.flags&128)!==0;if(!d&&!R)return m&&Kf(r,a,!1),ir(n,r,_);d=r.stateNode,Ov.current=r;var O=R&&typeof a.getDerivedStateFromError!="function"?null:d.render();return r.flags|=1,n!==null&&R?(r.child=Vs(r,n.child,null,_),r.child=Vs(r,null,O,_)):Fn(n,r,O,_),r.memoizedState=d.state,m&&Kf(r,a,!0),r.child}function Yp(n){var r=n.stateNode;r.pendingContext?$f(n,r.pendingContext,r.pendingContext!==r.context):r.context&&$f(n,r.context,!1),yu(n,r.containerInfo)}function qp(n,r,a,d,m){return Hs(),fu(m),r.flags|=256,Fn(n,r,a,d),r.child}var Fu={dehydrated:null,treeContext:null,retryLane:0};function Ou(n){return{baseLanes:n,cachePool:null,transitions:null}}function $p(n,r,a){var d=r.pendingProps,m=qt.current,_=!1,R=(r.flags&128)!==0,O;if((O=R)||(O=n!==null&&n.memoizedState===null?!1:(m&2)!==0),O?(_=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ht(qt,m&1),n===null)return hu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(R=d.children,n=d.fallback,_?(d=r.mode,_=r.child,R={mode:"hidden",children:R},(d&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=R):_=Cl(R,d,0,null),n=ds(n,d,a,null),_.return=r,n.return=r,_.sibling=n,r.child=_,r.child.memoizedState=Ou(a),r.memoizedState=Fu,n):Bu(r,R));if(m=n.memoizedState,m!==null&&(O=m.dehydrated,O!==null))return Bv(n,r,R,d,O,m,a);if(_){_=d.fallback,R=r.mode,m=n.child,O=m.sibling;var G={mode:"hidden",children:d.children};return(R&1)===0&&r.child!==m?(d=r.child,d.childLanes=0,d.pendingProps=G,r.deletions=null):(d=zr(m,G),d.subtreeFlags=m.subtreeFlags&14680064),O!==null?_=zr(O,_):(_=ds(_,R,a,null),_.flags|=2),_.return=r,d.return=r,d.sibling=_,r.child=d,d=_,_=r.child,R=n.child.memoizedState,R=R===null?Ou(a):{baseLanes:R.baseLanes|a,cachePool:null,transitions:R.transitions},_.memoizedState=R,_.childLanes=n.childLanes&~a,r.memoizedState=Fu,d}return _=n.child,n=_.sibling,d=zr(_,{mode:"visible",children:d.children}),(r.mode&1)===0&&(d.lanes=a),d.return=r,d.sibling=null,n!==null&&(a=r.deletions,a===null?(r.deletions=[n],r.flags|=16):a.push(n)),r.child=d,r.memoizedState=null,d}function Bu(n,r){return r=Cl({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function fl(n,r,a,d){return d!==null&&fu(d),Vs(r,n.child,null,a),n=Bu(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Bv(n,r,a,d,m,_,R){if(a)return r.flags&256?(r.flags&=-257,d=ku(Error(t(422))),fl(n,r,R,d)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(_=d.fallback,m=r.mode,d=Cl({mode:"visible",children:d.children},m,0,null),_=ds(_,m,R,null),_.flags|=2,d.return=r,_.return=r,d.sibling=_,r.child=d,(r.mode&1)!==0&&Vs(r,n.child,null,R),r.child.memoizedState=Ou(R),r.memoizedState=Fu,_);if((r.mode&1)===0)return fl(n,r,R,null);if(m.data==="$!"){if(d=m.nextSibling&&m.nextSibling.dataset,d)var O=d.dgst;return d=O,_=Error(t(419)),d=ku(_,d,void 0),fl(n,r,R,d)}if(O=(R&n.childLanes)!==0,qn||O){if(d=mn,d!==null){switch(R&-R){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(d.suspendedLanes|R))!==0?0:m,m!==0&&m!==_.retryLane&&(_.retryLane=m,tr(n,m),Ci(d,n,m,-1))}return nd(),d=ku(Error(t(421))),fl(n,r,R,d)}return m.data==="$?"?(r.flags|=128,r.child=n.child,r=Jv.bind(null,n),m._reactRetry=r,null):(n=_.treeContext,ni=Cr(m.nextSibling),ti=r,Xt=!0,Mi=null,n!==null&&(ui[di++]=Ji,ui[di++]=er,ui[di++]=ns,Ji=n.id,er=n.overflow,ns=r),r=Bu(r,d.children),r.flags|=4096,r)}function Zp(n,r,a){n.lanes|=r;var d=n.alternate;d!==null&&(d.lanes|=r),vu(n.return,r,a)}function Hu(n,r,a,d,m){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:d,tail:a,tailMode:m}:(_.isBackwards=r,_.rendering=null,_.renderingStartTime=0,_.last=d,_.tail=a,_.tailMode=m)}function Kp(n,r,a){var d=r.pendingProps,m=d.revealOrder,_=d.tail;if(Fn(n,r,d.children,a),d=qt.current,(d&2)!==0)d=d&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Zp(n,a,r);else if(n.tag===19)Zp(n,a,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}d&=1}if(Ht(qt,d),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(a=r.child,m=null;a!==null;)n=a.alternate,n!==null&&ol(n)===null&&(m=a),a=a.sibling;a=m,a===null?(m=r.child,r.child=null):(m=a.sibling,a.sibling=null),Hu(r,!1,m,a,_);break;case"backwards":for(a=null,m=r.child,r.child=null;m!==null;){if(n=m.alternate,n!==null&&ol(n)===null){r.child=m;break}n=m.sibling,m.sibling=a,a=m,m=n}Hu(r,!0,a,null,_);break;case"together":Hu(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function pl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function ir(n,r,a){if(n!==null&&(r.dependencies=n.dependencies),as|=r.lanes,(a&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,a=zr(n,n.pendingProps),r.child=a,a.return=r;n.sibling!==null;)n=n.sibling,a=a.sibling=zr(n,n.pendingProps),a.return=r;a.sibling=null}return r.child}function Hv(n,r,a){switch(r.tag){case 3:Yp(r),Hs();break;case 5:dp(r);break;case 1:Yn(r.type)&&Za(r);break;case 4:yu(r,r.stateNode.containerInfo);break;case 10:var d=r.type._context,m=r.memoizedProps.value;Ht(nl,d._currentValue),d._currentValue=m;break;case 13:if(d=r.memoizedState,d!==null)return d.dehydrated!==null?(Ht(qt,qt.current&1),r.flags|=128,null):(a&r.child.childLanes)!==0?$p(n,r,a):(Ht(qt,qt.current&1),n=ir(n,r,a),n!==null?n.sibling:null);Ht(qt,qt.current&1);break;case 19:if(d=(a&r.childLanes)!==0,(n.flags&128)!==0){if(d)return Kp(n,r,a);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ht(qt,qt.current),d)break;return null;case 22:case 23:return r.lanes=0,Wp(n,r,a)}return ir(n,r,a)}var Qp,Vu,Jp,em;Qp=function(n,r){for(var a=r.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===r)break;for(;a.sibling===null;){if(a.return===null||a.return===r)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Vu=function(){},Jp=function(n,r,a,d){var m=n.memoizedProps;if(m!==d){n=r.stateNode,ss(Fi.current);var _=null;switch(a){case"input":m=Y(n,m),d=Y(n,d),_=[];break;case"select":m=J({},m,{value:void 0}),d=J({},d,{value:void 0}),_=[];break;case"textarea":m=L(n,m),d=L(n,d),_=[];break;default:typeof m.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=Ya)}Et(a,d);var R;a=null;for(ce in m)if(!d.hasOwnProperty(ce)&&m.hasOwnProperty(ce)&&m[ce]!=null)if(ce==="style"){var O=m[ce];for(R in O)O.hasOwnProperty(R)&&(a||(a={}),a[R]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?_||(_=[]):(_=_||[]).push(ce,null));for(ce in d){var G=d[ce];if(O=m!=null?m[ce]:void 0,d.hasOwnProperty(ce)&&G!==O&&(G!=null||O!=null))if(ce==="style")if(O){for(R in O)!O.hasOwnProperty(R)||G&&G.hasOwnProperty(R)||(a||(a={}),a[R]="");for(R in G)G.hasOwnProperty(R)&&O[R]!==G[R]&&(a||(a={}),a[R]=G[R])}else a||(_||(_=[]),_.push(ce,a)),a=G;else ce==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,O=O?O.__html:void 0,G!=null&&O!==G&&(_=_||[]).push(ce,G)):ce==="children"?typeof G!="string"&&typeof G!="number"||(_=_||[]).push(ce,""+G):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(G!=null&&ce==="onScroll"&&Gt("scroll",n),_||O===G||(_=[])):(_=_||[]).push(ce,G))}a&&(_=_||[]).push("style",a);var ce=_;(r.updateQueue=ce)&&(r.flags|=4)}},em=function(n,r,a,d){a!==d&&(r.flags|=4)};function na(n,r){if(!Xt)switch(n.tailMode){case"hidden":r=n.tail;for(var a=null;r!==null;)r.alternate!==null&&(a=r),r=r.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var d=null;a!==null;)a.alternate!==null&&(d=a),a=a.sibling;d===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}}function bn(n){var r=n.alternate!==null&&n.alternate.child===n.child,a=0,d=0;if(r)for(var m=n.child;m!==null;)a|=m.lanes|m.childLanes,d|=m.subtreeFlags&14680064,d|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)a|=m.lanes|m.childLanes,d|=m.subtreeFlags,d|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=d,n.childLanes=a,r}function Vv(n,r,a){var d=r.pendingProps;switch(uu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(r),null;case 1:return Yn(r.type)&&$a(),bn(r),null;case 3:return d=r.stateNode,Xs(),Wt(jn),Wt(An),wu(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(el(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Mi!==null&&(Ju(Mi),Mi=null))),Vu(n,r),bn(r),null;case 5:Su(r);var m=ss(Ko.current);if(a=r.type,n!==null&&r.stateNode!=null)Jp(n,r,a,d,m),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!d){if(r.stateNode===null)throw Error(t(166));return bn(r),null}if(n=ss(Fi.current),el(r)){d=r.stateNode,a=r.type;var _=r.memoizedProps;switch(d[zi]=r,d[jo]=_,n=(r.mode&1)!==0,a){case"dialog":Gt("cancel",d),Gt("close",d);break;case"iframe":case"object":case"embed":Gt("load",d);break;case"video":case"audio":for(m=0;m<Go.length;m++)Gt(Go[m],d);break;case"source":Gt("error",d);break;case"img":case"image":case"link":Gt("error",d),Gt("load",d);break;case"details":Gt("toggle",d);break;case"input":Kt(d,_),Gt("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!_.multiple},Gt("invalid",d);break;case"textarea":oe(d,_),Gt("invalid",d)}Et(a,_),m=null;for(var R in _)if(_.hasOwnProperty(R)){var O=_[R];R==="children"?typeof O=="string"?d.textContent!==O&&(_.suppressHydrationWarning!==!0&&ja(d.textContent,O,n),m=["children",O]):typeof O=="number"&&d.textContent!==""+O&&(_.suppressHydrationWarning!==!0&&ja(d.textContent,O,n),m=["children",""+O]):o.hasOwnProperty(R)&&O!=null&&R==="onScroll"&&Gt("scroll",d)}switch(a){case"input":Le(d),et(d,_,!0);break;case"textarea":Le(d),we(d);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(d.onclick=Ya)}d=m,r.updateQueue=d,d!==null&&(r.flags|=4)}else{R=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ve(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=R.createElement(a,{is:d.is}):(n=R.createElement(a),a==="select"&&(R=n,d.multiple?R.multiple=!0:d.size&&(R.size=d.size))):n=R.createElementNS(n,a),n[zi]=r,n[jo]=d,Qp(n,r,!1,!1),r.stateNode=n;e:{switch(R=ht(a,d),a){case"dialog":Gt("cancel",n),Gt("close",n),m=d;break;case"iframe":case"object":case"embed":Gt("load",n),m=d;break;case"video":case"audio":for(m=0;m<Go.length;m++)Gt(Go[m],n);m=d;break;case"source":Gt("error",n),m=d;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),m=d;break;case"details":Gt("toggle",n),m=d;break;case"input":Kt(n,d),m=Y(n,d),Gt("invalid",n);break;case"option":m=d;break;case"select":n._wrapperState={wasMultiple:!!d.multiple},m=J({},d,{value:void 0}),Gt("invalid",n);break;case"textarea":oe(n,d),m=L(n,d),Gt("invalid",n);break;default:m=d}Et(a,m),O=m;for(_ in O)if(O.hasOwnProperty(_)){var G=O[_];_==="style"?at(n,G):_==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Be(n,G)):_==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&wt(n,G):typeof G=="number"&&wt(n,""+G):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?G!=null&&_==="onScroll"&&Gt("scroll",n):G!=null&&A(n,_,G,R))}switch(a){case"input":Le(n),et(n,d,!1);break;case"textarea":Le(n),we(n);break;case"option":d.value!=null&&n.setAttribute("value",""+te(d.value));break;case"select":n.multiple=!!d.multiple,_=d.value,_!=null?N(n,!!d.multiple,_,!1):d.defaultValue!=null&&N(n,!!d.multiple,d.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=Ya)}switch(a){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return bn(r),null;case 6:if(n&&r.stateNode!=null)em(n,r,n.memoizedProps,d);else{if(typeof d!="string"&&r.stateNode===null)throw Error(t(166));if(a=ss(Ko.current),ss(Fi.current),el(r)){if(d=r.stateNode,a=r.memoizedProps,d[zi]=r,(_=d.nodeValue!==a)&&(n=ti,n!==null))switch(n.tag){case 3:ja(d.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ja(d.nodeValue,a,(n.mode&1)!==0)}_&&(r.flags|=4)}else d=(a.nodeType===9?a:a.ownerDocument).createTextNode(d),d[zi]=r,r.stateNode=d}return bn(r),null;case 13:if(Wt(qt),d=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Xt&&ni!==null&&(r.mode&1)!==0&&(r.flags&128)===0)ip(),Hs(),r.flags|=98560,_=!1;else if(_=el(r),d!==null&&d.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=r.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[zi]=r}else Hs(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;bn(r),_=!1}else Mi!==null&&(Ju(Mi),Mi=null),_=!0;if(!_)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=a,r):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(qt.current&1)!==0?cn===0&&(cn=3):nd())),r.updateQueue!==null&&(r.flags|=4),bn(r),null);case 4:return Xs(),Vu(n,r),n===null&&Wo(r.stateNode.containerInfo),bn(r),null;case 10:return gu(r.type._context),bn(r),null;case 17:return Yn(r.type)&&$a(),bn(r),null;case 19:if(Wt(qt),_=r.memoizedState,_===null)return bn(r),null;if(d=(r.flags&128)!==0,R=_.rendering,R===null)if(d)na(_,!1);else{if(cn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(R=ol(n),R!==null){for(r.flags|=128,na(_,!1),d=R.updateQueue,d!==null&&(r.updateQueue=d,r.flags|=4),r.subtreeFlags=0,d=a,a=r.child;a!==null;)_=a,n=d,_.flags&=14680066,R=_.alternate,R===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=R.childLanes,_.lanes=R.lanes,_.child=R.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=R.memoizedProps,_.memoizedState=R.memoizedState,_.updateQueue=R.updateQueue,_.type=R.type,n=R.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ht(qt,qt.current&1|2),r.child}n=n.sibling}_.tail!==null&&Re()>$s&&(r.flags|=128,d=!0,na(_,!1),r.lanes=4194304)}else{if(!d)if(n=ol(R),n!==null){if(r.flags|=128,d=!0,a=n.updateQueue,a!==null&&(r.updateQueue=a,r.flags|=4),na(_,!0),_.tail===null&&_.tailMode==="hidden"&&!R.alternate&&!Xt)return bn(r),null}else 2*Re()-_.renderingStartTime>$s&&a!==1073741824&&(r.flags|=128,d=!0,na(_,!1),r.lanes=4194304);_.isBackwards?(R.sibling=r.child,r.child=R):(a=_.last,a!==null?a.sibling=R:r.child=R,_.last=R)}return _.tail!==null?(r=_.tail,_.rendering=r,_.tail=r.sibling,_.renderingStartTime=Re(),r.sibling=null,a=qt.current,Ht(qt,d?a&1|2:a&1),r):(bn(r),null);case 22:case 23:return td(),d=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(r.flags|=8192),d&&(r.mode&1)!==0?(ii&1073741824)!==0&&(bn(r),r.subtreeFlags&6&&(r.flags|=8192)):bn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Gv(n,r){switch(uu(r),r.tag){case 1:return Yn(r.type)&&$a(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Xs(),Wt(jn),Wt(An),wu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Su(r),null;case 13:if(Wt(qt),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Hs()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Wt(qt),null;case 4:return Xs(),null;case 10:return gu(r.type._context),null;case 22:case 23:return td(),null;case 24:return null;default:return null}}var ml=!1,Pn=!1,Wv=typeof WeakSet=="function"?WeakSet:Set,He=null;function Ys(n,r){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(d){Qt(n,r,d)}else a.current=null}function Gu(n,r,a){try{a()}catch(d){Qt(n,r,d)}}var tm=!1;function Xv(n,r){if(tu=Na,n=Df(),Yc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var d=a.getSelection&&a.getSelection();if(d&&d.rangeCount!==0){a=d.anchorNode;var m=d.anchorOffset,_=d.focusNode;d=d.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var R=0,O=-1,G=-1,ce=0,Ee=0,Ce=n,Me=null;t:for(;;){for(var Oe;Ce!==a||m!==0&&Ce.nodeType!==3||(O=R+m),Ce!==_||d!==0&&Ce.nodeType!==3||(G=R+d),Ce.nodeType===3&&(R+=Ce.nodeValue.length),(Oe=Ce.firstChild)!==null;)Me=Ce,Ce=Oe;for(;;){if(Ce===n)break t;if(Me===a&&++ce===m&&(O=R),Me===_&&++Ee===d&&(G=R),(Oe=Ce.nextSibling)!==null)break;Ce=Me,Me=Ce.parentNode}Ce=Oe}a=O===-1||G===-1?null:{start:O,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(nu={focusedElem:n,selectionRange:a},Na=!1,He=r;He!==null;)if(r=He,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,He=n;else for(;He!==null;){r=He;try{var We=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(We!==null){var je=We.memoizedProps,en=We.memoizedState,ee=r.stateNode,X=ee.getSnapshotBeforeUpdate(r.elementType===r.type?je:wi(r.type,je),en);ee.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var re=r.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){Qt(r,r.return,be)}if(n=r.sibling,n!==null){n.return=r.return,He=n;break}He=r.return}return We=tm,tm=!1,We}function ia(n,r,a){var d=r.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var m=d=d.next;do{if((m.tag&n)===n){var _=m.destroy;m.destroy=void 0,_!==void 0&&Gu(r,a,_)}m=m.next}while(m!==d)}}function gl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&n)===n){var d=a.create;a.destroy=d()}a=a.next}while(a!==r)}}function Wu(n){var r=n.ref;if(r!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof r=="function"?r(n):r.current=n}}function nm(n){var r=n.alternate;r!==null&&(n.alternate=null,nm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[zi],delete r[jo],delete r[ou],delete r[Av],delete r[Rv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function im(n){return n.tag===5||n.tag===3||n.tag===4}function rm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||im(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Xu(n,r,a){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?a.nodeType===8?a.parentNode.insertBefore(n,r):a.insertBefore(n,r):(a.nodeType===8?(r=a.parentNode,r.insertBefore(n,a)):(r=a,r.appendChild(n)),a=a._reactRootContainer,a!=null||r.onclick!==null||(r.onclick=Ya));else if(d!==4&&(n=n.child,n!==null))for(Xu(n,r,a),n=n.sibling;n!==null;)Xu(n,r,a),n=n.sibling}function ju(n,r,a){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?a.insertBefore(n,r):a.appendChild(n);else if(d!==4&&(n=n.child,n!==null))for(ju(n,r,a),n=n.sibling;n!==null;)ju(n,r,a),n=n.sibling}var yn=null,Ei=!1;function Lr(n,r,a){for(a=a.child;a!==null;)sm(n,r,a),a=a.sibling}function sm(n,r,a){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:Pn||Ys(a,r);case 6:var d=yn,m=Ei;yn=null,Lr(n,r,a),yn=d,Ei=m,yn!==null&&(Ei?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(Ei?(n=yn,a=a.stateNode,n.nodeType===8?su(n.parentNode,a):n.nodeType===1&&su(n,a),No(n)):su(yn,a.stateNode));break;case 4:d=yn,m=Ei,yn=a.stateNode.containerInfo,Ei=!0,Lr(n,r,a),yn=d,Ei=m;break;case 0:case 11:case 14:case 15:if(!Pn&&(d=a.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){m=d=d.next;do{var _=m,R=_.destroy;_=_.tag,R!==void 0&&((_&2)!==0||(_&4)!==0)&&Gu(a,r,R),m=m.next}while(m!==d)}Lr(n,r,a);break;case 1:if(!Pn&&(Ys(a,r),d=a.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=a.memoizedProps,d.state=a.memoizedState,d.componentWillUnmount()}catch(O){Qt(a,r,O)}Lr(n,r,a);break;case 21:Lr(n,r,a);break;case 22:a.mode&1?(Pn=(d=Pn)||a.memoizedState!==null,Lr(n,r,a),Pn=d):Lr(n,r,a);break;default:Lr(n,r,a)}}function om(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Wv),r.forEach(function(d){var m=ex.bind(null,n,d);a.has(d)||(a.add(d),d.then(m,m))})}}function Ti(n,r){var a=r.deletions;if(a!==null)for(var d=0;d<a.length;d++){var m=a[d];try{var _=n,R=r,O=R;e:for(;O!==null;){switch(O.tag){case 5:yn=O.stateNode,Ei=!1;break e;case 3:yn=O.stateNode.containerInfo,Ei=!0;break e;case 4:yn=O.stateNode.containerInfo,Ei=!0;break e}O=O.return}if(yn===null)throw Error(t(160));sm(_,R,m),yn=null,Ei=!1;var G=m.alternate;G!==null&&(G.return=null),m.return=null}catch(ce){Qt(m,r,ce)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)am(r,n),r=r.sibling}function am(n,r){var a=n.alternate,d=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ti(r,n),Bi(n),d&4){try{ia(3,n,n.return),gl(3,n)}catch(je){Qt(n,n.return,je)}try{ia(5,n,n.return)}catch(je){Qt(n,n.return,je)}}break;case 1:Ti(r,n),Bi(n),d&512&&a!==null&&Ys(a,a.return);break;case 5:if(Ti(r,n),Bi(n),d&512&&a!==null&&Ys(a,a.return),n.flags&32){var m=n.stateNode;try{wt(m,"")}catch(je){Qt(n,n.return,je)}}if(d&4&&(m=n.stateNode,m!=null)){var _=n.memoizedProps,R=a!==null?a.memoizedProps:_,O=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{O==="input"&&_.type==="radio"&&_.name!=null&&xt(m,_),ht(O,R);var ce=ht(O,_);for(R=0;R<G.length;R+=2){var Ee=G[R],Ce=G[R+1];Ee==="style"?at(m,Ce):Ee==="dangerouslySetInnerHTML"?Be(m,Ce):Ee==="children"?wt(m,Ce):A(m,Ee,Ce,ce)}switch(O){case"input":pt(m,_);break;case"textarea":Se(m,_);break;case"select":var Me=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!_.multiple;var Oe=_.value;Oe!=null?N(m,!!_.multiple,Oe,!1):Me!==!!_.multiple&&(_.defaultValue!=null?N(m,!!_.multiple,_.defaultValue,!0):N(m,!!_.multiple,_.multiple?[]:"",!1))}m[jo]=_}catch(je){Qt(n,n.return,je)}}break;case 6:if(Ti(r,n),Bi(n),d&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,_=n.memoizedProps;try{m.nodeValue=_}catch(je){Qt(n,n.return,je)}}break;case 3:if(Ti(r,n),Bi(n),d&4&&a!==null&&a.memoizedState.isDehydrated)try{No(r.containerInfo)}catch(je){Qt(n,n.return,je)}break;case 4:Ti(r,n),Bi(n);break;case 13:Ti(r,n),Bi(n),m=n.child,m.flags&8192&&(_=m.memoizedState!==null,m.stateNode.isHidden=_,!_||m.alternate!==null&&m.alternate.memoizedState!==null||($u=Re())),d&4&&om(n);break;case 22:if(Ee=a!==null&&a.memoizedState!==null,n.mode&1?(Pn=(ce=Pn)||Ee,Ti(r,n),Pn=ce):Ti(r,n),Bi(n),d&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Ee&&(n.mode&1)!==0)for(He=n,Ee=n.child;Ee!==null;){for(Ce=He=Ee;He!==null;){switch(Me=He,Oe=Me.child,Me.tag){case 0:case 11:case 14:case 15:ia(4,Me,Me.return);break;case 1:Ys(Me,Me.return);var We=Me.stateNode;if(typeof We.componentWillUnmount=="function"){d=Me,a=Me.return;try{r=d,We.props=r.memoizedProps,We.state=r.memoizedState,We.componentWillUnmount()}catch(je){Qt(d,a,je)}}break;case 5:Ys(Me,Me.return);break;case 22:if(Me.memoizedState!==null){um(Ce);continue}}Oe!==null?(Oe.return=Me,He=Oe):um(Ce)}Ee=Ee.sibling}e:for(Ee=null,Ce=n;;){if(Ce.tag===5){if(Ee===null){Ee=Ce;try{m=Ce.stateNode,ce?(_=m.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(O=Ce.stateNode,G=Ce.memoizedProps.style,R=G!=null&&G.hasOwnProperty("display")?G.display:null,O.style.display=rt("display",R))}catch(je){Qt(n,n.return,je)}}}else if(Ce.tag===6){if(Ee===null)try{Ce.stateNode.nodeValue=ce?"":Ce.memoizedProps}catch(je){Qt(n,n.return,je)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===n)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===n)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===n)break e;Ee===Ce&&(Ee=null),Ce=Ce.return}Ee===Ce&&(Ee=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:Ti(r,n),Bi(n),d&4&&om(n);break;case 21:break;default:Ti(r,n),Bi(n)}}function Bi(n){var r=n.flags;if(r&2){try{e:{for(var a=n.return;a!==null;){if(im(a)){var d=a;break e}a=a.return}throw Error(t(160))}switch(d.tag){case 5:var m=d.stateNode;d.flags&32&&(wt(m,""),d.flags&=-33);var _=rm(n);ju(n,_,m);break;case 3:case 4:var R=d.stateNode.containerInfo,O=rm(n);Xu(n,O,R);break;default:throw Error(t(161))}}catch(G){Qt(n,n.return,G)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function jv(n,r,a){He=n,lm(n)}function lm(n,r,a){for(var d=(n.mode&1)!==0;He!==null;){var m=He,_=m.child;if(m.tag===22&&d){var R=m.memoizedState!==null||ml;if(!R){var O=m.alternate,G=O!==null&&O.memoizedState!==null||Pn;O=ml;var ce=Pn;if(ml=R,(Pn=G)&&!ce)for(He=m;He!==null;)R=He,G=R.child,R.tag===22&&R.memoizedState!==null?dm(m):G!==null?(G.return=R,He=G):dm(m);for(;_!==null;)He=_,lm(_),_=_.sibling;He=m,ml=O,Pn=ce}cm(n)}else(m.subtreeFlags&8772)!==0&&_!==null?(_.return=m,He=_):cm(n)}}function cm(n){for(;He!==null;){var r=He;if((r.flags&8772)!==0){var a=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Pn||gl(5,r);break;case 1:var d=r.stateNode;if(r.flags&4&&!Pn)if(a===null)d.componentDidMount();else{var m=r.elementType===r.type?a.memoizedProps:wi(r.type,a.memoizedProps);d.componentDidUpdate(m,a.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var _=r.updateQueue;_!==null&&up(r,_,d);break;case 3:var R=r.updateQueue;if(R!==null){if(a=null,r.child!==null)switch(r.child.tag){case 5:a=r.child.stateNode;break;case 1:a=r.child.stateNode}up(r,R,a)}break;case 5:var O=r.stateNode;if(a===null&&r.flags&4){a=O;var G=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var ce=r.alternate;if(ce!==null){var Ee=ce.memoizedState;if(Ee!==null){var Ce=Ee.dehydrated;Ce!==null&&No(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Pn||r.flags&512&&Wu(r)}catch(Me){Qt(r,r.return,Me)}}if(r===n){He=null;break}if(a=r.sibling,a!==null){a.return=r.return,He=a;break}He=r.return}}function um(n){for(;He!==null;){var r=He;if(r===n){He=null;break}var a=r.sibling;if(a!==null){a.return=r.return,He=a;break}He=r.return}}function dm(n){for(;He!==null;){var r=He;try{switch(r.tag){case 0:case 11:case 15:var a=r.return;try{gl(4,r)}catch(G){Qt(r,a,G)}break;case 1:var d=r.stateNode;if(typeof d.componentDidMount=="function"){var m=r.return;try{d.componentDidMount()}catch(G){Qt(r,m,G)}}var _=r.return;try{Wu(r)}catch(G){Qt(r,_,G)}break;case 5:var R=r.return;try{Wu(r)}catch(G){Qt(r,R,G)}}}catch(G){Qt(r,r.return,G)}if(r===n){He=null;break}var O=r.sibling;if(O!==null){O.return=r.return,He=O;break}He=r.return}}var Yv=Math.ceil,vl=E.ReactCurrentDispatcher,Yu=E.ReactCurrentOwner,pi=E.ReactCurrentBatchConfig,It=0,mn=null,nn=null,Sn=0,ii=0,qs=Ar(0),cn=0,ra=null,as=0,xl=0,qu=0,sa=null,$n=null,$u=0,$s=1/0,rr=null,_l=!1,Zu=null,Dr=null,yl=!1,kr=null,Sl=0,oa=0,Ku=null,Ml=-1,wl=0;function On(){return(It&6)!==0?Re():Ml!==-1?Ml:Ml=Re()}function Nr(n){return(n.mode&1)===0?1:(It&2)!==0&&Sn!==0?Sn&-Sn:Pv.transition!==null?(wl===0&&(wl=zn()),wl):(n=zt,n!==0||(n=window.event,n=n===void 0?16:ff(n.type)),n)}function Ci(n,r,a,d){if(50<oa)throw oa=0,Ku=null,Error(t(185));Xn(n,a,d),((It&2)===0||n!==mn)&&(n===mn&&((It&2)===0&&(xl|=a),cn===4&&Ur(n,Sn)),Zn(n,d),a===1&&It===0&&(r.mode&1)===0&&($s=Re()+500,Ka&&br()))}function Zn(n,r){var a=n.callbackNode;li(n,r);var d=Ui(n,n===mn?Sn:0);if(d===0)a!==null&&fe(a),n.callbackNode=null,n.callbackPriority=0;else if(r=d&-d,n.callbackPriority!==r){if(a!=null&&fe(a),r===1)n.tag===0?bv(fm.bind(null,n)):Qf(fm.bind(null,n)),Tv(function(){(It&6)===0&&br()}),a=null;else{switch(sf(d)){case 1:a=Xe;break;case 4:a=lt;break;case 16:a=dt;break;case 536870912:a=bt;break;default:a=dt}a=Sm(a,hm.bind(null,n))}n.callbackPriority=r,n.callbackNode=a}}function hm(n,r){if(Ml=-1,wl=0,(It&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Zs()&&n.callbackNode!==a)return null;var d=Ui(n,n===mn?Sn:0);if(d===0)return null;if((d&30)!==0||(d&n.expiredLanes)!==0||r)r=El(n,d);else{r=d;var m=It;It|=2;var _=mm();(mn!==n||Sn!==r)&&(rr=null,$s=Re()+500,cs(n,r));do try{Zv();break}catch(O){pm(n,O)}while(!0);mu(),vl.current=_,It=m,nn!==null?r=0:(mn=null,Sn=0,r=cn)}if(r!==0){if(r===2&&(m=Zi(n),m!==0&&(d=m,r=Qu(n,m))),r===1)throw a=ra,cs(n,0),Ur(n,d),Zn(n,Re()),a;if(r===6)Ur(n,d);else{if(m=n.current.alternate,(d&30)===0&&!qv(m)&&(r=El(n,d),r===2&&(_=Zi(n),_!==0&&(d=_,r=Qu(n,_))),r===1))throw a=ra,cs(n,0),Ur(n,d),Zn(n,Re()),a;switch(n.finishedWork=m,n.finishedLanes=d,r){case 0:case 1:throw Error(t(345));case 2:us(n,$n,rr);break;case 3:if(Ur(n,d),(d&130023424)===d&&(r=$u+500-Re(),10<r)){if(Ui(n,0)!==0)break;if(m=n.suspendedLanes,(m&d)!==d){On(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=ru(us.bind(null,n,$n,rr),r);break}us(n,$n,rr);break;case 4:if(Ur(n,d),(d&4194240)===d)break;for(r=n.eventTimes,m=-1;0<d;){var R=31-mt(d);_=1<<R,R=r[R],R>m&&(m=R),d&=~_}if(d=m,d=Re()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*Yv(d/1960))-d,10<d){n.timeoutHandle=ru(us.bind(null,n,$n,rr),d);break}us(n,$n,rr);break;case 5:us(n,$n,rr);break;default:throw Error(t(329))}}}return Zn(n,Re()),n.callbackNode===a?hm.bind(null,n):null}function Qu(n,r){var a=sa;return n.current.memoizedState.isDehydrated&&(cs(n,r).flags|=256),n=El(n,r),n!==2&&(r=$n,$n=a,r!==null&&Ju(r)),n}function Ju(n){$n===null?$n=n:$n.push.apply($n,n)}function qv(n){for(var r=n;;){if(r.flags&16384){var a=r.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var d=0;d<a.length;d++){var m=a[d],_=m.getSnapshot;m=m.value;try{if(!Si(_(),m))return!1}catch{return!1}}}if(a=r.child,r.subtreeFlags&16384&&a!==null)a.return=r,r=a;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Ur(n,r){for(r&=~qu,r&=~xl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var a=31-mt(r),d=1<<a;n[a]=-1,r&=~d}}function fm(n){if((It&6)!==0)throw Error(t(327));Zs();var r=Ui(n,0);if((r&1)===0)return Zn(n,Re()),null;var a=El(n,r);if(n.tag!==0&&a===2){var d=Zi(n);d!==0&&(r=d,a=Qu(n,d))}if(a===1)throw a=ra,cs(n,0),Ur(n,r),Zn(n,Re()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,us(n,$n,rr),Zn(n,Re()),null}function ed(n,r){var a=It;It|=1;try{return n(r)}finally{It=a,It===0&&($s=Re()+500,Ka&&br())}}function ls(n){kr!==null&&kr.tag===0&&(It&6)===0&&Zs();var r=It;It|=1;var a=pi.transition,d=zt;try{if(pi.transition=null,zt=1,n)return n()}finally{zt=d,pi.transition=a,It=r,(It&6)===0&&br()}}function td(){ii=qs.current,Wt(qs)}function cs(n,r){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Ev(a)),nn!==null)for(a=nn.return;a!==null;){var d=a;switch(uu(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&$a();break;case 3:Xs(),Wt(jn),Wt(An),wu();break;case 5:Su(d);break;case 4:Xs();break;case 13:Wt(qt);break;case 19:Wt(qt);break;case 10:gu(d.type._context);break;case 22:case 23:td()}a=a.return}if(mn=n,nn=n=zr(n.current,null),Sn=ii=r,cn=0,ra=null,qu=xl=as=0,$n=sa=null,rs!==null){for(r=0;r<rs.length;r++)if(a=rs[r],d=a.interleaved,d!==null){a.interleaved=null;var m=d.next,_=a.pending;if(_!==null){var R=_.next;_.next=m,d.next=R}a.pending=d}rs=null}return n}function pm(n,r){do{var a=nn;try{if(mu(),al.current=dl,ll){for(var d=$t.memoizedState;d!==null;){var m=d.queue;m!==null&&(m.pending=null),d=d.next}ll=!1}if(os=0,pn=ln=$t=null,Qo=!1,Jo=0,Yu.current=null,a===null||a.return===null){cn=1,ra=r,nn=null;break}e:{var _=n,R=a.return,O=a,G=r;if(r=Sn,O.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ce=G,Ee=O,Ce=Ee.tag;if((Ee.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var Me=Ee.alternate;Me?(Ee.updateQueue=Me.updateQueue,Ee.memoizedState=Me.memoizedState,Ee.lanes=Me.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var Oe=Op(R);if(Oe!==null){Oe.flags&=-257,Bp(Oe,R,O,_,r),Oe.mode&1&&Fp(_,ce,r),r=Oe,G=ce;var We=r.updateQueue;if(We===null){var je=new Set;je.add(G),r.updateQueue=je}else We.add(G);break e}else{if((r&1)===0){Fp(_,ce,r),nd();break e}G=Error(t(426))}}else if(Xt&&O.mode&1){var en=Op(R);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),Bp(en,R,O,_,r),fu(js(G,O));break e}}_=G=js(G,O),cn!==4&&(cn=2),sa===null?sa=[_]:sa.push(_),_=R;do{switch(_.tag){case 3:_.flags|=65536,r&=-r,_.lanes|=r;var ee=Up(_,G,r);cp(_,ee);break e;case 1:O=G;var X=_.type,re=_.stateNode;if((_.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(Dr===null||!Dr.has(re)))){_.flags|=65536,r&=-r,_.lanes|=r;var be=zp(_,O,r);cp(_,be);break e}}_=_.return}while(_!==null)}vm(a)}catch(Ze){r=Ze,nn===a&&a!==null&&(nn=a=a.return);continue}break}while(!0)}function mm(){var n=vl.current;return vl.current=dl,n===null?dl:n}function nd(){(cn===0||cn===3||cn===2)&&(cn=4),mn===null||(as&268435455)===0&&(xl&268435455)===0||Ur(mn,Sn)}function El(n,r){var a=It;It|=2;var d=mm();(mn!==n||Sn!==r)&&(rr=null,cs(n,r));do try{$v();break}catch(m){pm(n,m)}while(!0);if(mu(),It=a,vl.current=d,nn!==null)throw Error(t(261));return mn=null,Sn=0,cn}function $v(){for(;nn!==null;)gm(nn)}function Zv(){for(;nn!==null&&!Z();)gm(nn)}function gm(n){var r=ym(n.alternate,n,ii);n.memoizedProps=n.pendingProps,r===null?vm(n):nn=r,Yu.current=null}function vm(n){var r=n;do{var a=r.alternate;if(n=r.return,(r.flags&32768)===0){if(a=Vv(a,r,ii),a!==null){nn=a;return}}else{if(a=Gv(a,r),a!==null){a.flags&=32767,nn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{cn=6,nn=null;return}}if(r=r.sibling,r!==null){nn=r;return}nn=r=n}while(r!==null);cn===0&&(cn=5)}function us(n,r,a){var d=zt,m=pi.transition;try{pi.transition=null,zt=1,Kv(n,r,a,d)}finally{pi.transition=m,zt=d}return null}function Kv(n,r,a,d){do Zs();while(kr!==null);if((It&6)!==0)throw Error(t(327));a=n.finishedWork;var m=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(La(n,_),n===mn&&(nn=mn=null,Sn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||yl||(yl=!0,Sm(dt,function(){return Zs(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=pi.transition,pi.transition=null;var R=zt;zt=1;var O=It;It|=4,Yu.current=null,Xv(n,a),am(a,n),vv(nu),Na=!!tu,nu=tu=null,n.current=a,jv(a),Pe(),It=O,zt=R,pi.transition=_}else n.current=a;if(yl&&(yl=!1,kr=n,Sl=m),_=n.pendingLanes,_===0&&(Dr=null),Tn(a.stateNode),Zn(n,Re()),r!==null)for(d=n.onRecoverableError,a=0;a<r.length;a++)m=r[a],d(m.value,{componentStack:m.stack,digest:m.digest});if(_l)throw _l=!1,n=Zu,Zu=null,n;return(Sl&1)!==0&&n.tag!==0&&Zs(),_=n.pendingLanes,(_&1)!==0?n===Ku?oa++:(oa=0,Ku=n):oa=0,br(),null}function Zs(){if(kr!==null){var n=sf(Sl),r=pi.transition,a=zt;try{if(pi.transition=null,zt=16>n?16:n,kr===null)var d=!1;else{if(n=kr,kr=null,Sl=0,(It&6)!==0)throw Error(t(331));var m=It;for(It|=4,He=n.current;He!==null;){var _=He,R=_.child;if((He.flags&16)!==0){var O=_.deletions;if(O!==null){for(var G=0;G<O.length;G++){var ce=O[G];for(He=ce;He!==null;){var Ee=He;switch(Ee.tag){case 0:case 11:case 15:ia(8,Ee,_)}var Ce=Ee.child;if(Ce!==null)Ce.return=Ee,He=Ce;else for(;He!==null;){Ee=He;var Me=Ee.sibling,Oe=Ee.return;if(nm(Ee),Ee===ce){He=null;break}if(Me!==null){Me.return=Oe,He=Me;break}He=Oe}}}var We=_.alternate;if(We!==null){var je=We.child;if(je!==null){We.child=null;do{var en=je.sibling;je.sibling=null,je=en}while(je!==null)}}He=_}}if((_.subtreeFlags&2064)!==0&&R!==null)R.return=_,He=R;else e:for(;He!==null;){if(_=He,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:ia(9,_,_.return)}var ee=_.sibling;if(ee!==null){ee.return=_.return,He=ee;break e}He=_.return}}var X=n.current;for(He=X;He!==null;){R=He;var re=R.child;if((R.subtreeFlags&2064)!==0&&re!==null)re.return=R,He=re;else e:for(R=X;He!==null;){if(O=He,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:gl(9,O)}}catch(Ze){Qt(O,O.return,Ze)}if(O===R){He=null;break e}var be=O.sibling;if(be!==null){be.return=O.return,He=be;break e}He=O.return}}if(It=m,br(),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(Nt,n)}catch{}d=!0}return d}finally{zt=a,pi.transition=r}}return!1}function xm(n,r,a){r=js(a,r),r=Up(n,r,1),n=Ir(n,r,1),r=On(),n!==null&&(Xn(n,1,r),Zn(n,r))}function Qt(n,r,a){if(n.tag===3)xm(n,n,a);else for(;r!==null;){if(r.tag===3){xm(r,n,a);break}else if(r.tag===1){var d=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Dr===null||!Dr.has(d))){n=js(a,n),n=zp(r,n,1),r=Ir(r,n,1),n=On(),r!==null&&(Xn(r,1,n),Zn(r,n));break}}r=r.return}}function Qv(n,r,a){var d=n.pingCache;d!==null&&d.delete(r),r=On(),n.pingedLanes|=n.suspendedLanes&a,mn===n&&(Sn&a)===a&&(cn===4||cn===3&&(Sn&130023424)===Sn&&500>Re()-$u?cs(n,0):qu|=a),Zn(n,r)}function _m(n,r){r===0&&((n.mode&1)===0?r=1:(r=yi,yi<<=1,(yi&130023424)===0&&(yi=4194304)));var a=On();n=tr(n,r),n!==null&&(Xn(n,r,a),Zn(n,a))}function Jv(n){var r=n.memoizedState,a=0;r!==null&&(a=r.retryLane),_m(n,a)}function ex(n,r){var a=0;switch(n.tag){case 13:var d=n.stateNode,m=n.memoizedState;m!==null&&(a=m.retryLane);break;case 19:d=n.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(r),_m(n,a)}var ym;ym=function(n,r,a){if(n!==null)if(n.memoizedProps!==r.pendingProps||jn.current)qn=!0;else{if((n.lanes&a)===0&&(r.flags&128)===0)return qn=!1,Hv(n,r,a);qn=(n.flags&131072)!==0}else qn=!1,Xt&&(r.flags&1048576)!==0&&Jf(r,Ja,r.index);switch(r.lanes=0,r.tag){case 2:var d=r.type;pl(n,r),n=r.pendingProps;var m=Fs(r,An.current);Ws(r,a),m=Cu(null,r,d,n,m,a);var _=Au();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Yn(d)?(_=!0,Za(r)):_=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,_u(r),m.updater=hl,r.stateNode=m,m._reactInternals=r,Du(r,d,n,a),r=zu(null,r,d,!0,_,a)):(r.tag=0,Xt&&_&&cu(r),Fn(null,r,m,a),r=r.child),r;case 16:d=r.elementType;e:{switch(pl(n,r),n=r.pendingProps,m=d._init,d=m(d._payload),r.type=d,m=r.tag=nx(d),n=wi(d,n),m){case 0:r=Uu(null,r,d,n,a);break e;case 1:r=jp(null,r,d,n,a);break e;case 11:r=Hp(null,r,d,n,a);break e;case 14:r=Vp(null,r,d,wi(d.type,n),a);break e}throw Error(t(306,d,""))}return r;case 0:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:wi(d,m),Uu(n,r,d,m,a);case 1:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:wi(d,m),jp(n,r,d,m,a);case 3:e:{if(Yp(r),n===null)throw Error(t(387));d=r.pendingProps,_=r.memoizedState,m=_.element,lp(n,r),sl(r,d,null,a);var R=r.memoizedState;if(d=R.element,_.isDehydrated)if(_={element:d,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},r.updateQueue.baseState=_,r.memoizedState=_,r.flags&256){m=js(Error(t(423)),r),r=qp(n,r,d,a,m);break e}else if(d!==m){m=js(Error(t(424)),r),r=qp(n,r,d,a,m);break e}else for(ni=Cr(r.stateNode.containerInfo.firstChild),ti=r,Xt=!0,Mi=null,a=op(r,null,d,a),r.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Hs(),d===m){r=ir(n,r,a);break e}Fn(n,r,d,a)}r=r.child}return r;case 5:return dp(r),n===null&&hu(r),d=r.type,m=r.pendingProps,_=n!==null?n.memoizedProps:null,R=m.children,iu(d,m)?R=null:_!==null&&iu(d,_)&&(r.flags|=32),Xp(n,r),Fn(n,r,R,a),r.child;case 6:return n===null&&hu(r),null;case 13:return $p(n,r,a);case 4:return yu(r,r.stateNode.containerInfo),d=r.pendingProps,n===null?r.child=Vs(r,null,d,a):Fn(n,r,d,a),r.child;case 11:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:wi(d,m),Hp(n,r,d,m,a);case 7:return Fn(n,r,r.pendingProps,a),r.child;case 8:return Fn(n,r,r.pendingProps.children,a),r.child;case 12:return Fn(n,r,r.pendingProps.children,a),r.child;case 10:e:{if(d=r.type._context,m=r.pendingProps,_=r.memoizedProps,R=m.value,Ht(nl,d._currentValue),d._currentValue=R,_!==null)if(Si(_.value,R)){if(_.children===m.children&&!jn.current){r=ir(n,r,a);break e}}else for(_=r.child,_!==null&&(_.return=r);_!==null;){var O=_.dependencies;if(O!==null){R=_.child;for(var G=O.firstContext;G!==null;){if(G.context===d){if(_.tag===1){G=nr(-1,a&-a),G.tag=2;var ce=_.updateQueue;if(ce!==null){ce=ce.shared;var Ee=ce.pending;Ee===null?G.next=G:(G.next=Ee.next,Ee.next=G),ce.pending=G}}_.lanes|=a,G=_.alternate,G!==null&&(G.lanes|=a),vu(_.return,a,r),O.lanes|=a;break}G=G.next}}else if(_.tag===10)R=_.type===r.type?null:_.child;else if(_.tag===18){if(R=_.return,R===null)throw Error(t(341));R.lanes|=a,O=R.alternate,O!==null&&(O.lanes|=a),vu(R,a,r),R=_.sibling}else R=_.child;if(R!==null)R.return=_;else for(R=_;R!==null;){if(R===r){R=null;break}if(_=R.sibling,_!==null){_.return=R.return,R=_;break}R=R.return}_=R}Fn(n,r,m.children,a),r=r.child}return r;case 9:return m=r.type,d=r.pendingProps.children,Ws(r,a),m=hi(m),d=d(m),r.flags|=1,Fn(n,r,d,a),r.child;case 14:return d=r.type,m=wi(d,r.pendingProps),m=wi(d.type,m),Vp(n,r,d,m,a);case 15:return Gp(n,r,r.type,r.pendingProps,a);case 17:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:wi(d,m),pl(n,r),r.tag=1,Yn(d)?(n=!0,Za(r)):n=!1,Ws(r,a),kp(r,d,m),Du(r,d,m,a),zu(null,r,d,!0,n,a);case 19:return Kp(n,r,a);case 22:return Wp(n,r,a)}throw Error(t(156,r.tag))};function Sm(n,r){return de(n,r)}function tx(n,r,a,d){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(n,r,a,d){return new tx(n,r,a,d)}function id(n){return n=n.prototype,!(!n||!n.isReactComponent)}function nx(n){if(typeof n=="function")return id(n)?1:0;if(n!=null){if(n=n.$$typeof,n===W)return 11;if(n===ue)return 14}return 2}function zr(n,r){var a=n.alternate;return a===null?(a=mi(n.tag,r,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=r,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,r=n.dependencies,a.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Tl(n,r,a,d,m,_){var R=2;if(d=n,typeof n=="function")id(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case P:return ds(a.children,m,_,r);case k:R=8,m|=8;break;case b:return n=mi(12,a,r,m|2),n.elementType=b,n.lanes=_,n;case H:return n=mi(13,a,r,m),n.elementType=H,n.lanes=_,n;case ie:return n=mi(19,a,r,m),n.elementType=ie,n.lanes=_,n;case he:return Cl(a,m,_,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:R=10;break e;case F:R=9;break e;case W:R=11;break e;case ue:R=14;break e;case se:R=16,d=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=mi(R,a,r,m),r.elementType=n,r.type=d,r.lanes=_,r}function ds(n,r,a,d){return n=mi(7,n,d,r),n.lanes=a,n}function Cl(n,r,a,d){return n=mi(22,n,d,r),n.elementType=he,n.lanes=a,n.stateNode={isHidden:!1},n}function rd(n,r,a){return n=mi(6,n,null,r),n.lanes=a,n}function sd(n,r,a){return r=mi(4,n.children!==null?n.children:[],n.key,r),r.lanes=a,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function ix(n,r,a,d,m){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ci(0),this.expirationTimes=ci(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ci(0),this.identifierPrefix=d,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function od(n,r,a,d,m,_,R,O,G){return n=new ix(n,r,a,O,G),r===1?(r=1,_===!0&&(r|=8)):r=0,_=mi(3,null,null,r),n.current=_,_.stateNode=n,_.memoizedState={element:d,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},_u(_),n}function rx(n,r,a){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:d==null?null:""+d,children:n,containerInfo:r,implementation:a}}function Mm(n){if(!n)return Rr;n=n._reactInternals;e:{if(Ni(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Yn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Yn(a))return Zf(n,a,r)}return r}function wm(n,r,a,d,m,_,R,O,G){return n=od(a,d,!0,n,m,_,R,O,G),n.context=Mm(null),a=n.current,d=On(),m=Nr(a),_=nr(d,m),_.callback=r??null,Ir(a,_,m),n.current.lanes=m,Xn(n,m,d),Zn(n,d),n}function Al(n,r,a,d){var m=r.current,_=On(),R=Nr(m);return a=Mm(a),r.context===null?r.context=a:r.pendingContext=a,r=nr(_,R),r.payload={element:n},d=d===void 0?null:d,d!==null&&(r.callback=d),n=Ir(m,r,R),n!==null&&(Ci(n,m,R,_),rl(n,m,R)),R}function Rl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Em(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<r?a:r}}function ad(n,r){Em(n,r),(n=n.alternate)&&Em(n,r)}function sx(){return null}var Tm=typeof reportError=="function"?reportError:function(n){console.error(n)};function ld(n){this._internalRoot=n}bl.prototype.render=ld.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Al(n,r,null,null)},bl.prototype.unmount=ld.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;ls(function(){Al(null,n,null,null)}),r[Ki]=null}};function bl(n){this._internalRoot=n}bl.prototype.unstable_scheduleHydration=function(n){if(n){var r=lf();n={blockedOn:null,target:n,priority:r};for(var a=0;a<wr.length&&r!==0&&r<wr[a].priority;a++);wr.splice(a,0,n),a===0&&df(n)}};function cd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Pl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Cm(){}function ox(n,r,a,d,m){if(m){if(typeof d=="function"){var _=d;d=function(){var ce=Rl(R);_.call(ce)}}var R=wm(r,d,n,0,null,!1,!1,"",Cm);return n._reactRootContainer=R,n[Ki]=R.current,Wo(n.nodeType===8?n.parentNode:n),ls(),R}for(;m=n.lastChild;)n.removeChild(m);if(typeof d=="function"){var O=d;d=function(){var ce=Rl(G);O.call(ce)}}var G=od(n,0,!1,null,null,!1,!1,"",Cm);return n._reactRootContainer=G,n[Ki]=G.current,Wo(n.nodeType===8?n.parentNode:n),ls(function(){Al(r,G,a,d)}),G}function Il(n,r,a,d,m){var _=a._reactRootContainer;if(_){var R=_;if(typeof m=="function"){var O=m;m=function(){var G=Rl(R);O.call(G)}}Al(r,R,n,m)}else R=ox(a,r,n,m,d);return Rl(R)}of=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var a=an(r.pendingLanes);a!==0&&(Dc(r,a|1),Zn(r,Re()),(It&6)===0&&($s=Re()+500,br()))}break;case 13:ls(function(){var d=tr(n,1);if(d!==null){var m=On();Ci(d,n,1,m)}}),ad(n,1)}},kc=function(n){if(n.tag===13){var r=tr(n,134217728);if(r!==null){var a=On();Ci(r,n,134217728,a)}ad(n,134217728)}},af=function(n){if(n.tag===13){var r=Nr(n),a=tr(n,r);if(a!==null){var d=On();Ci(a,n,r,d)}ad(n,r)}},lf=function(){return zt},cf=function(n,r){var a=zt;try{return zt=n,r()}finally{zt=a}},ke=function(n,r,a){switch(r){case"input":if(pt(n,a),r=a.name,a.type==="radio"&&r!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<a.length;r++){var d=a[r];if(d!==n&&d.form===n.form){var m=qa(d);if(!m)throw Error(t(90));Je(d),pt(d,m)}}}break;case"textarea":Se(n,a);break;case"select":r=a.value,r!=null&&N(n,!!a.multiple,r,!1)}},Vt=ed,on=ls;var ax={usingClientEntryPoint:!1,Events:[Yo,Us,qa,ze,ft,ed]},aa={findFiberByHostInstance:es,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lx={bundleType:aa.bundleType,version:aa.version,rendererPackageName:aa.rendererPackageName,rendererConfig:aa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:E.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=D(n),n===null?null:n.stateNode},findFiberByHostInstance:aa.findFiberByHostInstance||sx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ll=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ll.isDisabled&&Ll.supportsFiber)try{Nt=Ll.inject(lx),At=Ll}catch{}}return Kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ax,Kn.createPortal=function(n,r){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!cd(r))throw Error(t(200));return rx(n,r,null,a)},Kn.createRoot=function(n,r){if(!cd(n))throw Error(t(299));var a=!1,d="",m=Tm;return r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(d=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=od(n,1,!1,null,null,a,!1,d,m),n[Ki]=r.current,Wo(n.nodeType===8?n.parentNode:n),new ld(r)},Kn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=D(r),n=n===null?null:n.stateNode,n},Kn.flushSync=function(n){return ls(n)},Kn.hydrate=function(n,r,a){if(!Pl(r))throw Error(t(200));return Il(null,n,r,!0,a)},Kn.hydrateRoot=function(n,r,a){if(!cd(n))throw Error(t(405));var d=a!=null&&a.hydratedSources||null,m=!1,_="",R=Tm;if(a!=null&&(a.unstable_strictMode===!0&&(m=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(R=a.onRecoverableError)),r=wm(r,null,n,1,a??null,m,!1,_,R),n[Ki]=r.current,Wo(n),d)for(n=0;n<d.length;n++)a=d[n],m=a._getVersion,m=m(a._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[a,m]:r.mutableSourceEagerHydrationData.push(a,m);return new bl(r)},Kn.render=function(n,r,a){if(!Pl(r))throw Error(t(200));return Il(null,n,r,!1,a)},Kn.unmountComponentAtNode=function(n){if(!Pl(n))throw Error(t(40));return n._reactRootContainer?(ls(function(){Il(null,null,n,!1,function(){n._reactRootContainer=null,n[Ki]=null})}),!0):!1},Kn.unstable_batchedUpdates=ed,Kn.unstable_renderSubtreeIntoContainer=function(n,r,a,d){if(!Pl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Il(n,r,a,!1,d)},Kn.version="18.3.1-next-f1338f8080-20240426",Kn}var km;function xx(){if(km)return hd.exports;km=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),hd.exports=vx(),hd.exports}var Nm;function _x(){if(Nm)return Dl;Nm=1;var i=xx();return Dl.createRoot=i.createRoot,Dl.hydrateRoot=i.hydrateRoot,Dl}var yx=_x();class Sx{constructor(){Ne(this,"ctx",null);Ne(this,"masterGain",null);Ne(this,"engineOsc",null);Ne(this,"engineGain",null);Ne(this,"sirenOsc",null);Ne(this,"sirenGain",null);Ne(this,"volume",.7);Ne(this,"sirenPhase",0)}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.volume*.65,this.masterGain.connect(this.ctx.destination),this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=55;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=220,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(t),t.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=620,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start()}catch{}}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.volume*.65,this.ctx.currentTime,.04)}updateContinuous(e,t,s,o,l){if(!this.ctx||!this.engineGain||!this.engineOsc||!this.sirenGain||!this.sirenOsc)return;const c=this.ctx.currentTime;if(l){this.engineGain.gain.setTargetAtTime(0,c,.05),this.sirenGain.gain.setTargetAtTime(0,c,.05);return}if(e){const u=48+Math.min(t,36)*3.1;this.engineOsc.frequency.setTargetAtTime(u,c,.06),this.engineGain.gain.setTargetAtTime(.08+Math.min(t/35,1)*.09,c,.06)}else this.engineGain.gain.setTargetAtTime(0,c,.08);if(s>.05){this.sirenPhase+=o*2.2;const u=610+Math.sin(this.sirenPhase)*240;this.sirenOsc.frequency.setTargetAtTime(u,c,.05),this.sirenGain.gain.setTargetAtTime(Math.min(.09,s*.085),c,.08)}else this.sirenGain.gain.setTargetAtTime(0,c,.08)}playEvents(e){if(!(!this.ctx||!this.masterGain))for(const t of e)switch(t.type){case"gunshot":this.playGunshot(t.byPlayer?.35:.16);break;case"punch":this.playThud(t.hit?.32:.12,t.hit?140:210);break;case"crash":this.playCrash(t.intensity);break;case"ped_hit":this.playThud(.28,110);break;case"horn":this.playTone(340,.24,"square",.16,420);break;case"door":this.playThud(.22,160);break;case"step":this.playThud(t.sprint?.08:.04,t.sprint?190:140);break;case"jump":this.playTone(180,.14,"sine",.1,310);break;case"pickup":this.playChime([660,880,1175],.08);break;case"checkpoint":this.playChime([523,784],.07);break;case"respray":this.playNoiseBurst(.55,1800,.22),setTimeout(()=>this.playChime([523,659,784,1046],.07),320);break;case"alarm":this.playChime([920,680,920,680],.09);break;case"mission_start":this.playChime([261,329,392,523],.1);break;case"mission_passed":this.playChime([392,523,659,784,1046],.13);break;case"mission_failed":this.playChime([311,277,233],.18);break;case"wasted":this.playTone(160,1.35,"sawtooth",.28,48);break;case"busted":this.playChime([587,440,293],.22);break}}playGunshot(e){this.playNoiseBurst(.11,1400,e),this.playTone(130,.1,"triangle",e*.8,42)}playCrash(e){const t=.14+e*.26;this.playNoiseBurst(.24,700,t),this.playThud(t,90)}playThud(e,t){this.playTone(t,.11,"sine",e,48)}playTone(e,t,s,o,l){if(!this.ctx||!this.masterGain)return;const c=this.ctx.currentTime,u=this.ctx.createOscillator(),h=this.ctx.createGain();u.type=s,u.frequency.setValueAtTime(e,c),l!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(20,l),c+t),h.gain.setValueAtTime(o,c),h.gain.exponentialRampToValueAtTime(.001,c+t),u.connect(h),h.connect(this.masterGain),u.start(c),u.stop(c+t+.02)}playNoiseBurst(e,t,s){if(!this.ctx||!this.masterGain)return;const o=this.ctx.currentTime,l=Math.floor(this.ctx.sampleRate*e),c=this.ctx.createBuffer(1,l,this.ctx.sampleRate),u=c.getChannelData(0);for(let p=0;p<l;p++)u[p]=Math.random()*2-1;const h=this.ctx.createBufferSource();h.buffer=c;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=t;const v=this.ctx.createGain();v.gain.setValueAtTime(s,o),v.gain.exponentialRampToValueAtTime(.001,o+e),h.connect(f),f.connect(v),v.connect(this.masterGain),h.start(o)}playChime(e,t){!this.ctx||!this.masterGain||e.forEach((s,o)=>{setTimeout(()=>{this.playTone(s,t*2.2,"triangle",.16)},o*t*1e3)})}dispose(){var e,t,s;try{(e=this.engineOsc)==null||e.stop(),(t=this.sirenOsc)==null||t.stop(),(s=this.ctx)==null||s.close()}catch{}this.ctx=null}}const Te={title:"Grand Theft Auto",cityName:"Palmera City",playerName:"Nico Reyes",words:{missionPassed:"MISSION PASSED",missionFailed:"MISSION FAILED",wasted:"WASTED",busted:"BUSTED",loseCops:"Lose the cops.",pressEnterVehicle:"Press F to enter a vehicle.",respray:"Respray",menuTabs:["MAP","BRIEF","STATS","SETTINGS"],reward:"Reward",time:"Time",checkpoint:"CHECKPOINT"},colors:{sand:"#ead6a6",sea:"#2f9fc2",laneYellow:"#f2c230",crosswalk:"#ece9df",sidewalk:"#cfc8bb",grass:"#6ca156",grassHill:"#789e5a",grassHillFar:"#6b8f64",parkPath:"#d7cdb8",waterFountain:"#55c6e0",buildingSand:"#e3c99b",buildingPeach:"#e8b392",buildingTerracotta:"#c97859",buildingTeal:"#6ba8a9",buildingCream:"#ede4cf",buildingPink:"#e6a5b2",buildingGlassBlue:"#5f8fb5",buildingGlassDark:"#3f6280",buildingConcrete:"#b8bcc2",warehouseGrey:"#8b9096",hudHealth:"#72cc72",hudArmour:"#5aa9e6",hudGold:"#f0c850",hudRed:"#c8262e",hudGreen:"#5ec96f",hudBlue:"#5aa9e6",hudPurple:"#b26ef0",hudRadarBg:"#1b1f26",hudRadarRoad:"#6c737d",hudRadarWater:"#2c6f91",hudRadarPark:"#3d6e43"},skyPalette:{day:{top:"#3f8fd8",horizon:"#c9e4f5",fog:"#c9e2f2",sunColor:"#fff5dd",sunIntensity:2.35,hemiSky:"#a8d4f7",hemiGround:"#b59d78",hemiIntensity:1.05,ambient:.25,nightFactor:0},golden:{top:"#3b7dc4",horizon:"#f7c589",fog:"#f0c597",sunColor:"#ffd28e",sunIntensity:2.5,hemiSky:"#9abfe8",hemiGround:"#a87d56",hemiIntensity:.92,ambient:.24,nightFactor:.08},sunset:{top:"#2e4a8a",horizon:"#f07c56",fog:"#d98468",sunColor:"#ff965a",sunIntensity:1.9,hemiSky:"#7d7fb5",hemiGround:"#754e41",hemiIntensity:.68,ambient:.22,nightFactor:.32},dusk:{top:"#18254d",horizon:"#7a516c",fog:"#493c5e",sunColor:"#b078a8",sunIntensity:.7,hemiSky:"#44507a",hemiGround:"#322d36",hemiIntensity:.5,ambient:.2,nightFactor:.72},night:{top:"#0a1026",horizon:"#1e2b4d",fog:"#192440",sunColor:"#8aa4d6",sunIntensity:.5,hemiSky:"#2e3f6e",hemiGround:"#1a1f29",hemiIntensity:.48,ambient:.22,nightFactor:1}},economy:{startMoney:1200,hospitalBill:300,bailCostBase:250},gameplay:{fixedDt:1/60,startHour:16.5,helpBoxDuration:9,maxWantedStars:5,evadeTimeBase:14,evadeFlashLead:6,healthMax:100,healthRegenCap:50,armourMax:100}},_n=8,Hn=70,So=14,vc=Hn+So,tn=.18,yt=(_n*Hn+(_n+1)*So)/2,Mn=3.5,ut=Array.from({length:_n+1},(i,e)=>-yt+So/2+e*vc),tt=Array.from({length:_n},(i,e)=>-yt+So+Hn/2+e*vc),fo={vista_hills:"Vista Hills",downtown:"Downtown",mercado:"Mercado",palm_beach:"Palm Beach",harbor:"Harbor"},Mx=["Ridgeview Rd","Hillside Ave","Cypress Blvd","Grand Ave","Palmera Pkwy","Sunset Blvd","Marina Way","Ocean Ave","Boardwalk Dr"],wx=["Harbor Quay","Dockside St","Westgate Ave","Central Ave","Parkside Blvd","Mercado St","Citrus Ave","Sunrise Dr","Eastcliff Rd"],Ex=[["vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills"],["vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","downtown","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","downtown","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","mercado","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","mercado","mercado","mercado"],["harbor","harbor","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach"],["palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach"]],Ec=[{id:"park",bx:3,bz:4,name:"Palmera Park",shortSign:"PALMERA PARK",spawnPos:{x:tt[3]+18,z:tt[4]+32},zoneCenter:{x:tt[3],z:tt[4]},zoneRadius:12},{id:"hospital",bx:4,bz:4,name:"Palmera General",shortSign:"PALMERA GENERAL",blipLetter:"H",blipColor:"#5ec96f",spawnPos:{x:tt[4],z:tt[4]+33},zoneCenter:{x:tt[4],z:tt[4]+22},zoneRadius:8},{id:"police",bx:2,bz:3,name:"PCPD Station",shortSign:"PCPD",blipLetter:"P",blipColor:"#5aa9e6",spawnPos:{x:tt[2],z:tt[3]+33},zoneCenter:{x:tt[2],z:tt[3]+22},zoneRadius:8},{id:"rico_garage",bx:5,bz:4,name:"Rico's Garage",shortSign:"RICO'S GARAGE",spawnPos:{x:tt[5],z:tt[4]+30},zoneCenter:{x:tt[5],z:tt[4]+18},zoneRadius:8.5},{id:"respray",bx:5,bz:2,name:"Respray",shortSign:"RESPRAY",blipLetter:"S",blipColor:"#f0c850",spawnPos:{x:tt[5],z:tt[2]+31},zoneCenter:{x:tt[5],z:tt[2]+18},zoneRadius:8},{id:"gas_station",bx:3,bz:6,name:"Palmera Fuel",shortSign:"FUEL STOP",spawnPos:{x:tt[3],z:tt[6]+29},zoneCenter:{x:tt[3],z:tt[6]+14},zoneRadius:8}];function Wi(i){return Ec.find(e=>e.id===i)}function Tc(i,e){return Ec.find(t=>t.bx===i&&t.bz===e)}function Bh(i,e){return e<0?"vista_hills":e>=_n?"palm_beach":i<0?"harbor":i>=_n?"mercado":Ex[e][i]}function Tx(i,e){if(e>yt)return"palm_beach";if(i<-yt)return"harbor";const t=Math.floor((i+yt)/vc),s=Math.floor((e+yt)/vc);return Bh(t,s)}function Cx(i,e){return fo[Tx(i,e)]}function Ax(i,e){let t=0,s=1/0;for(let c=0;c<ut.length;c++){const u=Math.abs(e-ut[c]);u<s&&(s=u,t=c)}let o=0,l=1/0;for(let c=0;c<ut.length;c++){const u=Math.abs(i-ut[c]);u<l&&(l=u,o=c)}return s<=l?Mx[t]:wx[o]}function _a(i,e){const t=tt[i],s=tt[e],o=Hn/2;return{cx:t,cz:s,minX:t-o,maxX:t+o,minZ:s-o,maxZ:s+o}}function Rx(i,e){return e>yt+66||i<-yt-16}const ca={x:tt[3]+22,z:tt[4]+33,yaw:Math.PI*1.18},Pi={minX:-yt-13,maxX:yt+45,minZ:-yt-45,maxZ:yt+62},ur={minX:-yt+1,maxX:yt-1,minZ:-yt+1,maxZ:yt-1},xi={seaStartZ:yt+66,beachStartZ:yt,harborEdgeX:-yt-14},md={x:tt[2]+6,z:tt[1]+29},gd={x:tt[4]+18,z:ut[7]+Mn},bx=[{x:ut[5],z:ut[7]},{x:ut[5],z:ut[6]},{x:ut[5],z:ut[4]},{x:ut[4],z:ut[3]},{x:ut[4],z:ut[2]},{x:ut[3],z:ut[2]},{x:ut[2],z:ut[3]},{x:ut[3],z:ut[4]},{x:ut[3],z:ut[5]}],Px=95,vd={x:tt[0]+6,z:tt[4]+18},qr=[{id:"hot_wheels",title:"Hot Wheels",giver:"Rico",giverLetter:"R",reward:2500,description:"Steal the yellow Corvo Stallion parked in Vista Hills. Shake the cops or hit the Respray, then bring it to Rico's Garage.",markerPos:{x:tt[5],z:tt[4]+31},markerColor:"#f0c850"},{id:"rush_hour",title:"Rush Hour",giver:"Dee",giverLetter:"D",reward:1800,description:"Take the Lumen Coupe on Ocean Ave and hit all 9 checkpoints across Downtown before the 95 s timer expires.",markerPos:{x:tt[4],z:tt[6]+32},markerColor:"#f0c850"},{id:"debt_collector",title:"Debt Collector",giver:"Vince",giverLetter:"V",reward:1200,description:"Track down Marco in the Harbor, knock him down, grab the green cash bag, and bring it back to Vince.",markerPos:{x:tt[2]-28,z:tt[5]},markerColor:"#f0c850"}];function Xi(i){return qr.find(e=>e.id===i)}const kl={shirtColor:"#2c789c",pantsColor:"#363b47",skinColor:"#d9a684",hairColor:"#261e1a"},po={rico:{name:"Rico",letter:"R",shirtColor:"#d97a2e",pantsColor:"#30363f",skinColor:"#c98e68",hairColor:"#1f1814"},dee:{name:"Dee",letter:"D",shirtColor:"#48a6b5",pantsColor:"#f0ece1",skinColor:"#9e6d4d",hairColor:"#1c1512"},vince:{name:"Vince",letter:"V",shirtColor:"#8f3943",pantsColor:"#2d2d34",skinColor:"#d6a483",hairColor:"#3b332d"},marco:{name:"Marco",letter:"M",shirtColor:"#c92e36",pantsColor:"#2b2e36",skinColor:"#bf8560",hairColor:"#1a1513"}},Nl={shirts:["#e05a47","#f0b840","#48a68f","#5c8fd6","#e896b0","#f2ede4","#7a63c4","#d97d48","#424a57","#68b058"],pants:["#343b47","#4f5d75","#6e5f4f","#2c3036","#d8d0c0","#3d5870"],skins:["#ebcbb0","#d8a682","#bd8660","#946243","#6e452d"],hairs:["#1e1815","#423023","#7d5634","#c9a35f","#595b60","#2b211c"]},kn={corvo_stallion:{id:"corvo_stallion",name:"Corvo Stallion",category:"Muscle",length:4.7,width:2,height:1.38,wheelRadius:.38,maxSpeed:31,accel:17.5,brake:24,reverseSpeed:11,turnRate:2.55,driftGrip:.58,mass:1.35,hp:160,colors:["#f2c230","#d13a2e","#2d76c4","#2c3038","#e86f2c","#f2efe9"],isSports:!0},lumen_coupe:{id:"lumen_coupe",name:"Lumen Coupe",category:"Sports",length:4.5,width:1.98,height:1.28,wheelRadius:.36,maxSpeed:35,accel:19.5,brake:26,reverseSpeed:12,turnRate:2.8,driftGrip:.65,mass:1.15,hp:135,colors:["#2b9ed9","#e64242","#f2a429","#3ec48f","#f4f4f6","#7b5fd9"],isSports:!0},imperio_sentra:{id:"imperio_sentra",name:"Imperio Sentra",category:"Sedan",length:4.6,width:1.92,height:1.46,wheelRadius:.35,maxSpeed:24,accel:12.5,brake:20,reverseSpeed:9,turnRate:2.35,driftGrip:.72,mass:1.25,hp:130,colors:["#cfd5dc","#5f768c","#9e4440","#5a8f7b","#d9c7a3","#3d454f","#f0ece4"]},imperio_cab:{id:"imperio_cab",name:"Imperio Cab",category:"Taxi",length:4.65,width:1.92,height:1.5,wheelRadius:.35,maxSpeed:25,accel:13.5,brake:21,reverseSpeed:9.5,turnRate:2.4,driftGrip:.7,mass:1.3,hp:140,colors:["#f0be2e"],isTaxi:!0},kessler_bruiser:{id:"kessler_bruiser",name:"Kessler Bruiser",category:"Van",length:5.1,width:2.1,height:2.05,wheelRadius:.4,maxSpeed:20,accel:9.5,brake:17,reverseSpeed:8,turnRate:1.95,driftGrip:.76,mass:1.85,hp:200,colors:["#eceae3","#526f8f","#6b757d","#c76846","#4a6b55"],isVan:!0},ridgeback_hauler:{id:"ridgeback_hauler",name:"Ridgeback Hauler",category:"Pickup",length:5.2,width:2.08,height:1.85,wheelRadius:.43,maxSpeed:23,accel:11.8,brake:18.5,reverseSpeed:9,turnRate:2.1,driftGrip:.68,mass:1.75,hp:185,colors:["#b54337","#3f6e8c","#d9a441","#4d6654","#e0dcd5","#42474f"],isPickup:!0},sentry_cruiser:{id:"sentry_cruiser",name:"Sentry Cruiser",category:"Emergency",length:4.8,width:2,height:1.52,wheelRadius:.37,maxSpeed:29,accel:16.5,brake:24,reverseSpeed:11,turnRate:2.55,driftGrip:.66,mass:1.55,hp:190,colors:["#1e2530"],isPolice:!0}},Ix=["imperio_sentra","imperio_sentra","imperio_cab","corvo_stallion","lumen_coupe","kessler_bruiser","ridgeback_hauler"],Um=["#2b9ed9","#d13a2e","#3ec48f","#e86f2c","#7b5fd9","#f2efe9","#2d76c4","#c94d8f","#f2c230","#2c3038"];function st(i,e,t){return i<e?e:i>t?t:i}function Bt(i,e,t){return i+(e-i)*t}function ya(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Yr(i,e,t){return i+ya(e-i)*t}function jt(i,e,t,s){return Math.hypot(t-i,s-e)}function Cc(i){let e=i>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function un(i,e){return e[Math.floor(i()*e.length)%e.length]}function zm(i){const e=i.replace("#",""),t=parseInt(e,16);return[t>>16&255,t>>8&255,t&255]}function Lx(i,e,t){const s=o=>st(Math.round(o),0,255).toString(16).padStart(2,"0");return`#${s(i)}${s(e)}${s(t)}`}function Ks(i,e,t){const[s,o,l]=zm(i),[c,u,h]=zm(e);return Lx(Bt(s,c,t),Bt(o,u,t),Bt(l,h,t))}function vo(i){return`${i<0?"-":""}$${Math.abs(Math.round(i)).toLocaleString("en-US")}`}function Dx(i){const e=(i%24+24)%24,t=Math.floor(e),s=Math.floor((e-t)*60);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Hh(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/60),s=e%60;return`${t}:${String(s).padStart(2,"0")}`}function kx(i,e,t,s,o,l){const c=o-t,u=l-s,h=c*c+u*u;let f=0;h>1e-8&&(f=st(((i-t)*c+(e-s)*u)/h,0,1));const v=t+c*f,p=s+u*f,g=i-v,x=e-p;return{distSq:g*g+x*x,cx:v,cz:p,t:f}}function Vh(i,e,t,s,o,l,c){const u=st(i,s,o),h=st(e,l,c),f=i-u,v=e-h,p=f*f+v*v;if(p>=t*t)return{hit:!1,dx:0,dz:0};if(p>1e-6){const y=Math.sqrt(p),I=t-y;return{hit:!0,dx:f/y*I,dz:v/y*I}}const g=i-s,x=o-i,M=e-l,w=c-e,S=Math.min(g,x,M,w);return S===g?{hit:!0,dx:-(g+t),dz:0}:S===x?{hit:!0,dx:x+t,dz:0}:S===M?{hit:!0,dx:0,dz:-(M+t)}:{hit:!0,dx:0,dz:w+t}}function q0(i,e){const t=i%8,s=Math.floor(i/8),o=tt[t],l=tt[s],c=32.8;switch(e&3){case 0:return{x:o-c,z:l-c};case 1:return{x:o+c,z:l-c};case 2:return{x:o+c,z:l+c};default:return{x:o-c,z:l+c}}}function Nx(i,e,t,s){if(i.hitFlash>0&&(i.hitFlash=Math.max(0,i.hitFlash-t*4)),i.shootCooldown>0&&(i.shootCooldown-=t),i.punchCooldown>0&&(i.punchCooldown-=t),i.role==="giver"){i.pose="idle",jt(i.x,i.z,e.x,e.z)<10&&(i.yaw=Yr(i.yaw,Math.atan2(e.x-i.x,e.z-i.z),t*4));return}if(i.pose==="knocked"){i.knockedTimer-=t,i.vx*=Math.max(0,1-t*6),i.vz*=Math.max(0,1-t*6),i.x+=i.vx*t,i.z+=i.vz*t,i.knockedTimer<=0&&i.alive&&(i.role==="cop"?i.pose="idle":(i.pose="flee",i.fleeTimer=8,i.fleeFromX=e.x,i.fleeFromZ=e.z));return}if(i.role==="marco"){if(!i.alive){i.pose="knocked";return}if(jt(i.x,i.z,e.x,e.z)<26&&(i.fleeTimer=Math.max(i.fleeTimer,10),i.fleeFromX=e.x,i.fleeFromZ=e.z),i.fleeTimer>0){i.fleeTimer-=t;const f=i.x-i.fleeFromX,v=i.z-i.fleeFromZ,p=Math.hypot(f,v)||1,g=6.2;i.vx=f/p*g,i.vz=v/p*g,i.yaw=Yr(i.yaw,Math.atan2(i.vx,i.vz),t*8),i.pose="flee",i.walkPhase+=t*11}else i.vx=0,i.vz=0,i.pose="idle";cc(i,t,s);return}if(i.role==="cop")return;if(i.fleeTimer>0){i.fleeTimer-=t;const h=i.x-i.fleeFromX,f=i.z-i.fleeFromZ,v=Math.hypot(h,f)||1,p=5.4;i.vx=h/v*p,i.vz=f/v*p,i.yaw=Yr(i.yaw,Math.atan2(i.vx,i.vz),t*8),i.pose="flee",i.walkPhase+=t*10,cc(i,t,s);return}const o=q0(i.loopBlockIndex,i.loopCorner),l=o.x-i.x,c=o.z-i.z,u=Math.hypot(l,c);u<1.8?i.loopCorner=(i.loopCorner+i.loopDir+4)%4:(i.vx=l/u*i.speed,i.vz=c/u*i.speed,i.yaw=Yr(i.yaw,Math.atan2(i.vx,i.vz),t*6)),i.pose="walk",i.walkPhase+=t*(i.speed*2.4),cc(i,t,s)}function cc(i,e,t){i.x+=i.vx*e,i.z+=i.vz*e;const s=.45;for(let o=0;o<t.length;o++){const l=t[o];if(Math.abs(i.x-(l.minX+l.maxX)*.5)>(l.maxX-l.minX)*.5+1.5||Math.abs(i.z-(l.minZ+l.maxZ)*.5)>(l.maxZ-l.minZ)*.5+1.5)continue;const c=Vh(i.x,i.z,s,l.minX,l.maxX,l.minZ,l.maxZ);c.hit&&(i.x+=c.dx,i.z+=c.dz)}i.x=st(i.x,Pi.minX+1.5,Pi.maxX-1.5),i.z=st(i.z,Pi.minZ+1.5,Pi.maxZ-1.5)}function Zd(i,e,t,s,o=6.5){const l=s*s;for(let c=0;c<i.length;c++){const u=i[c];if(u.role!=="civilian"||u.pose==="knocked")continue;const h=u.x-e,f=u.z-t;h*h+f*f<l&&(u.fleeTimer=Math.max(u.fleeTimer,o),u.fleeFromX=e,u.fleeFromZ=t)}}function Kd(i,e,t,s,o){if(i.role==="giver")return!1;const l=i.pose!=="knocked";i.hp-=o,i.hitFlash=.8;const c=i.x-e,u=i.z-t,h=Math.hypot(c,u)||1;return i.vx=c/h*s,i.vz=u/h*s,i.hp<=0?(i.pose="knocked",i.knockedTimer=i.role==="marco"?999:4.2,(i.role==="marco"||i.role==="cop")&&(i.alive=!1),l):(i.pose="knocked",i.knockedTimer=1.6,l)}function Ux(i,e,t,s,o,l,c,u){if(i.fireCooldown>0&&(i.fireCooldown-=s),i.actionTimer>0&&(i.actionTimer-=s),i.muzzleFlashTimer>0&&(i.muzzleFlashTimer-=s),u-i.lastDamageTime>5&&i.health>0&&i.health<Te.gameplay.healthRegenCap&&(i.health=Math.min(Te.gameplay.healthRegenCap,i.health+s*4.5)),i.pose==="tumble"||i.pose==="knocked")return i.knockedTimer-=s,i.vx*=Math.max(0,1-s*3.5),i.vz*=Math.max(0,1-s*3.5),i.x+=i.vx*s,i.z+=i.vz*s,Fm(i,o),i.knockedTimer<=0&&(i.pose="idle"),Math.hypot(i.vx,i.vz)*s;if(i.enteringVehicleId!==null){const A=l.find(F=>F.id===i.enteringVehicleId);if(!A||A.wrecked)return i.enteringVehicleId=null,0;const E=kn[A.kind],z=A.x-Math.cos(A.yaw)*(E.width*.65+.55),T=A.z+Math.sin(A.yaw)*(E.width*.65+.55),P=jt(i.x,i.z,z,T);if(i.enterTimer+=s,P<1.3||i.enterTimer>1.4)return i.enteringVehicleId=null,i.enterTimer=0,i.inVehicleId=A.id,i.pose="drive",A.parked=!1,c({type:"door"}),0;const k=z-i.x,b=T-i.z,C=6.2;return i.vx=k/P*C,i.vz=b/P*C,i.x+=i.vx*s,i.z+=i.vz*s,i.yaw=Yr(i.yaw,Math.atan2(k,b),s*12),i.pose="run",i.walkPhase+=s*12,C*s}const h=-Math.sin(t),f=-Math.cos(t),v=Math.cos(t),p=-Math.sin(t);let g=h*e.forward+v*e.right,x=f*e.forward+p*e.right;const M=Math.hypot(g,x);M>.01&&(g/=Math.max(1,M),x/=Math.max(1,M));const w=e.sprint?8.6:5;i.vx=g*w,i.vz=x*w,e.jumpOrBrake&&i.onGround&&(i.vy=7.4,i.onGround=!1,c({type:"jump"})),i.vy-=20*s,i.y+=i.vy*s,i.y<=0&&(i.y=0,i.vy=0,i.onGround=!0);const S=i.x,y=i.z;i.x+=i.vx*s,i.z+=i.vz*s,Fm(i,o);for(let A=0;A<l.length;A++){const E=l[A];if(Math.abs(E.x-i.x)>4.2||Math.abs(E.z-i.z)>4.2)continue;const z=kn[E.kind],T=Math.min(z.width,z.length)*.65,P=i.x-E.x,k=i.z-E.z,b=Math.hypot(P,k);b<T+.4&&b>1e-4&&(i.x+=P/b*(T+.4-b)*.7,i.z+=k/b*(T+.4-b)*.7)}const I=Math.floor(i.walkPhase/Math.PI);if(M>.08){const A=Math.atan2(g,x);i.yaw=Yr(i.yaw,A,st(s*12,0,1)),i.walkPhase+=s*(e.sprint?12.5:8.2),i.onGround&&Math.floor(i.walkPhase/Math.PI)!==I&&c({type:"step",sprint:e.sprint})}return i.actionTimer>0&&i.weapon==="fists"?i.pose="punch":i.weapon==="pistol"&&(i.actionTimer>0||i.lockTargetId!==null)?i.pose="pistol":i.onGround?M>.08?i.pose=e.sprint?"run":"walk":i.pose="idle":i.pose="jump",Math.hypot(i.x-S,i.z-y)}function Fm(i,e){for(let s=0;s<e.length;s++){const o=e[s];if(Math.abs(i.x-(o.minX+o.maxX)*.5)>(o.maxX-o.minX)*.5+1.5||Math.abs(i.z-(o.minZ+o.maxZ)*.5)>(o.maxZ-o.minZ)*.5+1.5)continue;const l=Vh(i.x,i.z,.48,o.minX,o.maxX,o.minZ,o.maxZ);l.hit&&(i.x+=l.dx,i.z+=l.dz)}i.x=st(i.x,Pi.minX+1,Pi.maxX-1),i.z=st(i.z,Pi.minZ+1,Pi.maxZ-1),Rx(i.x,i.z)&&(i.x=st(i.x,-356,Pi.maxX),i.z=st(i.z,Pi.minZ,405))}function Om(i,e,t=5.5){let s=null,o=t;for(let l=0;l<e.length;l++){const c=e[l];if(c.wrecked)continue;const u=jt(i.x,i.z,c.x,c.z);u<o&&(o=u,s=c)}return s}function zx(i,e,t){if(i.driverType!=="civilian"&&i.driverType!=="police")return null;const s=kn[i.kind],o=i.x-Math.cos(i.yaw)*(s.width*.8+.9),l=i.z+Math.sin(i.yaw)*(s.width*.8+.9),c=i.driverType==="police",u={id:t(),role:c?"cop":"civilian",name:c?"Officer":"Driver",x:o,y:0,z:l,vx:0,vz:0,yaw:i.yaw+Math.PI/2,hp:c?50:20,maxHp:c?50:20,alive:!0,pose:"knocked",knockedTimer:c?1.5:2.2,fleeTimer:c?0:9,fleeFromX:i.x,fleeFromZ:i.z,walkPhase:0,shirtColor:c?"#1f324f":"#c98a4a",pantsColor:c?"#162030":"#3d4554",skinColor:"#d6a483",hairColor:"#261e1a",hatColor:c?"#152236":void 0,loopBlockIndex:0,loopCorner:0,loopDir:1,speed:2,shootCooldown:.6,punchCooldown:.6,hitFlash:0};return e.push(u),i.driverType="none",u}function Fx(i,e,t,s,o,l){if(i.wrecked||i.parked||i.driverType==="none")return{throttle:0,steer:0,handbrake:!0,horn:!1};if(i.aiPath.length<2){const xe=s.findNearestNode(i.x,i.z),q=s.nodes[xe],pe=q.neighbors[Math.floor(l()*q.neighbors.length)%q.neighbors.length];i.aiPath=[xe,pe],i.aiTargetNode=pe}const c=i.aiPath[0],u=i.aiPath[1],h=s.nodes[c],f=s.nodes[u],v=f.x-h.x,p=f.z-h.z,g=Math.hypot(v,p)||1,x=v/g,M=p/g,w=-M,S=x;i.aiOvertakeTimer>0&&(i.aiOvertakeTimer-=o,i.aiOvertakeTimer<=0&&(i.aiOvertakeSide=0));const y=Mn+i.aiOvertakeSide*3,I=i.x-h.x,A=i.z-h.z,E=I*x+A*M,z=st(Math.abs(i.speed)*.9+8,8,20),T=Math.min(g,E+z),P=h.x+x*T+w*y,k=h.z+M*T+S*y;if(g-E<12){const xe=f.neighbors.filter(pe=>pe!==c),q=xe.length>0?xe[Math.floor(l()*xe.length)%xe.length]:c;i.aiPath=[u,q],i.aiTargetNode=q}const b=Math.atan2(P-i.x,k-i.z),C=ya(b-i.yaw),F=st(-C*1.9,-1,1),W=kn[i.kind],H=Math.min(W.maxSpeed*.48,12.5),ie=1-st(Math.abs(C)/1.1,0,.55);let ue=H*ie;const se=Math.sin(i.yaw),he=Math.cos(i.yaw);let B=1/0,ae=0,J=!1;for(let xe=0;xe<e.length;xe++){const q=e[xe];if(q.id===i.id)continue;const pe=q.x-i.x,V=q.z-i.z,le=pe*se+V*he;if(le<1.5||le>18)continue;Math.abs(-pe*he+V*se)<2.55&&le<B&&(B=le,ae=q.speed,J=Math.abs(q.speed)<1.5)}if(t.inVehicleId===null){const xe=t.x-i.x,q=t.z-i.z,pe=xe*se+q*he;pe>0&&pe<14&&Math.abs(-xe*he+q*se)<2.1&&pe<B&&(B=pe,ae=0,J=!1)}let U=!1;if(B<7.5?(ue=0,J&&i.aiOvertakeTimer<=0&&(i.aiOvertakeSide=-1,i.aiOvertakeTimer=3.2,U=l()<.35)):B<16&&(ue=Math.min(ue,Math.max(0,ae*.85))),Math.abs(i.speed)<.6&&ue>2){if(i.aiStuckTimer+=o,i.aiStuckTimer>2.2)return i.aiStuckTimer=0,i.aiOvertakeSide=i.aiOvertakeSide===0?-1:0,i.aiOvertakeTimer=2.5,{throttle:-.7,steer:-F,handbrake:!1,horn:!1}}else i.aiStuckTimer=Math.max(0,i.aiStuckTimer-o);let Q=0;return i.speed<ue-.6?Q=st((ue-i.speed)*.25,.2,.85):i.speed>ue+1.2&&(Q=-.65),{throttle:Q,steer:F,handbrake:ue===0&&i.speed<2,horn:U}}function Ox(i,e,t,s,o,l){if(i.wrecked||i.driverType!=="police")return{throttle:0,steer:0,handbrake:!0,horn:!1};i.sirenOn=o>0,i.aiSirenPhase+=l*7;const c=jt(i.x,i.z,t,s);if(e.inVehicleId===null&&c<12.5)return i.aiPulledUp=!0,{throttle:0,steer:0,handbrake:!0,horn:!1};const u=Math.atan2(t-i.x,s-i.z),h=ya(u-i.yaw),f=st(-h*2.2,-1,1),v=kn[i.kind],p=Math.min(v.maxSpeed*(.68+o*.06),28),g=Math.abs(h)>2.1&&c<14;if(Math.abs(i.speed)<1&&!g){if(i.aiStuckTimer+=l,i.aiStuckTimer>1.3)return i.aiStuckTimer=0,{throttle:-.9,steer:-f,handbrake:!1,horn:!1}}else i.aiStuckTimer=Math.max(0,i.aiStuckTimer-l);return g?{throttle:-.8,steer:-f,handbrake:!1,horn:!1}:{throttle:i.speed<p?.95:.2,steer:f,handbrake:Math.abs(h)>1.25&&i.speed>10,horn:!1}}function Ul(i,e,t,s,o,l){const c=kn[i.kind];i.hitFlash=Math.max(0,i.hitFlash-t*4),i.hornOn=!i.wrecked&&e.horn;const u=Math.sin(i.yaw),h=Math.cos(i.yaw),f=u,v=h,p=h,g=-u;let x=i.vx*f+i.vz*v,M=i.vx*p+i.vz*g;if(i.wrecked)x*=Math.max(0,1-t*2.5),M*=Math.max(0,1-t*4),i.bodyRoll=Bt(i.bodyRoll,0,t*5),i.bodyPitch=Bt(i.bodyPitch,0,t*5),i.sirenOn=!1;else{const k=st(e.throttle,-1,1),b=st(e.steer,-1,1)*.55;if(i.steerAngle=Bt(i.steerAngle,b,st(t*10,0,1)),k>.05)x<-.5?x+=c.brake*k*t:x+=c.accel*k*t;else if(k<-.05)x>.5?x+=c.brake*k*t:x+=c.accel*.65*k*t;else{const B=Math.sign(x)*Math.min(Math.abs(x),5*t);x-=B}if(e.handbrake){const B=Math.sign(x)*Math.min(Math.abs(x),c.brake*.9*t);x-=B}x=st(x,-c.reverseSpeed,c.maxSpeed);const C=st(Math.abs(x)/5.5,0,1),F=1-st((Math.abs(x)-18)/30,0,.42),W=x>=-.2?1:-1,H=e.handbrake&&Math.abs(x)>4?1.48:1,ie=-e.steer*c.turnRate*C*F*H*W;i.yaw+=ie*t;const ue=e.handbrake?c.driftGrip*.25:c.driftGrip;M*=Math.pow(1-ue,t*8.5);const se=st(e.steer*(x/c.maxSpeed)*(e.handbrake?.14:.08),-.16,.16),he=st(-k*.04+(e.handbrake?.04:0),-.06,.06);i.bodyRoll=Bt(i.bodyRoll,se,st(t*8,0,1)),i.bodyPitch=Bt(i.bodyPitch,he,st(t*8,0,1))}const w=Math.sin(i.yaw),S=Math.cos(i.yaw);i.vx=w*x+S*M,i.vz=S*x-w*M,i.speed=x;const y=i.x,I=i.z;i.x+=i.vx*t,i.z+=i.vz*t,i.wheelSpin+=x/c.wheelRadius*t;let A=0;const E=c.length*.34,z=c.width*.48;for(let k=0;k<2;k++){const b=k===0?E:-E,C=i.x+w*b,F=i.z+S*b;for(let W=0;W<s.length;W++){const H=s[W];if(Math.abs(C-(H.minX+H.maxX)*.5)>(H.maxX-H.minX)*.5+4||Math.abs(F-(H.minZ+H.maxZ)*.5)>(H.maxZ-H.minZ)*.5+4)continue;const ie=Vh(C,F,z,H.minX,H.maxX,H.minZ,H.maxZ);if(ie.hit){i.x+=ie.dx,i.z+=ie.dz;const ue=Math.hypot(ie.dx,ie.dz)||1,se=ie.dx/ue,he=ie.dz/ue,B=i.vx*se+i.vz*he;B<0&&(A=Math.max(A,-B),i.vx-=se*B*1.28,i.vz-=he*B*1.28,i.vx*=.72,i.vz*=.72)}}}const T=l?Pi:ur,P=2.5;if(i.x<T.minX+P?(i.x=T.minX+P,i.vx<0&&(A=Math.max(A,-i.vx*.7),i.vx=-i.vx*.3)):i.x>T.maxX-P&&(i.x=T.maxX-P,i.vx>0&&(A=Math.max(A,i.vx*.7),i.vx=-i.vx*.3)),i.z<T.minZ+P?(i.z=T.minZ+P,i.vz<0&&(A=Math.max(A,-i.vz*.7),i.vz=-i.vz*.3)):i.z>T.maxZ-P&&(i.z=T.maxZ-P,i.vz>0&&(A=Math.max(A,i.vz*.7),i.vz=-i.vz*.3)),A>4.2&&!i.wrecked){const k=(A-3.5)*(l?1.8:.6);i.hp=Math.max(0,i.hp-k),i.hitFlash=.6,i.hp<=0&&(i.wrecked=!0,i.sirenOn=!1),l&&o({type:"crash",intensity:st(A/22,.2,1)})}return Math.hypot(i.x-y,i.z-I)}function Bx(i,e,t){let s=0;for(let o=0;o<i.length;o++){const l=i[o],c=kn[l.kind],u=Math.max(c.width,c.length*.56)*.78;for(let h=o+1;h<i.length;h++){const f=i[h],v=f.x-l.x,p=f.z-l.z,g=u+2.8;if(Math.abs(v)>g||Math.abs(p)>g)continue;const x=kn[f.kind],M=Math.max(x.width,x.length*.56)*.78,w=u+M,S=v*v+p*p;if(S>=w*w||S<1e-6)continue;const y=Math.sqrt(S),I=v/y,A=p/y,E=w-y,z=1/c.mass,T=1/x.mass,P=z+T;l.x-=I*E*(z/P),l.z-=A*E*(z/P),f.x+=I*E*(T/P),f.z+=A*E*(T/P);const k=f.vx-l.vx,b=f.vz-l.vz,C=k*I+b*A;if(C<0){const F=-1.25*C/P;l.vx-=I*F*z,l.vz-=A*F*z,f.vx+=I*F*T,f.vz+=A*F*T;const W=-C;W>4.5&&((l.id===e||f.id===e)&&(s=Math.max(s,W),t({type:"crash",intensity:st(W/20,.2,1)})),l.wrecked||(l.hp=Math.max(0,l.hp-W*.8),l.hp<=0&&(l.wrecked=!0)),f.wrecked||(f.hp=Math.max(0,f.hp-W*.8),f.hp<=0&&(f.wrecked=!0)))}}}return s}function Hx(i,e){const t=kn[i.kind];i.color=e,i.hp=t.hp,i.wrecked=!1,i.hitFlash=0}function Bm(i,e,t,s,o,l,c,u,h){const f=c?-1:1;if(s==="wasted"||s==="busted"){i.yaw+=u*.28;const H=s==="wasted"?11.5:6.2,ie=s==="wasted"?8.5:2.6,ue=e.x+Math.sin(i.yaw)*H,se=e.z+Math.cos(i.yaw)*H,he=e.y+ie;i.x=Bt(i.x,ue,st(u*3,0,1)),i.y=Bt(i.y,he,st(u*3,0,1)),i.z=Bt(i.z,se,st(u*3,0,1)),i.lookX=Bt(i.lookX,e.x,st(u*5,0,1)),i.lookY=Bt(i.lookY,e.y+.8,st(u*5,0,1)),i.lookZ=Bt(i.lookZ,e.z,st(u*5,0,1)),i.fov=Bt(i.fov,48,u*3),i.shake=0;return}i.yaw-=o,i.pitch=st(i.pitch+l*f,-.35,.92),i.shake>0&&(i.shake=Math.max(0,i.shake-u*2.8));const v=i.shake>0?Math.sin(i.yaw*17+i.shake*55)*i.shake*.28:0,p=i.shake>0?Math.cos(i.pitch*23+i.shake*47)*i.shake*.22:0;let g=6.2,x=2.6,M=58,w=e.x,S=e.y+1.55,y=e.z;const I=i.distanceMode===0?.78:i.distanceMode===2?1.32:1;if(t){w=t.x,S=t.y+1.65,y=t.z;const H=st(Math.abs(t.speed)/30,0,1);if(g=(8.2+H*4.4)*I,x=(3.1+H*.8)*Math.max(.85,I),M=58+H*14,Math.abs(o)<5e-4&&Math.abs(t.speed)>1.2){const ie=t.speed>=0?t.yaw+Math.PI:t.yaw;i.yaw=Yr(i.yaw,ie,st(u*(2.6+H*2.5),0,1))}i.pitch=Bt(i.pitch,.16,st(u*1.4,0,1))}else g=5.6*I,x=2.1*Math.max(.9,I),M=e.weapon==="pistol"&&e.lockTargetId!==null?50:58;const A=Math.cos(i.pitch),E=Math.sin(i.yaw)*A,z=Math.sin(i.pitch),T=Math.cos(i.yaw)*A;let P=g;const k=12;for(let H=1;H<=k;H++){const ie=H/k*g,ue=w+E*ie,se=S+z*ie+(x-1.8)*(H/k)*.3,he=y+T*ie;let B=!1;for(let ae=0;ae<h.length;ae++){const J=h[ae];if(J.kind!=="prop"&&!(se>J.height+.4)&&ue>J.minX-.35&&ue<J.maxX+.35&&he>J.minZ-.35&&he<J.maxZ+.35){B=!0;break}}if(B){P=Math.max(1.8,ie-.5);break}}const b=w+E*P,C=Math.max(S+z*P+(x-1.8)*.28,1.35),F=y+T*P,W=st(u*(t?11:14),0,1);i.x=Bt(i.x,b,W)+v,i.y=Bt(i.y,C,W)+p,i.z=Bt(i.z,F,W),i.lookX=Bt(i.lookX,w,st(u*18,0,1)),i.lookY=Bt(i.lookY,S,st(u*18,0,1)),i.lookZ=Bt(i.lookZ,y,st(u*18,0,1)),i.fov=Bt(i.fov,M,st(u*5,0,1))}function Gi(i,e,t,s,o){const l=st(Math.round(t),1,Te.gameplay.maxWantedStars);l>i.stars&&(i.stars=l,e.maxStars=Math.max(e.maxStars,i.stars)),i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.lastSeenX=s,i.lastSeenZ=o,i.hasLineOfSight=!0}function uc(i){i.stars=0,i.heat=0,i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.hasLineOfSight=!1}function xc(i,e,t,s,o=45){const l=o*o;for(let c=0;c<t.length;c++){const u=t[c];if(u.role==="cop"&&u.alive){if((u.x-i)**2+(u.z-e)**2<l*1.4)return!0}else if(u.role==="civilian"&&u.alive&&(u.x-i)**2+(u.z-e)**2<l*.5)return!0}for(let c=0;c<s.length;c++){const u=s[c];if(u.kind==="sentry_cruiser"&&!u.wrecked&&u.driverType==="police"&&(u.x-i)**2+(u.z-e)**2<l*1.8)return!0}return!1}function Vx(i,e,t,s,o,l,c,u){if(i.stars<=0){i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.hasLineOfSight=!1;return}const h=60+i.stars*8;let f=!1,v=0,p=0;for(let x=0;x<t.length;x++){const M=t[x];if(M.kind==="sentry_cruiser"&&!M.wrecked&&M.driverType==="police"&&(v++,jt(M.x,M.z,e.x,e.z)<h&&(f=!0),M.aiPulledUp&&M.aiOccupants>0&&e.inVehicleId===null)){for(let w=0;w<M.aiOccupants;w++){const S=w===0?-1:1;s.push({id:c(),role:"cop",name:"Officer",x:M.x+Math.cos(M.yaw)*S*2.1,y:0,z:M.z-Math.sin(M.yaw)*S*2.1,vx:0,vz:0,yaw:M.yaw,hp:55,maxHp:55,alive:!0,pose:"idle",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:0,shirtColor:"#1f324f",pantsColor:"#162030",skinColor:w===0?"#e0b594":"#946243",hairColor:"#241e1a",hatColor:"#152236",loopBlockIndex:0,loopCorner:0,loopDir:1,speed:4.5,shootCooldown:.7+w*.3,punchCooldown:.5,hitFlash:0})}M.aiOccupants=0,M.driverType="none"}}for(let x=0;x<s.length;x++){const M=s[x];M.role==="cop"&&M.alive&&M.pose!=="knocked"&&(p++,jt(M.x,M.z,e.x,e.z)<42&&(f=!0))}if(i.hasLineOfSight=f,i.evadeRequired=Te.gameplay.evadeTimeBase+(i.stars-1)*3.5,f)i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.lastSeenX=e.x,i.lastSeenZ=e.z;else if(i.evading=!0,i.evadeTimer+=o,i.flashing=i.evadeTimer>=Math.max(2,i.evadeRequired-Te.gameplay.evadeFlashLead),i.evadeTimer>=i.evadeRequired){uc(i);return}const g=Math.min(1+i.stars,5);if(i.spawnTimer-=o,i.spawnTimer<=0&&v<g&&p<8){i.spawnTimer=Math.max(3.5,9-i.stars*1.1);const x=Gx(e.x,e.z,u),M=Math.atan2(e.x-x.x,e.z-x.z);t.push({id:l(),kind:"sentry_cruiser",x:x.x,y:0,z:x.z,yaw:M,speed:8,vx:Math.sin(M)*8,vz:Math.cos(M)*8,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:"#1e2530",hp:190,maxHp:190,wrecked:!1,sirenOn:!0,hornOn:!1,driverType:"police",parked:!1,lockedMission:null,aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:u()*Math.PI*2,aiOccupants:2,aiPulledUp:!1,hitFlash:0})}}function Gx(i,e,t){for(let s=0;s<24;s++){const o=Math.floor(t()*ut.length),l=t()<.5,c=l?ur.minX+20+t()*(ur.maxX-ur.minX-40):ut[o],u=l?ut[o]:ur.minZ+20+t()*(ur.maxZ-ur.minZ-40),h=jt(i,e,c,u);if(h>82&&h<175)return{x:c,z:u}}return{x:st(i+95,ur.minX+12,ur.maxX-12),z:ut[Math.floor(t()*ut.length)]}}function Wx(i,e,t){if(i.inVehicleId!==null||i.weapon!=="pistol"){i.lockTargetId=null,i.lockTargetIsCop=!1;return}const s=-Math.sin(t),o=-Math.cos(t);let l=null,c=1/0;for(let u=0;u<e.length;u++){const h=e[u];if(!h.alive||h.role==="giver"||h.pose==="knocked")continue;const f=h.x-i.x,v=h.z-i.z,p=Math.hypot(f,v);if(p>34||p<1.2)continue;const g=(f*s+v*o)/p;if(g<.72)continue;const x=h.role==="cop"?.65:h.role==="marco"?.55:1,M=p*(1.25-g)*x;M<c&&(c=M,l=h)}i.lockTargetId=l?l.id:null,i.lockTargetIsCop=l?l.role==="cop":!1}function Xx(i,e){const{player:t,peds:s,wanted:o,stats:l,tracers:c,sparks:u,nextFxId:h,emit:f}=i;if(t.inVehicleId!==null||t.enteringVehicleId!==null||t.pose==="knocked"||t.pose==="tumble"||t.fireCooldown>0)return;if(t.weapon==="fists"){t.fireCooldown=.42,t.actionTimer=.28;const E=Math.sin(t.yaw),z=Math.cos(t.yaw);let T=!1;for(let P=0;P<s.length;P++){const k=s[P];if(k.role==="giver")continue;const b=jt(t.x,t.z,k.x,k.z);if(b>2.6)continue;const C=(k.x-t.x)/(b||1),F=(k.z-t.z)/(b||1);if(C*E+F*z<.15&&b>1.2)continue;T=!0,Kd(k,t.x,t.z,5.2,12)&&l.peopleKnockedDown++,u.push({id:h(),x:k.x,y:1.2,z:k.z,vx:C*2,vy:2.2,vz:F*2,ttl:.22,color:"#ffe082"}),k.role==="cop"?Gi(o,l,Math.max(o.stars,2),t.x,t.z):xc(t.x,t.z,s,i.vehicles,40)&&Gi(o,l,1,t.x,t.z),Zd(s,t.x,t.z,18,6)}f({type:"punch",hit:T});return}t.ammo<=0&&(t.ammo=t.maxAmmo),t.ammo--,t.fireCooldown=.24,t.actionTimer=.35,t.muzzleFlashTimer=.08,l.shotsFired++;let v=null;t.lockTargetId!==null&&(v=s.find(E=>E.id===t.lockTargetId&&E.alive)??null);let p=-Math.sin(e),g=-Math.cos(e),x=t.x+p*48,M=1.35,w=t.z+g*48;if(v){p=v.x-t.x,g=v.z-t.z;const E=Math.hypot(p,g)||1;p/=E,g/=E,t.yaw=Math.atan2(p,g),x=v.x,M=1.25,w=v.z}const S=t.x+p*.7,y=t.y+1.38,I=t.z+g*.7;let A=v;if(!A){let E=1/0;for(let z=0;z<s.length;z++){const T=s[z];if(T.role==="giver"||!T.alive)continue;const P=kx(T.x,T.z,S,I,x,w);P.distSq<.75*.75&&P.t*48<E&&(E=P.t*48,A=T,x=T.x,w=T.z)}}A?(Kd(A,t.x,t.z,6.5,A.role==="cop"?30:25)&&l.peopleKnockedDown++,u.push({id:h(),x,y:1.25,z:w,vx:-p*2.5,vy:2.5,vz:-g*2.5,ttl:.25,color:"#ffd56b"}),A.role==="cop"?Gi(o,l,Math.max(o.stars,3),t.x,t.z):Gi(o,l,Math.max(o.stars,1),t.x,t.z)):xc(t.x,t.z,s,i.vehicles,55)&&Gi(o,l,Math.max(o.stars,1),t.x,t.z),c.push({id:h(),x1:S,y1:y,z1:I,x2:x,y2:M,z2:w,ttl:.1,maxTtl:.1,color:"#ffe88a"}),Zd(s,t.x,t.z,34,8),f({type:"gunshot",byPlayer:!0})}function jx(i,e){const{player:t,peds:s,wanted:o,tracers:l,colliders:c,nextFxId:u,emit:h,onDamagePlayer:f,onBusted:v}=i;if(o.stars<=0){for(let p=0;p<s.length;p++){const g=s[p];g.role==="cop"&&g.pose!=="knocked"&&(g.vx=0,g.vz=0,g.pose="idle")}return}for(let p=0;p<s.length;p++){const g=s[p];if(g.role!=="cop"||!g.alive||g.pose==="knocked")continue;const x=jt(g.x,g.z,t.x,t.z),M=(t.x-g.x)/(x||1),w=(t.z-g.z)/(x||1);if(g.yaw=Yr(g.yaw,Math.atan2(M,w),e*8),o.stars<=2&&t.inVehicleId===null&&x<2.2){t.pose="hands_up",v();return}const S=o.stars>=2?12:1.5;if(x>S?(g.vx=M*5.4,g.vz=w*5.4,g.pose="run",g.walkPhase+=e*10,cc(g,e,c)):(g.vx=0,g.vz=0,g.pose=o.stars>=2?"shoot":"idle"),o.stars>=2&&x<32&&g.shootCooldown<=0){g.shootCooldown=Math.max(.55,1.45-o.stars*.16);const y=t.inVehicleId!==null?.35:.52,I=(g.id*37+Math.floor(i.timeNow*13))%100/100<y,A=I?0:Math.sin(i.timeNow*11+g.id)*1.4,E=I?0:Math.cos(i.timeNow*7+g.id)*1.4;l.push({id:u(),x1:g.x+M*.6,y1:1.35,z1:g.z+w*.6,x2:t.x+A,y2:1.25,z2:t.z+E,ttl:.11,maxTtl:.11,color:"#ffcf70"}),h({type:"gunshot",byPlayer:!1}),I&&f(t.inVehicleId!==null?6:9,"bullet")}}}function Yx(i,e,t,s,o,l,c){for(let u=0;u<i.length;u++){const h=i[u],f=Math.hypot(h.vx,h.vz);if(!(f<3.5))for(let v=0;v<e.length;v++){const p=e[v];if(p.role==="giver"||p.pose==="knocked"||Math.abs(h.x-p.x)>2.6||Math.abs(h.z-p.z)>2.6)continue;if(jt(h.x,h.z,p.x,p.z)<1.85){const x=Kd(p,h.x,h.z,7.5+f*.35,22);h.id===t&&(x&&o.peopleKnockedDown++,c({type:"ped_hit"}),p.role==="cop"?Gi(s,o,Math.max(s.stars,2),l.x,l.z):xc(p.x,p.z,e,i,48)&&Gi(s,o,Math.max(s.stars,1),l.x,l.z),Zd(e,p.x,p.z,22,7))}}}}function qx(){return{phaseLabel:"DEMO: Heading to Rico",route:[],routeTimer:0,lastGoalX:9999,lastGoalZ:9999,startedMission:!1,stuckTimer:0,recoverTimer:0,lastPosX:0,lastPosZ:0}}function $x(i,e,t,s,o,l,c,u){var C;const h={forward:0,right:0,sprint:!1,jumpOrBrake:!1,interactPressed:!1,attackHeld:!1,attackPressed:!1,switchWeaponPressed:!1,hornHeld:!1,cameraCyclePressed:!1,mapPressed:!1,pausePressed:!1,lookYawDelta:0,lookPitchDelta:0};if((C=s.outcome)!=null&&C.passed)return i.phaseLabel="DEMO: MISSION PASSED!",h;let f=Xi("hot_wheels").markerPos,v=!1,p=!1;s.activeId?s.activeId==="hot_wheels"&&(s.stage===0?(i.phaseLabel="DEMO: Heading to Corvo Stallion",f=s.targetPos??f,e.inVehicleId===null&&jt(e.x,e.z,f.x,f.z)<5.2&&(v=!0)):o.stars>0?(i.phaseLabel="DEMO: Police chase — heading to Respray",f=Wi("respray").zoneCenter,p=!0):(i.phaseLabel="DEMO: Delivering car to Rico's Garage",f=Wi("rico_garage").zoneCenter,p=!0)):(i.phaseLabel="DEMO: Starting Hot Wheels at Rico",f=Xi("hot_wheels").markerPos);const g=jt(f.x,f.z,i.lastGoalX,i.lastGoalZ)>10;for(i.routeTimer-=u,(g||i.route.length===0)&&(i.routeTimer=4,i.lastGoalX=f.x,i.lastGoalZ=f.z,i.route=l.findRoute(e.x,e.z,f.x,f.z),i.route.length>1&&i.route.shift());i.route.length>1&&jt(e.x,e.z,i.route[0].x,i.route[0].z)<13;)i.route.shift();const x=i.route[0]??f,M=jt(e.x,e.z,f.x,f.z);if(v)return h.interactPressed=!0,h;if(i.recoverTimer>0)return i.recoverTimer-=u,t?(h.forward=-.8,h.right=.8):(h.forward=-.4,h.right=1,h.sprint=!0),h;if(jt(e.x,e.z,i.lastPosX,i.lastPosZ)<.015&&M>3.5&&e.enteringVehicleId===null?(i.stuckTimer+=u,i.stuckTimer>1.4&&(i.stuckTimer=0,i.recoverTimer=.9,i.route=l.findRoute(e.x,e.z,f.x,f.z),i.route.length>1&&i.route.shift())):i.stuckTimer=Math.max(0,i.stuckTimer-u*.5),i.lastPosX=e.x,i.lastPosZ=e.z,t){const F=Math.atan2(x.x-t.x,x.z-t.z),W=ya(F-t.yaw);h.right=st(-W*2.2,-1,1);let H=Math.abs(W)>.7?9:20;return p&&M<16&&(H=7),h.forward=t.speed<H?.95:t.speed>H+3?-.5:.1,Math.abs(W)>1.3&&t.speed>7&&(h.jumpOrBrake=!0),h}const S=x.x-e.x,y=x.z-e.z,I=Math.hypot(S,y)||1,A=S/I,E=y/I,z=-Math.sin(c),T=-Math.cos(c),P=Math.cos(c),k=-Math.sin(c);h.forward=st(A*z+E*T,-1,1),h.right=st(A*P+E*k,-1,1),h.sprint=M>6;const b=Math.atan2(-A,-E);return h.lookYawDelta=-ya(b-c)*u*2.5,h}function Zx(i,e){const{mission:t,vehicles:s,peds:o,pickups:l,nextVehicleId:c,nextPedId:u,emit:h}=i,f=Xi(e);if(i.pickups.splice(0,l.length,...l.filter(v=>!v.missionId)),t.activeId=e,t.stage=0,t.timer=0,t.timeLimit=null,t.checkpoints=[],t.checkpointIndex=0,t.outcome=null,t.titleCardTimer=3.2,t.titleCardText=f.title.toUpperCase(),t.titleCardSub=`${f.giver}  •  $${f.reward.toLocaleString("en-US")}`,t.targetVehicleId=null,t.targetPedId=null,e==="hot_wheels"){const v=c();s.push({id:v,kind:"corvo_stallion",x:md.x,y:0,z:md.z,yaw:0,speed:0,vx:0,vz:0,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:"#f2c230",hp:160,maxHp:160,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:"none",parked:!0,lockedMission:"hot_wheels",aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:0,aiOccupants:0,aiPulledUp:!1,hitFlash:0}),t.targetVehicleId=v,t.targetPos={...md},t.targetColor="blue",t.subtitle=[{text:"Steal the yellow "},{text:"Corvo Stallion",color:"blue"},{text:" in "},{text:"Vista Hills",color:"yellow"},{text:"."}]}else if(e==="rush_hour"){const v=c();s.push({id:v,kind:"lumen_coupe",x:gd.x,y:0,z:gd.z,yaw:Math.PI/2,speed:0,vx:0,vz:0,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:"#2b9ed9",hp:135,maxHp:135,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:"none",parked:!0,lockedMission:"rush_hour",aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:0,aiOccupants:0,aiPulledUp:!1,hitFlash:0}),t.targetVehicleId=v,t.targetPos={...gd},t.targetColor="blue",t.timeLimit=Px,t.checkpoints=bx.map((p,g)=>({index:g,x:p.x,z:p.z,radius:7.5})),t.subtitle=[{text:"Get in the "},{text:"Lumen Coupe",color:"blue"},{text:" on "},{text:"Ocean Ave",color:"yellow"},{text:"."}]}else if(e==="debt_collector"){const v=u();o.push({id:v,role:"marco",name:po.marco.name,x:vd.x,y:0,z:vd.z,vx:0,vz:0,yaw:Math.PI/2,hp:32,maxHp:32,alive:!0,pose:"idle",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:0,shirtColor:po.marco.shirtColor,pantsColor:po.marco.pantsColor,skinColor:po.marco.skinColor,hairColor:po.marco.hairColor,loopBlockIndex:0,loopCorner:0,loopDir:1,speed:3,shootCooldown:0,punchCooldown:0,hitFlash:0,isMissionTarget:!0}),t.targetPedId=v,t.targetPos={...vd},t.targetColor="red",t.subtitle=[{text:"Find "},{text:"Marco",color:"red"},{text:" in the "},{text:"Harbor",color:"yellow"},{text:" and knock him down."}]}h({type:"mission_start"})}function zl(i){const{mission:e,addMoney:t,emit:s}=i;if(!e.activeId)return;const o=Xi(e.activeId);e.completedIds.includes(o.id)||e.completedIds.push(o.id),e.outcome={passed:!0,title:Te.words.missionPassed,reason:o.title,reward:o.reward,duration:e.timer,timer:5.5},e.activeId=null,e.subtitle=[],e.targetPos=null,e.targetVehicleId=null,e.targetPedId=null,e.checkpoints=[],e.timeLimit=null,t(o.reward),s({type:"mission_passed"})}function mo(i,e){const{mission:t,emit:s}=i;t.activeId&&(t.outcome={passed:!1,title:Te.words.missionFailed,reason:e,reward:0,duration:t.timer,timer:4.5},t.activeId=null,t.subtitle=[],t.targetPos=null,t.targetVehicleId=null,t.targetPedId=null,t.checkpoints=[],t.timeLimit=null,s({type:"mission_failed"}))}function Kx(i,e){const{mission:t,player:s,vehicles:o,peds:l,pickups:c,wanted:u,stats:h,nextPickupId:f,emit:v}=i;if(t.titleCardTimer>0&&(t.titleCardTimer=Math.max(0,t.titleCardTimer-e)),t.outcome&&(t.outcome.timer-=e,t.outcome.timer<=0&&(t.outcome=null)),!t.activeId){if(s.inVehicleId===null){for(const p of qr)if(jt(s.x,s.z,p.markerPos.x,p.markerPos.z)<2.8){Zx(i,p.id);return}}return}if(t.timer+=e,t.activeId==="hot_wheels"){const p=o.find(g=>g.id===t.targetVehicleId);if(!p||p.wrecked){mo(i,"The Corvo Stallion was wrecked.");return}if(t.stage===0)t.targetPos={x:p.x,z:p.z},t.targetColor="blue",s.inVehicleId===p.id&&(t.stage=1,Gi(u,h,2,s.x,s.z),v({type:"alarm"}));else if(t.stage===1){const g=Wi("rico_garage").zoneCenter,x=Wi("respray").zoneCenter;u.stars>0?(t.targetPos={...x},t.targetColor="yellow",t.subtitle=[{text:Te.words.loseCops+" Or drive into the "},{text:Te.words.respray,color:"yellow"},{text:"."}]):(t.targetPos={...g},t.targetColor="yellow",t.subtitle=[{text:"Deliver the "},{text:"Corvo Stallion",color:"blue"},{text:" to Rico's Garage",color:"yellow"},{text:"."}],s.inVehicleId===p.id&&jt(p.x,p.z,g.x,g.z)<9&&zl(i))}return}if(t.activeId==="rush_hour"){const p=o.find(g=>g.id===t.targetVehicleId);if(!p||p.wrecked){mo(i,"The Lumen Coupe was wrecked.");return}if(t.stage===0)t.targetPos={x:p.x,z:p.z},t.targetColor="blue",s.inVehicleId===p.id&&(t.stage=1,t.timer=0);else if(t.stage===1){if(t.timeLimit!==null&&t.timer>=t.timeLimit){mo(i,"Out of time.");return}const g=t.checkpoints[t.checkpointIndex];if(!g){zl(i);return}t.targetPos={x:g.x,z:g.z},t.targetColor="yellow",t.subtitle=[{text:"Hit the "},{text:"checkpoints",color:"yellow"},{text:" across "},{text:"Downtown",color:"yellow"},{text:" in the "},{text:"Lumen Coupe",color:"blue"},{text:"."}],s.inVehicleId===p.id&&jt(p.x,p.z,g.x,g.z)<g.radius+2&&(t.checkpointIndex++,v({type:"checkpoint"}),t.checkpointIndex>=t.checkpoints.length&&zl(i))}return}if(t.activeId==="debt_collector"){if(t.stage===0){const p=l.find(g=>g.id===t.targetPedId);if(!p){mo(i,"Marco escaped.");return}t.targetPos={x:p.x,z:p.z},t.targetColor="red",(!p.alive||p.pose==="knocked")&&(p.droppedBag||(p.droppedBag=!0,c.push({id:f(),kind:"cash_bag",x:p.x+1.2,y:.4,z:p.z,value:0,missionId:"debt_collector",label:"Cash Bag",active:!0}),t.stage=1,t.targetColor="green",t.subtitle=[{text:"Pick up the green "},{text:"cash bag",color:"green"},{text:"."}]))}else if(t.stage===1){const p=c.find(g=>g.missionId==="debt_collector"&&g.active);if(!p){t.stage=2;return}if(t.targetPos={x:p.x,z:p.z},t.targetColor="green",jt(s.x,s.z,p.x,p.z)<2.6){p.active=!1,v({type:"pickup"}),t.stage=2;const g=Xi("debt_collector").markerPos;t.targetPos={...g},t.targetColor="yellow",t.subtitle=[{text:"Bring the "},{text:"cash",color:"green"},{text:" back to "},{text:"Vince",color:"yellow"},{text:"."}]}}else if(t.stage===2){const p=Xi("debt_collector").markerPos;t.targetPos={...p},t.targetColor="yellow",jt(s.x,s.z,p.x,p.z)<4.5&&zl(i)}}}function Qx(i=202604){const e=Cc(i),t=[],s=[],o=[],l=[];let c=1,u=1;const h=(E,z=!0)=>{const T={id:c++,...E};t.push(T),z&&o.push({minX:E.x-E.w/2,maxX:E.x+E.w/2,minZ:E.z-E.d/2,maxZ:E.z+E.d/2,height:E.h+(E.setbackH??0),kind:E.style==="container"?"container":"building"})},f=(E,z,T=3)=>{s.push({id:u++,...E}),z&&z>0&&o.push({minX:E.x-z,maxX:E.x+z,minZ:E.z-z,maxZ:E.z+z,height:T,kind:"prop"})},v=Te.colors,p=[v.buildingGlassBlue,v.buildingGlassDark,v.buildingConcrete,v.buildingCream,"#7aa3bd","#4d7391","#d9d3c7"],g=[v.buildingTerracotta,v.buildingPeach,v.buildingTeal,v.buildingSand,v.buildingPink,"#f2c14e","#e88d67"],x=[v.buildingCream,v.buildingPink,v.buildingPeach,"#9ed3d6","#f5e0b8","#f2c7cf"],M=[v.buildingCream,v.buildingSand,"#e6dfd1","#e8c9ad","#cfd9ce","#e6cfc8"],w=["#d13b3b","#2c7cc4","#2e9e6d","#e88b2e","#d95b8f","#f0be2e"],S=["#c94537","#2f6da3","#3b8c60","#d98f2b","#4d5d6e","#a8523e"],y=["#8c4b39","#6e5245","#525b66","#9e5d44","#6d4c41"],I={bx:3,bz:4,cx:tt[3],cz:tt[4]},A={x:tt[2]+6,z:tt[1]+29};for(let E=0;E<_n;E++)for(let z=0;z<_n;z++){const{cx:T,cz:P,minX:k,maxX:b,minZ:C,maxZ:F}=_a(z,E),W=Tc(z,E),H=Bh(z,E),ie=2,ue=k+ie,se=C+ie,he=b-ie,B=F-ie;if((z+E)%2===0?(l.push({x:ue,z:se},{x:he,z:B}),f({kind:"lamp",x:ue,z:se,yaw:Math.PI*.25}),f({kind:"lamp",x:he,z:B,yaw:Math.PI*1.25})):(l.push({x:he,z:se},{x:ue,z:B}),f({kind:"lamp",x:he,z:se,yaw:Math.PI*.75}),f({kind:"lamp",x:ue,z:B,yaw:Math.PI*1.75})),W){if(W.id==="park"){f({kind:"fountain",x:T,z:P,scale:1},4.2,2.5);const ae=9.5;f({kind:"bench",x:T-ae,z:P,yaw:Math.PI/2},.8,.9),f({kind:"bench",x:T+ae,z:P,yaw:-Math.PI/2},.8,.9),f({kind:"bench",x:T,z:P-ae,yaw:0},.8,.9),f({kind:"bench",x:T,z:P+ae,yaw:Math.PI},.8,.9);const J=[[-21,-21,"tree_round"],[-10,-24,"tree_palm"],[10,-24,"tree_palm"],[21,-21,"tree_round"],[-24,-10,"tree_round"],[24,-10,"tree_round"],[-24,10,"tree_round"],[24,10,"tree_round"],[-21,21,"tree_round"],[-10,23,"tree_palm"],[12,22,"tree_palm"],[21,21,"tree_round"]];for(const[U,Q,xe]of J)f({kind:xe,x:T+U,z:P+Q,scale:.9+e()*.35},.55,5);h({x:T+2,z:P+27,w:7,d:1.2,h:2.6,district:H,color:"#e6dfd1",style:"special",windowSeed:901,specialLot:"park",signText:W.shortSign,signBg:"#2e6b3e",signColor:"#f6f2e8",signFacing:"south"})}else W.id==="hospital"?(h({x:T,z:P-6,w:44,d:32,h:22,setbackW:26,setbackD:18,setbackH:10,district:H,color:"#f2f0eb",style:"special",windowSeed:902,specialLot:"hospital",signText:W.shortSign,signBg:"#c8262e",signColor:"#ffffff",signFacing:"south"}),f({kind:"tree_palm",x:T-23,z:P+22,scale:1.1},.5,6),f({kind:"tree_palm",x:T+23,z:P+22,scale:1.1},.5,6)):W.id==="police"?(h({x:T,z:P-7,w:42,d:28,h:15,district:H,color:"#6b7e96",style:"special",windowSeed:903,specialLot:"police",signText:W.shortSign,signBg:"#1c3659",signColor:"#f2f6ff",signFacing:"south"}),f({kind:"tree_round",x:T-24,z:P+20,scale:1},.5,4),f({kind:"tree_round",x:T+24,z:P+20,scale:1},.5,4)):W.id==="rico_garage"?(h({x:T,z:P-14,w:44,d:22,h:8.5,district:H,color:"#d98a4a",style:"special",windowSeed:904,specialLot:"rico_garage",signText:W.shortSign,signBg:"#23272e",signColor:"#f0c850",signFacing:"south"}),h({x:T-22,z:P+6,w:6,d:18,h:4.5,district:H,color:"#b8b2a6",style:"warehouse",windowSeed:905}),f({kind:"tree_palm",x:T+24,z:P+22,scale:1.05},.5,6)):W.id==="respray"?(h({x:T,z:P-14,w:38,d:20,h:8,district:H,color:"#4f85a6",style:"special",windowSeed:906,specialLot:"respray",signText:W.shortSign,signBg:"#f0c850",signColor:"#1a1d24",signFacing:"south"}),h({x:T-15,z:P+6,w:4,d:16,h:5.5,district:H,color:"#e6e2d8",style:"warehouse",windowSeed:907}),h({x:T+15,z:P+6,w:4,d:16,h:5.5,district:H,color:"#e6e2d8",style:"warehouse",windowSeed:908})):W.id==="gas_station"&&(h({x:T,z:P-16,w:30,d:14,h:5.5,district:H,color:"#f0ece1",style:"special",windowSeed:909,specialLot:"gas_station",signText:W.shortSign,signBg:"#c8262e",signColor:"#f5d442",signFacing:"south"}),f({kind:"canopy",x:T,z:P+10,color:"#e64242"}),f({kind:"pump",x:T-6,z:P+10},.7,2),f({kind:"pump",x:T+6,z:P+10},.7,2),f({kind:"pole",x:T-11,z:P+5},.4,5),f({kind:"pole",x:T+11,z:P+5},.4,5),f({kind:"pole",x:T-11,z:P+15},.4,5),f({kind:"pole",x:T+11,z:P+15},.4,5));continue}if(H==="downtown"){if((e()<.45?1:2)===1){const J=32+e()*18,U=32+e()*18,Q=42+e()*68,xe=e()<.65;h({x:T,z:P,w:J,d:U,h:Q,setbackW:xe?J*(.58+e()*.16):void 0,setbackD:xe?U*(.58+e()*.16):void 0,setbackH:xe?12+e()*20:void 0,district:H,color:un(e,p),style:xe?"tower_setback":"tower",windowSeed:Math.floor(e()*1e4)})}else{const J=e()<.5;for(let U=0;U<2;U++){const Q=U===0?-1:1,xe=J?22+e()*4:36+e()*12,q=J?36+e()*12:22+e()*4,pe=30+e()*58,V=e()<.5;h({x:T+(J?Q*15:0),z:P+(J?0:Q*15),w:xe,d:q,h:pe,setbackW:V?xe*.65:void 0,setbackD:V?q*.65:void 0,setbackH:V?8+e()*14:void 0,district:H,color:un(e,p),style:V?"tower_setback":"tower",windowSeed:Math.floor(e()*1e4)})}}f({kind:"tree_palm",x:T-26,z:P-26,scale:.9},.45,5),f({kind:"tree_palm",x:T+26,z:P+26,scale:.9},.45,5)}else if(H==="mercado"){const ae=[P-14,P+14];for(const J of ae)for(let xe=0;xe<3;xe++){const q=T+(xe-1)*18,pe=7+e()*9;h({x:q,z:J,w:16,d:18,h:pe,district:H,color:un(e,g),awningColor:un(e,w),style:"shop",windowSeed:Math.floor(e()*1e4)})}f({kind:"tree_round",x:T,z:P,scale:.85},.45,4)}else if(H==="palm_beach"){for(let U=0;U<2;U++)for(let Q=0;Q<2;Q++){const xe=T+(Q===0?-14:14),q=P+(U===0?-14:14),pe=8+e()*16;h({x:xe,z:q,w:19+e()*4,d:18+e()*4,h:pe,district:H,color:un(e,x),style:"stucco",awningColor:e()<.6?un(e,w):void 0,windowSeed:Math.floor(e()*1e4)})}f({kind:"tree_palm",x:T,z:P-24,scale:1.05+e()*.25},.45,6),f({kind:"tree_palm",x:T,z:P+24,scale:1+e()*.25},.45,6),f({kind:"tree_palm",x:T-25,z:P,scale:.95+e()*.25},.45,6),f({kind:"tree_palm",x:T+25,z:P,scale:.95+e()*.25},.45,6)}else if(H==="vista_hills"){const ae=z===2&&E===1,J=[[-15,-14],[15,-14],[-15,14],[15,14]];for(let U=0;U<J.length;U++){const[Q,xe]=J[U];if(ae&&U===3){h({x:T+12,z:P+6,w:14,d:12,h:5.5,district:H,color:"#efe6d5",roofColor:"#8c4b39",style:"house",windowSeed:4040}),f({kind:"hedge",x:T+24,z:P+14,yaw:Math.PI/2},.6,1.3);continue}const q=14+e()*3,pe=12+e()*3,V=5.2+e()*2.2;h({x:T+Q,z:P+xe,w:q,d:pe,h:V,district:H,color:un(e,M),roofColor:un(e,y),style:"house",windowSeed:Math.floor(e()*1e4)}),f({kind:"tree_round",x:T+Q+(Q<0?-9:9),z:P+xe+(xe<0?8:-8),scale:.8+e()*.3},.45,4),f({kind:"hedge",x:T+Q,z:P+xe+(xe<0?-11:11)},.6,1.2)}f({kind:"tree_round",x:T,z:P,scale:1},.45,4)}else if(H==="harbor")if(z===0&&E===4)h({x:T-10,z:P-14,w:32,d:18,h:9.5,district:H,color:v.warehouseGrey,style:"warehouse",windowSeed:7001}),h({x:T+18,z:P+6,w:6,d:14,h:5.5,district:H,color:"#c94537",style:"container",windowSeed:7002}),h({x:T-18,z:P+18,w:14,d:6,h:3,district:H,color:"#2f6da3",style:"container",windowSeed:7003});else if((e()<.55?1:2)===1){h({x:T-4,z:P-8,w:40+e()*8,d:24+e()*6,h:9+e()*4,district:H,color:un(e,["#8b9096","#9ea3a8","#788087","#a39789"]),style:"warehouse",windowSeed:Math.floor(e()*1e4)});for(let U=0;U<3;U++){const Q=e()<.6;h({x:T-16+U*15,z:P+18,w:12,d:5.2,h:Q?6:3,district:H,color:un(e,S),style:"container",windowSeed:Math.floor(e()*1e4)})}}else for(let U=0;U<3;U++)for(let Q=0;Q<3;Q++){if(e()<.2)continue;const xe=e()<.65;h({x:T-17+Q*17,z:P-16+U*16,w:13,d:5.5,h:xe?6:3,district:H,color:un(e,S),style:"container",windowSeed:Math.floor(e()*1e4)})}}for(let E=-300;E<=300;E+=55)f({kind:"tree_palm",x:E+(e()-.5)*16,z:362+e()*18,scale:1.05+e()*.35},.45,6);return{buildings:t,props:s,colliders:o,parkBlock:I,lampPositions:l,vistaHouseDriveway:A}}const Hi=_n+1;function Jx(){const i=[];for(let c=0;c<Hi;c++)for(let u=0;u<Hi;u++){const h=c*Hi+u,f=[];u>0&&f.push(h-1),u<Hi-1&&f.push(h+1),c>0&&f.push(h-Hi),c<Hi-1&&f.push(h+Hi),i.push({id:h,ix:u,iz:c,x:ut[u],z:ut[c],neighbors:f})}function e(c,u){let h=0,f=1/0;for(let v=0;v<i.length;v++){const p=i[v],g=c-p.x,x=u-p.z,M=g*g+x*x;M<f&&(f=M,h=v)}return h}function t(c,u){if(c===u)return[u];const h=new Float32Array(i.length).fill(1/0),f=new Float32Array(i.length).fill(1/0),v=new Int32Array(i.length).fill(-1),p=new Uint8Array(i.length),g=[c],x=i[u];for(h[c]=0,f[c]=Math.abs(i[c].x-x.x)+Math.abs(i[c].z-x.z);g.length>0;){let M=0,w=f[g[0]];for(let I=1;I<g.length;I++){const A=f[g[I]];A<w&&(w=A,M=I)}const S=g.splice(M,1)[0];if(S===u){const I=[];let A=S;for(;A!==-1;)I.push(A),A=v[A];return I.reverse(),I}p[S]=1;const y=i[S];for(const I of y.neighbors){if(p[I])continue;const A=i[I],E=h[S]+Math.abs(A.x-y.x)+Math.abs(A.z-y.z);E<h[I]&&(v[I]=S,h[I]=E,f[I]=E+Math.abs(A.x-x.x)+Math.abs(A.z-x.z),g.includes(I)||g.push(I))}}return[u]}function s(c,u,h,f){const v=e(c,u),p=e(h,f),g=t(v,p);let x=0;if(g.length>=2){const w=i[g[0]],S=i[g[1]],y=S.x-w.x,I=S.z-w.z;(c-w.x)*y+(u-w.z)*I>0&&(x=1)}const M=[{x:c,z:u}];for(let w=x;w<g.length;w++){const S=i[g[w]];M.push({x:S.x,z:S.z})}return M.push({x:h,z:f}),M}function o(c,u){const h=i[c],f=i[u],v=f.x-h.x,p=f.z-h.z,g=Math.hypot(v,p)||1,x=v/g,M=p/g,w=-M,S=x;return{x:f.x+w*Mn,z:f.z+S*Mn,dx:x,dz:M}}function l(c,u){return c<0||c>=Hi||u<0||u>=Hi?-1:u*Hi+c}return{nodes:i,findNearestNode:e,findRoute:s,findNodePath:t,getLanePoint:o,getNeighbor:l}}class e_{constructor(e={}){Ne(this,"layout");Ne(this,"roadGraph");Ne(this,"rng");Ne(this,"phase","playing");Ne(this,"menuTab","MAP");Ne(this,"timeOfDayHours",Te.gameplay.startHour);Ne(this,"dayCount",1);Ne(this,"simTime",0);Ne(this,"money",Te.economy.startMoney);Ne(this,"moneyDelta",null);Ne(this,"player");Ne(this,"vehicles",[]);Ne(this,"peds",[]);Ne(this,"pickups",[]);Ne(this,"tracers",[]);Ne(this,"sparks",[]);Ne(this,"wanted");Ne(this,"mission");Ne(this,"camera");Ne(this,"settings");Ne(this,"stats");Ne(this,"helpTimer",Te.gameplay.helpBoxDuration);Ne(this,"vehicleLabelTimer",0);Ne(this,"lastVehicleName",null);Ne(this,"wastedBustedTimer",0);Ne(this,"resprayFlash",0);Ne(this,"resprayCooldown",0);Ne(this,"hitVignette",0);Ne(this,"waypoint",null);Ne(this,"gpsRoute",[]);Ne(this,"gpsColor",Te.colors.hudGold);Ne(this,"gpsTimer",0);Ne(this,"demoMode",!1);Ne(this,"demoBot");Ne(this,"events",[]);Ne(this,"nextVehId",1);Ne(this,"nextPedId",1);Ne(this,"nextPickId",1);Ne(this,"nextFxId",1);Ne(this,"nextDeltaId",1);Ne(this,"accumulator",0);Ne(this,"nextVehicleId",()=>this.nextVehId++);Ne(this,"nextPedIdFn",()=>this.nextPedId++);Ne(this,"nextPickupIdFn",()=>this.nextPickId++);Ne(this,"nextFxIdFn",()=>this.nextFxId++);Ne(this,"emit",e=>{this.events.push(e)});Ne(this,"addMoney",e=>{const t=Math.round(e);this.money=Math.max(0,this.money+t),this.moneyDelta={id:this.nextDeltaId++,amount:t,ttl:2.6},this.emit({type:"money",amount:t})});this.rng=Cc(987654),this.layout=Qx(202604),this.roadGraph=Jx(),this.demoMode=!!e.demoMode,this.demoBot=qx();const t=e.saved??null;this.settings=t!=null&&t.settings?{...t.settings}:{timePreset:"auto",mouseSensitivity:1,invertLook:!1,volume:.7,shadows:!0,rotateRadar:!0},this.stats=t!=null&&t.stats?{...t.stats}:{timePlayedSec:0,distanceMeters:0,carsStolen:0,peopleKnockedDown:0,shotsFired:0,maxStars:0,timesWasted:0,timesBusted:0,respraysUsed:0},this.money=(t==null?void 0:t.money)??Te.economy.startMoney,e.startHour!==void 0&&Number.isFinite(e.startHour)&&(this.timeOfDayHours=(e.startHour%24+24)%24),this.player={x:ca.x,y:0,z:ca.z,vx:0,vy:0,vz:0,yaw:ca.yaw,onGround:!0,health:Te.gameplay.healthMax,maxHealth:Te.gameplay.healthMax,armour:50,maxArmour:Te.gameplay.armourMax,weapon:"fists",ammo:48,maxAmmo:48,inVehicleId:null,enteringVehicleId:null,enterTimer:0,exitingTimer:0,pose:"idle",walkPhase:0,actionTimer:0,fireCooldown:0,knockedTimer:0,lastDamageTime:-10,lockTargetId:null,lockTargetIsCop:!1,shirtColor:kl.shirtColor,pantsColor:kl.pantsColor,skinColor:kl.skinColor,hairColor:kl.hairColor,muzzleFlashTimer:0},this.wanted={stars:0,heat:0,evading:!1,evadeTimer:0,evadeRequired:Te.gameplay.evadeTimeBase,flashing:!1,lastSeenX:this.player.x,lastSeenZ:this.player.z,hasLineOfSight:!1,spawnTimer:1.5},this.mission={activeId:null,stage:0,timer:0,timeLimit:null,titleCardTimer:0,titleCardText:"",titleCardSub:"",subtitle:[],targetPos:null,targetColor:"yellow",targetVehicleId:null,targetPedId:null,checkpoints:[],checkpointIndex:0,completedIds:t!=null&&t.completedIds?[...t.completedIds]:[],outcome:null},this.camera={x:this.player.x+5.2,y:2.5,z:this.player.z+4.8,lookX:this.player.x,lookY:1.5,lookZ:this.player.z,yaw:.72,pitch:.16,fov:58,distanceMode:1,shake:0},e.initialMenuTab&&(this.phase="paused",this.menuTab=e.initialMenuTab),this.populateWorld()}drainEvents(){if(this.events.length===0)return[];const e=this.events;return this.events=[],e}populateWorld(){const e=[{key:"rico",mission:Xi("hot_wheels")},{key:"dee",mission:Xi("rush_hour")},{key:"vince",mission:Xi("debt_collector")}];for(const l of e){const c=po[l.key];this.peds.push({id:this.nextPedIdFn(),role:"giver",name:c.name,x:l.mission.markerPos.x+1.8,y:0,z:l.mission.markerPos.z-1.2,vx:0,vz:0,yaw:0,hp:100,maxHp:100,alive:!0,pose:"idle",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:0,shirtColor:c.shirtColor,pantsColor:c.pantsColor,skinColor:c.skinColor,hairColor:c.hairColor,loopBlockIndex:0,loopCorner:0,loopDir:1,speed:0,shootCooldown:0,punchCooldown:0,hitFlash:0,giverLetter:c.letter})}const t=36;for(let l=0;l<t;l++){const c=(l*7+19)%64,u=l%4,h=q0(c,u);this.peds.push({id:this.nextPedIdFn(),role:"civilian",name:"Citizen",x:h.x+(this.rng()-.5)*1.4,y:0,z:h.z+(this.rng()-.5)*1.4,vx:0,vz:0,yaw:this.rng()*Math.PI*2,hp:20,maxHp:20,alive:!0,pose:"walk",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:this.rng()*Math.PI*2,shirtColor:un(this.rng,Nl.shirts),pantsColor:un(this.rng,Nl.pants),skinColor:un(this.rng,Nl.skins),hairColor:un(this.rng,Nl.hairs),loopBlockIndex:c,loopCorner:(u+1)%4,loopDir:l%2===0?1:-1,speed:1.55+this.rng()*.65,shootCooldown:0,punchCooldown:0,hitFlash:0})}this.spawnParkedCar("corvo_stallion",tt[3]+10,ut[5]-Mn,Math.PI/2,"#d13a2e");const s=Wi("police");this.spawnParkedCar("sentry_cruiser",s.zoneCenter.x+12,s.zoneCenter.z+5,Math.PI/2,"#1e2530");const o=[["lumen_coupe",tt[4]+12,ut[5]+Mn,Math.PI/2],["imperio_sentra",tt[2]-8,ut[4]-Mn,-Math.PI/2],["imperio_cab",tt[4]-12,ut[4]+Mn,Math.PI/2],["ridgeback_hauler",tt[1]+5,ut[2]-Mn,-Math.PI/2],["kessler_bruiser",tt[0]+12,ut[5]+Mn,Math.PI/2],["corvo_stallion",tt[5]-12,ut[7]+Mn,Math.PI/2],["imperio_sentra",tt[6]+4,ut[6]-Mn,-Math.PI/2],["lumen_coupe",tt[3]+15,ut[7]-Mn,-Math.PI/2],["ridgeback_hauler",tt[5]+14,ut[1]+Mn,Math.PI/2]];for(const[l,c,u,h]of o)this.spawnParkedCar(l,c,u,h,un(this.rng,kn[l].colors));for(let l=0;l<20;l++){const c=l===4||l===13,u=c?"sentry_cruiser":un(this.rng,Ix),h=Math.floor(this.rng()*this.roadGraph.nodes.length),f=this.roadGraph.nodes[h],v=f.neighbors[Math.floor(this.rng()*f.neighbors.length)%f.neighbors.length],p=this.roadGraph.getLanePoint(h,v),g=(f.x+this.roadGraph.nodes[v].x)*.5+-p.dz*Mn,x=(f.z+this.roadGraph.nodes[v].z)*.5+p.dx*Mn,M=Math.atan2(p.dx,p.dz);if(jt(g,x,this.player.x,this.player.z)<16)continue;const w=kn[u];this.vehicles.push({id:this.nextVehicleId(),kind:u,x:g,y:0,z:x,yaw:M,speed:8,vx:p.dx*8,vz:p.dz*8,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:un(this.rng,w.colors),hp:w.hp,maxHp:w.hp,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:c?"police":"civilian",parked:!1,lockedMission:null,aiPath:[h,v],aiTargetNode:v,aiLaneOffset:Mn,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:this.rng()*6,aiOccupants:c?2:1,aiPulledUp:!1,hitFlash:0})}}spawnParkedCar(e,t,s,o,l){const c=kn[e];this.vehicles.push({id:this.nextVehicleId(),kind:e,x:t,y:0,z:s,yaw:o,speed:0,vx:0,vz:0,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:l,hp:c.hp,maxHp:c.hp,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:"none",parked:!0,lockedMission:null,aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:0,aiOccupants:0,aiPulledUp:!1,hitFlash:0})}advance(e,t){const s=Math.min(e,.05);this.accumulator+=s;const o=Te.gameplay.fixedDt;t.pausePressed&&(this.phase==="playing"||this.phase==="paused")&&(this.phase=this.phase==="paused"?"playing":"paused"),t.mapPressed&&(this.phase==="playing"||this.phase==="paused")&&(this.phase==="paused"&&this.menuTab==="MAP"?this.phase="playing":(this.phase="paused",this.menuTab="MAP"));let l=!0;for(;this.accumulator>=o;){const c=l?t:{...t,interactPressed:!1,attackPressed:!1,switchWeaponPressed:!1,cameraCyclePressed:!1,mapPressed:!1,pausePressed:!1,lookYawDelta:0,lookPitchDelta:0};this.fixedStep(o,c),this.accumulator-=o,l=!1}}fixedStep(e,t){if(this.phase==="paused")return;const s=this.phase==="wasted"?e*.25:e;if(this.simTime+=s,this.settings.timePreset==="auto"&&(this.timeOfDayHours+=e/60,this.timeOfDayHours>=24&&(this.timeOfDayHours-=24,this.dayCount++)),this.helpTimer>0&&(this.helpTimer=Math.max(0,this.helpTimer-e)),this.vehicleLabelTimer>0&&(this.vehicleLabelTimer=Math.max(0,this.vehicleLabelTimer-e)),this.resprayFlash>0&&(this.resprayFlash=Math.max(0,this.resprayFlash-e*1.4)),this.resprayCooldown>0&&(this.resprayCooldown=Math.max(0,this.resprayCooldown-e)),this.hitVignette>0&&(this.hitVignette=Math.max(0,this.hitVignette-e*2.5)),this.moneyDelta&&(this.moneyDelta.ttl-=e,this.moneyDelta.ttl<=0&&(this.moneyDelta=null)),this.phase==="wasted"||this.phase==="busted"){this.wastedBustedTimer-=e,Bm(this.camera,this.player,null,this.phase,0,0,this.settings.invertLook,e,this.layout.colliders),this.wastedBustedTimer<=0&&this.respawnAfterDown();return}this.stats.timePlayedSec+=e;const o=this.player.inVehicleId!==null?this.vehicles.find(v=>v.id===this.player.inVehicleId)??null:null,l=this.demoMode?$x(this.demoBot,this.player,o,this.mission,this.wanted,this.roadGraph,this.camera.yaw,s):t;if(l.cameraCyclePressed&&(this.camera.distanceMode=(this.camera.distanceMode+1)%3),l.switchWeaponPressed&&this.player.inVehicleId===null&&(this.player.weapon=this.player.weapon==="fists"?"pistol":"fists"),l.interactPressed){if(o){const v=kn[o.kind],p=Math.hypot(o.vx,o.vz),g=o.x-Math.cos(o.yaw)*(v.width*.72+.85),x=o.z+Math.sin(o.yaw)*(v.width*.72+.85);this.player.inVehicleId=null,this.player.x=g,this.player.z=x,this.player.y=0,o.driverType="none",o.hornOn=!1,this.emit({type:"door"}),p>9.5?(this.player.pose="tumble",this.player.knockedTimer=1,this.player.vx=o.vx*.55,this.player.vz=o.vz*.55,this.damagePlayer(8,"car")):(this.player.pose="idle",this.player.vx=0,this.player.vz=0)}else if(this.player.enteringVehicleId===null){const v=Om(this.player,this.vehicles,5.8);if(v){const p=v.kind==="sentry_cruiser"||v.driverType==="police",g=v.driverType==="civilian";(v.driverType==="civilian"||v.driverType==="police")&&zx(v,this.peds,this.nextPedIdFn),v.driverType="player",v.parked=!1,this.player.enteringVehicleId=v.id,this.player.enterTimer=0,this.stats.carsStolen++,this.lastVehicleName=kn[v.kind].name,this.vehicleLabelTimer=3.2,p?Gi(this.wanted,this.stats,Math.max(this.wanted.stars,2),this.player.x,this.player.z):g&&xc(this.player.x,this.player.z,this.peds,this.vehicles,45)&&Gi(this.wanted,this.stats,1,this.player.x,this.player.z)}}}const c=this.player.inVehicleId!==null?this.vehicles.find(v=>v.id===this.player.inVehicleId)??null:null;if(c){l.hornHeld&&(c.hornOn||this.emit({type:"horn"}));const v=Ul(c,{throttle:l.forward,steer:l.right,handbrake:l.jumpOrBrake,horn:l.hornHeld},s,this.layout.colliders,this.emit,!0);this.stats.distanceMeters+=v,this.player.x=c.x,this.player.y=c.y,this.player.z=c.z,this.player.yaw=c.yaw,this.player.pose="drive",this.checkRespray(c)}else{const v=Ux(this.player,l,this.camera.yaw,s,this.layout.colliders,this.vehicles,this.emit,this.simTime);this.stats.distanceMeters+=v}for(let v=0;v<this.vehicles.length;v++){const p=this.vehicles[v];if(!(c&&p.id===c.id))if(p.driverType==="police"&&this.wanted.stars>0&&!p.wrecked){const g=Ox(p,this.player,this.player.x,this.player.z,this.wanted.stars,s);Ul(p,g,s,this.layout.colliders,this.emit,!1)}else if(p.driverType==="civilian"||p.driverType==="police"&&this.wanted.stars===0){p.sirenOn=!1;const g=Fx(p,this.vehicles,this.player,this.roadGraph,s,this.rng);Ul(p,g,s,this.layout.colliders,this.emit,!1)}else Ul(p,{throttle:0,steer:0,handbrake:!0,horn:!1},s,this.layout.colliders,this.emit,!1)}const u=Bx(this.vehicles,(c==null?void 0:c.id)??null,this.emit);u>7&&(this.camera.shake=Math.min(1,u/22));for(let v=0;v<this.peds.length;v++)Nx(this.peds[v],this.player,s,this.layout.colliders);Yx(this.vehicles,this.peds,(c==null?void 0:c.id)??null,this.wanted,this.stats,this.player,this.emit),Wx(this.player,this.peds,this.camera.yaw);const h={player:this.player,peds:this.peds,vehicles:this.vehicles,wanted:this.wanted,stats:this.stats,tracers:this.tracers,sparks:this.sparks,colliders:this.layout.colliders,timeNow:this.simTime,nextFxId:this.nextFxIdFn,emit:this.emit,onDamagePlayer:(v,p)=>this.damagePlayer(v,p),onBusted:()=>this.triggerBusted()};(l.attackPressed||l.attackHeld&&this.player.weapon==="pistol")&&Xx(h,this.camera.yaw),jx(h,s),Vx(this.wanted,this.player,this.vehicles,this.peds,s,this.nextVehicleId,this.nextPedIdFn,this.rng);const f={mission:this.mission,player:this.player,vehicles:this.vehicles,peds:this.peds,pickups:this.pickups,wanted:this.wanted,stats:this.stats,addMoney:this.addMoney,nextVehicleId:this.nextVehicleId,nextPedId:this.nextPedIdFn,nextPickupId:this.nextPickupIdFn,emit:this.emit};Kx(f,s);for(let v=this.tracers.length-1;v>=0;v--)this.tracers[v].ttl-=s,this.tracers[v].ttl<=0&&this.tracers.splice(v,1);for(let v=this.sparks.length-1;v>=0;v--){const p=this.sparks[v];p.x+=p.vx*s,p.y+=p.vy*s,p.z+=p.vz*s,p.vy-=9.8*s,p.ttl-=s,p.ttl<=0&&this.sparks.splice(v,1)}this.gpsTimer-=e,this.gpsTimer<=0&&(this.gpsTimer=.45,this.refreshGpsRoute()),Bm(this.camera,this.player,c,this.phase,l.lookYawDelta,l.lookPitchDelta,this.settings.invertLook,e,this.layout.colliders)}checkRespray(e){if(this.resprayCooldown>0)return;const t=Wi("respray");if(jt(e.x,e.z,t.zoneCenter.x,t.zoneCenter.z)<t.zoneRadius&&Math.abs(e.speed)<15&&(this.wanted.stars>0||e.hp<e.maxHp*.98)){const s=Um.filter(l=>l!==e.color),o=un(this.rng,s.length?s:Um);Hx(e,o),uc(this.wanted),this.addMoney(-250),this.stats.respraysUsed++,this.resprayFlash=1,this.resprayCooldown=5,this.emit({type:"respray"})}}damagePlayer(e,t){if(this.phase!=="playing")return;this.player.lastDamageTime=this.simTime,this.hitVignette=Math.min(1,this.hitVignette+.55),this.camera.shake=Math.min(1,this.camera.shake+.25);let s=e;if(this.player.armour>0){const o=Math.min(this.player.armour,s*.7);this.player.armour-=o,s-=o}this.player.health=Math.max(0,this.player.health-s),this.player.health<=0&&this.triggerWasted()}triggerWasted(){this.phase="wasted",this.player.pose="knocked",this.player.inVehicleId=null,this.wastedBustedTimer=3.8,this.stats.timesWasted++,this.mission.activeId&&mo(this.makeMissionCtx(),"You were wasted."),this.emit({type:"wasted"})}triggerBusted(){this.phase==="playing"&&(this.phase="busted",this.player.pose="hands_up",this.player.inVehicleId=null,this.wastedBustedTimer=3.2,this.stats.timesBusted++,this.mission.activeId&&mo(this.makeMissionCtx(),"You were busted."),this.emit({type:"busted"}))}respawnAfterDown(){const e=this.phase==="wasted",t=e?Wi("hospital").spawnPos:Wi("police").spawnPos,s=e?Te.economy.hospitalBill:Te.economy.bailCostBase*Math.max(1,this.wanted.stars);this.addMoney(-s),uc(this.wanted),this.player.x=t.x,this.player.z=t.z,this.player.y=0,this.player.vx=0,this.player.vy=0,this.player.vz=0,this.player.health=this.player.maxHealth,this.player.armour=e?0:25,this.player.pose="idle",this.player.inVehicleId=null,this.player.enteringVehicleId=null,this.phase="playing"}makeMissionCtx(){return{mission:this.mission,player:this.player,vehicles:this.vehicles,peds:this.peds,pickups:this.pickups,wanted:this.wanted,stats:this.stats,addMoney:this.addMoney,nextVehicleId:this.nextVehicleId,nextPedId:this.nextPedIdFn,nextPickupId:this.nextPickupIdFn,emit:this.emit}}refreshGpsRoute(){this.mission.activeId&&this.mission.targetPos?(this.gpsRoute=this.roadGraph.findRoute(this.player.x,this.player.z,this.mission.targetPos.x,this.mission.targetPos.z),this.gpsColor=Te.colors.hudGold):this.waypoint?(this.gpsRoute=this.roadGraph.findRoute(this.player.x,this.player.z,this.waypoint.x,this.waypoint.z),this.gpsColor=Te.colors.hudPurple):this.gpsRoute=[]}setWaypoint(e){this.waypoint=e,this.refreshGpsRoute()}setMenuTab(e){this.menuTab=e}setPaused(e){this.phase==="wasted"||this.phase==="busted"||(this.phase=e?"paused":"playing")}updateSettings(e){this.settings={...this.settings,...e}}resetNewGame(){this.money=Te.economy.startMoney,this.mission.completedIds=[],this.mission.activeId=null,this.mission.outcome=null,this.mission.subtitle=[],this.mission.targetPos=null,this.stats={timePlayedSec:0,distanceMeters:0,carsStolen:0,peopleKnockedDown:0,shotsFired:0,maxStars:0,timesWasted:0,timesBusted:0,respraysUsed:0},uc(this.wanted),this.player.x=ca.x,this.player.z=ca.z,this.player.y=0,this.player.inVehicleId=null,this.player.health=this.player.maxHealth,this.player.armour=50,this.phase="playing",this.waypoint=null,this.gpsRoute=[]}getSaveData(){return{money:this.money,completedIds:[...this.mission.completedIds],stats:{...this.stats},settings:{...this.settings}}}getHudSnapshot(){const e=this.player.inVehicleId!==null?this.vehicles.find(c=>c.id===this.player.inVehicleId)??null:null;let t=null;if(!e&&this.phase==="playing"&&this.player.enteringVehicleId===null){if(Om(this.player,this.vehicles,5.5))t=Te.words.pressEnterVehicle;else for(const u of qr)if(!this.mission.activeId&&jt(this.player.x,this.player.z,u.markerPos.x,u.markerPos.z)<6){t=`Walk into marker to start ${u.title}`;break}}const s=[];for(const c of Ec)c.blipLetter&&s.push({id:`lot_${c.id}`,x:c.zoneCenter.x,z:c.zoneCenter.z,kind:c.id==="respray"?"respray":c.id==="hospital"?"hospital":"police",label:c.blipLetter,color:c.blipColor??"#ffffff"});if(!this.mission.activeId)for(const c of qr)s.push({id:`mission_${c.id}`,x:c.markerPos.x,z:c.markerPos.z,kind:"giver",label:c.giverLetter,color:this.mission.completedIds.includes(c.id)?"#a6c7a8":"#f0c850"});for(const c of this.vehicles)c.kind==="sentry_cruiser"&&c.driverType==="police"&&this.wanted.stars>0&&!c.wrecked&&s.push({id:`copcar_${c.id}`,x:c.x,z:c.z,kind:"cop",color:"#c8262e",flashing:!0});if(this.mission.activeId&&this.mission.targetPos){const c={yellow:Te.colors.hudGold,blue:Te.colors.hudBlue,red:Te.colors.hudRed,green:Te.colors.hudGreen};s.push({id:"mission_target",x:this.mission.targetPos.x,z:this.mission.targetPos.z,kind:this.mission.activeId==="rush_hour"&&this.mission.stage===1?"checkpoint":"target",color:c[this.mission.targetColor]})}this.waypoint&&s.push({id:"waypoint",x:this.waypoint.x,z:this.waypoint.z,kind:"waypoint",color:Te.colors.hudPurple});let o=null,l=null;if(this.mission.activeId==="rush_hour"&&this.mission.stage===1){o={label:Te.words.checkpoint,value:`${this.mission.checkpointIndex}/${this.mission.checkpoints.length}`};const c=Math.max(0,(this.mission.timeLimit??95)-this.mission.timer);l={label:Te.words.time.toUpperCase(),value:Hh(c),urgent:c<15}}return{phase:this.phase,menuTab:this.menuTab,timeOfDayHours:this.timeOfDayHours,dayCount:this.dayCount,money:this.money,moneyDelta:this.moneyDelta?{...this.moneyDelta}:null,health:this.player.health,maxHealth:this.player.maxHealth,armour:this.player.armour,maxArmour:this.player.maxArmour,weapon:this.player.weapon,ammo:this.player.ammo,maxAmmo:this.player.maxAmmo,stars:this.wanted.stars,starsFlashing:this.wanted.flashing,evading:this.wanted.evading,districtName:Cx(this.player.x,this.player.z),streetName:Ax(this.player.x,this.player.z),vehicleName:e?kn[e.kind].name:this.lastVehicleName,vehicleLabelTimer:this.vehicleLabelTimer,vehicleSpeedKmh:e?Math.round(Math.abs(e.speed)*3.6):0,inVehicle:!!e,playerX:this.player.x,playerZ:this.player.z,playerYaw:this.player.yaw,cameraYaw:this.camera.yaw,reticleVisible:!e&&this.player.weapon==="pistol"&&this.phase==="playing",reticleRed:this.player.lockTargetIsCop,reticleLocked:this.player.lockTargetId!==null,helpTimer:this.helpTimer,contextPrompt:t,subtitle:this.mission.subtitle,titleCard:this.mission.titleCardTimer>0?{title:this.mission.titleCardText,sub:this.mission.titleCardSub,timer:this.mission.titleCardTimer}:null,missionOutcome:this.mission.outcome?{...this.mission.outcome}:null,activeMissionId:this.mission.activeId,missionTitle:this.mission.activeId?Xi(this.mission.activeId).title:null,missionProgressRow:o,missionTimeRow:l,wastedBustedTimer:this.wastedBustedTimer,blips:s,gpsRoute:this.gpsRoute,gpsColor:this.gpsColor,waypoint:this.waypoint,completedIds:[...this.mission.completedIds],stats:{...this.stats},settings:{...this.settings},demoMode:this.demoMode,demoLabel:this.demoBot.phaseLabel,resprayFlash:this.resprayFlash,hitVignette:this.hitVignette}}}function t_({hud:i}){const e=t=>{switch(t){case"yellow":return Te.colors.hudGold;case"blue":return Te.colors.hudBlue;case"red":return Te.colors.hudRed;case"green":return Te.colors.hudGreen;default:return"#ffffff"}};return K.jsxs(K.Fragment,{children:[i.hitVignette>.02&&K.jsx("div",{style:{position:"fixed",inset:0,pointerEvents:"none",background:`radial-gradient(circle, transparent 48%, rgba(200,38,46,${i.hitVignette*.55}) 100%)`,zIndex:18}}),i.resprayFlash>.02&&K.jsx("div",{style:{position:"fixed",inset:0,pointerEvents:"none",background:`rgba(255,255,255,${i.resprayFlash*.72})`,zIndex:35}}),i.reticleVisible&&K.jsx("div",{style:{position:"fixed",left:"50%",top:"50%",width:i.reticleLocked?22:14,height:i.reticleLocked?22:14,transform:"translate(-50%, -50%)",borderRadius:"50%",border:`2px solid ${i.reticleRed?Te.colors.hudRed:i.reticleLocked?Te.colors.hudGold:"#ffffff"}`,boxShadow:"0 0 4px rgba(0,0,0,0.85)",pointerEvents:"none",zIndex:19,transition:"width 0.1s, height 0.1s"},children:K.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:4,height:4,borderRadius:"50%",transform:"translate(-50%, -50%)",background:i.reticleRed?Te.colors.hudRed:"#ffffff"}})}),i.helpTimer>0&&i.phase==="playing"&&!i.demoMode&&K.jsxs("div",{style:{position:"fixed",top:18,left:20,maxWidth:310,background:"rgba(10, 12, 16, 0.78)",borderLeft:`3px solid ${Te.colors.hudGold}`,padding:"10px 14px",fontSize:13,lineHeight:1.45,color:"#f2f4f8",pointerEvents:"none",zIndex:25,opacity:i.helpTimer<1.5?i.helpTimer/1.5:1},children:[K.jsx("div",{className:"hud-condensed",style:{fontSize:14,fontWeight:700,color:Te.colors.hudGold,marginBottom:4},children:"PALMERA CITY — CONTROLS"}),K.jsxs("div",{children:[K.jsx("b",{children:"WASD"})," Move / Drive  •  ",K.jsx("b",{children:"Mouse"})," Look"]}),K.jsxs("div",{children:[K.jsx("b",{children:"Shift"})," Sprint  •  ",K.jsx("b",{children:"Space"})," Jump / Handbrake"]}),K.jsxs("div",{children:[K.jsx("b",{children:"F"})," Enter/Exit Car  •  ",K.jsx("b",{children:"Click / J"})," Attack  •  ",K.jsx("b",{children:"Q"})," Weapon"]}),K.jsxs("div",{children:[K.jsx("b",{children:"H"})," Horn  •  ",K.jsx("b",{children:"V"})," Camera  •  ",K.jsx("b",{children:"M"})," Map  •  ",K.jsx("b",{children:"Esc"})," Pause"]})]}),i.demoMode&&K.jsx("div",{style:{position:"fixed",top:18,left:"50%",transform:"translateX(-50%)",background:"rgba(10,12,16,0.82)",border:`1px solid ${Te.colors.hudGold}`,padding:"5px 16px",borderRadius:20,fontSize:13,fontWeight:700,letterSpacing:"0.08em",color:Te.colors.hudGold,pointerEvents:"none",zIndex:30},children:i.demoLabel}),i.contextPrompt&&!i.demoMode&&K.jsx("div",{style:{position:"fixed",top:i.helpTimer>0?136:20,left:20,background:"rgba(10, 12, 16, 0.82)",padding:"7px 14px",borderRadius:3,fontSize:14,fontWeight:600,pointerEvents:"none",zIndex:25},children:i.contextPrompt}),i.titleCard&&i.phase==="playing"&&K.jsxs("div",{className:"banner-anim",style:{position:"fixed",left:0,right:0,top:"28%",textAlign:"center",pointerEvents:"none",zIndex:32},children:[K.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:56,fontWeight:800,color:"#fff",letterSpacing:"0.06em"},children:i.titleCard.title}),K.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:22,fontWeight:600,color:Te.colors.hudGold},children:i.titleCard.sub})]}),i.missionOutcome&&K.jsxs("div",{className:"banner-anim",style:{position:"fixed",left:0,right:0,top:"32%",background:"rgba(0, 0, 0, 0.78)",borderTop:`2px solid ${i.missionOutcome.passed?Te.colors.hudGold:Te.colors.hudRed}`,borderBottom:`2px solid ${i.missionOutcome.passed?Te.colors.hudGold:Te.colors.hudRed}`,padding:"22px 24px",textAlign:"center",pointerEvents:"none",zIndex:36},children:[K.jsx("div",{className:"wordmark",style:{fontSize:48,color:i.missionOutcome.passed?Te.colors.hudGold:Te.colors.hudRed},children:i.missionOutcome.title}),K.jsx("div",{className:"hud-condensed",style:{fontSize:22,color:"#e6e8ec",marginTop:4},children:i.missionOutcome.reason}),i.missionOutcome.passed&&K.jsxs("div",{style:{display:"inline-flex",gap:32,marginTop:14,fontSize:18,fontWeight:600},children:[K.jsxs("div",{children:[K.jsx("span",{style:{color:"rgba(255,255,255,0.65)",marginRight:8},children:Te.words.reward}),K.jsx("span",{style:{color:Te.colors.hudGreen},children:vo(i.missionOutcome.reward)})]}),K.jsxs("div",{children:[K.jsx("span",{style:{color:"rgba(255,255,255,0.65)",marginRight:8},children:Te.words.time}),K.jsx("span",{style:{color:"#fff"},children:Hh(i.missionOutcome.duration)})]})]})]}),(i.phase==="wasted"||i.phase==="busted")&&K.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(20, 22, 26, 0.45)",backdropFilter:"grayscale(1) contrast(1.1)",display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none",zIndex:40},children:K.jsx("div",{className:"banner-anim",style:{width:"100%",padding:"28px 0",background:"linear-gradient(90deg, transparent, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.85) 80%, transparent)",textAlign:"center"},children:K.jsx("div",{className:"wordmark",style:{fontSize:64,color:i.phase==="wasted"?Te.colors.hudRed:Te.colors.hudBlue},children:i.phase==="wasted"?Te.words.wasted:Te.words.busted})})}),i.subtitle.length>0&&i.phase==="playing"&&K.jsx("div",{style:{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",maxWidth:"58vw",textAlign:"center",pointerEvents:"none",zIndex:24},children:K.jsx("span",{className:"text-outline",style:{fontSize:20,fontWeight:600,lineHeight:1.3,background:"rgba(0,0,0,0.38)",padding:"4px 12px",borderRadius:4},children:i.subtitle.map((t,s)=>K.jsx("span",{style:{color:e(t.color)},children:t.text},s))})})]})}function n_({hud:i,onClose:e,onTabChange:t,onSetWaypoint:s,onUpdateSettings:o,onNewGame:l}){const c=Dn.useRef(null),u=460,h=880;Dn.useEffect(()=>{if(i.menuTab!=="MAP")return;const p=c.current;if(!p)return;const g=p.getContext("2d");if(!g)return;const x=(T,P)=>({x:(T+h/2)/h*u,y:(P+h/2)/h*u});g.fillStyle="#25313d",g.fillRect(0,0,u,u),g.fillStyle=Te.colors.hudRadarWater;const M=x(0,xi.seaStartZ).y;g.fillRect(0,M,u,u-M);const w=x(xi.harborEdgeX,0).x;g.fillRect(0,0,w,u),g.fillStyle="#b5a37a";const S=x(-yt-14,xi.beachStartZ),y=x(yt+60,xi.seaStartZ);g.fillRect(S.x,S.y,y.x-S.x,y.y-S.y);const I=x(-yt,-yt),A=x(yt,yt);g.fillStyle="#6c737d",g.fillRect(I.x,I.y,A.x-I.x,A.y-I.y);for(let T=0;T<_n;T++)for(let P=0;P<_n;P++){const k=_a(P,T),b=x(k.minX,k.minZ),C=x(k.maxX,k.maxZ),F=Tc(P,T);g.fillStyle=(F==null?void 0:F.id)==="park"?"#3d7a47":"#2a2f38",g.fillRect(b.x,b.y,C.x-b.x,C.y-b.y)}g.fillStyle="rgba(255,255,255,0.42)",g.font='bold 13px "Barlow Condensed", sans-serif',g.textAlign="center";const E=[[fo.vista_hills.toUpperCase(),-60,-245],[fo.downtown.toUpperCase(),0,-25],[fo.mercado.toUpperCase(),220,10],[fo.harbor.toUpperCase(),-255,80],[fo.palm_beach.toUpperCase(),40,270]];for(const[T,P,k]of E){const b=x(P,k);g.fillText(T,b.x,b.y)}if(i.gpsRoute.length>1){g.strokeStyle=i.gpsColor,g.lineWidth=4,g.lineCap="round",g.beginPath();const T=x(i.gpsRoute[0].x,i.gpsRoute[0].z);g.moveTo(T.x,T.y);for(let P=1;P<i.gpsRoute.length;P++){const k=x(i.gpsRoute[P].x,i.gpsRoute[P].z);g.lineTo(k.x,k.y)}g.stroke()}for(const T of i.blips){const P=x(T.x,T.z);g.fillStyle=T.color,g.beginPath(),g.arc(P.x,P.y,T.label?9:6,0,Math.PI*2),g.fill(),g.strokeStyle="#000",g.lineWidth=1.5,g.stroke(),T.label&&(g.fillStyle="#000",g.font='bold 11px "Barlow Condensed", sans-serif',g.textAlign="center",g.textBaseline="middle",g.fillText(T.label,P.x,P.y+.5))}const z=x(i.playerX,i.playerZ);g.fillStyle="#ffffff",g.strokeStyle="#000000",g.lineWidth=2,g.beginPath(),g.arc(z.x,z.y,6,0,Math.PI*2),g.fill(),g.stroke()},[i,u]);const f=p=>{const g=p.currentTarget.getBoundingClientRect(),x=(p.clientX-g.left)/g.width,M=(p.clientY-g.top)/g.height,w=(x-.5)*h,S=(M-.5)*h;s({x:w,z:S})},v=Math.round(i.completedIds.length/qr.length*100);return K.jsxs("div",{style:{position:"fixed",inset:0,background:"rgba(10, 12, 16, 0.9)",backdropFilter:"blur(6px)",display:"flex",flexDirection:"column",zIndex:50,padding:"26px 40px"},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",borderBottom:"1px solid rgba(255,255,255,0.18)",paddingBottom:14},children:[K.jsxs("div",{children:[K.jsx("div",{className:"wordmark",style:{fontSize:34,color:"#fff",lineHeight:1},children:Te.title}),K.jsxs("div",{className:"hud-condensed",style:{fontSize:16,color:Te.colors.hudGold,marginTop:2},children:[Te.cityName.toUpperCase()," — ",Te.playerName.toUpperCase()]})]}),K.jsxs("div",{style:{display:"flex",alignItems:"center",gap:24,fontSize:15},children:[K.jsxs("div",{style:{textAlign:"right"},children:[K.jsxs("div",{style:{color:"rgba(255,255,255,0.65)",fontSize:12},children:["DAY ",i.dayCount,"  •  ",Dx(i.timeOfDayHours)]}),K.jsx("div",{className:"hud-money",style:{fontSize:26,color:Te.colors.hudGreen},children:vo(i.money)})]}),K.jsx("button",{onClick:e,style:{background:"#fff",color:"#000",border:"none",padding:"8px 18px",fontFamily:"'Barlow Condensed', sans-serif",fontSize:16,fontWeight:700,cursor:"pointer"},children:"RESUME"})]})]}),K.jsx("div",{style:{display:"flex",gap:6,marginTop:14,marginBottom:18},children:Te.words.menuTabs.map(p=>{const g=i.menuTab===p;return K.jsx("button",{onClick:()=>t(p),style:{flex:1,maxWidth:180,padding:"9px 14px",background:g?"#fff":"rgba(255,255,255,0.08)",color:g?"#000":"#fff",border:"none",borderTop:`3px solid ${g?Te.colors.hudGold:"transparent"}`,fontFamily:"'Barlow Condensed', sans-serif",fontSize:17,fontWeight:700,letterSpacing:"0.06em",cursor:"pointer"},children:p},p)})}),K.jsxs("div",{style:{flex:1,overflowY:"auto",display:"flex",gap:28,alignItems:"flex-start"},children:[i.menuTab==="MAP"&&K.jsxs(K.Fragment,{children:[K.jsx("canvas",{ref:c,width:u,height:u,onClick:f,style:{width:Math.min(u,460),maxWidth:"100%",aspectRatio:"1",border:"2px solid rgba(255,255,255,0.28)",cursor:"crosshair"}}),K.jsxs("div",{style:{minWidth:220,display:"flex",flexDirection:"column",gap:10},children:[K.jsx("div",{className:"hud-condensed",style:{fontSize:20,fontWeight:700,color:Te.colors.hudGold},children:"LEGEND"}),K.jsx("div",{style:{fontSize:14,color:"rgba(255,255,255,0.8)"},children:"Click anywhere on the map to drop a purple GPS waypoint."}),K.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:7,fontSize:14,marginTop:4},children:[K.jsxs("div",{children:[K.jsx("b",{style:{color:"#f0c850"},children:"R / D / V"})," — Story Missions"]}),K.jsxs("div",{children:[K.jsx("b",{style:{color:"#f0c850"},children:"S"})," — Respray Shop ($250)"]}),K.jsxs("div",{children:[K.jsx("b",{style:{color:"#5ec96f"},children:"H"})," — Palmera General"]}),K.jsxs("div",{children:[K.jsx("b",{style:{color:"#5aa9e6"},children:"P"})," — PCPD Station"]}),K.jsxs("div",{children:[K.jsx("b",{style:{color:"#b26ef0"},children:"●"})," — Your Waypoint"]}),K.jsxs("div",{children:[K.jsx("b",{style:{color:"#fff"},children:"●"})," — ",Te.playerName]})]}),i.waypoint&&K.jsx("button",{onClick:()=>s(null),style:{marginTop:8,padding:"7px 14px",background:"rgba(178,110,240,0.25)",border:"1px solid #b26ef0",color:"#fff",cursor:"pointer"},children:"Clear Waypoint"}),K.jsx("div",{style:{marginTop:12,fontSize:13,color:"rgba(255,255,255,0.55)"},children:Ec.map(p=>p.name).join(" • ")})]})]}),i.menuTab==="BRIEF"&&K.jsxs("div",{style:{maxWidth:680,display:"flex",flexDirection:"column",gap:14},children:[K.jsx("div",{className:"hud-condensed",style:{fontSize:22,fontWeight:700,color:Te.colors.hudGold},children:"STORY JOBS"}),qr.map(p=>{const g=i.completedIds.includes(p.id),x=i.activeMissionId===p.id;return K.jsxs("div",{style:{background:"rgba(255,255,255,0.06)",borderLeft:`4px solid ${g?Te.colors.hudGreen:x?Te.colors.hudGold:"#5a6270"}`,padding:"12px 16px"},children:[K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[K.jsxs("div",{className:"hud-condensed",style:{fontSize:20,fontWeight:700},children:[p.title," ",K.jsxs("span",{style:{color:"rgba(255,255,255,0.55)",fontSize:15},children:["(",p.giver,")"]})]}),K.jsx("div",{className:"hud-condensed",style:{fontSize:15,fontWeight:700,color:g?Te.colors.hudGreen:x?Te.colors.hudGold:"#cfd5dc"},children:g?"PASSED":x?"ACTIVE":vo(p.reward)})]}),K.jsx("div",{style:{fontSize:14,color:"rgba(255,255,255,0.78)",marginTop:4},children:p.description})]},p.id)})]}),i.menuTab==="STATS"&&K.jsxs("div",{style:{maxWidth:520,width:"100%"},children:[K.jsx("div",{className:"hud-condensed",style:{fontSize:22,fontWeight:700,color:Te.colors.hudGold,marginBottom:12},children:"PALMERA CITY STATS"}),[["Progress",`${v}% (${i.completedIds.length}/${qr.length})`],["Time Played",Hh(i.stats.timePlayedSec)],["Distance Traveled",`${(i.stats.distanceMeters/1e3).toFixed(2)} km`],["Cars Stolen",String(i.stats.carsStolen)],["People Knocked Down",String(i.stats.peopleKnockedDown)],["Shots Fired",String(i.stats.shotsFired)],["Max Wanted Stars",String(i.stats.maxStars)],["Times Wasted",String(i.stats.timesWasted)],["Times Busted",String(i.stats.timesBusted)],["Resprays Used",String(i.stats.respraysUsed)]].map(([p,g])=>K.jsxs("div",{style:{display:"flex",justifyContent:"space-between",padding:"8px 12px",borderBottom:"1px solid rgba(255,255,255,0.1)",fontSize:15},children:[K.jsx("span",{style:{color:"rgba(255,255,255,0.72)"},children:p}),K.jsx("span",{style:{fontWeight:700},children:g})]},p))]}),i.menuTab==="SETTINGS"&&K.jsxs("div",{style:{maxWidth:520,width:"100%",display:"flex",flexDirection:"column",gap:14},children:[K.jsx("div",{className:"hud-condensed",style:{fontSize:22,fontWeight:700,color:Te.colors.hudGold},children:"SETTINGS"}),K.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[K.jsx("span",{children:"Time of Day"}),K.jsxs("select",{value:i.settings.timePreset,onChange:p=>o({timePreset:p.target.value}),style:{background:"#1e242e",color:"#fff",border:"1px solid #555",padding:"5px 10px"},children:[K.jsx("option",{value:"auto",children:"Auto (Cycle)"}),K.jsx("option",{value:"day",children:"Day"}),K.jsx("option",{value:"sunset",children:"Sunset"}),K.jsx("option",{value:"night",children:"Night"})]})]}),K.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[K.jsxs("span",{children:["Mouse Sensitivity (",i.settings.mouseSensitivity.toFixed(1),")"]}),K.jsx("input",{type:"range",min:"0.3",max:"2.2",step:"0.1",value:i.settings.mouseSensitivity,onChange:p=>o({mouseSensitivity:parseFloat(p.target.value)})})]}),K.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[K.jsxs("span",{children:["Volume (",Math.round(i.settings.volume*100),"%)"]}),K.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:i.settings.volume,onChange:p=>o({volume:parseFloat(p.target.value)})})]}),K.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[K.jsx("span",{children:"Invert Mouse Look"}),K.jsx("input",{type:"checkbox",checked:i.settings.invertLook,onChange:p=>o({invertLook:p.target.checked})})]}),K.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[K.jsx("span",{children:"Shadows"}),K.jsx("input",{type:"checkbox",checked:i.settings.shadows,onChange:p=>o({shadows:p.target.checked})})]}),K.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[K.jsx("span",{children:"Rotate Radar"}),K.jsx("input",{type:"checkbox",checked:i.settings.rotateRadar,onChange:p=>o({rotateRadar:p.target.checked})})]}),K.jsx("div",{style:{marginTop:8},children:K.jsx("button",{onClick:l,style:{background:"rgba(200,38,46,0.28)",border:`1px solid ${Te.colors.hudRed}`,color:"#fff",padding:"8px 18px",fontWeight:700,cursor:"pointer"},children:"Start a New Game"})}),K.jsxs("div",{style:{fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.5,marginTop:6},children:[K.jsx("b",{children:"Controls:"})," WASD move/drive • Mouse look (click locks pointer, drag works) • Shift sprint • Space jump/handbrake • F enter/exit • Click/J attack • Q weapon • H horn • V camera • M map • Esc pause"]})]})]})]})}function i_({hud:i,isMobile:e}){const t=Dn.useRef(null),s=e?132:178;Dn.useEffect(()=>{const c=t.current;if(!c)return;const u=c.getContext("2d");if(!u)return;const h=Math.min(window.devicePixelRatio||1,2);c.width=s*h,c.height=s*h,u.setTransform(h,0,0,h,0,0);const f=s/2,v=s/2,p=s/2-4,g=e?.56:.68,x=i.settings.rotateRadar,M=x?i.cameraYaw:0;u.clearRect(0,0,s,s),u.save(),u.beginPath(),u.roundRect(4,4,s-8,s-8,12),u.clip(),u.fillStyle=Te.colors.hudRadarBg,u.fillRect(0,0,s,s),u.translate(f,v),x&&u.rotate(M),u.scale(g,g),u.translate(-i.playerX,-i.playerZ),u.fillStyle=Te.colors.hudRadarWater,u.fillRect(-1e3,xi.seaStartZ,2e3,600),u.fillRect(-1e3,-1e3,1e3+xi.harborEdgeX,2e3),u.fillStyle="#807558",u.fillRect(-yt-16,xi.beachStartZ,yt*2+80,xi.seaStartZ-xi.beachStartZ),u.fillStyle=Te.colors.hudRadarRoad,u.fillRect(-yt,-yt,yt*2,yt*2);for(let A=0;A<_n;A++)for(let E=0;E<_n;E++){const z=_a(E,A),T=Tc(E,A);u.fillStyle=(T==null?void 0:T.id)==="park"?Te.colors.hudRadarPark:"#262b33",u.fillRect(z.minX,z.minZ,Hn,Hn)}u.strokeStyle="rgba(255,255,255,0.12)",u.lineWidth=1;for(const A of ut)u.beginPath(),u.moveTo(-yt,A),u.lineTo(yt,A),u.stroke(),u.beginPath(),u.moveTo(A,-yt),u.lineTo(A,yt),u.stroke();if(i.gpsRoute.length>1){u.strokeStyle=i.gpsColor,u.lineWidth=5.5,u.lineCap="round",u.lineJoin="round",u.beginPath(),u.moveTo(i.gpsRoute[0].x,i.gpsRoute[0].z);for(let A=1;A<i.gpsRoute.length;A++)u.lineTo(i.gpsRoute[A].x,i.gpsRoute[A].z);u.stroke()}u.restore();const w=(A,E)=>{let z=(A-i.playerX)*g,T=(E-i.playerZ)*g;if(x){const b=Math.cos(M),C=Math.sin(M),F=z*b-T*C,W=z*C+T*b;z=F,T=W}const P=p-10,k=Math.hypot(z,T);return k>P&&(z=z/k*P,T=T/k*P),{x:f+z,y:v+T}},S=Math.floor(Date.now()/220)%2===0;for(const A of i.blips){const E=w(A.x,A.z);u.save(),A.kind==="cop"?(u.fillStyle=S?"#ff333b":"#3d8bff",u.beginPath(),u.arc(E.x,E.y,4.5,0,Math.PI*2),u.fill(),u.strokeStyle="#000",u.lineWidth=1.2,u.stroke()):A.label?(u.fillStyle=A.color,u.beginPath(),u.arc(E.x,E.y,7.5,0,Math.PI*2),u.fill(),u.strokeStyle="#000",u.lineWidth=1.4,u.stroke(),u.fillStyle="#000",u.font='bold 10px "Barlow Condensed", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(A.label,E.x,E.y+.5)):(u.fillStyle=A.color,u.beginPath(),u.arc(E.x,E.y,A.kind==="waypoint"?6:5.5,0,Math.PI*2),u.fill(),u.strokeStyle="#000",u.lineWidth=1.4,u.stroke()),u.restore()}const y=w(i.playerX,i.playerZ-1e3);u.fillStyle="#000",u.beginPath(),u.arc(y.x,y.y,7,0,Math.PI*2),u.fill(),u.fillStyle="#fff",u.font='bold 10px "Barlow Condensed", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText("N",y.x,y.y+.5),u.save(),u.translate(f,v);const I=x?i.cameraYaw-i.playerYaw+Math.PI:-i.playerYaw+Math.PI;u.rotate(I),u.fillStyle="#ffffff",u.strokeStyle="#000000",u.lineWidth=1.5,u.beginPath(),u.moveTo(0,-7),u.lineTo(5.5,6),u.lineTo(0,3),u.lineTo(-5.5,6),u.closePath(),u.fill(),u.stroke(),u.restore(),u.strokeStyle="rgba(0,0,0,0.88)",u.lineWidth=4,u.beginPath(),u.roundRect(4,4,s-8,s-8,12),u.stroke()},[i,s,e]);const o=Math.max(0,Math.min(100,i.health/i.maxHealth*100)),l=Math.max(0,Math.min(100,i.armour/i.maxArmour*100));return K.jsxs("div",{style:{position:"absolute",...e?{top:14,left:14}:{bottom:20,left:20},width:s,pointerEvents:"none",zIndex:20},children:[K.jsx("canvas",{ref:t,style:{width:s,height:s,borderRadius:12,boxShadow:"0 4px 16px rgba(0,0,0,0.55)"}}),K.jsxs("div",{style:{display:"flex",gap:4,marginTop:5,padding:"0 4px"},children:[K.jsx("div",{style:{flex:1,height:8,background:"rgba(0,0,0,0.68)",borderRadius:2,overflow:"hidden",border:"1px solid rgba(0,0,0,0.8)"},children:K.jsx("div",{style:{width:`${o}%`,height:"100%",background:i.health<25?Te.colors.hudRed:Te.colors.hudHealth,transition:"width 0.12s linear"}})}),K.jsx("div",{style:{flex:1,height:8,background:"rgba(0,0,0,0.68)",borderRadius:2,overflow:"hidden",border:"1px solid rgba(0,0,0,0.8)"},children:K.jsx("div",{style:{width:`${l}%`,height:"100%",background:Te.colors.hudArmour,transition:"width 0.12s linear"}})})]})]})}function r_({hud:i}){return K.jsxs("div",{style:{position:"absolute",top:18,right:22,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6,pointerEvents:"none",zIndex:20},children:[K.jsx("div",{style:{display:"flex",alignItems:"center",gap:8},children:K.jsxs("div",{style:{background:"rgba(0,0,0,0.55)",border:"1px solid rgba(255,255,255,0.18)",borderRadius:4,padding:"3px 9px",display:"flex",alignItems:"center",gap:6},children:[i.weapon==="pistol"?K.jsx("svg",{width:"24",height:"16",viewBox:"0 0 24 16",fill:"#ffffff",children:K.jsx("path",{d:"M2 3h19v4h-6l-2 7h-4l1-7H2V3z"})}):K.jsx("svg",{width:"20",height:"18",viewBox:"0 0 20 18",fill:"#ffffff",children:K.jsx("path",{d:"M4 6h12v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6zM5 3h2v3H5zM8 2h2v4H8zM11 2h2v4h-2zM14 3h2v3h-2z"})}),K.jsx("span",{className:"hud-condensed text-outline",style:{fontSize:16,fontWeight:700,letterSpacing:"0.04em"},children:i.weapon==="pistol"?`${i.ammo}/${i.maxAmmo}`:"FISTS"})]})}),i.stars>0&&K.jsx("div",{style:{display:"flex",gap:3},className:i.starsFlashing?"star-flash":void 0,children:Array.from({length:5},(e,t)=>{const s=t<i.stars;return K.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",style:{filter:"drop-shadow(0 2px 2px rgba(0,0,0,0.85))",opacity:s?1:.25},children:K.jsx("path",{d:"M12 2l2.9 6.2 6.8.9-5 4.8 1.2 6.8L12 17.5 6.1 20.7l1.2-6.8-5-4.8 6.8-.9L12 2z",fill:s?"#ffffff":"#000000",stroke:"#000000",strokeWidth:"1.6"})},t)})}),K.jsx("div",{className:"hud-money",style:{fontSize:34,lineHeight:1,color:"#ffffff"},children:vo(i.money)}),i.moneyDelta&&K.jsx("div",{className:"hud-money delta-anim",style:{fontSize:24,lineHeight:1,color:i.moneyDelta.amount>=0?Te.colors.hudGreen:Te.colors.hudRed},children:i.moneyDelta.amount>=0?`+${vo(i.moneyDelta.amount)}`:vo(i.moneyDelta.amount)},i.moneyDelta.id),i.missionProgressRow&&K.jsxs("div",{style:{marginTop:8,display:"flex",flexDirection:"column",gap:4,minWidth:168},children:[K.jsxs("div",{style:{background:"rgba(10,12,16,0.78)",padding:"4px 10px",borderLeft:`3px solid ${Te.colors.hudGold}`,display:"flex",justifyContent:"space-between",gap:14},children:[K.jsx("span",{className:"hud-condensed",style:{fontSize:14,color:"rgba(255,255,255,0.78)",fontWeight:600},children:i.missionProgressRow.label}),K.jsx("span",{className:"hud-condensed",style:{fontSize:18,color:"#fff",fontWeight:700},children:i.missionProgressRow.value})]}),i.missionTimeRow&&K.jsxs("div",{style:{background:"rgba(10,12,16,0.78)",padding:"4px 10px",borderLeft:`3px solid ${i.missionTimeRow.urgent?Te.colors.hudRed:"#ffffff"}`,display:"flex",justifyContent:"space-between",gap:14},children:[K.jsx("span",{className:"hud-condensed",style:{fontSize:14,color:"rgba(255,255,255,0.78)",fontWeight:600},children:i.missionTimeRow.label}),K.jsx("span",{className:"hud-condensed",style:{fontSize:18,fontWeight:700,color:i.missionTimeRow.urgent?Te.colors.hudRed:"#fff"},children:i.missionTimeRow.value})]})]})]})}function s_({touchRef:i,inVehicle:e,onEnterExit:t,onSwitchWeapon:s,onPause:o}){const l=Dn.useRef(null),c=Dn.useRef(null),u={width:58,height:58,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.45)",background:"rgba(10,12,16,0.62)",color:"#fff",fontFamily:"'Barlow Condensed', sans-serif",fontSize:13,fontWeight:700,letterSpacing:"0.04em",display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none"};return K.jsxs("div",{style:{position:"fixed",inset:0,pointerEvents:"none",zIndex:30},children:[K.jsx("div",{style:{position:"absolute",top:60,right:0,width:"50%",height:"62%",pointerEvents:"auto",touchAction:"none"},onPointerDown:h=>{c.current={x:h.clientX,y:h.clientY}},onPointerMove:h=>{c.current&&(i.current.lookDeltaX+=(h.clientX-c.current.x)*.006,i.current.lookDeltaY+=(h.clientY-c.current.y)*.005,c.current={x:h.clientX,y:h.clientY})},onPointerUp:()=>{c.current=null},onPointerCancel:()=>{c.current=null}}),K.jsx("button",{onClick:o,style:{position:"absolute",top:14,left:"50%",transform:"translateX(-50%)",pointerEvents:"auto",background:"rgba(10,12,16,0.72)",border:"1px solid rgba(255,255,255,0.4)",color:"#fff",borderRadius:6,padding:"6px 14px",fontSize:13,fontWeight:700},children:"PAUSE"}),K.jsx("div",{style:{position:"absolute",bottom:24,left:24,width:112,height:112,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.35)",background:"rgba(10,12,16,0.45)",pointerEvents:"auto",touchAction:"none"},onPointerDown:h=>{const f=h.currentTarget.getBoundingClientRect();l.current={x:f.left+f.width/2,y:f.top+f.height/2},h.currentTarget.setPointerCapture(h.pointerId)},onPointerMove:h=>{if(!l.current)return;const f=(h.clientX-l.current.x)/42,v=(h.clientY-l.current.y)/42,p=Math.hypot(f,v);i.current.moveX=p>1?f/p:f,i.current.moveY=p>1?v/p:v},onPointerUp:()=>{l.current=null,i.current.moveX=0,i.current.moveY=0},onPointerCancel:()=>{l.current=null,i.current.moveX=0,i.current.moveY=0}}),K.jsxs("div",{style:{position:"absolute",bottom:24,right:20,display:"grid",gridTemplateColumns:"58px 58px",gap:12,pointerEvents:"auto"},children:[K.jsx("button",{style:u,onClick:t,children:e?"EXIT":"CAR"}),K.jsx("button",{style:u,onClick:s,children:"GUN"}),K.jsx("button",{style:u,onPointerDown:()=>{i.current.jumpBrake=!0},onPointerUp:()=>{i.current.jumpBrake=!1},onPointerCancel:()=>{i.current.jumpBrake=!1},children:e?"BRAKE":"JUMP"}),K.jsx("button",{style:{...u,background:"rgba(200,38,46,0.72)"},onPointerDown:()=>{i.current.hit=!0},onPointerUp:()=>{i.current.hit=!1},onPointerCancel:()=>{i.current.hit=!1},children:"HIT"})]})]})}function o_({hud:i,isMobile:e,touchRef:t,onClosePause:s,onTabChange:o,onSetWaypoint:l,onUpdateSettings:c,onNewGame:u,onMobileEnterExit:h,onMobileSwitchWeapon:f,onMobilePause:v}){return K.jsxs("div",{style:{position:"fixed",inset:0,pointerEvents:"none",zIndex:10},children:[i.phase!=="paused"&&K.jsxs(K.Fragment,{children:[K.jsx(i_,{hud:i,isMobile:e}),K.jsx(r_,{hud:i}),!e&&K.jsxs("div",{style:{position:"absolute",bottom:22,right:24,textAlign:"right",pointerEvents:"none",zIndex:20},children:[i.vehicleName&&(i.vehicleLabelTimer>0||i.inVehicle)&&K.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:28,fontStyle:"italic",fontWeight:700,color:"#ffffff",lineHeight:1.05},children:i.vehicleName}),K.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:19,fontWeight:600,color:"rgba(255,255,255,0.88)",lineHeight:1.15},children:i.streetName}),K.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:22,fontWeight:700,color:"#ffffff",lineHeight:1.05},children:i.districtName})]}),K.jsx(t_,{hud:i}),e&&i.phase==="playing"&&K.jsx(s_,{touchRef:t,inVehicle:i.inVehicle,onEnterExit:h,onSwitchWeapon:f,onPause:v})]}),i.phase==="paused"&&K.jsx("div",{style:{pointerEvents:"auto"},children:K.jsx(n_,{hud:i,onClose:s,onTabChange:o,onSetWaypoint:l,onUpdateSettings:c,onNewGame:u})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gh="170",a_=0,Hm=1,l_=2,$0=1,Z0=2,dr=3,Kr=0,Vn=1,ai=2,$r=0,xo=1,Vm=2,Gm=3,Wm=4,c_=5,ys=100,u_=101,d_=102,h_=103,f_=104,p_=200,m_=201,g_=202,v_=203,Qd=204,Jd=205,x_=206,__=207,y_=208,S_=209,M_=210,w_=211,E_=212,T_=213,C_=214,eh=0,th=1,nh=2,Mo=3,ih=4,rh=5,sh=6,oh=7,K0=0,A_=1,R_=2,Zr=0,b_=1,P_=2,I_=3,Q0=4,L_=5,D_=6,k_=7,J0=300,wo=301,Eo=302,ah=303,lh=304,Ac=306,hr=1e3,Ms=1001,ch=1002,Di=1003,N_=1004,Fl=1005,ji=1006,xd=1007,ws=1008,gr=1009,eg=1010,tg=1011,Sa=1012,Wh=1013,Es=1014,fr=1015,wa=1016,Xh=1017,jh=1018,To=1020,ng=35902,ig=1021,rg=1022,Li=1023,sg=1024,og=1025,_o=1026,Co=1027,ag=1028,Yh=1029,lg=1030,qh=1031,$h=1033,dc=33776,hc=33777,fc=33778,pc=33779,uh=35840,dh=35841,hh=35842,fh=35843,ph=36196,mh=37492,gh=37496,vh=37808,xh=37809,_h=37810,yh=37811,Sh=37812,Mh=37813,wh=37814,Eh=37815,Th=37816,Ch=37817,Ah=37818,Rh=37819,bh=37820,Ph=37821,mc=36492,Ih=36494,Lh=36495,cg=36283,Dh=36284,kh=36285,Nh=36286,U_=3200,z_=3201,ug=0,F_=1,jr="",wn="srgb",Ro="srgb-linear",Rc="linear",Ft="srgb",Qs=7680,Xm=519,O_=512,B_=513,H_=514,dg=515,V_=516,G_=517,W_=518,X_=519,jm=35044,Ym="300 es",pr=2e3,_c=2001;class bo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=Math.PI/180,Uh=180/Math.PI;function Ea(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function Jn(i,e,t){return Math.max(e,Math.min(t,i))}function j_(i,e){return(i%e+e)%e}function yd(i,e,t){return(1-t)*i+t*e}function ua(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(e=0,t=0){Rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Jn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*o+e.x,this.y=l*o+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,s,o,l,c,u,h,f){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,u,h,f)}set(e,t,s,o,l,c,u,h,f){const v=this.elements;return v[0]=e,v[1]=o,v[2]=u,v[3]=t,v[4]=l,v[5]=h,v[6]=s,v[7]=c,v[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,c=s[0],u=s[3],h=s[6],f=s[1],v=s[4],p=s[7],g=s[2],x=s[5],M=s[8],w=o[0],S=o[3],y=o[6],I=o[1],A=o[4],E=o[7],z=o[2],T=o[5],P=o[8];return l[0]=c*w+u*I+h*z,l[3]=c*S+u*A+h*T,l[6]=c*y+u*E+h*P,l[1]=f*w+v*I+p*z,l[4]=f*S+v*A+p*T,l[7]=f*y+v*E+p*P,l[2]=g*w+x*I+M*z,l[5]=g*S+x*A+M*T,l[8]=g*y+x*E+M*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],v=e[8];return t*c*v-t*u*f-s*l*v+s*u*h+o*l*f-o*c*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],v=e[8],p=v*c-u*f,g=u*h-v*l,x=f*l-c*h,M=t*p+s*g+o*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=p*w,e[1]=(o*f-v*s)*w,e[2]=(u*s-o*c)*w,e[3]=g*w,e[4]=(v*t-o*h)*w,e[5]=(o*l-u*t)*w,e[6]=x*w,e[7]=(s*h-f*t)*w,e[8]=(c*t-s*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,c,u){const h=Math.cos(l),f=Math.sin(l);return this.set(s*h,s*f,-s*(h*c+f*u)+c+e,-o*f,o*h,-o*(-f*c+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Sd.makeScale(e,t)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sd=new _t;function hg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Y_(){const i=yc("canvas");return i.style.display="block",i}const qm={};function va(i){i in qm||(qm[i]=!0,console.warn(i))}function q_(i,e,t){return new Promise(function(s,o){function l(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function $_(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Z_(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Lt={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ft&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ft&&(i.r=yo(i.r),i.g=yo(i.g),i.b=yo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jr?Rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const $m=[.64,.33,.3,.6,.15,.06],Zm=[.2126,.7152,.0722],Km=[.3127,.329],Qm=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Lt.define({[Ro]:{primaries:$m,whitePoint:Km,transfer:Rc,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:Zm,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:$m,whitePoint:Km,transfer:Ft,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:Zm,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});let Js;class K_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Js===void 0&&(Js=yc("canvas")),Js.width=e.width,Js.height=e.height;const s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=mr(l[c]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(mr(t[s]/255)*255):t[s]=mr(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Q_=0;class fg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Ea(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?l.push(Md(o[c].image)):l.push(Md(o[c]))}else l=Md(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function Md(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?K_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let J_=0;class Gn extends bo{constructor(e=Gn.DEFAULT_IMAGE,t=Gn.DEFAULT_MAPPING,s=Ms,o=Ms,l=ji,c=ws,u=Li,h=gr,f=Gn.DEFAULT_ANISOTROPY,v=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Ea(),this.name="",this.source=new fg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==J0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=J0;Gn.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,t=0,s=0,o=1){Jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,f=h[0],v=h[4],p=h[8],g=h[1],x=h[5],M=h[9],w=h[2],S=h[6],y=h[10];if(Math.abs(v-g)<.01&&Math.abs(p-w)<.01&&Math.abs(M-S)<.01){if(Math.abs(v+g)<.1&&Math.abs(p+w)<.1&&Math.abs(M+S)<.1&&Math.abs(f+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(f+1)/2,E=(x+1)/2,z=(y+1)/2,T=(v+g)/4,P=(p+w)/4,k=(M+S)/4;return A>E&&A>z?A<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(A),o=T/s,l=P/s):E>z?E<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(E),s=T/o,l=k/o):z<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(z),s=P/l,o=k/l),this.set(s,o,l,t),this}let I=Math.sqrt((S-M)*(S-M)+(p-w)*(p-w)+(g-v)*(g-v));return Math.abs(I)<.001&&(I=1),this.x=(S-M)/I,this.y=(p-w)/I,this.z=(g-v)/I,this.w=Math.acos((f+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ey extends bo{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Gn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const c=s.count;for(let u=0;u<c;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new fg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ts extends ey{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class pg extends Gn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Di,this.minFilter=Di,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ty extends Gn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Di,this.minFilter=Di,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ta{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,c,u){let h=s[o+0],f=s[o+1],v=s[o+2],p=s[o+3];const g=l[c+0],x=l[c+1],M=l[c+2],w=l[c+3];if(u===0){e[t+0]=h,e[t+1]=f,e[t+2]=v,e[t+3]=p;return}if(u===1){e[t+0]=g,e[t+1]=x,e[t+2]=M,e[t+3]=w;return}if(p!==w||h!==g||f!==x||v!==M){let S=1-u;const y=h*g+f*x+v*M+p*w,I=y>=0?1:-1,A=1-y*y;if(A>Number.EPSILON){const z=Math.sqrt(A),T=Math.atan2(z,y*I);S=Math.sin(S*T)/z,u=Math.sin(u*T)/z}const E=u*I;if(h=h*S+g*E,f=f*S+x*E,v=v*S+M*E,p=p*S+w*E,S===1-u){const z=1/Math.sqrt(h*h+f*f+v*v+p*p);h*=z,f*=z,v*=z,p*=z}}e[t]=h,e[t+1]=f,e[t+2]=v,e[t+3]=p}static multiplyQuaternionsFlat(e,t,s,o,l,c){const u=s[o],h=s[o+1],f=s[o+2],v=s[o+3],p=l[c],g=l[c+1],x=l[c+2],M=l[c+3];return e[t]=u*M+v*p+h*x-f*g,e[t+1]=h*M+v*g+f*p-u*x,e[t+2]=f*M+v*x+u*g-h*p,e[t+3]=v*M-u*p-h*g-f*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,c=e._order,u=Math.cos,h=Math.sin,f=u(s/2),v=u(o/2),p=u(l/2),g=h(s/2),x=h(o/2),M=h(l/2);switch(c){case"XYZ":this._x=g*v*p+f*x*M,this._y=f*x*p-g*v*M,this._z=f*v*M+g*x*p,this._w=f*v*p-g*x*M;break;case"YXZ":this._x=g*v*p+f*x*M,this._y=f*x*p-g*v*M,this._z=f*v*M-g*x*p,this._w=f*v*p+g*x*M;break;case"ZXY":this._x=g*v*p-f*x*M,this._y=f*x*p+g*v*M,this._z=f*v*M+g*x*p,this._w=f*v*p-g*x*M;break;case"ZYX":this._x=g*v*p-f*x*M,this._y=f*x*p+g*v*M,this._z=f*v*M-g*x*p,this._w=f*v*p+g*x*M;break;case"YZX":this._x=g*v*p+f*x*M,this._y=f*x*p+g*v*M,this._z=f*v*M-g*x*p,this._w=f*v*p-g*x*M;break;case"XZY":this._x=g*v*p-f*x*M,this._y=f*x*p-g*v*M,this._z=f*v*M+g*x*p,this._w=f*v*p+g*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],c=t[1],u=t[5],h=t[9],f=t[2],v=t[6],p=t[10],g=s+u+p;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(v-h)*x,this._y=(l-f)*x,this._z=(c-o)*x}else if(s>u&&s>p){const x=2*Math.sqrt(1+s-u-p);this._w=(v-h)/x,this._x=.25*x,this._y=(o+c)/x,this._z=(l+f)/x}else if(u>p){const x=2*Math.sqrt(1+u-s-p);this._w=(l-f)/x,this._x=(o+c)/x,this._y=.25*x,this._z=(h+v)/x}else{const x=2*Math.sqrt(1+p-s-u);this._w=(c-o)/x,this._x=(l+f)/x,this._y=(h+v)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jn(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,c=e._w,u=t._x,h=t._y,f=t._z,v=t._w;return this._x=s*v+c*u+o*f-l*h,this._y=o*v+c*h+l*u-s*f,this._z=l*v+c*f+s*h-o*u,this._w=c*v-s*u-o*h-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,c=this._w;let u=c*e._w+s*e._x+o*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=s,this._y=o,this._z=l,this;const h=1-u*u;if(h<=Number.EPSILON){const x=1-t;return this._w=x*c+t*this._w,this._x=x*s+t*this._x,this._y=x*o+t*this._y,this._z=x*l+t*this._z,this.normalize(),this}const f=Math.sqrt(h),v=Math.atan2(f,u),p=Math.sin((1-t)*v)/f,g=Math.sin(t*v)/f;return this._w=c*p+this._w*g,this._x=s*p+this._x*g,this._y=o*p+this._y*g,this._z=l*p+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,t=0,s=0){ne.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(e0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(e0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,c=e.y,u=e.z,h=e.w,f=2*(c*o-u*s),v=2*(u*t-l*o),p=2*(l*s-c*t);return this.x=t+h*f+c*p-u*v,this.y=s+h*v+u*f-l*p,this.z=o+h*p+l*v-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,c=t.x,u=t.y,h=t.z;return this.x=o*h-l*u,this.y=l*c-s*h,this.z=s*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Jn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wd=new ne,e0=new Ta;class Ca{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=l.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Ai):Ai.fromBufferAttribute(l,c),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ol.copy(s.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Bl.subVectors(this.max,da),eo.subVectors(e.a,da),to.subVectors(e.b,da),no.subVectors(e.c,da),Or.subVectors(to,eo),Br.subVectors(no,to),hs.subVectors(eo,no);let t=[0,-Or.z,Or.y,0,-Br.z,Br.y,0,-hs.z,hs.y,Or.z,0,-Or.x,Br.z,0,-Br.x,hs.z,0,-hs.x,-Or.y,Or.x,0,-Br.y,Br.x,0,-hs.y,hs.x,0];return!Ed(t,eo,to,no,Bl)||(t=[1,0,0,0,1,0,0,0,1],!Ed(t,eo,to,no,Bl))?!1:(Hl.crossVectors(Or,Br),t=[Hl.x,Hl.y,Hl.z],Ed(t,eo,to,no,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const sr=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Ai=new ne,Ol=new Ca,eo=new ne,to=new ne,no=new ne,Or=new ne,Br=new ne,hs=new ne,da=new ne,Bl=new ne,Hl=new ne,fs=new ne;function Ed(i,e,t,s,o){for(let l=0,c=i.length-3;l<=c;l+=3){fs.fromArray(i,l);const u=o.x*Math.abs(fs.x)+o.y*Math.abs(fs.y)+o.z*Math.abs(fs.z),h=e.dot(fs),f=t.dot(fs),v=s.dot(fs);if(Math.max(-Math.max(h,f,v),Math.min(h,f,v))>u)return!1}return!0}const ny=new Ca,ha=new ne,Td=new ne;class Aa{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):ny.setFromPoints(e).getCenter(s);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);const t=ha.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(ha,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(Td)),this.expandByPoint(ha.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const or=new ne,Cd=new ne,Vl=new ne,Hr=new ne,Ad=new ne,Gl=new ne,Rd=new ne;class Zh{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){Cd.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(Cd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Vl),u=Hr.dot(this.direction),h=-Hr.dot(Vl),f=Hr.lengthSq(),v=Math.abs(1-c*c);let p,g,x,M;if(v>0)if(p=c*h-u,g=c*u-h,M=l*v,p>=0)if(g>=-M)if(g<=M){const w=1/v;p*=w,g*=w,x=p*(p+c*g+2*u)+g*(c*p+g+2*h)+f}else g=l,p=Math.max(0,-(c*g+u)),x=-p*p+g*(g+2*h)+f;else g=-l,p=Math.max(0,-(c*g+u)),x=-p*p+g*(g+2*h)+f;else g<=-M?(p=Math.max(0,-(-c*l+u)),g=p>0?-l:Math.min(Math.max(-l,-h),l),x=-p*p+g*(g+2*h)+f):g<=M?(p=0,g=Math.min(Math.max(-l,-h),l),x=g*(g+2*h)+f):(p=Math.max(0,-(c*l+u)),g=p>0?l:Math.min(Math.max(-l,-h),l),x=-p*p+g*(g+2*h)+f);else g=c>0?-l:l,p=Math.max(0,-(c*g+u)),x=-p*p+g*(g+2*h)+f;return s&&s.copy(this.origin).addScaledVector(this.direction,p),o&&o.copy(Cd).addScaledVector(Vl,g),x}intersectSphere(e,t){or.subVectors(e.center,this.origin);const s=or.dot(this.direction),o=or.dot(or)-s*s,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),u=s-c,h=s+c;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,c,u,h;const f=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,g=this.origin;return f>=0?(s=(e.min.x-g.x)*f,o=(e.max.x-g.x)*f):(s=(e.max.x-g.x)*f,o=(e.min.x-g.x)*f),v>=0?(l=(e.min.y-g.y)*v,c=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,c=(e.min.y-g.y)*v),s>c||l>o||((l>s||isNaN(s))&&(s=l),(c<o||isNaN(o))&&(o=c),p>=0?(u=(e.min.z-g.z)*p,h=(e.max.z-g.z)*p):(u=(e.max.z-g.z)*p,h=(e.min.z-g.z)*p),s>h||u>o)||((u>s||s!==s)&&(s=u),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,s,o,l){Ad.subVectors(t,e),Gl.subVectors(s,e),Rd.crossVectors(Ad,Gl);let c=this.direction.dot(Rd),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Hr.subVectors(this.origin,e);const h=u*this.direction.dot(Gl.crossVectors(Hr,Gl));if(h<0)return null;const f=u*this.direction.dot(Ad.cross(Hr));if(f<0||h+f>c)return null;const v=-u*Hr.dot(Rd);return v<0?null:this.at(v/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(e,t,s,o,l,c,u,h,f,v,p,g,x,M,w,S){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,u,h,f,v,p,g,x,M,w,S)}set(e,t,s,o,l,c,u,h,f,v,p,g,x,M,w,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=s,y[12]=o,y[1]=l,y[5]=c,y[9]=u,y[13]=h,y[2]=f,y[6]=v,y[10]=p,y[14]=g,y[3]=x,y[7]=M,y[11]=w,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/io.setFromMatrixColumn(e,0).length(),l=1/io.setFromMatrixColumn(e,1).length(),c=1/io.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,c=Math.cos(s),u=Math.sin(s),h=Math.cos(o),f=Math.sin(o),v=Math.cos(l),p=Math.sin(l);if(e.order==="XYZ"){const g=c*v,x=c*p,M=u*v,w=u*p;t[0]=h*v,t[4]=-h*p,t[8]=f,t[1]=x+M*f,t[5]=g-w*f,t[9]=-u*h,t[2]=w-g*f,t[6]=M+x*f,t[10]=c*h}else if(e.order==="YXZ"){const g=h*v,x=h*p,M=f*v,w=f*p;t[0]=g+w*u,t[4]=M*u-x,t[8]=c*f,t[1]=c*p,t[5]=c*v,t[9]=-u,t[2]=x*u-M,t[6]=w+g*u,t[10]=c*h}else if(e.order==="ZXY"){const g=h*v,x=h*p,M=f*v,w=f*p;t[0]=g-w*u,t[4]=-c*p,t[8]=M+x*u,t[1]=x+M*u,t[5]=c*v,t[9]=w-g*u,t[2]=-c*f,t[6]=u,t[10]=c*h}else if(e.order==="ZYX"){const g=c*v,x=c*p,M=u*v,w=u*p;t[0]=h*v,t[4]=M*f-x,t[8]=g*f+w,t[1]=h*p,t[5]=w*f+g,t[9]=x*f-M,t[2]=-f,t[6]=u*h,t[10]=c*h}else if(e.order==="YZX"){const g=c*h,x=c*f,M=u*h,w=u*f;t[0]=h*v,t[4]=w-g*p,t[8]=M*p+x,t[1]=p,t[5]=c*v,t[9]=-u*v,t[2]=-f*v,t[6]=x*p+M,t[10]=g-w*p}else if(e.order==="XZY"){const g=c*h,x=c*f,M=u*h,w=u*f;t[0]=h*v,t[4]=-p,t[8]=f*v,t[1]=g*p+w,t[5]=c*v,t[9]=x*p-M,t[2]=M*p-x,t[6]=u*v,t[10]=w*p+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iy,e,ry)}lookAt(e,t,s){const o=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Vr.crossVectors(s,ri),Vr.lengthSq()===0&&(Math.abs(s.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Vr.crossVectors(s,ri)),Vr.normalize(),Wl.crossVectors(ri,Vr),o[0]=Vr.x,o[4]=Wl.x,o[8]=ri.x,o[1]=Vr.y,o[5]=Wl.y,o[9]=ri.y,o[2]=Vr.z,o[6]=Wl.z,o[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,c=s[0],u=s[4],h=s[8],f=s[12],v=s[1],p=s[5],g=s[9],x=s[13],M=s[2],w=s[6],S=s[10],y=s[14],I=s[3],A=s[7],E=s[11],z=s[15],T=o[0],P=o[4],k=o[8],b=o[12],C=o[1],F=o[5],W=o[9],H=o[13],ie=o[2],ue=o[6],se=o[10],he=o[14],B=o[3],ae=o[7],J=o[11],U=o[15];return l[0]=c*T+u*C+h*ie+f*B,l[4]=c*P+u*F+h*ue+f*ae,l[8]=c*k+u*W+h*se+f*J,l[12]=c*b+u*H+h*he+f*U,l[1]=v*T+p*C+g*ie+x*B,l[5]=v*P+p*F+g*ue+x*ae,l[9]=v*k+p*W+g*se+x*J,l[13]=v*b+p*H+g*he+x*U,l[2]=M*T+w*C+S*ie+y*B,l[6]=M*P+w*F+S*ue+y*ae,l[10]=M*k+w*W+S*se+y*J,l[14]=M*b+w*H+S*he+y*U,l[3]=I*T+A*C+E*ie+z*B,l[7]=I*P+A*F+E*ue+z*ae,l[11]=I*k+A*W+E*se+z*J,l[15]=I*b+A*H+E*he+z*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],c=e[1],u=e[5],h=e[9],f=e[13],v=e[2],p=e[6],g=e[10],x=e[14],M=e[3],w=e[7],S=e[11],y=e[15];return M*(+l*h*p-o*f*p-l*u*g+s*f*g+o*u*x-s*h*x)+w*(+t*h*x-t*f*g+l*c*g-o*c*x+o*f*v-l*h*v)+S*(+t*f*p-t*u*x-l*c*p+s*c*x+l*u*v-s*f*v)+y*(-o*u*v-t*h*p+t*u*g+o*c*p-s*c*g+s*h*v)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],v=e[8],p=e[9],g=e[10],x=e[11],M=e[12],w=e[13],S=e[14],y=e[15],I=p*S*f-w*g*f+w*h*x-u*S*x-p*h*y+u*g*y,A=M*g*f-v*S*f-M*h*x+c*S*x+v*h*y-c*g*y,E=v*w*f-M*p*f+M*u*x-c*w*x-v*u*y+c*p*y,z=M*p*h-v*w*h-M*u*g+c*w*g+v*u*S-c*p*S,T=t*I+s*A+o*E+l*z;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return e[0]=I*P,e[1]=(w*g*l-p*S*l-w*o*x+s*S*x+p*o*y-s*g*y)*P,e[2]=(u*S*l-w*h*l+w*o*f-s*S*f-u*o*y+s*h*y)*P,e[3]=(p*h*l-u*g*l-p*o*f+s*g*f+u*o*x-s*h*x)*P,e[4]=A*P,e[5]=(v*S*l-M*g*l+M*o*x-t*S*x-v*o*y+t*g*y)*P,e[6]=(M*h*l-c*S*l-M*o*f+t*S*f+c*o*y-t*h*y)*P,e[7]=(c*g*l-v*h*l+v*o*f-t*g*f-c*o*x+t*h*x)*P,e[8]=E*P,e[9]=(M*p*l-v*w*l-M*s*x+t*w*x+v*s*y-t*p*y)*P,e[10]=(c*w*l-M*u*l+M*s*f-t*w*f-c*s*y+t*u*y)*P,e[11]=(v*u*l-c*p*l-v*s*f+t*p*f+c*s*x-t*u*x)*P,e[12]=z*P,e[13]=(v*w*o-M*p*o+M*s*g-t*w*g-v*s*S+t*p*S)*P,e[14]=(M*u*o-c*w*o-M*s*h+t*w*h+c*s*S-t*u*S)*P,e[15]=(c*p*o-v*u*o+v*s*h-t*p*h-c*s*g+t*u*g)*P,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,c=e.x,u=e.y,h=e.z,f=l*c,v=l*u;return this.set(f*c+s,f*u-o*h,f*h+o*u,0,f*u+o*h,v*u+s,v*h-o*c,0,f*h-o*u,v*h+o*c,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,c){return this.set(1,s,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,c=t._y,u=t._z,h=t._w,f=l+l,v=c+c,p=u+u,g=l*f,x=l*v,M=l*p,w=c*v,S=c*p,y=u*p,I=h*f,A=h*v,E=h*p,z=s.x,T=s.y,P=s.z;return o[0]=(1-(w+y))*z,o[1]=(x+E)*z,o[2]=(M-A)*z,o[3]=0,o[4]=(x-E)*T,o[5]=(1-(g+y))*T,o[6]=(S+I)*T,o[7]=0,o[8]=(M+A)*P,o[9]=(S-I)*P,o[10]=(1-(g+w))*P,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=io.set(o[0],o[1],o[2]).length();const c=io.set(o[4],o[5],o[6]).length(),u=io.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ri.copy(this);const f=1/l,v=1/c,p=1/u;return Ri.elements[0]*=f,Ri.elements[1]*=f,Ri.elements[2]*=f,Ri.elements[4]*=v,Ri.elements[5]*=v,Ri.elements[6]*=v,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,t.setFromRotationMatrix(Ri),s.x=l,s.y=c,s.z=u,this}makePerspective(e,t,s,o,l,c,u=pr){const h=this.elements,f=2*l/(t-e),v=2*l/(s-o),p=(t+e)/(t-e),g=(s+o)/(s-o);let x,M;if(u===pr)x=-(c+l)/(c-l),M=-2*c*l/(c-l);else if(u===_c)x=-c/(c-l),M=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=f,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=v,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,s,o,l,c,u=pr){const h=this.elements,f=1/(t-e),v=1/(s-o),p=1/(c-l),g=(t+e)*f,x=(s+o)*v;let M,w;if(u===pr)M=(c+l)*p,w=-2*p;else if(u===_c)M=l*p,w=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-g,h[1]=0,h[5]=2*v,h[9]=0,h[13]=-x,h[2]=0,h[6]=0,h[10]=w,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const io=new ne,Ri=new Yt,iy=new ne(0,0,0),ry=new ne(1,1,1),Vr=new ne,Wl=new ne,ri=new ne,t0=new Yt,n0=new Ta;class Yi{constructor(e=0,t=0,s=0,o=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],f=o[5],v=o[9],p=o[2],g=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(Jn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-v,x),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Jn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-p,l),this._z=0);break;case"ZXY":this._x=Math.asin(Jn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Jn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(Jn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,f),this._y=Math.atan2(-p,l)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-Jn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-v,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return t0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(t0,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return n0.setFromEuler(this),this.setFromQuaternion(n0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class mg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sy=0;const i0=new ne,ro=new Ta,ar=new Yt,Xl=new ne,fa=new ne,oy=new ne,ay=new Ta,r0=new ne(1,0,0),s0=new ne(0,1,0),o0=new ne(0,0,1),a0={type:"added"},ly={type:"removed"},so={type:"childadded",child:null},bd={type:"childremoved",child:null};class dn extends bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new ne,t=new Yi,s=new Ta,o=new ne(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Yt},normalMatrix:{value:new _t}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(r0,e)}rotateY(e){return this.rotateOnAxis(s0,e)}rotateZ(e){return this.rotateOnAxis(o0,e)}translateOnAxis(e,t){return i0.copy(e).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(r0,e)}translateY(e){return this.translateOnAxis(s0,e)}translateZ(e){return this.translateOnAxis(o0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Xl.copy(e):Xl.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(fa,Xl,this.up):ar.lookAt(Xl,fa,this.up),this.quaternion.setFromRotationMatrix(ar),o&&(ar.extractRotation(o.matrixWorld),ro.setFromRotationMatrix(ar),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),so.child=e,this.dispatchEvent(so),so.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ly),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),so.child=e,this.dispatchEvent(so),so.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,oy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,ay,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let f=0,v=h.length;f<v;f++){const p=h[f];l(e.shapes,p)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(l(e.materials,this.material[h]));o.material=u}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];o.animations.push(l(e.animations,h))}}if(t){const u=c(e.geometries),h=c(e.materials),f=c(e.textures),v=c(e.images),p=c(e.shapes),g=c(e.skeletons),x=c(e.animations),M=c(e.nodes);u.length>0&&(s.geometries=u),h.length>0&&(s.materials=h),f.length>0&&(s.textures=f),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),g.length>0&&(s.skeletons=g),x.length>0&&(s.animations=x),M.length>0&&(s.nodes=M)}return s.object=o,s;function c(u){const h=[];for(const f in u){const v=u[f];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}dn.DEFAULT_UP=new ne(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new ne,lr=new ne,Pd=new ne,cr=new ne,oo=new ne,ao=new ne,l0=new ne,Id=new ne,Ld=new ne,Dd=new ne,kd=new Jt,Nd=new Jt,Ud=new Jt;class Ii{constructor(e=new ne,t=new ne,s=new ne){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),bi.subVectors(e,t),o.cross(bi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){bi.subVectors(o,t),lr.subVectors(s,t),Pd.subVectors(e,t);const c=bi.dot(bi),u=bi.dot(lr),h=bi.dot(Pd),f=lr.dot(lr),v=lr.dot(Pd),p=c*f-u*u;if(p===0)return l.set(0,0,0),null;const g=1/p,x=(f*h-u*v)*g,M=(c*v-u*h)*g;return l.set(1-x-M,M,x)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,s,o,l,c,u,h){return this.getBarycoord(e,t,s,o,cr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,cr.x),h.addScaledVector(c,cr.y),h.addScaledVector(u,cr.z),h)}static getInterpolatedAttribute(e,t,s,o,l,c){return kd.setScalar(0),Nd.setScalar(0),Ud.setScalar(0),kd.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,s),Ud.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(kd,l.x),c.addScaledVector(Nd,l.y),c.addScaledVector(Ud,l.z),c}static isFrontFacing(e,t,s,o){return bi.subVectors(s,t),lr.subVectors(e,t),bi.cross(lr).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),bi.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return Ii.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let c,u;oo.subVectors(o,s),ao.subVectors(l,s),Id.subVectors(e,s);const h=oo.dot(Id),f=ao.dot(Id);if(h<=0&&f<=0)return t.copy(s);Ld.subVectors(e,o);const v=oo.dot(Ld),p=ao.dot(Ld);if(v>=0&&p<=v)return t.copy(o);const g=h*p-v*f;if(g<=0&&h>=0&&v<=0)return c=h/(h-v),t.copy(s).addScaledVector(oo,c);Dd.subVectors(e,l);const x=oo.dot(Dd),M=ao.dot(Dd);if(M>=0&&x<=M)return t.copy(l);const w=x*f-h*M;if(w<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(s).addScaledVector(ao,u);const S=v*M-x*p;if(S<=0&&p-v>=0&&x-M>=0)return l0.subVectors(l,o),u=(p-v)/(p-v+(x-M)),t.copy(o).addScaledVector(l0,u);const y=1/(S+w+g);return c=w*y,u=g*y,t.copy(s).addScaledVector(oo,c).addScaledVector(ao,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},jl={h:0,s:0,l:0};function zd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class vt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Lt.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=Lt.workingColorSpace){if(e=j_(e,1),t=Jn(t,0,1),s=Jn(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=zd(c,l,e+1/3),this.g=zd(c,l,e),this.b=zd(c,l,e-1/3)}return Lt.toWorkingColorSpace(this,o),this}setStyle(e,t=wn){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){const s=gg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Lt.fromWorkingColorSpace(Ln.copy(this),e),Math.round(Jn(Ln.r*255,0,255))*65536+Math.round(Jn(Ln.g*255,0,255))*256+Math.round(Jn(Ln.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(Ln.copy(this),t);const s=Ln.r,o=Ln.g,l=Ln.b,c=Math.max(s,o,l),u=Math.min(s,o,l);let h,f;const v=(u+c)/2;if(u===c)h=0,f=0;else{const p=c-u;switch(f=v<=.5?p/(c+u):p/(2-c-u),c){case s:h=(o-l)/p+(o<l?6:0);break;case o:h=(l-s)/p+2;break;case l:h=(s-o)/p+4;break}h/=6}return e.h=h,e.s=f,e.l=v,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=wn){Lt.fromWorkingColorSpace(Ln.copy(this),e);const t=Ln.r,s=Ln.g,o=Ln.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+t,Gr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Gr),e.getHSL(jl);const s=yd(Gr.h,jl.h,t),o=yd(Gr.s,jl.s,t),l=yd(Gr.l,jl.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new vt;vt.NAMES=gg;let cy=0;class Cs extends bo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Ea(),this.name="",this.blending=xo,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Jd,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(s.blending=this.blending),this.side!==Kr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Qd&&(s.blendSrc=this.blendSrc),this.blendDst!==Jd&&(s.blendDst=this.blendDst),this.blendEquation!==ys&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xm&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xn extends Cs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=K0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rn=new ne,Yl=new Rt;class ki{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=jm,this.updateRanges=[],this.gpuType=fr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Yl.fromBufferAttribute(this,t),Yl.applyMatrix3(e),this.setXY(t,Yl.x,Yl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=ua(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Qn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ua(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ua(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ua(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ua(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),s=Qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),s=Qn(s,this.array),o=Qn(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),s=Qn(s,this.array),o=Qn(o,this.array),l=Qn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jm&&(e.usage=this.usage),e}}class vg extends ki{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class xg extends ki{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class Zt extends ki{constructor(e,t,s){super(new Float32Array(e),t,s)}}let uy=0;const gi=new Yt,Fd=new dn,lo=new ne,si=new Ca,pa=new Ca,vn=new ne;class Nn extends bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=Ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hg(e)?xg:vg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new _t().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,s){return gi.makeTranslation(e,t,s),this.applyMatrix4(gi),this}scale(e,t,s){return gi.makeScale(e,t,s),this.applyMatrix4(gi),this}lookAt(e){return Fd.lookAt(e),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Zt(s,3))}else{for(let s=0,o=t.count;s<o;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ca);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];si.setFromBufferAttribute(l),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const s=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const u=t[l];pa.setFromBufferAttribute(u),this.morphTargetsRelative?(vn.addVectors(si.min,pa.min),si.expandByPoint(vn),vn.addVectors(si.max,pa.max),si.expandByPoint(vn)):(si.expandByPoint(pa.min),si.expandByPoint(pa.max))}si.getCenter(s);let o=0;for(let l=0,c=e.count;l<c;l++)vn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(vn));if(t)for(let l=0,c=t.length;l<c;l++){const u=t[l],h=this.morphTargetsRelative;for(let f=0,v=u.count;f<v;f++)vn.fromBufferAttribute(u,f),h&&(lo.fromBufferAttribute(e,f),vn.add(lo)),o=Math.max(o,s.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const c=this.getAttribute("tangent"),u=[],h=[];for(let k=0;k<s.count;k++)u[k]=new ne,h[k]=new ne;const f=new ne,v=new ne,p=new ne,g=new Rt,x=new Rt,M=new Rt,w=new ne,S=new ne;function y(k,b,C){f.fromBufferAttribute(s,k),v.fromBufferAttribute(s,b),p.fromBufferAttribute(s,C),g.fromBufferAttribute(l,k),x.fromBufferAttribute(l,b),M.fromBufferAttribute(l,C),v.sub(f),p.sub(f),x.sub(g),M.sub(g);const F=1/(x.x*M.y-M.x*x.y);isFinite(F)&&(w.copy(v).multiplyScalar(M.y).addScaledVector(p,-x.y).multiplyScalar(F),S.copy(p).multiplyScalar(x.x).addScaledVector(v,-M.x).multiplyScalar(F),u[k].add(w),u[b].add(w),u[C].add(w),h[k].add(S),h[b].add(S),h[C].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let k=0,b=I.length;k<b;++k){const C=I[k],F=C.start,W=C.count;for(let H=F,ie=F+W;H<ie;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const A=new ne,E=new ne,z=new ne,T=new ne;function P(k){z.fromBufferAttribute(o,k),T.copy(z);const b=u[k];A.copy(b),A.sub(z.multiplyScalar(z.dot(b))).normalize(),E.crossVectors(T,b);const F=E.dot(h[k])<0?-1:1;c.setXYZW(k,A.x,A.y,A.z,F)}for(let k=0,b=I.length;k<b;++k){const C=I[k],F=C.start,W=C.count;for(let H=F,ie=F+W;H<ie;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let g=0,x=s.count;g<x;g++)s.setXYZ(g,0,0,0);const o=new ne,l=new ne,c=new ne,u=new ne,h=new ne,f=new ne,v=new ne,p=new ne;if(e)for(let g=0,x=e.count;g<x;g+=3){const M=e.getX(g+0),w=e.getX(g+1),S=e.getX(g+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),c.fromBufferAttribute(t,S),v.subVectors(c,l),p.subVectors(o,l),v.cross(p),u.fromBufferAttribute(s,M),h.fromBufferAttribute(s,w),f.fromBufferAttribute(s,S),u.add(v),h.add(v),f.add(v),s.setXYZ(M,u.x,u.y,u.z),s.setXYZ(w,h.x,h.y,h.z),s.setXYZ(S,f.x,f.y,f.z)}else for(let g=0,x=t.count;g<x;g+=3)o.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),v.subVectors(c,l),p.subVectors(o,l),v.cross(p),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(u,h){const f=u.array,v=u.itemSize,p=u.normalized,g=new f.constructor(h.length*v);let x=0,M=0;for(let w=0,S=h.length;w<S;w++){u.isInterleavedBufferAttribute?x=h[w]*u.data.stride+u.offset:x=h[w]*v;for(let y=0;y<v;y++)g[M++]=f[x++]}return new ki(g,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nn,s=this.index.array,o=this.attributes;for(const u in o){const h=o[u],f=e(h,s);t.setAttribute(u,f)}const l=this.morphAttributes;for(const u in l){const h=[],f=l[u];for(let v=0,p=f.length;v<p;v++){const g=f[v],x=e(g,s);h.push(x)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,h=c.length;u<h;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const f=s[h];e.data.attributes[h]=f.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],v=[];for(let p=0,g=f.length;p<g;p++){const x=f[p];v.push(x.toJSON(e.data))}v.length>0&&(o[h]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const f in o){const v=o[f];this.setAttribute(f,v.clone(t))}const l=e.morphAttributes;for(const f in l){const v=[],p=l[f];for(let g=0,x=p.length;g<x;g++)v.push(p[g].clone(t));this.morphAttributes[f]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,v=c.length;f<v;f++){const p=c[f];this.addGroup(p.start,p.count,p.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const c0=new Yt,ps=new Zh,ql=new Aa,u0=new ne,$l=new ne,Zl=new ne,Kl=new ne,Od=new ne,Ql=new ne,d0=new ne,Jl=new ne;class Ie extends dn{constructor(e=new Nn,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,c=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(l&&u){Ql.set(0,0,0);for(let h=0,f=l.length;h<f;h++){const v=u[h],p=l[h];v!==0&&(Od.fromBufferAttribute(p,e),c?Ql.addScaledVector(Od,v):Ql.addScaledVector(Od.sub(t),v))}t.add(Ql)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ql.copy(s.boundingSphere),ql.applyMatrix4(l),ps.copy(e.ray).recast(e.near),!(ql.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ql,u0)===null||ps.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(c0.copy(l).invert(),ps.copy(e.ray).applyMatrix4(c0),!(s.boundingBox!==null&&ps.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,s){let o;const l=this.geometry,c=this.material,u=l.index,h=l.attributes.position,f=l.attributes.uv,v=l.attributes.uv1,p=l.attributes.normal,g=l.groups,x=l.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const S=g[M],y=c[S.materialIndex],I=Math.max(S.start,x.start),A=Math.min(u.count,Math.min(S.start+S.count,x.start+x.count));for(let E=I,z=A;E<z;E+=3){const T=u.getX(E),P=u.getX(E+1),k=u.getX(E+2);o=ec(this,y,e,s,f,v,p,T,P,k),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),w=Math.min(u.count,x.start+x.count);for(let S=M,y=w;S<y;S+=3){const I=u.getX(S),A=u.getX(S+1),E=u.getX(S+2);o=ec(this,c,e,s,f,v,p,I,A,E),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const S=g[M],y=c[S.materialIndex],I=Math.max(S.start,x.start),A=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let E=I,z=A;E<z;E+=3){const T=E,P=E+1,k=E+2;o=ec(this,y,e,s,f,v,p,T,P,k),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),w=Math.min(h.count,x.start+x.count);for(let S=M,y=w;S<y;S+=3){const I=S,A=S+1,E=S+2;o=ec(this,c,e,s,f,v,p,I,A,E),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function dy(i,e,t,s,o,l,c,u){let h;if(e.side===Vn?h=s.intersectTriangle(c,l,o,!0,u):h=s.intersectTriangle(o,l,c,e.side===Kr,u),h===null)return null;Jl.copy(u),Jl.applyMatrix4(i.matrixWorld);const f=t.ray.origin.distanceTo(Jl);return f<t.near||f>t.far?null:{distance:f,point:Jl.clone(),object:i}}function ec(i,e,t,s,o,l,c,u,h,f){i.getVertexPosition(u,$l),i.getVertexPosition(h,Zl),i.getVertexPosition(f,Kl);const v=dy(i,e,t,s,$l,Zl,Kl,d0);if(v){const p=new ne;Ii.getBarycoord(d0,$l,Zl,Kl,p),o&&(v.uv=Ii.getInterpolatedAttribute(o,u,h,f,p,new Rt)),l&&(v.uv1=Ii.getInterpolatedAttribute(l,u,h,f,p,new Rt)),c&&(v.normal=Ii.getInterpolatedAttribute(c,u,h,f,p,new ne),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const g={a:u,b:h,c:f,normal:new ne,materialIndex:0};Ii.getNormal($l,Zl,Kl,g.normal),v.face=g,v.barycoord=p}return v}class gt extends Nn{constructor(e=1,t=1,s=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:c};const u=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],f=[],v=[],p=[];let g=0,x=0;M("z","y","x",-1,-1,s,t,e,c,l,0),M("z","y","x",1,-1,s,t,-e,c,l,1),M("x","z","y",1,1,e,s,t,o,c,2),M("x","z","y",1,-1,e,s,-t,o,c,3),M("x","y","z",1,-1,e,t,s,o,l,4),M("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2));function M(w,S,y,I,A,E,z,T,P,k,b){const C=E/P,F=z/k,W=E/2,H=z/2,ie=T/2,ue=P+1,se=k+1;let he=0,B=0;const ae=new ne;for(let J=0;J<se;J++){const U=J*F-H;for(let Q=0;Q<ue;Q++){const xe=Q*C-W;ae[w]=xe*I,ae[S]=U*A,ae[y]=ie,f.push(ae.x,ae.y,ae.z),ae[w]=0,ae[S]=0,ae[y]=T>0?1:-1,v.push(ae.x,ae.y,ae.z),p.push(Q/P),p.push(1-J/k),he+=1}}for(let J=0;J<k;J++)for(let U=0;U<P;U++){const Q=g+U+ue*J,xe=g+U+ue*(J+1),q=g+(U+1)+ue*(J+1),pe=g+(U+1)+ue*J;h.push(Q,xe,pe),h.push(xe,q,pe),B+=6}u.addGroup(x,B,b),x+=B,g+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ao(i){const e={};for(const t in i){e[t]={};for(const s in i[t]){const o=i[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function Bn(i){const e={};for(let t=0;t<i.length;t++){const s=Ao(i[t]);for(const o in s)e[o]=s[o]}return e}function hy(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _g(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const fy={clone:Ao,merge:Bn};var py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,my=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends Cs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=py,this.fragmentShader=my,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=hy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class yg extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=pr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wr=new ne,h0=new Rt,f0=new Rt;class vi extends yg{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_d*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uh*2*Math.atan(Math.tan(_d*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,t){return this.getViewBounds(e,h0,f0),t.subVectors(f0,h0)}setViewOffset(e,t,s,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_d*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,f=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*s/f,o*=c.width/h,s*=c.height/f}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const co=-90,uo=1;class gy extends dn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new vi(co,uo,e,t);o.layers=this.layers,this.add(o);const l=new vi(co,uo,e,t);l.layers=this.layers,this.add(l);const c=new vi(co,uo,e,t);c.layers=this.layers,this.add(c);const u=new vi(co,uo,e,t);u.layers=this.layers,this.add(u);const h=new vi(co,uo,e,t);h.layers=this.layers,this.add(h);const f=new vi(co,uo,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,c,u,h]=t;for(const f of t)this.remove(f);if(e===pr)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===_c)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,u,h,f,v]=this.children,p=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,c),e.setRenderTarget(s,2,o),e.render(t,u),e.setRenderTarget(s,3,o),e.render(t,h),e.setRenderTarget(s,4,o),e.render(t,f),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,o),e.render(t,v),e.setRenderTarget(p,g,x),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class Sg extends Gn{constructor(e,t,s,o,l,c,u,h,f,v){e=e!==void 0?e:[],t=t!==void 0?t:wo,super(e,t,s,o,l,c,u,h,f,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vy extends Ts{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Sg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ji}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new gt(5,5,5),l=new vr({name:"CubemapFromEquirect",uniforms:Ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Vn,blending:$r});l.uniforms.tEquirect.value=t;const c=new Ie(o,l),u=t.minFilter;return t.minFilter===ws&&(t.minFilter=ji),new gy(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,o);e.setRenderTarget(l)}}const Bd=new ne,xy=new ne,_y=new _t;class xs{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=Bd.subVectors(s,t).cross(xy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(Bd),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||_y.getNormalMatrix(e),o=this.coplanarPoint(Bd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new Aa,tc=new ne;class Kh{constructor(e=new xs,t=new xs,s=new xs,o=new xs,l=new xs,c=new xs){this.planes=[e,t,s,o,l,c]}set(e,t,s,o,l,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(s),u[3].copy(o),u[4].copy(l),u[5].copy(c),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=pr){const s=this.planes,o=e.elements,l=o[0],c=o[1],u=o[2],h=o[3],f=o[4],v=o[5],p=o[6],g=o[7],x=o[8],M=o[9],w=o[10],S=o[11],y=o[12],I=o[13],A=o[14],E=o[15];if(s[0].setComponents(h-l,g-f,S-x,E-y).normalize(),s[1].setComponents(h+l,g+f,S+x,E+y).normalize(),s[2].setComponents(h+c,g+v,S+M,E+I).normalize(),s[3].setComponents(h-c,g-v,S-M,E-I).normalize(),s[4].setComponents(h-u,g-p,S-w,E-A).normalize(),t===pr)s[5].setComponents(h+u,g+p,S+w,E+A).normalize();else if(t===_c)s[5].setComponents(u,p,w,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(tc.x=o.normal.x>0?e.max.x:e.min.x,tc.y=o.normal.y>0?e.max.y:e.min.y,tc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mg(){let i=null,e=!1,t=null,s=null;function o(l,c){t(l,c),s=i.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=i.requestAnimationFrame(o),e=!0)},stop:function(){i.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){i=l}}}function yy(i){const e=new WeakMap;function t(u,h){const f=u.array,v=u.usage,p=f.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,f,v),u.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:p}}function s(u,h,f){const v=h.array,p=h.updateRanges;if(i.bindBuffer(f,u),p.length===0)i.bufferSubData(f,0,v);else{p.sort((x,M)=>x.start-M.start);let g=0;for(let x=1;x<p.length;x++){const M=p[g],w=p[x];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++g,p[g]=w)}p.length=g+1;for(let x=0,M=p.length;x<M;x++){const w=p[x];i.bufferSubData(f,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function c(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const v=e.get(u);(!v||v.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,u,h),f.version=u.version}}return{get:o,remove:l,update:c}}class sn extends Nn{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,c=t/2,u=Math.floor(s),h=Math.floor(o),f=u+1,v=h+1,p=e/u,g=t/h,x=[],M=[],w=[],S=[];for(let y=0;y<v;y++){const I=y*g-c;for(let A=0;A<f;A++){const E=A*p-l;M.push(E,-I,0),w.push(0,0,1),S.push(A/u),S.push(1-y/h)}}for(let y=0;y<h;y++)for(let I=0;I<u;I++){const A=I+f*y,E=I+f*(y+1),z=I+1+f*(y+1),T=I+1+f*y;x.push(A,E,T),x.push(E,z,T)}this.setIndex(x),this.setAttribute("position",new Zt(M,3)),this.setAttribute("normal",new Zt(w,3)),this.setAttribute("uv",new Zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Sy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,My=`#ifdef USE_ALPHAHASH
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
#endif`,wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ey=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ay=`#ifdef USE_AOMAP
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
#endif`,Ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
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
#endif`,Py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ky=`#ifdef USE_IRIDESCENCE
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
#endif`,Ny=`#ifdef USE_BUMPMAP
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
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wy=`#define PI 3.141592653589793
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
} // validated`,Xy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jy=`vec3 transformedNormal = objectNormal;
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
#endif`,Yy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jy=`#ifdef USE_ENVMAP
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
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tS=`#ifdef USE_ENVMAP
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
#endif`,nS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lS=`#ifdef USE_GRADIENTMAP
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
}`,cS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hS=`uniform bool receiveShadow;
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
#endif`,fS=`#ifdef USE_ENVMAP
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
#endif`,pS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xS=`PhysicalMaterial material;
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
#endif`,_S=`struct PhysicalMaterial {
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
}`,yS=`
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ES=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PS=`#if defined( USE_POINTS_UV )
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
#endif`,IS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`#ifdef USE_MORPHTARGETS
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
#endif`,zS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,GS=`#ifdef USE_NORMALMAP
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
#endif`,WS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ZS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sM=`float getShadowMask() {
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
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,bM=`#define DISTANCE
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,kM=`#include <common>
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
}`,NM=`uniform vec3 diffuse;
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
}`,UM=`#define LAMBERT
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
}`,zM=`#define LAMBERT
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
}`,FM=`#define MATCAP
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
}`,OM=`#define MATCAP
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
}`,BM=`#define NORMAL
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
}`,HM=`#define NORMAL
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
}`,VM=`#define PHONG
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
}`,GM=`#define PHONG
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
}`,WM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
}`,jM=`#define TOON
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
}`,YM=`#define TOON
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
}`,qM=`uniform float size;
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
}`,$M=`uniform vec3 diffuse;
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
}`,ZM=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,QM=`uniform float rotation;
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
}`,JM=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Sy,alphahash_pars_fragment:My,alphamap_fragment:wy,alphamap_pars_fragment:Ey,alphatest_fragment:Ty,alphatest_pars_fragment:Cy,aomap_fragment:Ay,aomap_pars_fragment:Ry,batching_pars_vertex:by,batching_vertex:Py,begin_vertex:Iy,beginnormal_vertex:Ly,bsdfs:Dy,iridescence_fragment:ky,bumpmap_pars_fragment:Ny,clipping_planes_fragment:Uy,clipping_planes_pars_fragment:zy,clipping_planes_pars_vertex:Fy,clipping_planes_vertex:Oy,color_fragment:By,color_pars_fragment:Hy,color_pars_vertex:Vy,color_vertex:Gy,common:Wy,cube_uv_reflection_fragment:Xy,defaultnormal_vertex:jy,displacementmap_pars_vertex:Yy,displacementmap_vertex:qy,emissivemap_fragment:$y,emissivemap_pars_fragment:Zy,colorspace_fragment:Ky,colorspace_pars_fragment:Qy,envmap_fragment:Jy,envmap_common_pars_fragment:eS,envmap_pars_fragment:tS,envmap_pars_vertex:nS,envmap_physical_pars_fragment:fS,envmap_vertex:iS,fog_vertex:rS,fog_pars_vertex:sS,fog_fragment:oS,fog_pars_fragment:aS,gradientmap_pars_fragment:lS,lightmap_pars_fragment:cS,lights_lambert_fragment:uS,lights_lambert_pars_fragment:dS,lights_pars_begin:hS,lights_toon_fragment:pS,lights_toon_pars_fragment:mS,lights_phong_fragment:gS,lights_phong_pars_fragment:vS,lights_physical_fragment:xS,lights_physical_pars_fragment:_S,lights_fragment_begin:yS,lights_fragment_maps:SS,lights_fragment_end:MS,logdepthbuf_fragment:wS,logdepthbuf_pars_fragment:ES,logdepthbuf_pars_vertex:TS,logdepthbuf_vertex:CS,map_fragment:AS,map_pars_fragment:RS,map_particle_fragment:bS,map_particle_pars_fragment:PS,metalnessmap_fragment:IS,metalnessmap_pars_fragment:LS,morphinstance_vertex:DS,morphcolor_vertex:kS,morphnormal_vertex:NS,morphtarget_pars_vertex:US,morphtarget_vertex:zS,normal_fragment_begin:FS,normal_fragment_maps:OS,normal_pars_fragment:BS,normal_pars_vertex:HS,normal_vertex:VS,normalmap_pars_fragment:GS,clearcoat_normal_fragment_begin:WS,clearcoat_normal_fragment_maps:XS,clearcoat_pars_fragment:jS,iridescence_pars_fragment:YS,opaque_fragment:qS,packing:$S,premultiplied_alpha_fragment:ZS,project_vertex:KS,dithering_fragment:QS,dithering_pars_fragment:JS,roughnessmap_fragment:eM,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:rM,shadowmask_pars_fragment:sM,skinbase_vertex:oM,skinning_pars_vertex:aM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:uM,specularmap_pars_fragment:dM,tonemapping_fragment:hM,tonemapping_pars_fragment:fM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:vM,uv_vertex:xM,worldpos_vertex:_M,background_vert:yM,background_frag:SM,backgroundCube_vert:MM,backgroundCube_frag:wM,cube_vert:EM,cube_frag:TM,depth_vert:CM,depth_frag:AM,distanceRGBA_vert:RM,distanceRGBA_frag:bM,equirect_vert:PM,equirect_frag:IM,linedashed_vert:LM,linedashed_frag:DM,meshbasic_vert:kM,meshbasic_frag:NM,meshlambert_vert:UM,meshlambert_frag:zM,meshmatcap_vert:FM,meshmatcap_frag:OM,meshnormal_vert:BM,meshnormal_frag:HM,meshphong_vert:VM,meshphong_frag:GM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:jM,meshtoon_frag:YM,points_vert:qM,points_frag:$M,shadow_vert:ZM,shadow_frag:KM,sprite_vert:QM,sprite_frag:JM},Ue={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Vi={basic:{uniforms:Bn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Bn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Bn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Bn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Bn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Bn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Bn([Ue.points,Ue.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Bn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Bn([Ue.common,Ue.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Bn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Bn([Ue.sprite,Ue.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Bn([Ue.common,Ue.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Bn([Ue.lights,Ue.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Vi.physical={uniforms:Bn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const nc={r:0,b:0,g:0},gs=new Yi,e1=new Yt;function t1(i,e,t,s,o,l,c){const u=new vt(0);let h=l===!0?0:1,f,v,p=null,g=0,x=null;function M(I){let A=I.isScene===!0?I.background:null;return A&&A.isTexture&&(A=(I.backgroundBlurriness>0?t:e).get(A)),A}function w(I){let A=!1;const E=M(I);E===null?y(u,h):E&&E.isColor&&(y(E,1),A=!0);const z=i.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,c):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,c),(i.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(I,A){const E=M(A);E&&(E.isCubeTexture||E.mapping===Ac)?(v===void 0&&(v=new Ie(new gt(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:Ao(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(v)),gs.copy(A.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),v.material.uniforms.envMap.value=E,v.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(gs)),v.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Ft,(p!==E||g!==E.version||x!==i.toneMapping)&&(v.material.needsUpdate=!0,p=E,g=E.version,x=i.toneMapping),v.layers.enableAll(),I.unshift(v,v.geometry,v.material,0,0,null)):E&&E.isTexture&&(f===void 0&&(f=new Ie(new sn(2,2),new vr({name:"BackgroundMaterial",uniforms:Ao(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=E,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),f.material.uniforms.uvTransform.value.copy(E.matrix),(p!==E||g!==E.version||x!==i.toneMapping)&&(f.material.needsUpdate=!0,p=E,g=E.version,x=i.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null))}function y(I,A){I.getRGB(nc,_g(i)),s.buffers.color.setClear(nc.r,nc.g,nc.b,A,c)}return{getClearColor:function(){return u},setClearColor:function(I,A=1){u.set(I),h=A,y(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(I){h=I,y(u,h)},render:w,addToRenderList:S}}function n1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},o=g(null);let l=o,c=!1;function u(C,F,W,H,ie){let ue=!1;const se=p(H,W,F);l!==se&&(l=se,f(l.object)),ue=x(C,H,W,ie),ue&&M(C,H,W,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(ue||c)&&(c=!1,E(C,F,W,H),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function h(){return i.createVertexArray()}function f(C){return i.bindVertexArray(C)}function v(C){return i.deleteVertexArray(C)}function p(C,F,W){const H=W.wireframe===!0;let ie=s[C.id];ie===void 0&&(ie={},s[C.id]=ie);let ue=ie[F.id];ue===void 0&&(ue={},ie[F.id]=ue);let se=ue[H];return se===void 0&&(se=g(h()),ue[H]=se),se}function g(C){const F=[],W=[],H=[];for(let ie=0;ie<t;ie++)F[ie]=0,W[ie]=0,H[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:H,object:C,attributes:{},index:null}}function x(C,F,W,H){const ie=l.attributes,ue=F.attributes;let se=0;const he=W.getAttributes();for(const B in he)if(he[B].location>=0){const J=ie[B];let U=ue[B];if(U===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),J===void 0||J.attribute!==U||U&&J.data!==U.data)return!0;se++}return l.attributesNum!==se||l.index!==H}function M(C,F,W,H){const ie={},ue=F.attributes;let se=0;const he=W.getAttributes();for(const B in he)if(he[B].location>=0){let J=ue[B];J===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));const U={};U.attribute=J,J&&J.data&&(U.data=J.data),ie[B]=U,se++}l.attributes=ie,l.attributesNum=se,l.index=H}function w(){const C=l.newAttributes;for(let F=0,W=C.length;F<W;F++)C[F]=0}function S(C){y(C,0)}function y(C,F){const W=l.newAttributes,H=l.enabledAttributes,ie=l.attributeDivisors;W[C]=1,H[C]===0&&(i.enableVertexAttribArray(C),H[C]=1),ie[C]!==F&&(i.vertexAttribDivisor(C,F),ie[C]=F)}function I(){const C=l.newAttributes,F=l.enabledAttributes;for(let W=0,H=F.length;W<H;W++)F[W]!==C[W]&&(i.disableVertexAttribArray(W),F[W]=0)}function A(C,F,W,H,ie,ue,se){se===!0?i.vertexAttribIPointer(C,F,W,ie,ue):i.vertexAttribPointer(C,F,W,H,ie,ue)}function E(C,F,W,H){w();const ie=H.attributes,ue=W.getAttributes(),se=F.defaultAttributeValues;for(const he in ue){const B=ue[he];if(B.location>=0){let ae=ie[he];if(ae===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),ae!==void 0){const J=ae.normalized,U=ae.itemSize,Q=e.get(ae);if(Q===void 0)continue;const xe=Q.buffer,q=Q.type,pe=Q.bytesPerElement,V=q===i.INT||q===i.UNSIGNED_INT||ae.gpuType===Wh;if(ae.isInterleavedBufferAttribute){const le=ae.data,te=le.stride,ge=ae.offset;if(le.isInstancedInterleavedBuffer){for(let ye=0;ye<B.locationSize;ye++)y(B.location+ye,le.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ye=0;ye<B.locationSize;ye++)S(B.location+ye);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let ye=0;ye<B.locationSize;ye++)A(B.location+ye,U/B.locationSize,q,J,te*pe,(ge+U/B.locationSize*ye)*pe,V)}else{if(ae.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)y(B.location+le,ae.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let le=0;le<B.locationSize;le++)S(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let le=0;le<B.locationSize;le++)A(B.location+le,U/B.locationSize,q,J,U*pe,U/B.locationSize*le*pe,V)}}else if(se!==void 0){const J=se[he];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(B.location,J);break;case 3:i.vertexAttrib3fv(B.location,J);break;case 4:i.vertexAttrib4fv(B.location,J);break;default:i.vertexAttrib1fv(B.location,J)}}}}I()}function z(){k();for(const C in s){const F=s[C];for(const W in F){const H=F[W];for(const ie in H)v(H[ie].object),delete H[ie];delete F[W]}delete s[C]}}function T(C){if(s[C.id]===void 0)return;const F=s[C.id];for(const W in F){const H=F[W];for(const ie in H)v(H[ie].object),delete H[ie];delete F[W]}delete s[C.id]}function P(C){for(const F in s){const W=s[F];if(W[C.id]===void 0)continue;const H=W[C.id];for(const ie in H)v(H[ie].object),delete H[ie];delete W[C.id]}}function k(){b(),c=!0,l!==o&&(l=o,f(l.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:k,resetDefaultState:b,dispose:z,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:S,disableUnusedAttributes:I}}function i1(i,e,t){let s;function o(f){s=f}function l(f,v){i.drawArrays(s,f,v),t.update(v,s,1)}function c(f,v,p){p!==0&&(i.drawArraysInstanced(s,f,v,p),t.update(v,s,p))}function u(f,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,f,0,v,0,p);let x=0;for(let M=0;M<p;M++)x+=v[M];t.update(x,s,1)}function h(f,v,p,g){if(p===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<f.length;M++)c(f[M],v[M],g[M]);else{x.multiDrawArraysInstancedWEBGL(s,f,0,v,0,g,0,p);let M=0;for(let w=0;w<p;w++)M+=v[w]*g[w];t.update(M,s,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function r1(i,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(P){return!(P!==Li&&s.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(P){const k=P===wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==gr&&s.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==fr&&!k)}function h(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const v=h(f);v!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",v,"instead."),f=v);const p=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=M>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:p,reverseDepthBuffer:g,maxTextures:x,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:I,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:z,maxSamples:T}}function s1(i){const e=this;let t=null,s=0,o=!1,l=!1;const c=new xs,u=new _t,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){const x=p.length!==0||g||s!==0||o;return o=g,s=p.length,x},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(p,g){t=v(p,g,0)},this.setState=function(p,g,x){const M=p.clippingPlanes,w=p.clipIntersection,S=p.clipShadows,y=i.get(p);if(!o||M===null||M.length===0||l&&!S)l?v(null):f();else{const I=l?0:s,A=I*4;let E=y.clippingState||null;h.value=E,E=v(M,g,A,x);for(let z=0;z!==A;++z)E[z]=t[z];y.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,g,x,M){const w=p!==null?p.length:0;let S=null;if(w!==0){if(S=h.value,M!==!0||S===null){const y=x+w*4,I=g.matrixWorldInverse;u.getNormalMatrix(I),(S===null||S.length<y)&&(S=new Float32Array(y));for(let A=0,E=x;A!==w;++A,E+=4)c.copy(p[A]).applyMatrix4(I,u),c.normal.toArray(S,E),S[E+3]=c.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function o1(i){let e=new WeakMap;function t(c,u){return u===ah?c.mapping=wo:u===lh&&(c.mapping=Eo),c}function s(c){if(c&&c.isTexture){const u=c.mapping;if(u===ah||u===lh)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const f=new vy(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",o),t(f.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class wg extends yg{constructor(e=-1,t=1,s=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,c=s+e,u=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,c=l+f*this.view.width,u-=v*this.view.offsetY,h=u-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const go=4,p0=[.125,.215,.35,.446,.526,.582],Ss=20,Hd=new wg,m0=new vt;let Vd=null,Gd=0,Wd=0,Xd=!1;const _s=(1+Math.sqrt(5))/2,ho=1/_s,g0=[new ne(-_s,ho,0),new ne(_s,ho,0),new ne(-ho,0,_s),new ne(ho,0,_s),new ne(0,_s,-ho),new ne(0,_s,ho),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class v0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){Vd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vd,Gd,Wd),this._renderer.xr.enabled=Xd,e.scissorTest=!1,ic(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wo||e.mapping===Eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:ji,minFilter:ji,generateMipmaps:!1,type:wa,format:Li,colorSpace:Ro,depthBuffer:!1},o=x0(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=x0(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a1(l)),this._blurMaterial=l1(l,e,t)}return o}_compileMaterial(e){const t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,Hd)}_sceneToCubeUV(e,t,s,o){const u=new vi(90,1,t,s),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],v=this._renderer,p=v.autoClear,g=v.toneMapping;v.getClearColor(m0),v.toneMapping=Zr,v.autoClear=!1;const x=new xn({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),M=new Ie(new gt,x);let w=!1;const S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,w=!0):(x.color.copy(m0),w=!0);for(let y=0;y<6;y++){const I=y%3;I===0?(u.up.set(0,h[y],0),u.lookAt(f[y],0,0)):I===1?(u.up.set(0,0,h[y]),u.lookAt(0,f[y],0)):(u.up.set(0,h[y],0),u.lookAt(0,0,f[y]));const A=this._cubeSize;ic(o,I*A,y>2?A:0,A,A),v.setRenderTarget(o),w&&v.render(M,u),v.render(e,u)}M.geometry.dispose(),M.material.dispose(),v.toneMapping=g,v.autoClear=p,e.background=S}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===wo||e.mapping===Eo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_0());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new Ie(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const h=this._cubeSize;ic(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(c,Hd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=g0[(o-l-1)%g0.length];this._blur(e,l-1,l,c,u)}t.autoClear=s}_blur(e,t,s,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,s,o,"latitudinal",l),this._halfBlur(c,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,c,u){const h=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Ie(this._lodPlanes[o],f),g=f.uniforms,x=this._sizeLods[s]-1,M=isFinite(l)?Math.PI/(2*x):2*Math.PI/(2*Ss-1),w=l/M,S=isFinite(l)?1+Math.floor(v*w):Ss;S>Ss&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ss}`);const y=[];let I=0;for(let P=0;P<Ss;++P){const k=P/w,b=Math.exp(-k*k/2);y.push(b),P===0?I+=b:P<S&&(I+=2*b)}for(let P=0;P<y.length;P++)y[P]=y[P]/I;g.envMap.value=e.texture,g.samples.value=S,g.weights.value=y,g.latitudinal.value=c==="latitudinal",u&&(g.poleAxis.value=u);const{_lodMax:A}=this;g.dTheta.value=M,g.mipInt.value=A-s;const E=this._sizeLods[o],z=3*E*(o>A-go?o-A+go:0),T=4*(this._cubeSize-E);ic(t,z,T,3*E,2*E),h.setRenderTarget(t),h.render(p,Hd)}}function a1(i){const e=[],t=[],s=[];let o=i;const l=i-go+1+p0.length;for(let c=0;c<l;c++){const u=Math.pow(2,o);t.push(u);let h=1/u;c>i-go?h=p0[c-i+go-1]:c===0&&(h=0),s.push(h);const f=1/(u-2),v=-f,p=1+f,g=[v,v,p,v,p,p,v,v,p,p,v,p],x=6,M=6,w=3,S=2,y=1,I=new Float32Array(w*M*x),A=new Float32Array(S*M*x),E=new Float32Array(y*M*x);for(let T=0;T<x;T++){const P=T%3*2/3-1,k=T>2?0:-1,b=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];I.set(b,w*M*T),A.set(g,S*M*T);const C=[T,T,T,T,T,T];E.set(C,y*M*T)}const z=new Nn;z.setAttribute("position",new ki(I,w)),z.setAttribute("uv",new ki(A,S)),z.setAttribute("faceIndex",new ki(E,y)),e.push(z),o>go&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function x0(i,e,t){const s=new Ts(i,e,t);return s.texture.mapping=Ac,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ic(i,e,t,s,o){i.viewport.set(e,t,s,o),i.scissor.set(e,t,s,o)}function l1(i,e,t){const s=new Float32Array(Ss),o=new ne(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})}function _0(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})}function y0(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function c1(i){let e=new WeakMap,t=null;function s(u){if(u&&u.isTexture){const h=u.mapping,f=h===ah||h===lh,v=h===wo||h===Eo;if(f||v){let p=e.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return t===null&&(t=new v0(i)),p=f?t.fromEquirectangular(u,p):t.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const x=u.image;return f&&x&&x.height>0||v&&x&&o(x)?(t===null&&(t=new v0(i)),p=f?t.fromEquirectangular(u):t.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",l),p.texture):null}}}return u}function o(u){let h=0;const f=6;for(let v=0;v<f;v++)u[v]!==void 0&&h++;return h===f}function l(u){const h=u.target;h.removeEventListener("dispose",l);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:c}}function u1(i){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&va("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function d1(i,e,t,s){const o={},l=new WeakMap;function c(p){const g=p.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);for(const M in g.morphAttributes){const w=g.morphAttributes[M];for(let S=0,y=w.length;S<y;S++)e.remove(w[S])}g.removeEventListener("dispose",c),delete o[g.id];const x=l.get(g);x&&(e.remove(x),l.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(p,g){return o[g.id]===!0||(g.addEventListener("dispose",c),o[g.id]=!0,t.memory.geometries++),g}function h(p){const g=p.attributes;for(const M in g)e.update(g[M],i.ARRAY_BUFFER);const x=p.morphAttributes;for(const M in x){const w=x[M];for(let S=0,y=w.length;S<y;S++)e.update(w[S],i.ARRAY_BUFFER)}}function f(p){const g=[],x=p.index,M=p.attributes.position;let w=0;if(x!==null){const I=x.array;w=x.version;for(let A=0,E=I.length;A<E;A+=3){const z=I[A+0],T=I[A+1],P=I[A+2];g.push(z,T,T,P,P,z)}}else if(M!==void 0){const I=M.array;w=M.version;for(let A=0,E=I.length/3-1;A<E;A+=3){const z=A+0,T=A+1,P=A+2;g.push(z,T,T,P,P,z)}}else return;const S=new(hg(g)?xg:vg)(g,1);S.version=w;const y=l.get(p);y&&e.remove(y),l.set(p,S)}function v(p){const g=l.get(p);if(g){const x=p.index;x!==null&&g.version<x.version&&f(p)}else f(p);return l.get(p)}return{get:u,update:h,getWireframeAttribute:v}}function h1(i,e,t){let s;function o(g){s=g}let l,c;function u(g){l=g.type,c=g.bytesPerElement}function h(g,x){i.drawElements(s,x,l,g*c),t.update(x,s,1)}function f(g,x,M){M!==0&&(i.drawElementsInstanced(s,x,l,g*c,M),t.update(x,s,M))}function v(g,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,l,g,0,M);let S=0;for(let y=0;y<M;y++)S+=x[y];t.update(S,s,1)}function p(g,x,M,w){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<g.length;y++)f(g[y]/c,x[y],w[y]);else{S.multiDrawElementsInstancedWEBGL(s,x,0,l,g,0,w,0,M);let y=0;for(let I=0;I<M;I++)y+=x[I]*w[I];t.update(y,s,1)}}this.setMode=o,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function f1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,u){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=u*(l/3);break;case i.LINES:t.lines+=u*(l/2);break;case i.LINE_STRIP:t.lines+=u*(l-1);break;case i.LINE_LOOP:t.lines+=u*l;break;case i.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function p1(i,e,t){const s=new WeakMap,o=new Jt;function l(c,u,h){const f=c.morphTargetInfluences,v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=v!==void 0?v.length:0;let g=s.get(u);if(g===void 0||g.count!==p){let C=function(){k.dispose(),s.delete(u),u.removeEventListener("dispose",C)};var x=C;g!==void 0&&g.texture.dispose();const M=u.morphAttributes.position!==void 0,w=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],I=u.morphAttributes.normal||[],A=u.morphAttributes.color||[];let E=0;M===!0&&(E=1),w===!0&&(E=2),S===!0&&(E=3);let z=u.attributes.position.count*E,T=1;z>e.maxTextureSize&&(T=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const P=new Float32Array(z*T*4*p),k=new pg(P,z,T,p);k.type=fr,k.needsUpdate=!0;const b=E*4;for(let F=0;F<p;F++){const W=y[F],H=I[F],ie=A[F],ue=z*T*4*F;for(let se=0;se<W.count;se++){const he=se*b;M===!0&&(o.fromBufferAttribute(W,se),P[ue+he+0]=o.x,P[ue+he+1]=o.y,P[ue+he+2]=o.z,P[ue+he+3]=0),w===!0&&(o.fromBufferAttribute(H,se),P[ue+he+4]=o.x,P[ue+he+5]=o.y,P[ue+he+6]=o.z,P[ue+he+7]=0),S===!0&&(o.fromBufferAttribute(ie,se),P[ue+he+8]=o.x,P[ue+he+9]=o.y,P[ue+he+10]=o.z,P[ue+he+11]=ie.itemSize===4?o.w:1)}}g={count:p,texture:k,size:new Rt(z,T)},s.set(u,g),u.addEventListener("dispose",C)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<f.length;S++)M+=f[S];const w=u.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",w),h.getUniforms().setValue(i,"morphTargetInfluences",f)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:l}}function m1(i,e,t,s){let o=new WeakMap;function l(h){const f=s.render.frame,v=h.geometry,p=e.get(h,v);if(o.get(p)!==f&&(e.update(p),o.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),o.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){const g=h.skeleton;o.get(g)!==f&&(g.update(),o.set(g,f))}return p}function c(){o=new WeakMap}function u(h){const f=h.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:c}}class Eg extends Gn{constructor(e,t,s,o,l,c,u,h,f,v=_o){if(v!==_o&&v!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===_o&&(s=Es),s===void 0&&v===Co&&(s=To),super(null,o,l,c,u,h,v,s,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Di,this.minFilter=h!==void 0?h:Di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Tg=new Gn,S0=new Eg(1,1),Cg=new pg,Ag=new ty,Rg=new Sg,M0=[],w0=[],E0=new Float32Array(16),T0=new Float32Array(9),C0=new Float32Array(4);function Po(i,e,t){const s=i[0];if(s<=0||s>0)return i;const o=e*t;let l=M0[o];if(l===void 0&&(l=new Float32Array(o),M0[o]=l),e!==0){s.toArray(l,0);for(let c=1,u=0;c!==e;++c)u+=t,i[c].toArray(l,u)}return l}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,s=i.length;t<s;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,s=e.length;t<s;t++)i[t]=e[t]}function bc(i,e){let t=w0[e];t===void 0&&(t=new Int32Array(e),w0[e]=t);for(let s=0;s!==e;++s)t[s]=i.allocateTextureUnit();return t}function g1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function x1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function _1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function y1(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,s))return;C0.set(s),i.uniformMatrix2fv(this.addr,!1,C0),fn(t,s)}}function S1(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,s))return;T0.set(s),i.uniformMatrix3fv(this.addr,!1,T0),fn(t,s)}}function M1(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,s))return;E0.set(s),i.uniformMatrix4fv(this.addr,!1,E0),fn(t,s)}}function w1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function T1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function A1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function b1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function P1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function I1(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o);let l;this.type===i.SAMPLER_2D_SHADOW?(S0.compareFunction=dg,l=S0):l=Tg,t.setTexture2D(e||l,o)}function L1(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||Ag,o)}function D1(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||Rg,o)}function k1(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||Cg,o)}function N1(i){switch(i){case 5126:return g1;case 35664:return v1;case 35665:return x1;case 35666:return _1;case 35674:return y1;case 35675:return S1;case 35676:return M1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return C1;case 5125:return A1;case 36294:return R1;case 36295:return b1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return k1}}function U1(i,e){i.uniform1fv(this.addr,e)}function z1(i,e){const t=Po(e,this.size,2);i.uniform2fv(this.addr,t)}function F1(i,e){const t=Po(e,this.size,3);i.uniform3fv(this.addr,t)}function O1(i,e){const t=Po(e,this.size,4);i.uniform4fv(this.addr,t)}function B1(i,e){const t=Po(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function H1(i,e){const t=Po(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V1(i,e){const t=Po(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G1(i,e){i.uniform1iv(this.addr,e)}function W1(i,e){i.uniform2iv(this.addr,e)}function X1(i,e){i.uniform3iv(this.addr,e)}function j1(i,e){i.uniform4iv(this.addr,e)}function Y1(i,e){i.uniform1uiv(this.addr,e)}function q1(i,e){i.uniform2uiv(this.addr,e)}function $1(i,e){i.uniform3uiv(this.addr,e)}function Z1(i,e){i.uniform4uiv(this.addr,e)}function K1(i,e,t){const s=this.cache,o=e.length,l=bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||Tg,l[c])}function Q1(i,e,t){const s=this.cache,o=e.length,l=bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Ag,l[c])}function J1(i,e,t){const s=this.cache,o=e.length,l=bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||Rg,l[c])}function ew(i,e,t){const s=this.cache,o=e.length,l=bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Cg,l[c])}function tw(i){switch(i){case 5126:return U1;case 35664:return z1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return H1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return j1;case 5125:return Y1;case 36294:return q1;case 36295:return $1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return ew}}class nw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=N1(t.type)}}class iw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tw(t.type)}}class rw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const u=o[l];u.setValue(e,t[u.id],s)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function A0(i,e){i.seq.push(e),i.map[e.id]=e}function sw(i,e,t){const s=i.name,o=s.length;for(jd.lastIndex=0;;){const l=jd.exec(s),c=jd.lastIndex;let u=l[1];const h=l[2]==="]",f=l[3];if(h&&(u=u|0),f===void 0||f==="["&&c+2===o){A0(t,f===void 0?new nw(u,i,e):new iw(u,i,e));break}else{let p=t.map[u];p===void 0&&(p=new rw(u),A0(t,p)),t=p}}}class gc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);sw(l,c,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,c=t.length;l!==c;++l){const u=t[l],h=s[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&s.push(c)}return s}}function R0(i,e,t){const s=i.createShader(e);return i.shaderSource(s,t),i.compileShader(s),s}const ow=37297;let aw=0;function lw(i,e){const t=i.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const u=c+1;s.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return s.join(`
`)}const b0=new _t;function cw(i){Lt._getMatrix(b0,Lt.workingColorSpace,i);const e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case Rc:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function P0(i,e,t){const s=i.getShaderParameter(e,i.COMPILE_STATUS),o=i.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+lw(i.getShaderSource(e),c)}else return o}function uw(i,e){const t=cw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dw(i,e){let t;switch(e){case b_:t="Linear";break;case P_:t="Reinhard";break;case I_:t="Cineon";break;case Q0:t="ACESFilmic";break;case D_:t="AgX";break;case k_:t="Neutral";break;case L_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const rc=new ne;function hw(){Lt.getLuminanceCoefficients(rc);const i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function pw(i){const e=[];for(const t in i){const s=i[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function mw(i,e){const t={},s=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=i.getActiveAttrib(e,o),c=l.name;let u=1;l.type===i.FLOAT_MAT2&&(u=2),l.type===i.FLOAT_MAT3&&(u=3),l.type===i.FLOAT_MAT4&&(u=4),t[c]={type:l.type,location:i.getAttribLocation(e,c),locationSize:u}}return t}function xa(i){return i!==""}function I0(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function L0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gw=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(gw,xw)}const vw=new Map;function xw(i,e){let t=St[e];if(t===void 0){const s=vw.get(e);if(s!==void 0)t=St[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}const _w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(i){return i.replace(_w,yw)}function yw(i,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function k0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sw(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Z0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===dr&&(e="SHADOWMAP_TYPE_VSM"),e}function Mw(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wo:case Eo:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ww(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Eo:e="ENVMAP_MODE_REFRACTION";break}return e}function Ew(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case K0:e="ENVMAP_BLENDING_MULTIPLY";break;case A_:e="ENVMAP_BLENDING_MIX";break;case R_:e="ENVMAP_BLENDING_ADD";break}return e}function Tw(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function Cw(i,e,t,s){const o=i.getContext(),l=t.defines;let c=t.vertexShader,u=t.fragmentShader;const h=Sw(t),f=Mw(t),v=ww(t),p=Ew(t),g=Tw(t),x=fw(t),M=pw(l),w=o.createProgram();let S,y,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(xa).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(xa).join(`
`),y.length>0&&(y+=`
`)):(S=[k0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),y=[k0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+v:"",t.envMap?"#define "+p:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zr?"#define TONE_MAPPING":"",t.toneMapping!==Zr?St.tonemapping_pars_fragment:"",t.toneMapping!==Zr?dw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,uw("linearToOutputTexel",t.outputColorSpace),hw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),c=zh(c),c=I0(c,t),c=L0(c,t),u=zh(u),u=I0(u,t),u=L0(u,t),c=D0(c),u=D0(u),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===Ym?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ym?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const A=I+S+c,E=I+y+u,z=R0(o,o.VERTEX_SHADER,A),T=R0(o,o.FRAGMENT_SHADER,E);o.attachShader(w,z),o.attachShader(w,T),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function P(F){if(i.debug.checkShaderErrors){const W=o.getProgramInfoLog(w).trim(),H=o.getShaderInfoLog(z).trim(),ie=o.getShaderInfoLog(T).trim();let ue=!0,se=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(ue=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,w,z,T);else{const he=P0(o,z,"vertex"),B=P0(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+he+`
`+B)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||ie==="")&&(se=!1);se&&(F.diagnostics={runnable:ue,programLog:W,vertexShader:{log:H,prefix:S},fragmentShader:{log:ie,prefix:y}})}o.deleteShader(z),o.deleteShader(T),k=new gc(o,w),b=mw(o,w)}let k;this.getUniforms=function(){return k===void 0&&P(this),k};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(w,ow)),C},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aw++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=z,this.fragmentShader=T,this}let Aw=0;class Rw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new bw(e),t.set(e,s)),s}}class bw{constructor(e){this.id=Aw++,this.code=e,this.usedTimes=0}}function Pw(i,e,t,s,o,l,c){const u=new mg,h=new Rw,f=new Set,v=[],p=o.logarithmicDepthBuffer,g=o.vertexTextures;let x=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(b){return f.add(b),b===0?"uv":`uv${b}`}function S(b,C,F,W,H){const ie=W.fog,ue=H.geometry,se=b.isMeshStandardMaterial?W.environment:null,he=(b.isMeshStandardMaterial?t:e).get(b.envMap||se),B=he&&he.mapping===Ac?he.image.height:null,ae=M[b.type];b.precision!==null&&(x=o.getMaxPrecision(b.precision),x!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead."));const J=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,U=J!==void 0?J.length:0;let Q=0;ue.morphAttributes.position!==void 0&&(Q=1),ue.morphAttributes.normal!==void 0&&(Q=2),ue.morphAttributes.color!==void 0&&(Q=3);let xe,q,pe,V;if(ae){const Pt=Vi[ae];xe=Pt.vertexShader,q=Pt.fragmentShader}else xe=b.vertexShader,q=b.fragmentShader,h.update(b),pe=h.getVertexShaderID(b),V=h.getFragmentShaderID(b);const le=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ge=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,Le=!!b.map,Je=!!b.matcap,ot=!!he,Y=!!b.aoMap,Kt=!!b.lightMap,xt=!!b.bumpMap,pt=!!b.normalMap,et=!!b.displacementMap,Ct=!!b.emissiveMap,Ke=!!b.metalnessMap,N=!!b.roughnessMap,L=b.anisotropy>0,oe=b.clearcoat>0,Se=b.dispersion>0,we=b.iridescence>0,ve=b.sheen>0,Ye=b.transmission>0,De=L&&!!b.anisotropyMap,Be=oe&&!!b.clearcoatMap,wt=oe&&!!b.clearcoatNormalMap,Ae=oe&&!!b.clearcoatRoughnessMap,Ve=we&&!!b.iridescenceMap,rt=we&&!!b.iridescenceThicknessMap,at=ve&&!!b.sheenColorMap,Ge=ve&&!!b.sheenRoughnessMap,Et=!!b.specularMap,ht=!!b.specularColorMap,Ut=!!b.specularIntensityMap,j=Ye&&!!b.transmissionMap,ke=Ye&&!!b.thicknessMap,me=!!b.gradientMap,_e=!!b.alphaMap,Fe=b.alphaTest>0,ze=!!b.alphaHash,ft=!!b.extensions;let Vt=Zr;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Vt=i.toneMapping);const on={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:xe,fragmentShader:q,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:ge,instancingColor:ge&&H.instanceColor!==null,instancingMorph:ge&&H.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ro,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:Je,envMap:ot,envMapMode:ot&&he.mapping,envMapCubeUVHeight:B,aoMap:Y,lightMap:Kt,bumpMap:xt,normalMap:pt,displacementMap:g&&et,emissiveMap:Ct,normalMapObjectSpace:pt&&b.normalMapType===F_,normalMapTangentSpace:pt&&b.normalMapType===ug,metalnessMap:Ke,roughnessMap:N,anisotropy:L,anisotropyMap:De,clearcoat:oe,clearcoatMap:Be,clearcoatNormalMap:wt,clearcoatRoughnessMap:Ae,dispersion:Se,iridescence:we,iridescenceMap:Ve,iridescenceThicknessMap:rt,sheen:ve,sheenColorMap:at,sheenRoughnessMap:Ge,specularMap:Et,specularColorMap:ht,specularIntensityMap:Ut,transmission:Ye,transmissionMap:j,thicknessMap:ke,gradientMap:me,opaque:b.transparent===!1&&b.blending===xo&&b.alphaToCoverage===!1,alphaMap:_e,alphaTest:Fe,alphaHash:ze,combine:b.combine,mapUv:Le&&w(b.map.channel),aoMapUv:Y&&w(b.aoMap.channel),lightMapUv:Kt&&w(b.lightMap.channel),bumpMapUv:xt&&w(b.bumpMap.channel),normalMapUv:pt&&w(b.normalMap.channel),displacementMapUv:et&&w(b.displacementMap.channel),emissiveMapUv:Ct&&w(b.emissiveMap.channel),metalnessMapUv:Ke&&w(b.metalnessMap.channel),roughnessMapUv:N&&w(b.roughnessMap.channel),anisotropyMapUv:De&&w(b.anisotropyMap.channel),clearcoatMapUv:Be&&w(b.clearcoatMap.channel),clearcoatNormalMapUv:wt&&w(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&w(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&w(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&w(b.iridescenceThicknessMap.channel),sheenColorMapUv:at&&w(b.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&w(b.sheenRoughnessMap.channel),specularMapUv:Et&&w(b.specularMap.channel),specularColorMapUv:ht&&w(b.specularColorMap.channel),specularIntensityMapUv:Ut&&w(b.specularIntensityMap.channel),transmissionMapUv:j&&w(b.transmissionMap.channel),thicknessMapUv:ke&&w(b.thicknessMap.channel),alphaMapUv:_e&&w(b.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(pt||L),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ue.attributes.uv&&(Le||_e),fog:!!ie,useFog:b.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:te,skinning:H.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Q,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&Lt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ct&&b.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ai,flipSided:b.side===Vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ft&&b.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&b.extensions.multiDraw===!0||ye)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return on.vertexUv1s=f.has(1),on.vertexUv2s=f.has(2),on.vertexUv3s=f.has(3),f.clear(),on}function y(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)C.push(F),C.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(I(C,b),A(C,b),C.push(i.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function I(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function A(b,C){u.disableAll(),C.supportsVertexTextures&&u.enable(0),C.instancing&&u.enable(1),C.instancingColor&&u.enable(2),C.instancingMorph&&u.enable(3),C.matcap&&u.enable(4),C.envMap&&u.enable(5),C.normalMapObjectSpace&&u.enable(6),C.normalMapTangentSpace&&u.enable(7),C.clearcoat&&u.enable(8),C.iridescence&&u.enable(9),C.alphaTest&&u.enable(10),C.vertexColors&&u.enable(11),C.vertexAlphas&&u.enable(12),C.vertexUv1s&&u.enable(13),C.vertexUv2s&&u.enable(14),C.vertexUv3s&&u.enable(15),C.vertexTangents&&u.enable(16),C.anisotropy&&u.enable(17),C.alphaHash&&u.enable(18),C.batching&&u.enable(19),C.dispersion&&u.enable(20),C.batchingColor&&u.enable(21),b.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reverseDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),b.push(u.mask)}function E(b){const C=M[b.type];let F;if(C){const W=Vi[C];F=fy.clone(W.uniforms)}else F=b.uniforms;return F}function z(b,C){let F;for(let W=0,H=v.length;W<H;W++){const ie=v[W];if(ie.cacheKey===C){F=ie,++F.usedTimes;break}}return F===void 0&&(F=new Cw(i,C,b,l),v.push(F)),F}function T(b){if(--b.usedTimes===0){const C=v.indexOf(b);v[C]=v[v.length-1],v.pop(),b.destroy()}}function P(b){h.remove(b)}function k(){h.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:E,acquireProgram:z,releaseProgram:T,releaseShaderCache:P,programs:v,dispose:k}}function Iw(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let u=i.get(c);return u===void 0&&(u={},i.set(c,u)),u}function s(c){i.delete(c)}function o(c,u,h){i.get(c)[u]=h}function l(){i=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Lw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function N0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function U0(){const i=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function c(p,g,x,M,w,S){let y=i[e];return y===void 0?(y={id:p.id,object:p,geometry:g,material:x,groupOrder:M,renderOrder:p.renderOrder,z:w,group:S},i[e]=y):(y.id=p.id,y.object=p,y.geometry=g,y.material=x,y.groupOrder=M,y.renderOrder=p.renderOrder,y.z=w,y.group=S),e++,y}function u(p,g,x,M,w,S){const y=c(p,g,x,M,w,S);x.transmission>0?s.push(y):x.transparent===!0?o.push(y):t.push(y)}function h(p,g,x,M,w,S){const y=c(p,g,x,M,w,S);x.transmission>0?s.unshift(y):x.transparent===!0?o.unshift(y):t.unshift(y)}function f(p,g){t.length>1&&t.sort(p||Lw),s.length>1&&s.sort(g||N0),o.length>1&&o.sort(g||N0)}function v(){for(let p=e,g=i.length;p<g;p++){const x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:u,unshift:h,finish:v,sort:f}}function Dw(){let i=new WeakMap;function e(s,o){const l=i.get(s);let c;return l===void 0?(c=new U0,i.set(s,[c])):o>=l.length?(c=new U0,l.push(c)):c=l[o],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function kw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new vt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function Nw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Uw=0;function zw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fw(i){const e=new kw,t=Nw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new ne);const o=new ne,l=new Yt,c=new Yt;function u(f){let v=0,p=0,g=0;for(let b=0;b<9;b++)s.probe[b].set(0,0,0);let x=0,M=0,w=0,S=0,y=0,I=0,A=0,E=0,z=0,T=0,P=0;f.sort(zw);for(let b=0,C=f.length;b<C;b++){const F=f[b],W=F.color,H=F.intensity,ie=F.distance,ue=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=W.r*H,p+=W.g*H,g+=W.b*H;else if(F.isLightProbe){for(let se=0;se<9;se++)s.probe[se].addScaledVector(F.sh.coefficients[se],H);P++}else if(F.isDirectionalLight){const se=e.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const he=F.shadow,B=t.get(F);B.shadowIntensity=he.intensity,B.shadowBias=he.bias,B.shadowNormalBias=he.normalBias,B.shadowRadius=he.radius,B.shadowMapSize=he.mapSize,s.directionalShadow[x]=B,s.directionalShadowMap[x]=ue,s.directionalShadowMatrix[x]=F.shadow.matrix,I++}s.directional[x]=se,x++}else if(F.isSpotLight){const se=e.get(F);se.position.setFromMatrixPosition(F.matrixWorld),se.color.copy(W).multiplyScalar(H),se.distance=ie,se.coneCos=Math.cos(F.angle),se.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),se.decay=F.decay,s.spot[w]=se;const he=F.shadow;if(F.map&&(s.spotLightMap[z]=F.map,z++,he.updateMatrices(F),F.castShadow&&T++),s.spotLightMatrix[w]=he.matrix,F.castShadow){const B=t.get(F);B.shadowIntensity=he.intensity,B.shadowBias=he.bias,B.shadowNormalBias=he.normalBias,B.shadowRadius=he.radius,B.shadowMapSize=he.mapSize,s.spotShadow[w]=B,s.spotShadowMap[w]=ue,E++}w++}else if(F.isRectAreaLight){const se=e.get(F);se.color.copy(W).multiplyScalar(H),se.halfWidth.set(F.width*.5,0,0),se.halfHeight.set(0,F.height*.5,0),s.rectArea[S]=se,S++}else if(F.isPointLight){const se=e.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity),se.distance=F.distance,se.decay=F.decay,F.castShadow){const he=F.shadow,B=t.get(F);B.shadowIntensity=he.intensity,B.shadowBias=he.bias,B.shadowNormalBias=he.normalBias,B.shadowRadius=he.radius,B.shadowMapSize=he.mapSize,B.shadowCameraNear=he.camera.near,B.shadowCameraFar=he.camera.far,s.pointShadow[M]=B,s.pointShadowMap[M]=ue,s.pointShadowMatrix[M]=F.shadow.matrix,A++}s.point[M]=se,M++}else if(F.isHemisphereLight){const se=e.get(F);se.skyColor.copy(F.color).multiplyScalar(H),se.groundColor.copy(F.groundColor).multiplyScalar(H),s.hemi[y]=se,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ue.LTC_FLOAT_1,s.rectAreaLTC2=Ue.LTC_FLOAT_2):(s.rectAreaLTC1=Ue.LTC_HALF_1,s.rectAreaLTC2=Ue.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=g;const k=s.hash;(k.directionalLength!==x||k.pointLength!==M||k.spotLength!==w||k.rectAreaLength!==S||k.hemiLength!==y||k.numDirectionalShadows!==I||k.numPointShadows!==A||k.numSpotShadows!==E||k.numSpotMaps!==z||k.numLightProbes!==P)&&(s.directional.length=x,s.spot.length=w,s.rectArea.length=S,s.point.length=M,s.hemi.length=y,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=E+z-T,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=P,k.directionalLength=x,k.pointLength=M,k.spotLength=w,k.rectAreaLength=S,k.hemiLength=y,k.numDirectionalShadows=I,k.numPointShadows=A,k.numSpotShadows=E,k.numSpotMaps=z,k.numLightProbes=P,s.version=Uw++)}function h(f,v){let p=0,g=0,x=0,M=0,w=0;const S=v.matrixWorldInverse;for(let y=0,I=f.length;y<I;y++){const A=f[y];if(A.isDirectionalLight){const E=s.directional[p];E.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(S),p++}else if(A.isSpotLight){const E=s.spot[x];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(S),E.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(S),x++}else if(A.isRectAreaLight){const E=s.rectArea[M];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(S),c.identity(),l.copy(A.matrixWorld),l.premultiply(S),c.extractRotation(l),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(c),E.halfHeight.applyMatrix4(c),M++}else if(A.isPointLight){const E=s.point[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(S),g++}else if(A.isHemisphereLight){const E=s.hemi[w];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(S),w++}}}return{setup:u,setupView:h,state:s}}function z0(i){const e=new Fw(i),t=[],s=[];function o(v){f.camera=v,t.length=0,s.length=0}function l(v){t.push(v)}function c(v){s.push(v)}function u(){e.setup(t)}function h(v){e.setupView(t,v)}const f={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:u,setupLightsView:h,pushLight:l,pushShadow:c}}function Ow(i){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let u;return c===void 0?(u=new z0(i),e.set(o,[u])):l>=c.length?(u=new z0(i),c.push(u)):u=c[l],u}function s(){e=new WeakMap}return{get:t,dispose:s}}class Bw extends Cs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=U_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hw extends Cs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gw=`uniform sampler2D shadow_pass;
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
}`;function Ww(i,e,t){let s=new Kh;const o=new Rt,l=new Rt,c=new Jt,u=new Bw({depthPacking:z_}),h=new Hw,f={},v=t.maxTextureSize,p={[Kr]:Vn,[Vn]:Kr,[ai]:ai},g=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Vw,fragmentShader:Gw}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const M=new Nn;M.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Ie(M,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$0;let y=this.type;this.render=function(T,P,k){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),W=i.state;W.setBlending($r),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const H=y!==dr&&this.type===dr,ie=y===dr&&this.type!==dr;for(let ue=0,se=T.length;ue<se;ue++){const he=T[ue],B=he.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const ae=B.getFrameExtents();if(o.multiply(ae),l.copy(B.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/ae.x),o.x=l.x*ae.x,B.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/ae.y),o.y=l.y*ae.y,B.mapSize.y=l.y)),B.map===null||H===!0||ie===!0){const U=this.type!==dr?{minFilter:Di,magFilter:Di}:{};B.map!==null&&B.map.dispose(),B.map=new Ts(o.x,o.y,U),B.map.texture.name=he.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const J=B.getViewportCount();for(let U=0;U<J;U++){const Q=B.getViewport(U);c.set(l.x*Q.x,l.y*Q.y,l.x*Q.z,l.y*Q.w),W.viewport(c),B.updateMatrices(he,U),s=B.getFrustum(),E(P,k,B.camera,he,this.type)}B.isPointLightShadow!==!0&&this.type===dr&&I(B,k),B.needsUpdate=!1}y=this.type,S.needsUpdate=!1,i.setRenderTarget(b,C,F)};function I(T,P){const k=e.update(w);g.defines.VSM_SAMPLES!==T.blurSamples&&(g.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ts(o.x,o.y)),g.uniforms.shadow_pass.value=T.map.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,k,g,w,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value=T.mapSize,x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,k,x,w,null)}function A(T,P,k,b){let C=null;const F=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)C=F;else if(C=k.isPointLight===!0?h:u,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const W=C.uuid,H=P.uuid;let ie=f[W];ie===void 0&&(ie={},f[W]=ie);let ue=ie[H];ue===void 0&&(ue=C.clone(),ie[H]=ue,P.addEventListener("dispose",z)),C=ue}if(C.visible=P.visible,C.wireframe=P.wireframe,b===dr?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:p[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,k.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const W=i.properties.get(C);W.light=k}return C}function E(T,P,k,b,C){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===dr)&&(!T.frustumCulled||s.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);const H=e.update(T),ie=T.material;if(Array.isArray(ie)){const ue=H.groups;for(let se=0,he=ue.length;se<he;se++){const B=ue[se],ae=ie[B.materialIndex];if(ae&&ae.visible){const J=A(T,ae,b,C);T.onBeforeShadow(i,T,P,k,H,J,B),i.renderBufferDirect(k,null,H,J,T,B),T.onAfterShadow(i,T,P,k,H,J,B)}}}else if(ie.visible){const ue=A(T,ie,b,C);T.onBeforeShadow(i,T,P,k,H,ue,null),i.renderBufferDirect(k,null,H,ue,T,null),T.onAfterShadow(i,T,P,k,H,ue,null)}}const W=T.children;for(let H=0,ie=W.length;H<ie;H++)E(W[H],P,k,b,C)}function z(T){T.target.removeEventListener("dispose",z);for(const k in f){const b=f[k],C=T.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}const Xw={[eh]:th,[nh]:sh,[ih]:oh,[Mo]:rh,[th]:eh,[sh]:nh,[oh]:ih,[rh]:Mo};function jw(i,e){function t(){let j=!1;const ke=new Jt;let me=null;const _e=new Jt(0,0,0,0);return{setMask:function(Fe){me!==Fe&&!j&&(i.colorMask(Fe,Fe,Fe,Fe),me=Fe)},setLocked:function(Fe){j=Fe},setClear:function(Fe,ze,ft,Vt,on){on===!0&&(Fe*=Vt,ze*=Vt,ft*=Vt),ke.set(Fe,ze,ft,Vt),_e.equals(ke)===!1&&(i.clearColor(Fe,ze,ft,Vt),_e.copy(ke))},reset:function(){j=!1,me=null,_e.set(-1,0,0,0)}}}function s(){let j=!1,ke=!1,me=null,_e=null,Fe=null;return{setReversed:function(ze){if(ke!==ze){const ft=e.get("EXT_clip_control");ke?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);const Vt=Fe;Fe=null,this.setClear(Vt)}ke=ze},getReversed:function(){return ke},setTest:function(ze){ze?le(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(ze){me!==ze&&!j&&(i.depthMask(ze),me=ze)},setFunc:function(ze){if(ke&&(ze=Xw[ze]),_e!==ze){switch(ze){case eh:i.depthFunc(i.NEVER);break;case th:i.depthFunc(i.ALWAYS);break;case nh:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case ih:i.depthFunc(i.EQUAL);break;case rh:i.depthFunc(i.GEQUAL);break;case sh:i.depthFunc(i.GREATER);break;case oh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ze}},setLocked:function(ze){j=ze},setClear:function(ze){Fe!==ze&&(ke&&(ze=1-ze),i.clearDepth(ze),Fe=ze)},reset:function(){j=!1,me=null,_e=null,Fe=null,ke=!1}}}function o(){let j=!1,ke=null,me=null,_e=null,Fe=null,ze=null,ft=null,Vt=null,on=null;return{setTest:function(Pt){j||(Pt?le(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Pt){ke!==Pt&&!j&&(i.stencilMask(Pt),ke=Pt)},setFunc:function(Pt,Wn,Un){(me!==Pt||_e!==Wn||Fe!==Un)&&(i.stencilFunc(Pt,Wn,Un),me=Pt,_e=Wn,Fe=Un)},setOp:function(Pt,Wn,Un){(ze!==Pt||ft!==Wn||Vt!==Un)&&(i.stencilOp(Pt,Wn,Un),ze=Pt,ft=Wn,Vt=Un)},setLocked:function(Pt){j=Pt},setClear:function(Pt){on!==Pt&&(i.clearStencil(Pt),on=Pt)},reset:function(){j=!1,ke=null,me=null,_e=null,Fe=null,ze=null,ft=null,Vt=null,on=null}}}const l=new t,c=new s,u=new o,h=new WeakMap,f=new WeakMap;let v={},p={},g=new WeakMap,x=[],M=null,w=!1,S=null,y=null,I=null,A=null,E=null,z=null,T=null,P=new vt(0,0,0),k=0,b=!1,C=null,F=null,W=null,H=null,ie=null;const ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,he=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(B)[1]),se=he>=1):B.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),se=he>=2);let ae=null,J={};const U=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),xe=new Jt().fromArray(U),q=new Jt().fromArray(Q);function pe(j,ke,me,_e){const Fe=new Uint8Array(4),ze=i.createTexture();i.bindTexture(j,ze),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<me;ft++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(ke,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(ke+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return ze}const V={};V[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),u.setClear(0),le(i.DEPTH_TEST),c.setFunc(Mo),xt(!1),pt(Hm),le(i.CULL_FACE),Y($r);function le(j){v[j]!==!0&&(i.enable(j),v[j]=!0)}function te(j){v[j]!==!1&&(i.disable(j),v[j]=!1)}function ge(j,ke){return p[j]!==ke?(i.bindFramebuffer(j,ke),p[j]=ke,j===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ke),j===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ke),!0):!1}function ye(j,ke){let me=x,_e=!1;if(j){me=g.get(ke),me===void 0&&(me=[],g.set(ke,me));const Fe=j.textures;if(me.length!==Fe.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,ft=Fe.length;ze<ft;ze++)me[ze]=i.COLOR_ATTACHMENT0+ze;me.length=Fe.length,_e=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,_e=!0);_e&&i.drawBuffers(me)}function Le(j){return M!==j?(i.useProgram(j),M=j,!0):!1}const Je={[ys]:i.FUNC_ADD,[u_]:i.FUNC_SUBTRACT,[d_]:i.FUNC_REVERSE_SUBTRACT};Je[h_]=i.MIN,Je[f_]=i.MAX;const ot={[p_]:i.ZERO,[m_]:i.ONE,[g_]:i.SRC_COLOR,[Qd]:i.SRC_ALPHA,[M_]:i.SRC_ALPHA_SATURATE,[y_]:i.DST_COLOR,[x_]:i.DST_ALPHA,[v_]:i.ONE_MINUS_SRC_COLOR,[Jd]:i.ONE_MINUS_SRC_ALPHA,[S_]:i.ONE_MINUS_DST_COLOR,[__]:i.ONE_MINUS_DST_ALPHA,[w_]:i.CONSTANT_COLOR,[E_]:i.ONE_MINUS_CONSTANT_COLOR,[T_]:i.CONSTANT_ALPHA,[C_]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(j,ke,me,_e,Fe,ze,ft,Vt,on,Pt){if(j===$r){w===!0&&(te(i.BLEND),w=!1);return}if(w===!1&&(le(i.BLEND),w=!0),j!==c_){if(j!==S||Pt!==b){if((y!==ys||E!==ys)&&(i.blendEquation(i.FUNC_ADD),y=ys,E=ys),Pt)switch(j){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vm:i.blendFunc(i.ONE,i.ONE);break;case Gm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}I=null,A=null,z=null,T=null,P.set(0,0,0),k=0,S=j,b=Pt}return}Fe=Fe||ke,ze=ze||me,ft=ft||_e,(ke!==y||Fe!==E)&&(i.blendEquationSeparate(Je[ke],Je[Fe]),y=ke,E=Fe),(me!==I||_e!==A||ze!==z||ft!==T)&&(i.blendFuncSeparate(ot[me],ot[_e],ot[ze],ot[ft]),I=me,A=_e,z=ze,T=ft),(Vt.equals(P)===!1||on!==k)&&(i.blendColor(Vt.r,Vt.g,Vt.b,on),P.copy(Vt),k=on),S=j,b=!1}function Kt(j,ke){j.side===ai?te(i.CULL_FACE):le(i.CULL_FACE);let me=j.side===Vn;ke&&(me=!me),xt(me),j.blending===xo&&j.transparent===!1?Y($r):Y(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),c.setFunc(j.depthFunc),c.setTest(j.depthTest),c.setMask(j.depthWrite),l.setMask(j.colorWrite);const _e=j.stencilWrite;u.setTest(_e),_e&&(u.setMask(j.stencilWriteMask),u.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),u.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ct(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(j){C!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),C=j)}function pt(j){j!==a_?(le(i.CULL_FACE),j!==F&&(j===Hm?i.cullFace(i.BACK):j===l_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),F=j}function et(j){j!==W&&(se&&i.lineWidth(j),W=j)}function Ct(j,ke,me){j?(le(i.POLYGON_OFFSET_FILL),(H!==ke||ie!==me)&&(i.polygonOffset(ke,me),H=ke,ie=me)):te(i.POLYGON_OFFSET_FILL)}function Ke(j){j?le(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function N(j){j===void 0&&(j=i.TEXTURE0+ue-1),ae!==j&&(i.activeTexture(j),ae=j)}function L(j,ke,me){me===void 0&&(ae===null?me=i.TEXTURE0+ue-1:me=ae);let _e=J[me];_e===void 0&&(_e={type:void 0,texture:void 0},J[me]=_e),(_e.type!==j||_e.texture!==ke)&&(ae!==me&&(i.activeTexture(me),ae=me),i.bindTexture(j,ke||V[j]),_e.type=j,_e.texture=ke)}function oe(){const j=J[ae];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ve(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ye(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function De(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function wt(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ve(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function at(j){xe.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),xe.copy(j))}function Ge(j){q.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),q.copy(j))}function Et(j,ke){let me=f.get(ke);me===void 0&&(me=new WeakMap,f.set(ke,me));let _e=me.get(j);_e===void 0&&(_e=i.getUniformBlockIndex(ke,j.name),me.set(j,_e))}function ht(j,ke){const _e=f.get(ke).get(j);h.get(ke)!==_e&&(i.uniformBlockBinding(ke,_e,j.__bindingPointIndex),h.set(ke,_e))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),v={},ae=null,J={},p={},g=new WeakMap,x=[],M=null,w=!1,S=null,y=null,I=null,A=null,E=null,z=null,T=null,P=new vt(0,0,0),k=0,b=!1,C=null,F=null,W=null,H=null,ie=null,xe.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),l.reset(),c.reset(),u.reset()}return{buffers:{color:l,depth:c,stencil:u},enable:le,disable:te,bindFramebuffer:ge,drawBuffers:ye,useProgram:Le,setBlending:Y,setMaterial:Kt,setFlipSided:xt,setCullFace:pt,setLineWidth:et,setPolygonOffset:Ct,setScissorTest:Ke,activeTexture:N,bindTexture:L,unbindTexture:oe,compressedTexImage2D:Se,compressedTexImage3D:we,texImage2D:Ve,texImage3D:rt,updateUBOMapping:Et,uniformBlockBinding:ht,texStorage2D:wt,texStorage3D:Ae,texSubImage2D:ve,texSubImage3D:Ye,compressedTexSubImage2D:De,compressedTexSubImage3D:Be,scissor:at,viewport:Ge,reset:Ut}}function F0(i,e,t,s){const o=Yw(s);switch(t){case ig:return i*e;case sg:return i*e;case og:return i*e*2;case ag:return i*e/o.components*o.byteLength;case Yh:return i*e/o.components*o.byteLength;case lg:return i*e*2/o.components*o.byteLength;case qh:return i*e*2/o.components*o.byteLength;case rg:return i*e*3/o.components*o.byteLength;case Li:return i*e*4/o.components*o.byteLength;case $h:return i*e*4/o.components*o.byteLength;case dc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dh:case fh:return Math.max(i,16)*Math.max(e,8)/4;case uh:case hh:return Math.max(i,8)*Math.max(e,8)/2;case ph:case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case Ih:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cg:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kh:case Nh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yw(i){switch(i){case gr:case eg:return{byteLength:1,components:1};case Sa:case tg:case wa:return{byteLength:2,components:1};case Xh:case jh:return{byteLength:2,components:4};case Es:case Wh:case fr:return{byteLength:4,components:1};case ng:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qw(i,e,t,s,o,l,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Rt,v=new WeakMap;let p;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,L){return x?new OffscreenCanvas(N,L):yc("canvas")}function w(N,L,oe){let Se=1;const we=Ke(N);if((we.width>oe||we.height>oe)&&(Se=oe/Math.max(we.width,we.height)),Se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ve=Math.floor(Se*we.width),Ye=Math.floor(Se*we.height);p===void 0&&(p=M(ve,Ye));const De=L?M(ve,Ye):p;return De.width=ve,De.height=Ye,De.getContext("2d").drawImage(N,0,0,ve,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+ve+"x"+Ye+")."),De}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){i.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(N,L,oe,Se,we=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ve=L;if(L===i.RED&&(oe===i.FLOAT&&(ve=i.R32F),oe===i.HALF_FLOAT&&(ve=i.R16F),oe===i.UNSIGNED_BYTE&&(ve=i.R8)),L===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ve=i.R8UI),oe===i.UNSIGNED_SHORT&&(ve=i.R16UI),oe===i.UNSIGNED_INT&&(ve=i.R32UI),oe===i.BYTE&&(ve=i.R8I),oe===i.SHORT&&(ve=i.R16I),oe===i.INT&&(ve=i.R32I)),L===i.RG&&(oe===i.FLOAT&&(ve=i.RG32F),oe===i.HALF_FLOAT&&(ve=i.RG16F),oe===i.UNSIGNED_BYTE&&(ve=i.RG8)),L===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ve=i.RG8UI),oe===i.UNSIGNED_SHORT&&(ve=i.RG16UI),oe===i.UNSIGNED_INT&&(ve=i.RG32UI),oe===i.BYTE&&(ve=i.RG8I),oe===i.SHORT&&(ve=i.RG16I),oe===i.INT&&(ve=i.RG32I)),L===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),oe===i.UNSIGNED_INT&&(ve=i.RGB32UI),oe===i.BYTE&&(ve=i.RGB8I),oe===i.SHORT&&(ve=i.RGB16I),oe===i.INT&&(ve=i.RGB32I)),L===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),oe===i.UNSIGNED_INT&&(ve=i.RGBA32UI),oe===i.BYTE&&(ve=i.RGBA8I),oe===i.SHORT&&(ve=i.RGBA16I),oe===i.INT&&(ve=i.RGBA32I)),L===i.RGB&&oe===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),L===i.RGBA){const Ye=we?Rc:Lt.getTransfer(Se);oe===i.FLOAT&&(ve=i.RGBA32F),oe===i.HALF_FLOAT&&(ve=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(ve=Ye===Ft?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function E(N,L){let oe;return N?L===null||L===Es||L===To?oe=i.DEPTH24_STENCIL8:L===fr?oe=i.DEPTH32F_STENCIL8:L===Sa&&(oe=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Es||L===To?oe=i.DEPTH_COMPONENT24:L===fr?oe=i.DEPTH_COMPONENT32F:L===Sa&&(oe=i.DEPTH_COMPONENT16),oe}function z(N,L){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Di&&N.minFilter!==ji?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function T(N){const L=N.target;L.removeEventListener("dispose",T),k(L),L.isVideoTexture&&v.delete(L)}function P(N){const L=N.target;L.removeEventListener("dispose",P),C(L)}function k(N){const L=s.get(N);if(L.__webglInit===void 0)return;const oe=N.source,Se=g.get(oe);if(Se){const we=Se[L.__cacheKey];we.usedTimes--,we.usedTimes===0&&b(N),Object.keys(Se).length===0&&g.delete(oe)}s.remove(N)}function b(N){const L=s.get(N);i.deleteTexture(L.__webglTexture);const oe=N.source,Se=g.get(oe);delete Se[L.__cacheKey],c.memory.textures--}function C(N){const L=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(L.__webglFramebuffer[Se]))for(let we=0;we<L.__webglFramebuffer[Se].length;we++)i.deleteFramebuffer(L.__webglFramebuffer[Se][we]);else i.deleteFramebuffer(L.__webglFramebuffer[Se]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[Se])}else{if(Array.isArray(L.__webglFramebuffer))for(let Se=0;Se<L.__webglFramebuffer.length;Se++)i.deleteFramebuffer(L.__webglFramebuffer[Se]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Se=0;Se<L.__webglColorRenderbuffer.length;Se++)L.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[Se]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const oe=N.textures;for(let Se=0,we=oe.length;Se<we;Se++){const ve=s.get(oe[Se]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),c.memory.textures--),s.remove(oe[Se])}s.remove(N)}let F=0;function W(){F=0}function H(){const N=F;return N>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),F+=1,N}function ie(N){const L=[];return L.push(N.wrapS),L.push(N.wrapT),L.push(N.wrapR||0),L.push(N.magFilter),L.push(N.minFilter),L.push(N.anisotropy),L.push(N.internalFormat),L.push(N.format),L.push(N.type),L.push(N.generateMipmaps),L.push(N.premultiplyAlpha),L.push(N.flipY),L.push(N.unpackAlignment),L.push(N.colorSpace),L.join()}function ue(N,L){const oe=s.get(N);if(N.isVideoTexture&&et(N),N.isRenderTargetTexture===!1&&N.version>0&&oe.__version!==N.version){const Se=N.image;if(Se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(oe,N,L);return}}t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+L)}function se(N,L){const oe=s.get(N);if(N.version>0&&oe.__version!==N.version){q(oe,N,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+L)}function he(N,L){const oe=s.get(N);if(N.version>0&&oe.__version!==N.version){q(oe,N,L);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+L)}function B(N,L){const oe=s.get(N);if(N.version>0&&oe.__version!==N.version){pe(oe,N,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+L)}const ae={[hr]:i.REPEAT,[Ms]:i.CLAMP_TO_EDGE,[ch]:i.MIRRORED_REPEAT},J={[Di]:i.NEAREST,[N_]:i.NEAREST_MIPMAP_NEAREST,[Fl]:i.NEAREST_MIPMAP_LINEAR,[ji]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},U={[O_]:i.NEVER,[X_]:i.ALWAYS,[B_]:i.LESS,[dg]:i.LEQUAL,[H_]:i.EQUAL,[W_]:i.GEQUAL,[V_]:i.GREATER,[G_]:i.NOTEQUAL};function Q(N,L){if(L.type===fr&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===ji||L.magFilter===xd||L.magFilter===Fl||L.magFilter===ws||L.minFilter===ji||L.minFilter===xd||L.minFilter===Fl||L.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ae[L.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ae[L.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ae[L.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,J[L.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,J[L.minFilter]),L.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,U[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Di||L.minFilter!==Fl&&L.minFilter!==ws||L.type===fr&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||s.get(L).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,o.getMaxAnisotropy())),s.get(L).__currentAnisotropy=L.anisotropy}}}function xe(N,L){let oe=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",T));const Se=L.source;let we=g.get(Se);we===void 0&&(we={},g.set(Se,we));const ve=ie(L);if(ve!==N.__cacheKey){we[ve]===void 0&&(we[ve]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,oe=!0),we[ve].usedTimes++;const Ye=we[N.__cacheKey];Ye!==void 0&&(we[N.__cacheKey].usedTimes--,Ye.usedTimes===0&&b(L)),N.__cacheKey=ve,N.__webglTexture=we[ve].texture}return oe}function q(N,L,oe){let Se=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Se=i.TEXTURE_3D);const we=xe(N,L),ve=L.source;t.bindTexture(Se,N.__webglTexture,i.TEXTURE0+oe);const Ye=s.get(ve);if(ve.version!==Ye.__version||we===!0){t.activeTexture(i.TEXTURE0+oe);const De=Lt.getPrimaries(Lt.workingColorSpace),Be=L.colorSpace===jr?null:Lt.getPrimaries(L.colorSpace),wt=L.colorSpace===jr||De===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Ae=w(L.image,!1,o.maxTextureSize);Ae=Ct(L,Ae);const Ve=l.convert(L.format,L.colorSpace),rt=l.convert(L.type);let at=A(L.internalFormat,Ve,rt,L.colorSpace,L.isVideoTexture);Q(Se,L);let Ge;const Et=L.mipmaps,ht=L.isVideoTexture!==!0,Ut=Ye.__version===void 0||we===!0,j=ve.dataReady,ke=z(L,Ae);if(L.isDepthTexture)at=E(L.format===Co,L.type),Ut&&(ht?t.texStorage2D(i.TEXTURE_2D,1,at,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,at,Ae.width,Ae.height,0,Ve,rt,null));else if(L.isDataTexture)if(Et.length>0){ht&&Ut&&t.texStorage2D(i.TEXTURE_2D,ke,at,Et[0].width,Et[0].height);for(let me=0,_e=Et.length;me<_e;me++)Ge=Et[me],ht?j&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ge.width,Ge.height,Ve,rt,Ge.data):t.texImage2D(i.TEXTURE_2D,me,at,Ge.width,Ge.height,0,Ve,rt,Ge.data);L.generateMipmaps=!1}else ht?(Ut&&t.texStorage2D(i.TEXTURE_2D,ke,at,Ae.width,Ae.height),j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Ve,rt,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,at,Ae.width,Ae.height,0,Ve,rt,Ae.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ht&&Ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,at,Et[0].width,Et[0].height,Ae.depth);for(let me=0,_e=Et.length;me<_e;me++)if(Ge=Et[me],L.format!==Li)if(Ve!==null)if(ht){if(j)if(L.layerUpdates.size>0){const Fe=F0(Ge.width,Ge.height,L.format,L.type);for(const ze of L.layerUpdates){const ft=Ge.data.subarray(ze*Fe/Ge.data.BYTES_PER_ELEMENT,(ze+1)*Fe/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,ze,Ge.width,Ge.height,1,Ve,ft)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ge.width,Ge.height,Ae.depth,Ve,Ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,at,Ge.width,Ge.height,Ae.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ge.width,Ge.height,Ae.depth,Ve,rt,Ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,at,Ge.width,Ge.height,Ae.depth,0,Ve,rt,Ge.data)}else{ht&&Ut&&t.texStorage2D(i.TEXTURE_2D,ke,at,Et[0].width,Et[0].height);for(let me=0,_e=Et.length;me<_e;me++)Ge=Et[me],L.format!==Li?Ve!==null?ht?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Ge.width,Ge.height,Ve,Ge.data):t.compressedTexImage2D(i.TEXTURE_2D,me,at,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?j&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ge.width,Ge.height,Ve,rt,Ge.data):t.texImage2D(i.TEXTURE_2D,me,at,Ge.width,Ge.height,0,Ve,rt,Ge.data)}else if(L.isDataArrayTexture)if(ht){if(Ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,at,Ae.width,Ae.height,Ae.depth),j)if(L.layerUpdates.size>0){const me=F0(Ae.width,Ae.height,L.format,L.type);for(const _e of L.layerUpdates){const Fe=Ae.data.subarray(_e*me/Ae.data.BYTES_PER_ELEMENT,(_e+1)*me/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,Ae.width,Ae.height,1,Ve,rt,Fe)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ve,rt,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,at,Ae.width,Ae.height,Ae.depth,0,Ve,rt,Ae.data);else if(L.isData3DTexture)ht?(Ut&&t.texStorage3D(i.TEXTURE_3D,ke,at,Ae.width,Ae.height,Ae.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ve,rt,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,at,Ae.width,Ae.height,Ae.depth,0,Ve,rt,Ae.data);else if(L.isFramebufferTexture){if(Ut)if(ht)t.texStorage2D(i.TEXTURE_2D,ke,at,Ae.width,Ae.height);else{let me=Ae.width,_e=Ae.height;for(let Fe=0;Fe<ke;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,at,me,_e,0,Ve,rt,null),me>>=1,_e>>=1}}else if(Et.length>0){if(ht&&Ut){const me=Ke(Et[0]);t.texStorage2D(i.TEXTURE_2D,ke,at,me.width,me.height)}for(let me=0,_e=Et.length;me<_e;me++)Ge=Et[me],ht?j&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ve,rt,Ge):t.texImage2D(i.TEXTURE_2D,me,at,Ve,rt,Ge);L.generateMipmaps=!1}else if(ht){if(Ut){const me=Ke(Ae);t.texStorage2D(i.TEXTURE_2D,ke,at,me.width,me.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ve,rt,Ae)}else t.texImage2D(i.TEXTURE_2D,0,at,Ve,rt,Ae);S(L)&&y(Se),Ye.__version=ve.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function pe(N,L,oe){if(L.image.length!==6)return;const Se=xe(N,L),we=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+oe);const ve=s.get(we);if(we.version!==ve.__version||Se===!0){t.activeTexture(i.TEXTURE0+oe);const Ye=Lt.getPrimaries(Lt.workingColorSpace),De=L.colorSpace===jr?null:Lt.getPrimaries(L.colorSpace),Be=L.colorSpace===jr||Ye===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const wt=L.isCompressedTexture||L.image[0].isCompressedTexture,Ae=L.image[0]&&L.image[0].isDataTexture,Ve=[];for(let _e=0;_e<6;_e++)!wt&&!Ae?Ve[_e]=w(L.image[_e],!0,o.maxCubemapSize):Ve[_e]=Ae?L.image[_e].image:L.image[_e],Ve[_e]=Ct(L,Ve[_e]);const rt=Ve[0],at=l.convert(L.format,L.colorSpace),Ge=l.convert(L.type),Et=A(L.internalFormat,at,Ge,L.colorSpace),ht=L.isVideoTexture!==!0,Ut=ve.__version===void 0||Se===!0,j=we.dataReady;let ke=z(L,rt);Q(i.TEXTURE_CUBE_MAP,L);let me;if(wt){ht&&Ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Et,rt.width,rt.height);for(let _e=0;_e<6;_e++){me=Ve[_e].mipmaps;for(let Fe=0;Fe<me.length;Fe++){const ze=me[Fe];L.format!==Li?at!==null?ht?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,ze.width,ze.height,at,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,Et,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,ze.width,ze.height,at,Ge,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,Et,ze.width,ze.height,0,at,Ge,ze.data)}}}else{if(me=L.mipmaps,ht&&Ut){me.length>0&&ke++;const _e=Ke(Ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Et,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ae){ht?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ve[_e].width,Ve[_e].height,at,Ge,Ve[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Et,Ve[_e].width,Ve[_e].height,0,at,Ge,Ve[_e].data);for(let Fe=0;Fe<me.length;Fe++){const ft=me[Fe].image[_e].image;ht?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,ft.width,ft.height,at,Ge,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,Et,ft.width,ft.height,0,at,Ge,ft.data)}}else{ht?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,at,Ge,Ve[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Et,at,Ge,Ve[_e]);for(let Fe=0;Fe<me.length;Fe++){const ze=me[Fe];ht?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,at,Ge,ze.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,Et,at,Ge,ze.image[_e])}}}S(L)&&y(i.TEXTURE_CUBE_MAP),ve.__version=we.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function V(N,L,oe,Se,we,ve){const Ye=l.convert(oe.format,oe.colorSpace),De=l.convert(oe.type),Be=A(oe.internalFormat,Ye,De,oe.colorSpace),wt=s.get(L),Ae=s.get(oe);if(Ae.__renderTarget=L,!wt.__hasExternalTextures){const Ve=Math.max(1,L.width>>ve),rt=Math.max(1,L.height>>ve);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,ve,Be,Ve,rt,L.depth,0,Ye,De,null):t.texImage2D(we,ve,Be,Ve,rt,0,Ye,De,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),pt(L)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,we,Ae.__webglTexture,0,xt(L)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,we,Ae.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(N,L,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,N),L.depthBuffer){const Se=L.depthTexture,we=Se&&Se.isDepthTexture?Se.type:null,ve=E(L.stencilBuffer,we),Ye=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=xt(L);pt(L)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,ve,L.width,L.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ve,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ve,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,N)}else{const Se=L.textures;for(let we=0;we<Se.length;we++){const ve=Se[we],Ye=l.convert(ve.format,ve.colorSpace),De=l.convert(ve.type),Be=A(ve.internalFormat,Ye,De,ve.colorSpace),wt=xt(L);oe&&pt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Be,L.width,L.height):pt(L)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Be,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Be,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(N,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Se=s.get(L.depthTexture);Se.__renderTarget=L,(!Se.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),ue(L.depthTexture,0);const we=Se.__webglTexture,ve=xt(L);if(L.depthTexture.format===_o)pt(L)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(L.depthTexture.format===Co)pt(L)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function ge(N){const L=s.get(N),oe=N.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==N.depthTexture){const Se=N.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Se){const we=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Se.removeEventListener("dispose",we)};Se.addEventListener("dispose",we),L.__depthDisposeCallback=we}L.__boundDepthTexture=Se}if(N.depthTexture&&!L.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");te(L.__webglFramebuffer,N)}else if(oe){L.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[Se]),L.__webglDepthbuffer[Se]===void 0)L.__webglDepthbuffer[Se]=i.createRenderbuffer(),le(L.__webglDepthbuffer[Se],N,!1);else{const we=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=L.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,ve)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),le(L.__webglDepthbuffer,N,!1);else{const Se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(N,L,oe){const Se=s.get(N);L!==void 0&&V(Se.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&ge(N)}function Le(N){const L=N.texture,oe=s.get(N),Se=s.get(L);N.addEventListener("dispose",P);const we=N.textures,ve=N.isWebGLCubeRenderTarget===!0,Ye=we.length>1;if(Ye||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=L.version,c.memory.textures++),ve){oe.__webglFramebuffer=[];for(let De=0;De<6;De++)if(L.mipmaps&&L.mipmaps.length>0){oe.__webglFramebuffer[De]=[];for(let Be=0;Be<L.mipmaps.length;Be++)oe.__webglFramebuffer[De][Be]=i.createFramebuffer()}else oe.__webglFramebuffer[De]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){oe.__webglFramebuffer=[];for(let De=0;De<L.mipmaps.length;De++)oe.__webglFramebuffer[De]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let De=0,Be=we.length;De<Be;De++){const wt=s.get(we[De]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),c.memory.textures++)}if(N.samples>0&&pt(N)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let De=0;De<we.length;De++){const Be=we[De];oe.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[De]);const wt=l.convert(Be.format,Be.colorSpace),Ae=l.convert(Be.type),Ve=A(Be.internalFormat,wt,Ae,Be.colorSpace,N.isXRRenderTarget===!0),rt=xt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Ve,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,oe.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),le(oe.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),Q(i.TEXTURE_CUBE_MAP,L);for(let De=0;De<6;De++)if(L.mipmaps&&L.mipmaps.length>0)for(let Be=0;Be<L.mipmaps.length;Be++)V(oe.__webglFramebuffer[De][Be],N,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Be);else V(oe.__webglFramebuffer[De],N,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);S(L)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let De=0,Be=we.length;De<Be;De++){const wt=we[De],Ae=s.get(wt);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),Q(i.TEXTURE_2D,wt),V(oe.__webglFramebuffer,N,wt,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,0),S(wt)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let De=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(De=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,Se.__webglTexture),Q(De,L),L.mipmaps&&L.mipmaps.length>0)for(let Be=0;Be<L.mipmaps.length;Be++)V(oe.__webglFramebuffer[Be],N,L,i.COLOR_ATTACHMENT0,De,Be);else V(oe.__webglFramebuffer,N,L,i.COLOR_ATTACHMENT0,De,0);S(L)&&y(De),t.unbindTexture()}N.depthBuffer&&ge(N)}function Je(N){const L=N.textures;for(let oe=0,Se=L.length;oe<Se;oe++){const we=L[oe];if(S(we)){const ve=I(N),Ye=s.get(we).__webglTexture;t.bindTexture(ve,Ye),y(ve),t.unbindTexture()}}}const ot=[],Y=[];function Kt(N){if(N.samples>0){if(pt(N)===!1){const L=N.textures,oe=N.width,Se=N.height;let we=i.COLOR_BUFFER_BIT;const ve=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=s.get(N),De=L.length>1;if(De)for(let Be=0;Be<L.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Be=0;Be<L.length;Be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),De){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Be]);const wt=s.get(L[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,oe,Se,0,0,oe,Se,we,i.NEAREST),h===!0&&(ot.length=0,Y.length=0,ot.push(i.COLOR_ATTACHMENT0+Be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ot.push(ve),Y.push(ve),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let Be=0;Be<L.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Be]);const wt=s.get(L[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,wt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const L=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function xt(N){return Math.min(o.maxSamples,N.samples)}function pt(N){const L=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function et(N){const L=c.render.frame;v.get(N)!==L&&(v.set(N,L),N.update())}function Ct(N,L){const oe=N.colorSpace,Se=N.format,we=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||oe!==Ro&&oe!==jr&&(Lt.getTransfer(oe)===Ft?(Se!==Li||we!==gr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),L}function Ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=ue,this.setTexture2DArray=se,this.setTexture3D=he,this.setTextureCube=B,this.rebindTextures=ye,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=V,this.useMultisampledRTT=pt}function $w(i,e){function t(s,o=jr){let l;const c=Lt.getTransfer(o);if(s===gr)return i.UNSIGNED_BYTE;if(s===Xh)return i.UNSIGNED_SHORT_4_4_4_4;if(s===jh)return i.UNSIGNED_SHORT_5_5_5_1;if(s===ng)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===eg)return i.BYTE;if(s===tg)return i.SHORT;if(s===Sa)return i.UNSIGNED_SHORT;if(s===Wh)return i.INT;if(s===Es)return i.UNSIGNED_INT;if(s===fr)return i.FLOAT;if(s===wa)return i.HALF_FLOAT;if(s===ig)return i.ALPHA;if(s===rg)return i.RGB;if(s===Li)return i.RGBA;if(s===sg)return i.LUMINANCE;if(s===og)return i.LUMINANCE_ALPHA;if(s===_o)return i.DEPTH_COMPONENT;if(s===Co)return i.DEPTH_STENCIL;if(s===ag)return i.RED;if(s===Yh)return i.RED_INTEGER;if(s===lg)return i.RG;if(s===qh)return i.RG_INTEGER;if(s===$h)return i.RGBA_INTEGER;if(s===dc||s===hc||s===fc||s===pc)if(c===Ft)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===dc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===hc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===fc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===pc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===dc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===hc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===fc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===pc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===uh||s===dh||s===hh||s===fh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===uh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===dh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===hh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ph||s===mh||s===gh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===ph||s===mh)return c===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===gh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===vh||s===xh||s===_h||s===yh||s===Sh||s===Mh||s===wh||s===Eh||s===Th||s===Ch||s===Ah||s===Rh||s===bh||s===Ph)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===vh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===xh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===_h)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===yh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Sh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Mh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===wh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Eh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Th)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ch)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ah)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Rh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===bh)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ph)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===mc||s===Ih||s===Lh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===mc)return c===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ih)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Lh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===cg||s===Dh||s===kh||s===Nh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===mc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Dh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===kh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Nh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===To?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:t}}class Zw extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class En extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kw={type:"move"};class Yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,c=null;const u=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const w of e.hand.values()){const S=t.getJointPose(w,s),y=this._getHandJoint(f,w);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],g=v.position.distanceTo(p.position),x=.02,M=.005;f.inputState.pinching&&g>x+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=x-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Kw)))}return u!==null&&(u.visible=o!==null),h!==null&&(h.visible=l!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new En;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Qw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`;class eE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new Gn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new vr({vertexShader:Qw,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new sn(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tE extends bo{constructor(e,t){super();const s=this;let o=null,l=1,c=null,u="local-floor",h=1,f=null,v=null,p=null,g=null,x=null,M=null;const w=new eE,S=t.getContextAttributes();let y=null,I=null;const A=[],E=[],z=new Rt;let T=null;const P=new vi;P.viewport=new Jt;const k=new vi;k.viewport=new Jt;const b=[P,k],C=new Zw;let F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pe=A[q];return pe===void 0&&(pe=new Yd,A[q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(q){let pe=A[q];return pe===void 0&&(pe=new Yd,A[q]=pe),pe.getGripSpace()},this.getHand=function(q){let pe=A[q];return pe===void 0&&(pe=new Yd,A[q]=pe),pe.getHandSpace()};function H(q){const pe=E.indexOf(q.inputSource);if(pe===-1)return;const V=A[pe];V!==void 0&&(V.update(q.inputSource,q.frame,f||c),V.dispatchEvent({type:q.type,data:q.inputSource}))}function ie(){o.removeEventListener("select",H),o.removeEventListener("selectstart",H),o.removeEventListener("selectend",H),o.removeEventListener("squeeze",H),o.removeEventListener("squeezestart",H),o.removeEventListener("squeezeend",H),o.removeEventListener("end",ie),o.removeEventListener("inputsourceschange",ue);for(let q=0;q<A.length;q++){const pe=E[q];pe!==null&&(E[q]=null,A[q].disconnect(pe))}F=null,W=null,w.reset(),e.setRenderTarget(y),x=null,g=null,p=null,o=null,I=null,xe.stop(),s.isPresenting=!1,e.setPixelRatio(T),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){l=q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){u=q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(q){f=q},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return p},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",H),o.addEventListener("selectstart",H),o.addEventListener("selectend",H),o.addEventListener("squeeze",H),o.addEventListener("squeezestart",H),o.addEventListener("squeezeend",H),o.addEventListener("end",ie),o.addEventListener("inputsourceschange",ue),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(z),o.renderState.layers===void 0){const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,t,pe),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new Ts(x.framebufferWidth,x.framebufferHeight,{format:Li,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let pe=null,V=null,le=null;S.depth&&(le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?Co:_o,V=S.stencil?To:Es);const te={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:l};p=new XRWebGLBinding(o,t),g=p.createProjectionLayer(te),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),I=new Ts(g.textureWidth,g.textureHeight,{format:Li,type:gr,depthTexture:new Eg(g.textureWidth,g.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),f=null,c=await o.requestReferenceSpace(u),xe.setContext(o),xe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ue(q){for(let pe=0;pe<q.removed.length;pe++){const V=q.removed[pe],le=E.indexOf(V);le>=0&&(E[le]=null,A[le].disconnect(V))}for(let pe=0;pe<q.added.length;pe++){const V=q.added[pe];let le=E.indexOf(V);if(le===-1){for(let ge=0;ge<A.length;ge++)if(ge>=E.length){E.push(V),le=ge;break}else if(E[ge]===null){E[ge]=V,le=ge;break}if(le===-1)break}const te=A[le];te&&te.connect(V)}}const se=new ne,he=new ne;function B(q,pe,V){se.setFromMatrixPosition(pe.matrixWorld),he.setFromMatrixPosition(V.matrixWorld);const le=se.distanceTo(he),te=pe.projectionMatrix.elements,ge=V.projectionMatrix.elements,ye=te[14]/(te[10]-1),Le=te[14]/(te[10]+1),Je=(te[9]+1)/te[5],ot=(te[9]-1)/te[5],Y=(te[8]-1)/te[0],Kt=(ge[8]+1)/ge[0],xt=ye*Y,pt=ye*Kt,et=le/(-Y+Kt),Ct=et*-Y;if(pe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ct),q.translateZ(et),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),te[10]===-1)q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ke=ye+et,N=Le+et,L=xt-Ct,oe=pt+(le-Ct),Se=Je*Le/N*Ke,we=ot*Le/N*Ke;q.projectionMatrix.makePerspective(L,oe,Se,we,Ke,N),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,pe){pe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let pe=q.near,V=q.far;w.texture!==null&&(w.depthNear>0&&(pe=w.depthNear),w.depthFar>0&&(V=w.depthFar)),C.near=k.near=P.near=pe,C.far=k.far=P.far=V,(F!==C.near||W!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,W=C.far),P.layers.mask=q.layers.mask|2,k.layers.mask=q.layers.mask|4,C.layers.mask=P.layers.mask|k.layers.mask;const le=q.parent,te=C.cameras;ae(C,le);for(let ge=0;ge<te.length;ge++)ae(te[ge],le);te.length===2?B(C,P,k):C.projectionMatrix.copy(P.projectionMatrix),J(q,C,le)};function J(q,pe,V){V===null?q.matrix.copy(pe.matrixWorld):(q.matrix.copy(V.matrixWorld),q.matrix.invert(),q.matrix.multiply(pe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Uh*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(g===null&&x===null))return h},this.setFoveation=function(q){h=q,g!==null&&(g.fixedFoveation=q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=q)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(C)};let U=null;function Q(q,pe){if(v=pe.getViewerPose(f||c),M=pe,v!==null){const V=v.views;x!==null&&(e.setRenderTargetFramebuffer(I,x.framebuffer),e.setRenderTarget(I));let le=!1;V.length!==C.cameras.length&&(C.cameras.length=0,le=!0);for(let ge=0;ge<V.length;ge++){const ye=V[ge];let Le=null;if(x!==null)Le=x.getViewport(ye);else{const ot=p.getViewSubImage(g,ye);Le=ot.viewport,ge===0&&(e.setRenderTargetTextures(I,ot.colorTexture,g.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(I))}let Je=b[ge];Je===void 0&&(Je=new vi,Je.layers.enable(ge),Je.viewport=new Jt,b[ge]=Je),Je.matrix.fromArray(ye.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ye.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Le.x,Le.y,Le.width,Le.height),ge===0&&(C.matrix.copy(Je.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),le===!0&&C.cameras.push(Je)}const te=o.enabledFeatures;if(te&&te.includes("depth-sensing")){const ge=p.getDepthInformation(V[0]);ge&&ge.isValid&&ge.texture&&w.init(e,ge,o.renderState)}}for(let V=0;V<A.length;V++){const le=E[V],te=A[V];le!==null&&te!==void 0&&te.update(le,pe,f||c)}U&&U(q,pe),pe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:pe}),M=null}const xe=new Mg;xe.setAnimationLoop(Q),this.setAnimationLoop=function(q){U=q},this.dispose=function(){}}}const vs=new Yi,nE=new Yt;function iE(i,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,_g(i)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,I,A,E){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(S,y):y.isMeshToonMaterial?(l(S,y),p(S,y)):y.isMeshPhongMaterial?(l(S,y),v(S,y)):y.isMeshStandardMaterial?(l(S,y),g(S,y),y.isMeshPhysicalMaterial&&x(S,y,E)):y.isMeshMatcapMaterial?(l(S,y),M(S,y)):y.isMeshDepthMaterial?l(S,y):y.isMeshDistanceMaterial?(l(S,y),w(S,y)):y.isMeshNormalMaterial?l(S,y):y.isLineBasicMaterial?(c(S,y),y.isLineDashedMaterial&&u(S,y)):y.isPointsMaterial?h(S,y,I,A):y.isSpriteMaterial?f(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Vn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Vn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const I=e.get(y),A=I.envMap,E=I.envMapRotation;A&&(S.envMap.value=A,vs.copy(E),vs.x*=-1,vs.y*=-1,vs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),S.envMapRotation.value.setFromMatrix4(nE.makeRotationFromEuler(vs)),S.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function u(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function h(S,y,I,A){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*I,S.scale.value=A*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function f(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function p(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function g(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,I){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Vn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function w(S,y){const I=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function rE(i,e,t,s){let o={},l={},c=[];const u=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(I,A){const E=A.program;s.uniformBlockBinding(I,E)}function f(I,A){let E=o[I.id];E===void 0&&(M(I),E=v(I),o[I.id]=E,I.addEventListener("dispose",S));const z=A.program;s.updateUBOMapping(I,z);const T=e.render.frame;l[I.id]!==T&&(g(I),l[I.id]=T)}function v(I){const A=p();I.__bindingPointIndex=A;const E=i.createBuffer(),z=I.__size,T=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,z,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function p(){for(let I=0;I<u;I++)if(c.indexOf(I)===-1)return c.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(I){const A=o[I.id],E=I.uniforms,z=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,P=E.length;T<P;T++){const k=Array.isArray(E[T])?E[T]:[E[T]];for(let b=0,C=k.length;b<C;b++){const F=k[b];if(x(F,T,b,z)===!0){const W=F.__offset,H=Array.isArray(F.value)?F.value:[F.value];let ie=0;for(let ue=0;ue<H.length;ue++){const se=H[ue],he=w(se);typeof se=="number"||typeof se=="boolean"?(F.__data[0]=se,i.bufferSubData(i.UNIFORM_BUFFER,W+ie,F.__data)):se.isMatrix3?(F.__data[0]=se.elements[0],F.__data[1]=se.elements[1],F.__data[2]=se.elements[2],F.__data[3]=0,F.__data[4]=se.elements[3],F.__data[5]=se.elements[4],F.__data[6]=se.elements[5],F.__data[7]=0,F.__data[8]=se.elements[6],F.__data[9]=se.elements[7],F.__data[10]=se.elements[8],F.__data[11]=0):(se.toArray(F.__data,ie),ie+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(I,A,E,z){const T=I.value,P=A+"_"+E;if(z[P]===void 0)return typeof T=="number"||typeof T=="boolean"?z[P]=T:z[P]=T.clone(),!0;{const k=z[P];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return z[P]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function M(I){const A=I.uniforms;let E=0;const z=16;for(let P=0,k=A.length;P<k;P++){const b=Array.isArray(A[P])?A[P]:[A[P]];for(let C=0,F=b.length;C<F;C++){const W=b[C],H=Array.isArray(W.value)?W.value:[W.value];for(let ie=0,ue=H.length;ie<ue;ie++){const se=H[ie],he=w(se),B=E%z,ae=B%he.boundary,J=B+ae;E+=ae,J!==0&&z-J<he.storage&&(E+=z-J),W.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=E,E+=he.storage}}}const T=E%z;return T>0&&(E+=z-T),I.__size=E,I.__cache={},this}function w(I){const A={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(A.boundary=4,A.storage=4):I.isVector2?(A.boundary=8,A.storage=8):I.isVector3||I.isColor?(A.boundary=16,A.storage=12):I.isVector4?(A.boundary=16,A.storage=16):I.isMatrix3?(A.boundary=48,A.storage=48):I.isMatrix4?(A.boundary=64,A.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),A}function S(I){const A=I.target;A.removeEventListener("dispose",S);const E=c.indexOf(A.__bindingPointIndex);c.splice(E,1),i.deleteBuffer(o[A.id]),delete o[A.id],delete l[A.id]}function y(){for(const I in o)i.deleteBuffer(o[I]);c=[],o={},l={}}return{bind:h,update:f,dispose:y}}class sE{constructor(e={}){const{canvas:t=Y_(),context:s=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=c;const M=new Uint32Array(4),w=new Int32Array(4);let S=null,y=null;const I=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Zr,this.toneMappingExposure=1;const E=this;let z=!1,T=0,P=0,k=null,b=-1,C=null;const F=new Jt,W=new Jt;let H=null;const ie=new vt(0);let ue=0,se=t.width,he=t.height,B=1,ae=null,J=null;const U=new Jt(0,0,se,he),Q=new Jt(0,0,se,he);let xe=!1;const q=new Kh;let pe=!1,V=!1;const le=new Yt,te=new Yt,ge=new ne,ye=new Jt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function ot(){return k===null?B:1}let Y=s;function Kt(D,$){return t.getContext(D,$)}try{const D={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ze,!1),Y===null){const $="webgl2";if(Y=Kt($,D),Y===null)throw Kt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let xt,pt,et,Ct,Ke,N,L,oe,Se,we,ve,Ye,De,Be,wt,Ae,Ve,rt,at,Ge,Et,ht,Ut,j;function ke(){xt=new u1(Y),xt.init(),ht=new $w(Y,xt),pt=new r1(Y,xt,e,ht),et=new jw(Y,xt),pt.reverseDepthBuffer&&g&&et.buffers.depth.setReversed(!0),Ct=new f1(Y),Ke=new Iw,N=new qw(Y,xt,et,Ke,pt,ht,Ct),L=new o1(E),oe=new c1(E),Se=new yy(Y),Ut=new n1(Y,Se),we=new d1(Y,Se,Ct,Ut),ve=new m1(Y,we,Se,Ct),at=new p1(Y,pt,N),Ae=new s1(Ke),Ye=new Pw(E,L,oe,xt,pt,Ut,Ae),De=new iE(E,Ke),Be=new Dw,wt=new Ow(xt),rt=new t1(E,L,oe,et,ve,x,h),Ve=new Ww(E,ve,pt),j=new rE(Y,Ct,pt,et),Ge=new i1(Y,xt,Ct),Et=new h1(Y,xt,Ct),Ct.programs=Ye.programs,E.capabilities=pt,E.extensions=xt,E.properties=Ke,E.renderLists=Be,E.shadowMap=Ve,E.state=et,E.info=Ct}ke();const me=new tE(E,Y);this.xr=me,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const D=xt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=xt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(se,he,!1))},this.getSize=function(D){return D.set(se,he)},this.setSize=function(D,$,de=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=D,he=$,t.width=Math.floor(D*B),t.height=Math.floor($*B),de===!0&&(t.style.width=D+"px",t.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(se*B,he*B).floor()},this.setDrawingBufferSize=function(D,$,de){se=D,he=$,B=de,t.width=Math.floor(D*de),t.height=Math.floor($*de),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(U)},this.setViewport=function(D,$,de,fe){D.isVector4?U.set(D.x,D.y,D.z,D.w):U.set(D,$,de,fe),et.viewport(F.copy(U).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(Q)},this.setScissor=function(D,$,de,fe){D.isVector4?Q.set(D.x,D.y,D.z,D.w):Q.set(D,$,de,fe),et.scissor(W.copy(Q).multiplyScalar(B).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(D){et.setScissorTest(xe=D)},this.setOpaqueSort=function(D){ae=D},this.setTransparentSort=function(D){J=D},this.getClearColor=function(D){return D.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(D=!0,$=!0,de=!0){let fe=0;if(D){let Z=!1;if(k!==null){const Pe=k.texture.format;Z=Pe===$h||Pe===qh||Pe===Yh}if(Z){const Pe=k.texture.type,Re=Pe===gr||Pe===Es||Pe===Sa||Pe===To||Pe===Xh||Pe===jh,qe=rt.getClearColor(),Xe=rt.getClearAlpha(),lt=qe.r,dt=qe.g,$e=qe.b;Re?(M[0]=lt,M[1]=dt,M[2]=$e,M[3]=Xe,Y.clearBufferuiv(Y.COLOR,0,M)):(w[0]=lt,w[1]=dt,w[2]=$e,w[3]=Xe,Y.clearBufferiv(Y.COLOR,0,w))}else fe|=Y.COLOR_BUFFER_BIT}$&&(fe|=Y.DEPTH_BUFFER_BIT),de&&(fe|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Be.dispose(),wt.dispose(),Ke.dispose(),L.dispose(),oe.dispose(),ve.dispose(),Ut.dispose(),j.dispose(),Ye.dispose(),me.dispose(),me.removeEventListener("sessionstart",As),me.removeEventListener("sessionend",xr),qi.stop()};function _e(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const D=Ct.autoReset,$=Ve.enabled,de=Ve.autoUpdate,fe=Ve.needsUpdate,Z=Ve.type;ke(),Ct.autoReset=D,Ve.enabled=$,Ve.autoUpdate=de,Ve.needsUpdate=fe,Ve.type=Z}function ze(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ft(D){const $=D.target;$.removeEventListener("dispose",ft),Vt($)}function Vt(D){on(D),Ke.remove(D)}function on(D){const $=Ke.get(D).programs;$!==void 0&&($.forEach(function(de){Ye.releaseProgram(de)}),D.isShaderMaterial&&Ye.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,de,fe,Z,Pe){$===null&&($=Le);const Re=Z.isMesh&&Z.matrixWorld.determinant()<0,qe=Pa(D,$,de,fe,Z);et.setMaterial(fe,Re);let Xe=de.index,lt=1;if(fe.wireframe===!0){if(Xe=we.getWireframeAttribute(de),Xe===void 0)return;lt=2}const dt=de.drawRange,$e=de.attributes.position;let bt=dt.start*lt,Nt=(dt.start+dt.count)*lt;Pe!==null&&(bt=Math.max(bt,Pe.start*lt),Nt=Math.min(Nt,(Pe.start+Pe.count)*lt)),Xe!==null?(bt=Math.max(bt,0),Nt=Math.min(Nt,Xe.count)):$e!=null&&(bt=Math.max(bt,0),Nt=Math.min(Nt,$e.count));const At=Nt-bt;if(At<0||At===1/0)return;Ut.setup(Z,fe,qe,de,Xe);let Tn,mt=Ge;if(Xe!==null&&(Tn=Se.get(Xe),mt=Et,mt.setIndex(Tn)),Z.isMesh)fe.wireframe===!0?(et.setLineWidth(fe.wireframeLinewidth*ot()),mt.setMode(Y.LINES)):mt.setMode(Y.TRIANGLES);else if(Z.isLine){let Qe=fe.linewidth;Qe===void 0&&(Qe=1),et.setLineWidth(Qe*ot()),Z.isLineSegments?mt.setMode(Y.LINES):Z.isLineLoop?mt.setMode(Y.LINE_LOOP):mt.setMode(Y.LINE_STRIP)}else Z.isPoints?mt.setMode(Y.POINTS):Z.isSprite&&mt.setMode(Y.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)mt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))mt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Qe=Z._multiDrawStarts,_i=Z._multiDrawCounts,Dt=Z._multiDrawCount,Cn=Xe?Se.get(Xe).bytesPerElement:1,yi=Ke.get(fe).currentProgram.getUniforms();for(let an=0;an<Dt;an++)yi.setValue(Y,"_gl_DrawID",an),mt.render(Qe[an]/Cn,_i[an])}else if(Z.isInstancedMesh)mt.renderInstances(bt,At,Z.count);else if(de.isInstancedBufferGeometry){const Qe=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,_i=Math.min(de.instanceCount,Qe);mt.renderInstances(bt,At,_i)}else mt.render(bt,At)};function Pt(D,$,de){D.transparent===!0&&D.side===ai&&D.forceSinglePass===!1?(D.side=Vn,D.needsUpdate=!0,Rs(D,$,de),D.side=Kr,D.needsUpdate=!0,Rs(D,$,de),D.side=ai):Rs(D,$,de)}this.compile=function(D,$,de=null){de===null&&(de=D),y=wt.get(de),y.init($),A.push(y),de.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),D!==de&&D.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights();const fe=new Set;return D.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let Re=0;Re<Pe.length;Re++){const qe=Pe[Re];Pt(qe,de,Z),fe.add(qe)}else Pt(Pe,de,Z),fe.add(Pe)}),A.pop(),y=null,fe},this.compileAsync=function(D,$,de=null){const fe=this.compile(D,$,de);return new Promise(Z=>{function Pe(){if(fe.forEach(function(Re){Ke.get(Re).currentProgram.isReady()&&fe.delete(Re)}),fe.size===0){Z(D);return}setTimeout(Pe,10)}xt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Wn=null;function Un(D){Wn&&Wn(D)}function As(){qi.stop()}function xr(){qi.start()}const qi=new Mg;qi.setAnimationLoop(Un),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(D){Wn=D,me.setAnimationLoop(D),D===null?qi.stop():qi.start()},me.addEventListener("sessionstart",As),me.addEventListener("sessionend",xr),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera($),$=me.getCamera()),D.isScene===!0&&D.onBeforeRender(E,D,$,k),y=wt.get(D,A.length),y.init($),A.push(y),te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q.setFromProjectionMatrix(te),V=this.localClippingEnabled,pe=Ae.init(this.clippingPlanes,V),S=Be.get(D,I.length),S.init(),I.push(S),me.enabled===!0&&me.isPresenting===!0){const Pe=E.xr.getDepthSensingMesh();Pe!==null&&$i(Pe,$,-1/0,E.sortObjects)}$i(D,$,0,E.sortObjects),S.finish(),E.sortObjects===!0&&S.sort(ae,J),Je=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Je&&rt.addToRenderList(S,D),this.info.render.frame++,pe===!0&&Ae.beginShadows();const de=y.state.shadowsArray;Ve.render(de,D,$),pe===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const fe=S.opaque,Z=S.transmissive;if(y.setupLights(),$.isArrayCamera){const Pe=$.cameras;if(Z.length>0)for(let Re=0,qe=Pe.length;Re<qe;Re++){const Xe=Pe[Re];Jr(fe,Z,D,Xe)}Je&&rt.render(D);for(let Re=0,qe=Pe.length;Re<qe;Re++){const Xe=Pe[Re];Qr(S,D,Xe,Xe.viewport)}}else Z.length>0&&Jr(fe,Z,D,$),Je&&rt.render(D),Qr(S,D,$);k!==null&&(N.updateMultisampleRenderTarget(k),N.updateRenderTargetMipmap(k)),D.isScene===!0&&D.onAfterRender(E,D,$),Ut.resetDefaultState(),b=-1,C=null,A.pop(),A.length>0?(y=A[A.length-1],pe===!0&&Ae.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function $i(D,$,de,fe){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)de=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||q.intersectsSprite(D)){fe&&ye.setFromMatrixPosition(D.matrixWorld).applyMatrix4(te);const Re=ve.update(D),qe=D.material;qe.visible&&S.push(D,Re,qe,de,ye.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||q.intersectsObject(D))){const Re=ve.update(D),qe=D.material;if(fe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ye.copy(D.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ye.copy(Re.boundingSphere.center)),ye.applyMatrix4(D.matrixWorld).applyMatrix4(te)),Array.isArray(qe)){const Xe=Re.groups;for(let lt=0,dt=Xe.length;lt<dt;lt++){const $e=Xe[lt],bt=qe[$e.materialIndex];bt&&bt.visible&&S.push(D,Re,bt,de,ye.z,$e)}}else qe.visible&&S.push(D,Re,qe,de,ye.z,null)}}const Pe=D.children;for(let Re=0,qe=Pe.length;Re<qe;Re++)$i(Pe[Re],$,de,fe)}function Qr(D,$,de,fe){const Z=D.opaque,Pe=D.transmissive,Re=D.transparent;y.setupLightsView(de),pe===!0&&Ae.setGlobalState(E.clippingPlanes,de),fe&&et.viewport(F.copy(fe)),Z.length>0&&_r(Z,$,de),Pe.length>0&&_r(Pe,$,de),Re.length>0&&_r(Re,$,de),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Jr(D,$,de,fe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[fe.id]===void 0&&(y.state.transmissionRenderTarget[fe.id]=new Ts(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?wa:gr,minFilter:ws,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const Pe=y.state.transmissionRenderTarget[fe.id],Re=fe.viewport||F;Pe.setSize(Re.z,Re.w);const qe=E.getRenderTarget();E.setRenderTarget(Pe),E.getClearColor(ie),ue=E.getClearAlpha(),ue<1&&E.setClearColor(16777215,.5),E.clear(),Je&&rt.render(de);const Xe=E.toneMapping;E.toneMapping=Zr;const lt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),y.setupLightsView(fe),pe===!0&&Ae.setGlobalState(E.clippingPlanes,fe),_r(D,de,fe),N.updateMultisampleRenderTarget(Pe),N.updateRenderTargetMipmap(Pe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let $e=0,bt=$.length;$e<bt;$e++){const Nt=$[$e],At=Nt.object,Tn=Nt.geometry,mt=Nt.material,Qe=Nt.group;if(mt.side===ai&&At.layers.test(fe.layers)){const _i=mt.side;mt.side=Vn,mt.needsUpdate=!0,Ra(At,de,fe,Tn,mt,Qe),mt.side=_i,mt.needsUpdate=!0,dt=!0}}dt===!0&&(N.updateMultisampleRenderTarget(Pe),N.updateRenderTargetMipmap(Pe))}E.setRenderTarget(qe),E.setClearColor(ie,ue),lt!==void 0&&(fe.viewport=lt),E.toneMapping=Xe}function _r(D,$,de){const fe=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Pe=D.length;Z<Pe;Z++){const Re=D[Z],qe=Re.object,Xe=Re.geometry,lt=fe===null?Re.material:fe,dt=Re.group;qe.layers.test(de.layers)&&Ra(qe,$,de,Xe,lt,dt)}}function Ra(D,$,de,fe,Z,Pe){D.onBeforeRender(E,$,de,fe,Z,Pe),D.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Z.onBeforeRender(E,$,de,fe,D,Pe),Z.transparent===!0&&Z.side===ai&&Z.forceSinglePass===!1?(Z.side=Vn,Z.needsUpdate=!0,E.renderBufferDirect(de,$,fe,Z,D,Pe),Z.side=Kr,Z.needsUpdate=!0,E.renderBufferDirect(de,$,fe,Z,D,Pe),Z.side=ai):E.renderBufferDirect(de,$,fe,Z,D,Pe),D.onAfterRender(E,$,de,fe,Z,Pe)}function Rs(D,$,de){$.isScene!==!0&&($=Le);const fe=Ke.get(D),Z=y.state.lights,Pe=y.state.shadowsArray,Re=Z.state.version,qe=Ye.getParameters(D,Z.state,Pe,$,de),Xe=Ye.getProgramCacheKey(qe);let lt=fe.programs;fe.environment=D.isMeshStandardMaterial?$.environment:null,fe.fog=$.fog,fe.envMap=(D.isMeshStandardMaterial?oe:L).get(D.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,lt===void 0&&(D.addEventListener("dispose",ft),lt=new Map,fe.programs=lt);let dt=lt.get(Xe);if(dt!==void 0){if(fe.currentProgram===dt&&fe.lightsStateVersion===Re)return Ni(D,qe),dt}else qe.uniforms=Ye.getUniforms(D),D.onBeforeCompile(qe,E),dt=Ye.acquireProgram(qe,Xe),lt.set(Xe,dt),fe.uniforms=qe.uniforms;const $e=fe.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($e.clippingPlanes=Ae.uniform),Ni(D,qe),fe.needsLights=Lc(D),fe.lightsStateVersion=Re,fe.needsLights&&($e.ambientLightColor.value=Z.state.ambient,$e.lightProbe.value=Z.state.probe,$e.directionalLights.value=Z.state.directional,$e.directionalLightShadows.value=Z.state.directionalShadow,$e.spotLights.value=Z.state.spot,$e.spotLightShadows.value=Z.state.spotShadow,$e.rectAreaLights.value=Z.state.rectArea,$e.ltc_1.value=Z.state.rectAreaLTC1,$e.ltc_2.value=Z.state.rectAreaLTC2,$e.pointLights.value=Z.state.point,$e.pointLightShadows.value=Z.state.pointShadow,$e.hemisphereLights.value=Z.state.hemi,$e.directionalShadowMap.value=Z.state.directionalShadowMap,$e.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,$e.spotShadowMap.value=Z.state.spotShadowMap,$e.spotLightMatrix.value=Z.state.spotLightMatrix,$e.spotLightMap.value=Z.state.spotLightMap,$e.pointShadowMap.value=Z.state.pointShadowMap,$e.pointShadowMatrix.value=Z.state.pointShadowMatrix),fe.currentProgram=dt,fe.uniformsList=null,dt}function ba(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=gc.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Ni(D,$){const de=Ke.get(D);de.outputColorSpace=$.outputColorSpace,de.batching=$.batching,de.batchingColor=$.batchingColor,de.instancing=$.instancing,de.instancingColor=$.instancingColor,de.instancingMorph=$.instancingMorph,de.skinning=$.skinning,de.morphTargets=$.morphTargets,de.morphNormals=$.morphNormals,de.morphColors=$.morphColors,de.morphTargetsCount=$.morphTargetsCount,de.numClippingPlanes=$.numClippingPlanes,de.numIntersection=$.numClipIntersection,de.vertexAlphas=$.vertexAlphas,de.vertexTangents=$.vertexTangents,de.toneMapping=$.toneMapping}function Pa(D,$,de,fe,Z){$.isScene!==!0&&($=Le),N.resetTextureUnits();const Pe=$.fog,Re=fe.isMeshStandardMaterial?$.environment:null,qe=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ro,Xe=(fe.isMeshStandardMaterial?oe:L).get(fe.envMap||Re),lt=fe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,dt=!!de.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),$e=!!de.morphAttributes.position,bt=!!de.morphAttributes.normal,Nt=!!de.morphAttributes.color;let At=Zr;fe.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(At=E.toneMapping);const Tn=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,mt=Tn!==void 0?Tn.length:0,Qe=Ke.get(fe),_i=y.state.lights;if(pe===!0&&(V===!0||D!==C)){const zn=D===C&&fe.id===b;Ae.setState(fe,D,zn)}let Dt=!1;fe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==_i.state.version||Qe.outputColorSpace!==qe||Z.isBatchedMesh&&Qe.batching===!1||!Z.isBatchedMesh&&Qe.batching===!0||Z.isBatchedMesh&&Qe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Qe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Qe.instancing===!1||!Z.isInstancedMesh&&Qe.instancing===!0||Z.isSkinnedMesh&&Qe.skinning===!1||!Z.isSkinnedMesh&&Qe.skinning===!0||Z.isInstancedMesh&&Qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Qe.instancingMorph===!1&&Z.morphTexture!==null||Qe.envMap!==Xe||fe.fog===!0&&Qe.fog!==Pe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Ae.numPlanes||Qe.numIntersection!==Ae.numIntersection)||Qe.vertexAlphas!==lt||Qe.vertexTangents!==dt||Qe.morphTargets!==$e||Qe.morphNormals!==bt||Qe.morphColors!==Nt||Qe.toneMapping!==At||Qe.morphTargetsCount!==mt)&&(Dt=!0):(Dt=!0,Qe.__version=fe.version);let Cn=Qe.currentProgram;Dt===!0&&(Cn=Rs(fe,$,Z));let yi=!1,an=!1,Ui=!1;const Ot=Cn.getUniforms(),li=Qe.uniforms;if(et.useProgram(Cn.program)&&(yi=!0,an=!0,Ui=!0),fe.id!==b&&(b=fe.id,an=!0),yi||C!==D){et.buffers.depth.getReversed()?(le.copy(D.projectionMatrix),$_(le),Z_(le),Ot.setValue(Y,"projectionMatrix",le)):Ot.setValue(Y,"projectionMatrix",D.projectionMatrix),Ot.setValue(Y,"viewMatrix",D.matrixWorldInverse);const ci=Ot.map.cameraPosition;ci!==void 0&&ci.setValue(Y,ge.setFromMatrixPosition(D.matrixWorld)),pt.logarithmicDepthBuffer&&Ot.setValue(Y,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Ot.setValue(Y,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,an=!0,Ui=!0)}if(Z.isSkinnedMesh){Ot.setOptional(Y,Z,"bindMatrix"),Ot.setOptional(Y,Z,"bindMatrixInverse");const zn=Z.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Ot.setValue(Y,"boneTexture",zn.boneTexture,N))}Z.isBatchedMesh&&(Ot.setOptional(Y,Z,"batchingTexture"),Ot.setValue(Y,"batchingTexture",Z._matricesTexture,N),Ot.setOptional(Y,Z,"batchingIdTexture"),Ot.setValue(Y,"batchingIdTexture",Z._indirectTexture,N),Ot.setOptional(Y,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ot.setValue(Y,"batchingColorTexture",Z._colorsTexture,N));const Zi=de.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&at.update(Z,de,Cn),(an||Qe.receiveShadow!==Z.receiveShadow)&&(Qe.receiveShadow=Z.receiveShadow,Ot.setValue(Y,"receiveShadow",Z.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(li.envMap.value=Xe,li.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&$.environment!==null&&(li.envMapIntensity.value=$.environmentIntensity),an&&(Ot.setValue(Y,"toneMappingExposure",E.toneMappingExposure),Qe.needsLights&&Ia(li,Ui),Pe&&fe.fog===!0&&De.refreshFogUniforms(li,Pe),De.refreshMaterialUniforms(li,fe,B,he,y.state.transmissionRenderTarget[D.id]),gc.upload(Y,ba(Qe),li,N)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(gc.upload(Y,ba(Qe),li,N),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Ot.setValue(Y,"center",Z.center),Ot.setValue(Y,"modelViewMatrix",Z.modelViewMatrix),Ot.setValue(Y,"normalMatrix",Z.normalMatrix),Ot.setValue(Y,"modelMatrix",Z.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){const zn=fe.uniformsGroups;for(let ci=0,Xn=zn.length;ci<Xn;ci++){const La=zn[ci];j.update(La,Cn),j.bind(La,Cn)}}return Cn}function Ia(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function Lc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,$,de){Ke.get(D.texture).__webglTexture=$,Ke.get(D.depthTexture).__webglTexture=de;const fe=Ke.get(D);fe.__hasExternalTextures=!0,fe.__autoAllocateDepthBuffer=de===void 0,fe.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,$){const de=Ke.get(D);de.__webglFramebuffer=$,de.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(D,$=0,de=0){k=D,T=$,P=de;let fe=!0,Z=null,Pe=!1,Re=!1;if(D){const Xe=Ke.get(D);if(Xe.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(Y.FRAMEBUFFER,null),fe=!1;else if(Xe.__webglFramebuffer===void 0)N.setupRenderTarget(D);else if(Xe.__hasExternalTextures)N.rebindTextures(D,Ke.get(D.texture).__webglTexture,Ke.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $e=D.depthTexture;if(Xe.__boundDepthTexture!==$e){if($e!==null&&Ke.has($e)&&(D.width!==$e.image.width||D.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(D)}}const lt=D.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Re=!0);const dt=Ke.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(dt[$])?Z=dt[$][de]:Z=dt[$],Pe=!0):D.samples>0&&N.useMultisampledRTT(D)===!1?Z=Ke.get(D).__webglMultisampledFramebuffer:Array.isArray(dt)?Z=dt[de]:Z=dt,F.copy(D.viewport),W.copy(D.scissor),H=D.scissorTest}else F.copy(U).multiplyScalar(B).floor(),W.copy(Q).multiplyScalar(B).floor(),H=xe;if(et.bindFramebuffer(Y.FRAMEBUFFER,Z)&&fe&&et.drawBuffers(D,Z),et.viewport(F),et.scissor(W),et.setScissorTest(H),Pe){const Xe=Ke.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Xe.__webglTexture,de)}else if(Re){const Xe=Ke.get(D.texture),lt=$||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xe.__webglTexture,de||0,lt)}b=-1},this.readRenderTargetPixels=function(D,$,de,fe,Z,Pe,Re){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Re!==void 0&&(qe=qe[Re]),qe){et.bindFramebuffer(Y.FRAMEBUFFER,qe);try{const Xe=D.texture,lt=Xe.format,dt=Xe.type;if(!pt.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-fe&&de>=0&&de<=D.height-Z&&Y.readPixels($,de,fe,Z,ht.convert(lt),ht.convert(dt),Pe)}finally{const Xe=k!==null?Ke.get(k).__webglFramebuffer:null;et.bindFramebuffer(Y.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(D,$,de,fe,Z,Pe,Re){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Re!==void 0&&(qe=qe[Re]),qe){const Xe=D.texture,lt=Xe.format,dt=Xe.type;if(!pt.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=D.width-fe&&de>=0&&de<=D.height-Z){et.bindFramebuffer(Y.FRAMEBUFFER,qe);const $e=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,$e),Y.bufferData(Y.PIXEL_PACK_BUFFER,Pe.byteLength,Y.STREAM_READ),Y.readPixels($,de,fe,Z,ht.convert(lt),ht.convert(dt),0);const bt=k!==null?Ke.get(k).__webglFramebuffer:null;et.bindFramebuffer(Y.FRAMEBUFFER,bt);const Nt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await q_(Y,Nt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,$e),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Pe),Y.deleteBuffer($e),Y.deleteSync(Nt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,$=null,de=0){D.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,D=arguments[1]);const fe=Math.pow(2,-de),Z=Math.floor(D.image.width*fe),Pe=Math.floor(D.image.height*fe),Re=$!==null?$.x:0,qe=$!==null?$.y:0;N.setTexture2D(D,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,de,0,0,Re,qe,Z,Pe),et.unbindTexture()},this.copyTextureToTexture=function(D,$,de=null,fe=null,Z=0){D.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),fe=arguments[0]||null,D=arguments[1],$=arguments[2],Z=arguments[3]||0,de=null);let Pe,Re,qe,Xe,lt,dt,$e,bt,Nt;const At=D.isCompressedTexture?D.mipmaps[Z]:D.image;de!==null?(Pe=de.max.x-de.min.x,Re=de.max.y-de.min.y,qe=de.isBox3?de.max.z-de.min.z:1,Xe=de.min.x,lt=de.min.y,dt=de.isBox3?de.min.z:0):(Pe=At.width,Re=At.height,qe=At.depth||1,Xe=0,lt=0,dt=0),fe!==null?($e=fe.x,bt=fe.y,Nt=fe.z):($e=0,bt=0,Nt=0);const Tn=ht.convert($.format),mt=ht.convert($.type);let Qe;$.isData3DTexture?(N.setTexture3D($,0),Qe=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(N.setTexture2DArray($,0),Qe=Y.TEXTURE_2D_ARRAY):(N.setTexture2D($,0),Qe=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);const _i=Y.getParameter(Y.UNPACK_ROW_LENGTH),Dt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Cn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),yi=Y.getParameter(Y.UNPACK_SKIP_ROWS),an=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,At.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,At.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Xe),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,lt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,dt);const Ui=D.isDataArrayTexture||D.isData3DTexture,Ot=$.isDataArrayTexture||$.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const li=Ke.get(D),Zi=Ke.get($),zn=Ke.get(li.__renderTarget),ci=Ke.get(Zi.__renderTarget);et.bindFramebuffer(Y.READ_FRAMEBUFFER,zn.__webglFramebuffer),et.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let Xn=0;Xn<qe;Xn++)Ui&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get(D).__webglTexture,Z,dt+Xn),D.isDepthTexture?(Ot&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.get($).__webglTexture,Z,Nt+Xn),Y.blitFramebuffer(Xe,lt,Pe,Re,$e,bt,Pe,Re,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):Ot?Y.copyTexSubImage3D(Qe,Z,$e,bt,Nt+Xn,Xe,lt,Pe,Re):Y.copyTexSubImage2D(Qe,Z,$e,bt,Nt+Xn,Xe,lt,Pe,Re);et.bindFramebuffer(Y.READ_FRAMEBUFFER,null),et.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ot?D.isDataTexture||D.isData3DTexture?Y.texSubImage3D(Qe,Z,$e,bt,Nt,Pe,Re,qe,Tn,mt,At.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D(Qe,Z,$e,bt,Nt,Pe,Re,qe,Tn,At.data):Y.texSubImage3D(Qe,Z,$e,bt,Nt,Pe,Re,qe,Tn,mt,At):D.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Z,$e,bt,Pe,Re,Tn,mt,At.data):D.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Z,$e,bt,At.width,At.height,Tn,At.data):Y.texSubImage2D(Y.TEXTURE_2D,Z,$e,bt,Pe,Re,Tn,mt,At);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,_i),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Dt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Cn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,yi),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,an),Z===0&&$.generateMipmaps&&Y.generateMipmap(Qe),et.unbindTexture()},this.copyTextureToTexture3D=function(D,$,de=null,fe=null,Z=0){return D.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,fe=arguments[1]||null,D=arguments[2],$=arguments[3],Z=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,$,de,fe,Z)},this.initRenderTarget=function(D){Ke.get(D).__webglFramebuffer===void 0&&N.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?N.setTextureCube(D,0):D.isData3DTexture?N.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?N.setTexture2DArray(D,0):N.setTexture2D(D,0),et.unbindTexture()},this.resetState=function(){T=0,P=0,k=null,et.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}class Jh{constructor(e,t=1,s=1e3){this.isFog=!0,this.name="",this.color=new vt(e),this.near=t,this.far=s}clone(){return new Jh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oE extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class bg extends Cs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sc=new ne,Mc=new ne,O0=new Yt,ma=new Zh,sc=new Aa,qd=new ne,B0=new ne;class aE extends dn{constructor(e=new Nn,t=new bg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)Sc.fromBufferAttribute(t,o-1),Mc.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=Sc.distanceTo(Mc);e.setAttribute("lineDistance",new Zt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(o),sc.radius+=l,e.ray.intersectsSphere(sc)===!1)return;O0.copy(o).invert(),ma.copy(e.ray).applyMatrix4(O0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=this.isLineSegments?2:1,v=s.index,g=s.attributes.position;if(v!==null){const x=Math.max(0,c.start),M=Math.min(v.count,c.start+c.count);for(let w=x,S=M-1;w<S;w+=f){const y=v.getX(w),I=v.getX(w+1),A=oc(this,e,ma,h,y,I);A&&t.push(A)}if(this.isLineLoop){const w=v.getX(M-1),S=v.getX(x),y=oc(this,e,ma,h,w,S);y&&t.push(y)}}else{const x=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let w=x,S=M-1;w<S;w+=f){const y=oc(this,e,ma,h,w,w+1);y&&t.push(y)}if(this.isLineLoop){const w=oc(this,e,ma,h,M-1,x);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function oc(i,e,t,s,o,l){const c=i.geometry.attributes.position;if(Sc.fromBufferAttribute(c,o),Mc.fromBufferAttribute(c,l),t.distanceSqToSegment(Sc,Mc,qd,B0)>s)return;qd.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(qd);if(!(h<e.near||h>e.far))return{distance:h,point:B0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Pg extends Cs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const H0=new Yt,Fh=new Zh,ac=new Aa,lc=new ne;class lE extends dn{constructor(e=new Nn,t=new Pg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ac.copy(s.boundingSphere),ac.applyMatrix4(o),ac.radius+=l,e.ray.intersectsSphere(ac)===!1)return;H0.copy(o).invert(),Fh.copy(e.ray).applyMatrix4(H0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=s.index,p=s.attributes.position;if(f!==null){const g=Math.max(0,c.start),x=Math.min(f.count,c.start+c.count);for(let M=g,w=x;M<w;M++){const S=f.getX(M);lc.fromBufferAttribute(p,S),V0(lc,S,h,o,e,t,this)}}else{const g=Math.max(0,c.start),x=Math.min(p.count,c.start+c.count);for(let M=g,w=x;M<w;M++)lc.fromBufferAttribute(p,M),V0(lc,M,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function V0(i,e,t,s,o,l,c){const u=Fh.distanceSqToPoint(i);if(u<t){const h=new ne;Fh.closestPointToPoint(i,h),h.applyMatrix4(s);const f=o.ray.origin.distanceTo(h);if(f<o.near||f>o.far)return;l.push({distance:f,distanceToRay:Math.sqrt(u),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class wc extends Gn{constructor(e,t,s,o,l,c,u,h,f){super(e,t,s,o,l,c,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pc extends Nn{constructor(e=1,t=32,s=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:o},t=Math.max(3,t);const l=[],c=[],u=[],h=[],f=new ne,v=new Rt;c.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let p=0,g=3;p<=t;p++,g+=3){const x=s+p/t*o;f.x=e*Math.cos(x),f.y=e*Math.sin(x),c.push(f.x,f.y,f.z),u.push(0,0,1),v.x=(c[g]/e+1)/2,v.y=(c[g+1]/e+1)/2,h.push(v.x,v.y)}for(let p=1;p<=t;p++)l.push(p,p+1,0);this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class oi extends Nn{constructor(e=1,t=1,s=1,o=32,l=1,c=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:u,thetaLength:h};const f=this;o=Math.floor(o),l=Math.floor(l);const v=[],p=[],g=[],x=[];let M=0;const w=[],S=s/2;let y=0;I(),c===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(v),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(x,2));function I(){const E=new ne,z=new ne;let T=0;const P=(t-e)/s;for(let k=0;k<=l;k++){const b=[],C=k/l,F=C*(t-e)+e;for(let W=0;W<=o;W++){const H=W/o,ie=H*h+u,ue=Math.sin(ie),se=Math.cos(ie);z.x=F*ue,z.y=-C*s+S,z.z=F*se,p.push(z.x,z.y,z.z),E.set(ue,P,se).normalize(),g.push(E.x,E.y,E.z),x.push(H,1-C),b.push(M++)}w.push(b)}for(let k=0;k<o;k++)for(let b=0;b<l;b++){const C=w[b][k],F=w[b+1][k],W=w[b+1][k+1],H=w[b][k+1];(e>0||b!==0)&&(v.push(C,F,H),T+=3),(t>0||b!==l-1)&&(v.push(F,W,H),T+=3)}f.addGroup(y,T,0),y+=T}function A(E){const z=M,T=new Rt,P=new ne;let k=0;const b=E===!0?e:t,C=E===!0?1:-1;for(let W=1;W<=o;W++)p.push(0,S*C,0),g.push(0,C,0),x.push(.5,.5),M++;const F=M;for(let W=0;W<=o;W++){const ie=W/o*h+u,ue=Math.cos(ie),se=Math.sin(ie);P.x=b*se,P.y=S*C,P.z=b*ue,p.push(P.x,P.y,P.z),g.push(0,C,0),T.x=ue*.5+.5,T.y=se*.5*C+.5,x.push(T.x,T.y),M++}for(let W=0;W<o;W++){const H=z+W,ie=F+W;E===!0?v.push(ie,ie+1,H):v.push(ie+1,ie,H),k+=3}f.addGroup(y,k,E===!0?1:2),y+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ma extends oi{constructor(e=1,t=1,s=32,o=1,l=!1,c=0,u=Math.PI*2){super(0,e,t,s,o,l,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:u}}static fromJSON(e){return new Ma(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ef extends Nn{constructor(e=[],t=[],s=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:o};const l=[],c=[];u(o),f(s),v(),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(l.slice(),3)),this.setAttribute("uv",new Zt(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function u(I){const A=new ne,E=new ne,z=new ne;for(let T=0;T<t.length;T+=3)x(t[T+0],A),x(t[T+1],E),x(t[T+2],z),h(A,E,z,I)}function h(I,A,E,z){const T=z+1,P=[];for(let k=0;k<=T;k++){P[k]=[];const b=I.clone().lerp(E,k/T),C=A.clone().lerp(E,k/T),F=T-k;for(let W=0;W<=F;W++)W===0&&k===T?P[k][W]=b:P[k][W]=b.clone().lerp(C,W/F)}for(let k=0;k<T;k++)for(let b=0;b<2*(T-k)-1;b++){const C=Math.floor(b/2);b%2===0?(g(P[k][C+1]),g(P[k+1][C]),g(P[k][C])):(g(P[k][C+1]),g(P[k+1][C+1]),g(P[k+1][C]))}}function f(I){const A=new ne;for(let E=0;E<l.length;E+=3)A.x=l[E+0],A.y=l[E+1],A.z=l[E+2],A.normalize().multiplyScalar(I),l[E+0]=A.x,l[E+1]=A.y,l[E+2]=A.z}function v(){const I=new ne;for(let A=0;A<l.length;A+=3){I.x=l[A+0],I.y=l[A+1],I.z=l[A+2];const E=S(I)/2/Math.PI+.5,z=y(I)/Math.PI+.5;c.push(E,1-z)}M(),p()}function p(){for(let I=0;I<c.length;I+=6){const A=c[I+0],E=c[I+2],z=c[I+4],T=Math.max(A,E,z),P=Math.min(A,E,z);T>.9&&P<.1&&(A<.2&&(c[I+0]+=1),E<.2&&(c[I+2]+=1),z<.2&&(c[I+4]+=1))}}function g(I){l.push(I.x,I.y,I.z)}function x(I,A){const E=I*3;A.x=e[E+0],A.y=e[E+1],A.z=e[E+2]}function M(){const I=new ne,A=new ne,E=new ne,z=new ne,T=new Rt,P=new Rt,k=new Rt;for(let b=0,C=0;b<l.length;b+=9,C+=6){I.set(l[b+0],l[b+1],l[b+2]),A.set(l[b+3],l[b+4],l[b+5]),E.set(l[b+6],l[b+7],l[b+8]),T.set(c[C+0],c[C+1]),P.set(c[C+2],c[C+3]),k.set(c[C+4],c[C+5]),z.copy(I).add(A).add(E).divideScalar(3);const F=S(z);w(T,C+0,I,F),w(P,C+2,A,F),w(k,C+4,E,F)}}function w(I,A,E,z){z<0&&I.x===1&&(c[A]=I.x-1),E.x===0&&E.z===0&&(c[A]=z/2/Math.PI+.5)}function S(I){return Math.atan2(I.z,-I.x)}function y(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ef(e.vertices,e.indices,e.radius,e.details)}}class tf extends ef{constructor(e=1,t=0){const s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tf(e.radius,e.detail)}}class nf extends Nn{constructor(e=.5,t=1,s=32,o=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:o,thetaStart:l,thetaLength:c},s=Math.max(3,s),o=Math.max(1,o);const u=[],h=[],f=[],v=[];let p=e;const g=(t-e)/o,x=new ne,M=new Rt;for(let w=0;w<=o;w++){for(let S=0;S<=s;S++){const y=l+S/s*c;x.x=p*Math.cos(y),x.y=p*Math.sin(y),h.push(x.x,x.y,x.z),f.push(0,0,1),M.x=(x.x/t+1)/2,M.y=(x.y/t+1)/2,v.push(M.x,M.y)}p+=g}for(let w=0;w<o;w++){const S=w*(s+1);for(let y=0;y<s;y++){const I=y+S,A=I,E=I+s+1,z=I+s+2,T=I+1;u.push(A,E,T),u.push(E,z,T)}}this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ic extends Nn{constructor(e=1,t=32,s=16,o=0,l=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:o,phiLength:l,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const h=Math.min(c+u,Math.PI);let f=0;const v=[],p=new ne,g=new ne,x=[],M=[],w=[],S=[];for(let y=0;y<=s;y++){const I=[],A=y/s;let E=0;y===0&&c===0?E=.5/t:y===s&&h===Math.PI&&(E=-.5/t);for(let z=0;z<=t;z++){const T=z/t;p.x=-e*Math.cos(o+T*l)*Math.sin(c+A*u),p.y=e*Math.cos(c+A*u),p.z=e*Math.sin(o+T*l)*Math.sin(c+A*u),M.push(p.x,p.y,p.z),g.copy(p).normalize(),w.push(g.x,g.y,g.z),S.push(T+E,1-A),I.push(f++)}v.push(I)}for(let y=0;y<s;y++)for(let I=0;I<t;I++){const A=v[y][I+1],E=v[y][I],z=v[y+1][I],T=v[y+1][I+1];(y!==0||c>0)&&x.push(A,E,T),(y!==s-1||h<Math.PI)&&x.push(E,z,T)}this.setIndex(x),this.setAttribute("position",new Zt(M,3)),this.setAttribute("normal",new Zt(w,3)),this.setAttribute("uv",new Zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ic(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mt extends Cs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ug,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rf extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class cE extends rf{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $d=new Yt,G0=new ne,W0=new ne;class uE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kh,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;G0.setFromMatrixPosition(e.matrixWorld),t.position.copy(G0),W0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(W0),t.updateMatrixWorld(),$d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dE extends uE{constructor(){super(new wg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hE extends rf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new dE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fE extends rf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);const Xr=[{hour:0,p:Te.skyPalette.night},{hour:5,p:Te.skyPalette.night},{hour:6.5,p:Te.skyPalette.dusk},{hour:8,p:Te.skyPalette.golden},{hour:10.5,p:Te.skyPalette.day},{hour:15.5,p:Te.skyPalette.day},{hour:16.5,p:Te.skyPalette.golden},{hour:18.2,p:Te.skyPalette.sunset},{hour:19.6,p:Te.skyPalette.dusk},{hour:21,p:Te.skyPalette.night},{hour:24,p:Te.skyPalette.night}];function pE(i,e){return e==="day"?12.5:e==="sunset"?18:e==="night"?22.5:(i%24+24)%24}function mE(i,e="auto"){const t=pE(i,e);let s=Xr[0],o=Xr[Xr.length-1];for(let M=0;M<Xr.length-1;M++)if(t>=Xr[M].hour&&t<=Xr[M+1].hour){s=Xr[M],o=Xr[M+1];break}const l=o.hour-s.hour||1,c=st((t-s.hour)/l,0,1),u=(t-6)/13*Math.PI,h=Math.sin(u),f=Math.cos(u),v=.38,p=h<-.05,g=p?Math.max(.35,-h*.8):Math.max(.14,h),x=Math.hypot(f,g,v)||1;return{topColor:Ks(s.p.top,o.p.top,c),horizonColor:Ks(s.p.horizon,o.p.horizon,c),fogColor:Ks(s.p.fog,o.p.fog,c),sunColor:Ks(s.p.sunColor,o.p.sunColor,c),sunIntensity:Bt(s.p.sunIntensity,o.p.sunIntensity,c),sunDir:{x:(p?-f:f)/x,y:g/x,z:v/x},hemiSky:Ks(s.p.hemiSky,o.p.hemiSky,c),hemiGround:Ks(s.p.hemiGround,o.p.hemiGround,c),hemiIntensity:Bt(s.p.hemiIntensity,o.p.hemiIntensity,c),ambient:Bt(s.p.ambient,o.p.ambient,c),nightFactor:Bt(s.p.nightFactor,o.p.nightFactor,c)}}const X0=new Map;function gE(i,e,t){const s=t%5,o=`${e}_${i}_${s}`,l=X0.get(o);if(l)return l;const c=128,u=128,h=document.createElement("canvas");h.width=c,h.height=u;const f=h.getContext("2d"),v=document.createElement("canvas");v.width=c,v.height=u;const p=v.getContext("2d"),g=Cc(1e3+s*77+e.length*13);f.fillStyle=i,f.fillRect(0,0,c,u),p.fillStyle="#000000",p.fillRect(0,0,c,u);for(let S=0;S<60;S++){const y=g()*c,I=g()*u;f.fillStyle=g()<.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.05)",f.fillRect(y,I,4+g()*14,2+g()*8)}if(e==="container"){for(let S=0;S<c;S+=8)f.fillStyle="rgba(0,0,0,0.16)",f.fillRect(S,0,2,u),f.fillStyle="rgba(255,255,255,0.09)",f.fillRect(S+2,0,2,u);f.strokeStyle="rgba(0,0,0,0.28)",f.lineWidth=4,f.strokeRect(2,2,c-4,u-4)}else if(e==="warehouse"){for(let S=0;S<u;S+=16)f.fillStyle="rgba(0,0,0,0.08)",f.fillRect(0,S,c,2);for(let S=0;S<4;S++){const y=10+S*29;f.fillStyle="#36414f",f.fillRect(y,18,20,14),g()<.45&&(p.fillStyle="#ffd58a",p.fillRect(y,18,20,14))}f.fillStyle="#5c6269",f.fillRect(36,76,56,52);for(let S=82;S<128;S+=8)f.fillStyle="rgba(0,0,0,0.25)",f.fillRect(36,S,56,2)}else{const S=e==="tower"?4:e==="house"?2:3,y=e==="tower"?6:e==="house"?2:3,I=c/S,A=u/y,E=I*(e==="tower"?.62:.48),z=A*(e==="tower"?.56:.46);for(let T=0;T<y;T++){f.fillStyle="rgba(0,0,0,0.09)",f.fillRect(0,T*A,c,2);for(let P=0;P<S;P++){const k=P*I+(I-E)*.5,b=T*A+(A-z)*.5;f.fillStyle=e==="tower"?"#253c54":"#354556",f.fillRect(k-1,b-1,E+2,z+2),f.fillStyle=e==="tower"?"#88b4d8":"#638099",f.fillRect(k,b,E,z),f.fillStyle="rgba(255,255,255,0.2)",f.fillRect(k,b,E*.4,z*.45);const C=e==="tower"?.42:e==="house"?.55:.36;if(g()<C){const F=g()<.78?"#ffd68a":"#bfe3ff";p.fillStyle=F,p.fillRect(k,b,E,z)}}}}const x=new wc(h);x.colorSpace=wn,x.wrapS=hr,x.wrapT=hr;const M=new wc(v);M.colorSpace=wn,M.wrapS=hr,M.wrapT=hr;const w={map:x,emissiveMap:M};return X0.set(o,w),w}function vE(i,e,t){const s=document.createElement("canvas");s.width=512,s.height=128;const o=s.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.strokeStyle=t,o.lineWidth=8,o.strokeRect(8,8,496,112),o.fillStyle=t,o.font='bold 56px "Barlow Condensed", sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,66);const l=new wc(s);return l.colorSpace=wn,l}function xE(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#575a60",e.fillRect(0,0,128,128);const t=Cc(555);for(let o=0;o<900;o++){const l=75+Math.floor(t()*34);e.fillStyle=`rgb(${l},${l+2},${l+5})`,e.fillRect(t()*128,t()*128,2,2)}const s=new wc(i);return s.colorSpace=wn,s.wrapS=hr,s.wrapT=hr,s.repeat.set(36,36),s}function _E(i,e){const t=new En,s=[],o=Te.colors,l=xE(),c=new sn(yt*2,yt*2);c.rotateX(-Math.PI/2);const u=new Ie(c,new Mt({map:l,roughness:.92,metalness:.04}));u.receiveShadow=e,t.add(u);const h=new xn({color:o.laneYellow}),f=new xn({color:o.crosswalk}),v=.03;for(let V=0;V<ut.length;V++){const le=ut[V];for(let te=0;te<_n;te++){const ge=_a(te,te),ye=Hn-2;for(const Le of[-.22,.22]){const Je=new sn(ye,.16);Je.rotateX(-Math.PI/2);const ot=new Ie(Je,h);ot.position.set(ge.cx,v,le+Le),t.add(ot)}for(const Le of[-.22,.22]){const Je=new sn(.16,ye);Je.rotateX(-Math.PI/2);const ot=new Ie(Je,h);ot.position.set(le+Le,v,ge.cz),t.add(ot)}}}const p=new sn(2.6,.65);p.rotateX(-Math.PI/2);const g=new sn(.65,2.6);g.rotateX(-Math.PI/2);for(let V=0;V<ut.length;V++)for(let le=0;le<ut.length;le++){const te=ut[le],ge=ut[V];for(let ye=-4;ye<=4;ye+=2){if(le<_n){const Le=new Ie(p,f);Le.position.set(te+So*.5+1.8,v,ge+ye*1.1),t.add(Le)}if(V<_n){const Le=new Ie(g,f);Le.position.set(te+ye*1.1,v,ge+So*.5+1.8),t.add(Le)}}}const x=new Mt({color:o.sidewalk,roughness:.9}),M=new Mt({color:o.grass,roughness:.95}),w=new Mt({color:o.parkPath,roughness:.9}),S=new Mt({color:"#b7b3aa",roughness:.9}),y=new gt(Hn,tn,Hn);for(let V=0;V<_n;V++)for(let le=0;le<_n;le++){const{cx:te,cz:ge}=_a(le,V),ye=new Ie(y,x);ye.position.set(te,tn*.5,ge),ye.receiveShadow=e,t.add(ye);const Le=Tc(le,V),Je=Bh(le,V);if((Le==null?void 0:Le.id)==="park"||Je==="vista_hills"){const ot=new Ie(new sn(Hn-8,Hn-8),M);if(ot.rotation.x=-Math.PI/2,ot.position.set(te,tn+.015,ge),ot.receiveShadow=e,t.add(ot),(Le==null?void 0:Le.id)==="park"){const Y=new Ie(new sn(Hn-8,5.5),w);Y.rotation.x=-Math.PI/2,Y.position.set(te,tn+.025,ge),t.add(Y);const Kt=new Ie(new sn(5.5,Hn-8),w);Kt.rotation.x=-Math.PI/2,Kt.position.set(te,tn+.025,ge),t.add(Kt)}}else if((Le==null?void 0:Le.id)==="respray"||(Le==null?void 0:Le.id)==="rico_garage"||(Le==null?void 0:Le.id)==="gas_station"){const ot=new Ie(new sn(Hn-8,Hn-8),S);ot.rotation.x=-Math.PI/2,ot.position.set(te,tn+.015,ge),ot.receiveShadow=e,t.add(ot)}}const I=new sn(1100,74);I.rotateX(-Math.PI/2);const A=new Ie(I,new Mt({color:o.sand,roughness:.96}));A.position.set(0,-.05,xi.beachStartZ+33),A.receiveShadow=e,t.add(A);const E=new gt(16,1.4,yt*2+20),z=new Ie(E,new Mt({color:"#9c9b97",roughness:.9}));z.position.set(-yt-8,-.52,0),t.add(z);const T=new Mt({color:o.sea,roughness:.25,metalness:.22}),P=new sn(2400,800);P.rotateX(-Math.PI/2);const k=new Ie(P,T);k.position.set(-80,-.9,xi.seaStartZ+395),t.add(k);const b=new sn(800,1400);b.rotateX(-Math.PI/2);const C=new Ie(b,T);C.position.set(xi.harborEdgeX-400,-.9,60),t.add(C);const F=new Mt({color:o.grassHill,roughness:.96,flatShading:!0}),W=new Ie(new sn(600,900),F);W.rotation.x=-Math.PI/2,W.position.set(yt+300,-.06,-40),t.add(W);const H=new Ie(new sn(1400,600),F);H.rotation.x=-Math.PI/2,H.position.set(100,-.06,-yt-300),t.add(H);const ie=new Mt({color:o.grassHill,roughness:.92,flatShading:!0}),ue=new Mt({color:o.grassHillFar,roughness:.92,flatShading:!0}),se=[[-260,-450,110,58,!0],[-80,-470,130,74,!1],[130,-460,140,82,!0],[340,-450,125,68,!1],[480,-240,110,56,!0],[495,-20,135,72,!1],[485,190,115,52,!0]];for(const[V,le,te,ge,ye]of se){const Le=new Ma(te,ge,7),Je=new Ie(Le,ye?ie:ue);Je.position.set(V,ge*.45-2,le),t.add(Je)}const he=new Mt({color:"#787b80",roughness:.88}),B=new Map,ae=(V,le)=>{const te=`${le}_${V.color}_${V.windowSeed%5}`;let ge=B.get(te);if(!ge){const{map:ye,emissiveMap:Le}=gE(V.color,le,V.windowSeed);ge=new Mt({map:ye,emissive:new vt("#ffdca3"),emissiveMap:Le,emissiveIntensity:0,roughness:le==="tower"?.35:.78,metalness:le==="tower"?.25:.05}),B.set(te,ge),s.push(ge)}return ge};for(const V of i.buildings){const le=V.style==="tower_setback"?"tower":V.style,te=ae(V,le),ge=new Ie(new gt(V.w,V.h,V.d),te);if(ge.position.set(V.x,tn+V.h*.5,V.z),ge.castShadow=e,ge.receiveShadow=e,t.add(ge),V.setbackW&&V.setbackD&&V.setbackH){const ye=new Ie(new gt(V.setbackW,V.setbackH,V.setbackD),te);ye.position.set(V.x,tn+V.h+V.setbackH*.5,V.z),ye.castShadow=e,ye.receiveShadow=e,t.add(ye)}else if(V.style==="house"){const ye=new Ma(Math.max(V.w,V.d)*.76,3.6,4);ye.rotateY(Math.PI/4);const Le=new Ie(ye,new Mt({color:V.roofColor??"#8c4b39",roughness:.9,flatShading:!0}));Le.position.set(V.x,tn+V.h+1.8,V.z),Le.scale.set(V.w/Math.max(V.w,V.d),1,V.d/Math.max(V.w,V.d)),Le.castShadow=e,t.add(Le)}else if(V.style==="tower"||V.style==="tower_setback"){const ye=new Ie(new gt(V.w+.5,.5,V.d+.5),he);ye.position.set(V.x,tn+V.h+.25,V.z),t.add(ye)}if(V.awningColor){const ye=new Ie(new gt(V.w*.92,.35,2.2),new Mt({color:V.awningColor,roughness:.75}));ye.position.set(V.x,tn+3.2,V.z+V.d*.5+1),ye.rotation.x=.25,t.add(ye)}if(V.signText&&V.signBg&&V.signColor){const ye=vE(V.signText,V.signBg,V.signColor),Le=Math.min(V.w*.9,14),Je=Le*.25,ot=new Ie(new sn(Le,Je),new xn({map:ye}));ot.position.set(V.x,tn+Math.min(V.h-1.2,6.2),V.z+V.d*.5+.2),t.add(ot)}}const J=new Mt({color:"#6e5038",roughness:.95}),U=new Mt({color:"#4d8a42",roughness:.9,flatShading:!0}),Q=new Mt({color:"#5fa34c",roughness:.85,flatShading:!0}),xe=new Mt({color:"#3b424c",roughness:.5,metalness:.5}),q=new Mt({color:"#fff6d6",emissive:new vt("#ffd37a"),emissiveIntensity:0,roughness:.2}),pe=V=>{const le=V.scale??1;if(V.kind==="tree_round"){const te=new En,ge=new Ie(new oi(.28*le,.4*le,2.8*le,6),J);ge.position.y=1.4*le,ge.castShadow=e,te.add(ge);const ye=new Ie(new tf(2.1*le,0),U);ye.position.y=3.8*le,ye.castShadow=e,te.add(ye),te.position.set(V.x,tn,V.z),t.add(te)}else if(V.kind==="tree_palm"){const te=new En,ge=new Ie(new oi(.22*le,.36*le,7.6*le,6),J);ge.position.y=3.8*le,ge.rotation.z=.08,ge.castShadow=e,te.add(ge);for(let ye=0;ye<6;ye++){const Le=ye/6*Math.PI*2,Je=new Ie(new gt(3.4*le,.16*le,.85*le),Q);Je.position.set(Math.cos(Le)*1.4*le-.2,7.4*le,Math.sin(Le)*1.4*le),Je.rotation.y=-Le,Je.rotation.z=-.35,te.add(Je)}te.position.set(V.x,tn,V.z),t.add(te)}else if(V.kind==="hedge"){const te=new Ie(new gt(6.5,1.3,1.3),U);te.position.set(V.x,tn+.65,V.z),te.rotation.y=V.yaw??0,te.castShadow=e,t.add(te)}else if(V.kind==="lamp"){const te=new En,ge=new Ie(new oi(.1,.14,6.2,6),xe);ge.position.y=3.1,te.add(ge);const ye=new Ie(new gt(1.5,.12,.14),xe);ye.position.set(.7,6.1,0),te.add(ye);const Le=new Ie(new gt(.55,.18,.35),q);Le.position.set(1.25,5.98,0),te.add(Le),te.rotation.y=V.yaw??0,te.position.set(V.x,tn,V.z),t.add(te)}else if(V.kind==="bench"){const te=new En,ge=new Ie(new gt(2.6,.18,.7),J);ge.position.y=.52,te.add(ge);const ye=new Ie(new gt(2.6,.55,.12),J);ye.position.set(0,.85,-.3),te.add(ye),te.rotation.y=V.yaw??0,te.position.set(V.x,tn,V.z),t.add(te)}else if(V.kind==="fountain"){const te=new En,ge=new Ie(new oi(4.4,4.7,.85,16),new Mt({color:"#ddd6c7",roughness:.8}));ge.position.y=.42,te.add(ge);const ye=new Ie(new oi(3.8,3.8,.65,16),new Mt({color:o.waterFountain,roughness:.18,metalness:.25}));ye.position.y=.5,te.add(ye);const Le=new Ie(new oi(.45,.9,2.5,10),new Mt({color:"#e6dfd1",roughness:.8}));Le.position.y=1.6,te.add(Le),te.position.set(V.x,tn,V.z),t.add(te)}else if(V.kind==="canopy"){const te=new Ie(new gt(26,.85,14),new Mt({color:V.color??"#c8262e",roughness:.55}));te.position.set(V.x,tn+5.1,V.z),te.castShadow=e,t.add(te)}else if(V.kind==="pump"){const te=new Ie(new gt(1.1,2,.7),new Mt({color:"#f0ece1",roughness:.6}));te.position.set(V.x,tn+1,V.z),t.add(te)}else if(V.kind==="pole"){const te=new Ie(new oi(.26,.26,5,8),xe);te.position.set(V.x,tn+2.5,V.z),t.add(te)}};for(const V of i.props)pe(V);return{group:t,facadeMaterials:s,lampBulbMaterial:q,seaMesh:k}}function j0(i){const e=new En,t=new En;e.add(t);const s=new Ie(new gt(.54,.62,.28),new Mt({color:i.shirt,roughness:.8}));s.position.y=1.05,s.castShadow=!0,t.add(s);const o=new Ie(new gt(.36,.36,.36),new Mt({color:i.skin,roughness:.7}));o.position.y=1.56,o.castShadow=!0,t.add(o);const l=new Ie(new gt(.38,.14,.38),new Mt({color:i.hair,roughness:.85}));if(l.position.set(0,.15,-.02),o.add(l),i.hat){const y=new Ie(new gt(.41,.1,.44),new Mt({color:i.hat,roughness:.7}));y.position.set(0,.2,.04),o.add(y)}const c=new Mt({color:i.shirt,roughness:.8}),u=new gt(.18,.56,.18);u.translate(0,-.22,0);const h=new Ie(u,c);h.position.set(-.36,1.32,0),t.add(h);const f=new Ie(u,c);f.position.set(.36,1.32,0),t.add(f);const v=new Ie(new gt(.08,.12,.3),new Mt({color:"#1c1f24",metalness:.6,roughness:.4}));v.position.set(0,-.45,.16),v.visible=!1,f.add(v);const p=new Ie(new Ic(.14,6,6),new xn({color:"#ffe57f"}));p.position.set(0,-.45,.36),p.visible=!1,f.add(p);const g=new Mt({color:i.pants,roughness:.85}),x=new gt(.21,.68,.22);x.translate(0,-.34,0);const M=new Ie(x,g);M.position.set(-.14,.72,0),t.add(M);const w=new Ie(x,g);w.position.set(.14,.72,0),t.add(w);const S=new Ie(new Pc(.45,12),new xn({color:"#000000",transparent:!0,opacity:.28,depthWrite:!1}));return S.rotation.x=-Math.PI/2,S.position.y=.03,e.add(S),{root:e,body:t,head:o,leftArm:h,rightArm:f,leftLeg:M,rightLeg:w,gun:v,muzzle:p,shadow:S}}function Y0(i,e,t,s,o=!1){if(i.body.rotation.set(0,0,0),i.body.position.set(0,0,0),i.leftArm.rotation.set(0,0,0),i.rightArm.rotation.set(0,0,0),i.leftLeg.rotation.set(0,0,0),i.rightLeg.rotation.set(0,0,0),i.gun.visible=s,i.muzzle.visible=o,e==="walk"||e==="run"||e==="flee"){const l=e==="walk"?.55:.95,c=Math.sin(t)*l;i.leftLeg.rotation.x=c,i.rightLeg.rotation.x=-c,i.leftArm.rotation.x=-c*.85,i.rightArm.rotation.x=s?-Math.PI*.48:c*.85,i.body.position.y=Math.abs(Math.cos(t))*.05}else e==="jump"?(i.leftLeg.rotation.x=-.35,i.rightLeg.rotation.x=.35,i.leftArm.rotation.x=-.7,i.rightArm.rotation.x=-.7):e==="punch"?(i.rightArm.rotation.x=-Math.PI*.55,i.leftArm.rotation.x=-.5,i.body.rotation.y=.28):e==="pistol"||e==="shoot"?(i.rightArm.rotation.x=-Math.PI*.5,i.gun.visible=!0):e==="hands_up"?(i.leftArm.rotation.x=-Math.PI*.92,i.rightArm.rotation.x=-Math.PI*.92):(e==="knocked"||e==="tumble")&&(i.body.rotation.x=Math.PI*.48,i.body.position.y=.24)}function yE(i,e){const t=kn[i],s=new En,o=new En;s.add(o);const l=new Mt({color:e,roughness:.38,metalness:.25}),c=new Mt({color:"#26384a",roughness:.15,metalness:.6}),u=new Mt({color:"#24272e",roughness:.7}),h=new Mt({color:"#fff6d4",emissive:new vt("#fff1b5"),emissiveIntensity:.15}),f=new Mt({color:"#a81e24",emissive:new vt("#ff2b34"),emissiveIntensity:.18}),v=t.isVan?t.height*.78:t.isPickup?.65:.62,p=new Ie(new gt(t.width,v,t.length),l);if(p.position.y=t.wheelRadius+v*.5+.05,p.castShadow=!0,p.receiveShadow=!0,o.add(p),t.isVan){const T=new Ie(new gt(t.width*.94,.36,t.length*.88),l);T.position.set(0,t.wheelRadius+v+.18,-.1),o.add(T);const P=new Ie(new gt(t.width*.86,.52,.12),c);P.position.set(0,t.wheelRadius+v-.18,t.length*.46),o.add(P)}else if(t.isPickup){const T=new Ie(new gt(t.width*.9,.72,t.length*.42),l);T.position.set(0,t.wheelRadius+v+.34,t.length*.08),T.castShadow=!0,o.add(T);const P=new Ie(new gt(t.width*.84,.46,t.length*.36),c);P.position.set(0,t.wheelRadius+v+.34,t.length*.08),o.add(P)}else{const T=t.isSports?t.length*.48:t.length*.56,P=t.isSports?.52:.62,k=new Ie(new gt(t.width*.86,P,T),t.isPolice?new Mt({color:"#f0f3f7",roughness:.4}):l);k.position.set(0,t.wheelRadius+v+P*.45,-t.length*.06),k.castShadow=!0,o.add(k);const b=new Ie(new gt(t.width*.89,P*.68,T*.82),c);b.position.set(0,t.wheelRadius+v+P*.43,-t.length*.06),o.add(b)}let g,x;if(t.isPolice){const T=new Ie(new gt(1.1,.14,.3),u);T.position.set(0,t.wheelRadius+v+.66,-.1),o.add(T),g=new xn({color:"#c8262e"}),x=new xn({color:"#2b7de9"});const P=new Ie(new gt(.45,.16,.32),g);P.position.set(-.3,t.wheelRadius+v+.72,-.1),o.add(P);const k=new Ie(new gt(.45,.16,.32),x);k.position.set(.3,t.wheelRadius+v+.72,-.1),o.add(k)}else if(t.isTaxi){const T=new Ie(new gt(.75,.22,.28),new xn({color:"#fff3a8"}));T.position.set(0,t.wheelRadius+v+.7,-.1),o.add(T)}const M=new Ie(new gt(t.width*1.01,.22,.18),u);M.position.set(0,t.wheelRadius+.14,t.length*.5),o.add(M);const w=M.clone();w.position.z=-t.length*.5,o.add(w);for(const T of[-1,1]){const P=new Ie(new gt(.38,.18,.08),h);P.position.set(T*(t.width*.32),t.wheelRadius+.42,t.length*.5+.02),o.add(P);const k=new Ie(new gt(.44,.18,.08),f);k.position.set(T*(t.width*.32),t.wheelRadius+.42,-t.length*.5-.02),o.add(k)}const S=[],y=[],I=new oi(t.wheelRadius,t.wheelRadius,.28,12);I.rotateZ(Math.PI/2);const A=new Mt({color:"#1f2228",roughness:.9}),E=[[-t.width*.48,t.length*.32,!0],[t.width*.48,t.length*.32,!0],[-t.width*.48,-t.length*.32,!1],[t.width*.48,-t.length*.32,!1]];for(const[T,P,k]of E){const b=new Ie(I,A);if(k){const C=new En;C.position.set(T,t.wheelRadius,P),C.add(b),s.add(C),y.push(C)}else b.position.set(T,t.wheelRadius,P),s.add(b);S.push(b)}const z=new Ie(new sn(t.width*1.15,t.length*1.08),new xn({color:"#000000",transparent:!0,opacity:.32,depthWrite:!1}));return z.rotation.x=-Math.PI/2,z.position.y=.03,s.add(z),{root:s,bodyGroup:o,paintMat:l,wheels:S,frontWheelPivots:y,headlightMat:h,taillightMat:f,sirenRed:g,sirenBlue:x}}function SE(i,e,t,s){if(i.root.position.set(e.x,e.y,e.z),i.root.rotation.y=e.yaw,i.bodyGroup.rotation.z=e.bodyRoll,i.bodyGroup.rotation.x=e.bodyPitch,e.wrecked)i.paintMat.color.set("#2b2c30"),i.headlightMat.emissiveIntensity=0,i.taillightMat.emissiveIntensity=0;else{i.paintMat.color.set(e.color);const o=e.driverType!=="none";i.headlightMat.emissiveIntensity=o?.25+t*2.2:t*.1,i.taillightMat.emissiveIntensity=o?.35+t*1.8:.05}for(const o of i.wheels)o.rotation.x=e.wheelSpin;for(const o of i.frontWheelPivots)o.rotation.y=e.steerAngle;if(i.sirenRed&&i.sirenBlue)if(e.sirenOn&&!e.wrecked){const o=Math.sin(s*14+e.aiSirenPhase)>0;i.sirenRed.color.set(o?"#ff2430":"#4a1216"),i.sirenBlue.color.set(o?"#12294a":"#2ea0ff")}else i.sirenRed.color.set("#7a1c22"),i.sirenBlue.color.set("#1f4b82")}function ME(){const i=new En,e=new vr({side:Vn,depthWrite:!1,uniforms:{uTopColor:{value:new vt("#3f8fd8")},uHorizonColor:{value:new vt("#c9e4f5")}},vertexShader:`
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      varying vec3 vLocalPos;
      void main() {
        float h = normalize(vLocalPos).y;
        float t = clamp(pow(max(h, 0.0), 0.55), 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uTopColor, t);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),t=new Ie(new Ic(950,24,16),e);i.add(t);const s=new Pc(38,24),o=new xn({color:"#fff3cc",depthWrite:!1,fog:!1}),l=new Ie(s,o);i.add(l);const c=260,u=new Float32Array(c*3);for(let p=0;p<c;p++){const g=Math.random()*Math.PI*2,x=Math.acos(.15+Math.random()*.85),M=820;u[p*3]=Math.sin(x)*Math.cos(g)*M,u[p*3+1]=Math.cos(x)*M,u[p*3+2]=Math.sin(x)*Math.sin(g)*M}const h=new Nn;h.setAttribute("position",new ki(u,3));const f=new Pg({color:"#ffffff",size:4.5,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),v=new lE(h,f);return i.add(v),{group:i,update(p,g){i.position.copy(g),e.uniforms.uTopColor.value.set(p.topColor),e.uniforms.uHorizonColor.value.set(p.horizonColor),l.position.set(p.sunDir.x*760,p.sunDir.y*760,p.sunDir.z*760),l.lookAt(g),o.color.set(p.sunColor),l.visible=p.nightFactor<.72,f.opacity=Math.max(0,(p.nightFactor-.35)*1.4)}}}class wE{constructor(e,t){Ne(this,"renderer");Ne(this,"scene");Ne(this,"camera");Ne(this,"skyRig");Ne(this,"cityBundle");Ne(this,"sunLight");Ne(this,"hemiLight");Ne(this,"ambientLight");Ne(this,"playerMesh");Ne(this,"vehicleMeshes",new Map);Ne(this,"pedMeshes",new Map);Ne(this,"missionMarkers",[]);Ne(this,"targetChevron");Ne(this,"checkpointRing");Ne(this,"cashBagMesh");Ne(this,"tracerLines",new Map);Ne(this,"sparkMeshes",new Map);Ne(this,"resprayRing");Ne(this,"ricoRing");Ne(this,"resizeHandler");this.renderer=new sE({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.toneMapping=Q0,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=t.settings.shadows,this.renderer.shadowMap.type=Z0,this.renderer.outputColorSpace=wn,e.appendChild(this.renderer.domElement),this.scene=new oE,this.scene.fog=new Jh("#c9e2f2",110,560),this.camera=new vi(58,(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight),.4,1400),this.skyRig=ME(),this.scene.add(this.skyRig.group),this.hemiLight=new cE("#a8d4f7","#b59d78",1),this.scene.add(this.hemiLight),this.ambientLight=new fE("#ffffff",.22),this.scene.add(this.ambientLight),this.sunLight=new hE("#fff5dd",2.3),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=20,this.sunLight.shadow.camera.far=280;const s=90;this.sunLight.shadow.camera.left=-s,this.sunLight.shadow.camera.right=s,this.sunLight.shadow.camera.top=s,this.sunLight.shadow.camera.bottom=-s,this.sunLight.shadow.bias=-6e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.cityBundle=_E(t.layout,!0),this.scene.add(this.cityBundle.group),this.playerMesh=j0({shirt:t.player.shirtColor,pants:t.player.pantsColor,skin:t.player.skinColor,hair:t.player.hairColor}),this.scene.add(this.playerMesh.root);const o=new oi(2.1,2.1,3.6,20,1,!0);for(const f of qr){const v=new xn({color:f.markerColor,transparent:!0,opacity:.42,side:ai,depthWrite:!1}),p=new Ie(o,v);p.position.set(f.markerPos.x,1.9,f.markerPos.z),this.scene.add(p),this.missionMarkers.push(p)}const l=new nf(4.6,5.2,24);l.rotateX(-Math.PI/2),this.resprayRing=new Ie(l,new xn({color:"#f0c850",transparent:!0,opacity:.55,side:ai}));const c=Wi("respray").zoneCenter;this.resprayRing.position.set(c.x,.23,c.z),this.scene.add(this.resprayRing),this.ricoRing=new Ie(l,new xn({color:"#5ec96f",transparent:!0,opacity:.45,side:ai}));const u=Wi("rico_garage").zoneCenter;this.ricoRing.position.set(u.x,.23,u.z),this.scene.add(this.ricoRing),this.targetChevron=new En;const h=new Ie(new Ma(.95,1.9,4),new xn({color:"#f0c850"}));h.rotation.x=Math.PI,this.targetChevron.add(h),this.targetChevron.visible=!1,this.scene.add(this.targetChevron),this.checkpointRing=new Ie(new oi(6.8,6.8,9,24,1,!0),new xn({color:"#f0c850",transparent:!0,opacity:.34,side:ai,depthWrite:!1})),this.checkpointRing.visible=!1,this.scene.add(this.checkpointRing),this.cashBagMesh=new Ie(new gt(.95,.6,.6),new Mt({color:"#5ec96f",emissive:new vt("#2fa34b"),emissiveIntensity:.5})),this.cashBagMesh.visible=!1,this.scene.add(this.cashBagMesh),this.resizeHandler=()=>{const f=e.clientWidth||window.innerWidth,v=Math.max(1,e.clientHeight||window.innerHeight);this.camera.aspect=f/v,this.camera.updateProjectionMatrix(),this.renderer.setSize(f,v)},window.addEventListener("resize",this.resizeHandler)}render(e){const t=e.simTime;this.renderer.shadowMap.enabled!==e.settings.shadows&&(this.renderer.shadowMap.enabled=e.settings.shadows);const s=e.camera;this.camera.position.set(s.x,s.y,s.z),this.camera.lookAt(s.lookX,s.lookY,s.lookZ),Math.abs(this.camera.fov-s.fov)>.05&&(this.camera.fov=s.fov,this.camera.updateProjectionMatrix());const o=mE(e.timeOfDayHours,e.settings.timePreset);this.skyRig.update(o,this.camera.position),this.scene.fog.color.set(o.fogColor),this.sunLight.color.set(o.sunColor),this.sunLight.intensity=o.sunIntensity,this.sunLight.position.set(e.player.x+o.sunDir.x*110,o.sunDir.y*110,e.player.z+o.sunDir.z*110),this.sunLight.target.position.set(e.player.x,0,e.player.z),this.hemiLight.color.set(o.hemiSky),this.hemiLight.groundColor.set(o.hemiGround),this.hemiLight.intensity=o.hemiIntensity,this.ambientLight.intensity=o.ambient;const l=Math.max(0,(o.nightFactor-.15)*1.35);for(const x of this.cityBundle.facadeMaterials)x.emissiveIntensity=l;this.cityBundle.lampBulbMaterial.emissiveIntensity=o.nightFactor>.2?o.nightFactor*2.8:0;const c=e.player.inVehicleId===null;this.playerMesh.root.visible=c,c&&(this.playerMesh.root.position.set(e.player.x,e.player.y+.18,e.player.z),this.playerMesh.root.rotation.y=e.player.yaw,Y0(this.playerMesh,e.player.pose,e.player.walkPhase,e.player.weapon==="pistol",e.player.muzzleFlashTimer>0));const u=new Set;for(const x of e.vehicles){u.add(x.id);let M=this.vehicleMeshes.get(x.id);M||(M=yE(x.kind,x.color),this.scene.add(M.root),this.vehicleMeshes.set(x.id,M)),SE(M,x,o.nightFactor,t)}for(const[x,M]of this.vehicleMeshes.entries())u.has(x)||(this.scene.remove(M.root),this.vehicleMeshes.delete(x));const h=new Set;for(const x of e.peds){h.add(x.id);let M=this.pedMeshes.get(x.id);M||(M=j0({shirt:x.shirtColor,pants:x.pantsColor,skin:x.skinColor,hair:x.hairColor,hat:x.hatColor}),this.scene.add(M.root),this.pedMeshes.set(x.id,M)),M.root.position.set(x.x,x.y+.18,x.z),M.root.rotation.y=x.yaw,Y0(M,x.pose,x.walkPhase,x.role==="cop"&&e.wanted.stars>=2,!1)}for(const[x,M]of this.pedMeshes.entries())h.has(x)||(this.scene.remove(M.root),this.pedMeshes.delete(x));const f=!e.mission.activeId;for(let x=0;x<this.missionMarkers.length;x++){const M=this.missionMarkers[x];if(M.visible=f,f){const w=.3+Math.sin(t*3.5+x)*.14;M.material.opacity=w}}if(e.mission.activeId&&e.mission.targetPos){const x=e.mission.targetPos;this.targetChevron.visible=!0,this.targetChevron.position.set(x.x,4.6+Math.sin(t*5)*.5,x.z),this.targetChevron.rotation.y=t*2.2;const M=e.mission.targetColor==="blue"?"#5aa9e6":e.mission.targetColor==="red"?"#c8262e":e.mission.targetColor==="green"?"#5ec96f":"#f0c850";this.targetChevron.children[0].material.color.set(M),e.mission.activeId==="rush_hour"&&e.mission.stage===1?(this.checkpointRing.visible=!0,this.checkpointRing.position.set(x.x,4.5,x.z)):this.checkpointRing.visible=!1}else this.targetChevron.visible=!1,this.checkpointRing.visible=!1;const v=e.pickups.find(x=>x.kind==="cash_bag"&&x.active);v?(this.cashBagMesh.visible=!0,this.cashBagMesh.position.set(v.x,.7+Math.sin(t*4)*.16,v.z),this.cashBagMesh.rotation.y=t*2.5):this.cashBagMesh.visible=!1;const p=new Set;for(const x of e.tracers)if(p.add(x.id),!this.tracerLines.has(x.id)){const M=new Nn().setFromPoints([new ne(x.x1,x.y1,x.z1),new ne(x.x2,x.y2,x.z2)]),w=new aE(M,new bg({color:x.color}));this.scene.add(w),this.tracerLines.set(x.id,w)}for(const[x,M]of this.tracerLines.entries())p.has(x)||(this.scene.remove(M),M.geometry.dispose(),this.tracerLines.delete(x));const g=new Set;for(const x of e.sparks){g.add(x.id);let M=this.sparkMeshes.get(x.id);M||(M=new Ie(new gt(.18,.18,.18),new xn({color:x.color})),this.scene.add(M),this.sparkMeshes.set(x.id,M)),M.position.set(x.x,x.y,x.z)}for(const[x,M]of this.sparkMeshes.entries())g.has(x)||(this.scene.remove(M),this.sparkMeshes.delete(x));this.resprayRing.visible=e.wanted.stars>0||e.player.inVehicleId!==null,this.ricoRing.visible=e.mission.activeId==="hot_wheels"&&e.mission.stage===1,this.renderer.render(this.scene,this.camera)}dispose(){window.removeEventListener("resize",this.resizeHandler),this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}}const Ig="palmera_city_gta_save_v1";function EE(i){if(i)return null;try{const e=window.localStorage.getItem(Ig);return e?JSON.parse(e):null}catch{return null}}function ga(i){try{window.localStorage.setItem(Ig,JSON.stringify(i))}catch{}}function TE(){const i=Dn.useRef(null),e=Dn.useRef(null),t=Dn.useRef(null),s=Dn.useRef({moveX:0,moveY:0,jumpBrake:!1,hit:!1,lookDeltaX:0,lookDeltaY:0}),o=Dn.useRef({interact:!1,switchWeapon:!1,pause:!1}),[l,c]=Dn.useState(null),[u,h]=Dn.useState(()=>typeof window<"u"&&(window.innerWidth<=820||"ontouchstart"in window));Dn.useEffect(()=>{const M=()=>{h(window.innerWidth<=820||"ontouchstart"in window)};return window.addEventListener("resize",M),()=>window.removeEventListener("resize",M)},[]),Dn.useEffect(()=>{const M=i.current;if(!M)return;const w=new URLSearchParams(window.location.search),S=w.get("demo")==="1",y=w.get("hour"),I=y!==null?parseFloat(y):void 0,E=w.get("menu")==="map"?"MAP":null,z=w.get("fresh")==="1",T=new e_({demoMode:S,startHour:I,initialMenuTab:E,saved:EE(z||S)});e.current=T;const P=new Sx;P.setVolume(T.settings.volume),t.current=P;const k=new wE(M,T);c(T.getHudSnapshot());const b=new Set,C={interact:!1,attack:!1,switchWeapon:!1,cameraCycle:!1,map:!1,pause:!1,lookYaw:0,lookPitch:0};let F=!1,W=!1,H=0,ie=0;const ue=()=>P.unlock(),se=te=>{ue();const ge=te.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(ge)&&te.preventDefault(),b.has(ge)||(ge==="KeyF"&&(C.interact=!0),ge==="KeyJ"&&(C.attack=!0),ge==="KeyQ"&&(C.switchWeapon=!0),ge==="KeyV"&&(C.cameraCycle=!0),ge==="KeyM"&&(C.map=!0),ge==="Escape"&&(C.pause=!0)),b.add(ge)},he=te=>{b.delete(te.code)},B=te=>{if(te.target===k.renderer.domElement&&(ue(),T.phase==="playing"&&(F=!0,C.attack=!0,W=!0,H=te.clientX,ie=te.clientY,document.pointerLockElement!==k.renderer.domElement&&k.renderer.domElement.requestPointerLock)))try{k.renderer.domElement.requestPointerLock()}catch{}},ae=()=>{F=!1,W=!1},J=te=>{if(T.phase!=="playing")return;const ge=T.settings.mouseSensitivity*.0028;document.pointerLockElement===k.renderer.domElement?(C.lookYaw+=te.movementX*ge,C.lookPitch+=te.movementY*ge):W&&(C.lookYaw+=(te.clientX-H)*ge*1.4,C.lookPitch+=(te.clientY-ie)*ge*1.4,H=te.clientX,ie=te.clientY)},U=()=>{b.clear(),F=!1,W=!1},Q=()=>{S||ga(T.getSaveData())};window.addEventListener("keydown",se),window.addEventListener("keyup",he),window.addEventListener("mousedown",B),window.addEventListener("mouseup",ae),window.addEventListener("mousemove",J),window.addEventListener("blur",U),window.addEventListener("beforeunload",Q);let xe=0,q=performance.now(),pe=0,V=0;const le=te=>{xe=requestAnimationFrame(le);const ge=Math.min((te-q)/1e3,.05);q=te;const ye=s.current,Le=o.current,Je=(b.has("KeyW")||b.has("ArrowUp")?1:0)-(b.has("KeyS")||b.has("ArrowDown")?1:0),ot=(b.has("KeyD")||b.has("ArrowRight")?1:0)-(b.has("KeyA")||b.has("ArrowLeft")?1:0),Y={forward:Je!==0?Je:-ye.moveY,right:ot!==0?ot:ye.moveX,sprint:b.has("ShiftLeft")||b.has("ShiftRight"),jumpOrBrake:b.has("Space")||ye.jumpBrake,interactPressed:C.interact||Le.interact,attackHeld:F||b.has("KeyJ")||ye.hit,attackPressed:C.attack,switchWeaponPressed:C.switchWeapon||Le.switchWeapon,hornHeld:b.has("KeyH"),cameraCyclePressed:C.cameraCycle,mapPressed:C.map,pausePressed:C.pause||Le.pause,lookYawDelta:C.lookYaw+ye.lookDeltaX,lookPitchDelta:C.lookPitch+ye.lookDeltaY};C.interact=!1,C.attack=!1,C.switchWeapon=!1,C.cameraCycle=!1,C.map=!1,C.pause=!1,C.lookYaw=0,C.lookPitch=0,ye.lookDeltaX=0,ye.lookDeltaY=0,Le.interact=!1,Le.switchWeapon=!1,Le.pause=!1;const Kt=T.phase;if(T.advance(ge,Y),T.phase==="paused"&&Kt!=="paused"&&document.pointerLockElement)try{document.exitPointerLock()}catch{}const xt=T.drainEvents();xt.length>0&&P.playEvents(xt);const pt=T.player.inVehicleId!==null?T.vehicles.find(Ct=>Ct.id===T.player.inVehicleId)??null:null;let et=0;if(T.wanted.stars>0){for(const Ct of T.vehicles)if(Ct.sirenOn&&!Ct.wrecked){const Ke=Math.hypot(Ct.x-T.player.x,Ct.z-T.player.z);et=Math.max(et,Math.max(0,1-Ke/110))}}P.updateContinuous(!!pt,pt?Math.abs(pt.speed):0,et,ge,T.phase==="paused"),k.render(T),pe+=ge,(pe>=.05||xt.length>0||Kt!==T.phase)&&(pe=0,c(T.getHudSnapshot())),V+=ge,V>=2.5&&(V=0,S||ga(T.getSaveData()))};return xe=requestAnimationFrame(le),()=>{cancelAnimationFrame(xe),window.removeEventListener("keydown",se),window.removeEventListener("keyup",he),window.removeEventListener("mousedown",B),window.removeEventListener("mouseup",ae),window.removeEventListener("mousemove",J),window.removeEventListener("blur",U),window.removeEventListener("beforeunload",Q),S||ga(T.getSaveData()),P.dispose(),k.dispose()}},[]);const f=()=>{var M,w;(M=e.current)==null||M.setPaused(!1),c(((w=e.current)==null?void 0:w.getHudSnapshot())??null)},v=M=>{var w,S;(w=e.current)==null||w.setMenuTab(M),c(((S=e.current)==null?void 0:S.getHudSnapshot())??null)},p=M=>{var w,S;(w=e.current)==null||w.setWaypoint(M),c(((S=e.current)==null?void 0:S.getHudSnapshot())??null)},g=M=>{var w;e.current&&(e.current.updateSettings(M),M.volume!==void 0&&((w=t.current)==null||w.setVolume(M.volume)),ga(e.current.getSaveData()),c(e.current.getHudSnapshot()))},x=()=>{e.current&&(e.current.resetNewGame(),ga(e.current.getSaveData()),c(e.current.getHudSnapshot()))};return K.jsxs("div",{style:{width:"100vw",height:"100vh",position:"relative",overflow:"hidden"},children:[K.jsx("div",{ref:i,style:{width:"100%",height:"100%"}}),l&&K.jsx(o_,{hud:l,isMobile:u,touchRef:s,onClosePause:f,onTabChange:v,onSetWaypoint:p,onUpdateSettings:g,onNewGame:x,onMobileEnterExit:()=>{var M;(M=t.current)==null||M.unlock(),o.current.interact=!0},onMobileSwitchWeapon:()=>{var M;(M=t.current)==null||M.unlock(),o.current.switchWeapon=!0},onMobilePause:()=>{var M;(M=t.current)==null||M.unlock(),o.current.pause=!0}})]})}yx.createRoot(document.getElementById("root")).render(K.jsx(Dn.StrictMode,{children:K.jsx(TE,{})}));
