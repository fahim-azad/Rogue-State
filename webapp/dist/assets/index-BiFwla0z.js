var wx=Object.defineProperty;var Ex=(i,e,t)=>e in i?wx(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Oe=(i,e,t)=>Ex(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Md={exports:{}},pa={},wd={exports:{}},Tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm;function Tx(){if(Fm)return Tt;Fm=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.iterator;function g(U){return U===null||typeof U!="object"?null:(U=p&&U[p]||U["@@iterator"],typeof U=="function"?U:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function x(U,q,_e){this.props=U,this.context=q,this.refs=w,this.updater=_e||S}x.prototype.isReactComponent={},x.prototype.setState=function(U,q){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,q,"setState")},x.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function y(){}y.prototype=x.prototype;function L(U,q,_e){this.props=U,this.context=q,this.refs=w,this.updater=_e||S}var I=L.prototype=new y;I.constructor=L,M(I,x.prototype),I.isPureReactComponent=!0;var E=Array.isArray,O=Object.prototype.hasOwnProperty,T={current:null},P={key:!0,ref:!0,__self:!0,__source:!0};function N(U,q,_e){var Z,ce={},ye=null,ve=null;if(q!=null)for(Z in q.ref!==void 0&&(ve=q.ref),q.key!==void 0&&(ye=""+q.key),q)O.call(q,Z)&&!P.hasOwnProperty(Z)&&(ce[Z]=q[Z]);var Me=arguments.length-2;if(Me===1)ce.children=_e;else if(1<Me){for(var Pe=Array(Me),je=0;je<Me;je++)Pe[je]=arguments[je+2];ce.children=Pe}if(U&&U.defaultProps)for(Z in Me=U.defaultProps,Me)ce[Z]===void 0&&(ce[Z]=Me[Z]);return{$$typeof:i,type:U,key:ye,ref:ve,props:ce,_owner:T.current}}function R(U,q){return{$$typeof:i,type:U.type,key:q,ref:U.ref,props:U.props,_owner:U._owner}}function A(U){return typeof U=="object"&&U!==null&&U.$$typeof===i}function z(U){var q={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(_e){return q[_e]})}var G=/\/+/g;function V(U,q){return typeof U=="object"&&U!==null&&U.key!=null?z(""+U.key):q.toString(36)}function se(U,q,_e,Z,ce){var ye=typeof U;(ye==="undefined"||ye==="boolean")&&(U=null);var ve=!1;if(U===null)ve=!0;else switch(ye){case"string":case"number":ve=!0;break;case"object":switch(U.$$typeof){case i:case e:ve=!0}}if(ve)return ve=U,ce=ce(ve),U=Z===""?"."+V(ve,0):Z,E(ce)?(_e="",U!=null&&(_e=U.replace(G,"$&/")+"/"),se(ce,q,_e,"",function(je){return je})):ce!=null&&(A(ce)&&(ce=R(ce,_e+(!ce.key||ve&&ve.key===ce.key?"":(""+ce.key).replace(G,"$&/")+"/")+U)),q.push(ce)),1;if(ve=0,Z=Z===""?".":Z+":",E(U))for(var Me=0;Me<U.length;Me++){ye=U[Me];var Pe=Z+V(ye,Me);ve+=se(ye,q,_e,Pe,ce)}else if(Pe=g(U),typeof Pe=="function")for(U=Pe.call(U),Me=0;!(ye=U.next()).done;)ye=ye.value,Pe=Z+V(ye,Me++),ve+=se(ye,q,_e,Pe,ce);else if(ye==="object")throw q=String(U),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.");return ve}function ue(U,q,_e){if(U==null)return U;var Z=[],ce=0;return se(U,Z,"","",function(ye){return q.call(_e,ye,ce++)}),Z}function ae(U){if(U._status===-1){var q=U._result;q=q(),q.then(function(_e){(U._status===0||U._status===-1)&&(U._status=1,U._result=_e)},function(_e){(U._status===0||U._status===-1)&&(U._status=2,U._result=_e)}),U._status===-1&&(U._status=0,U._result=q)}if(U._status===1)return U._result.default;throw U._result}var oe={current:null},B={transition:null},le={ReactCurrentDispatcher:oe,ReactCurrentBatchConfig:B,ReactCurrentOwner:T};function ee(){throw Error("act(...) is not supported in production builds of React.")}return Tt.Children={map:ue,forEach:function(U,q,_e){ue(U,function(){q.apply(this,arguments)},_e)},count:function(U){var q=0;return ue(U,function(){q++}),q},toArray:function(U){return ue(U,function(q){return q})||[]},only:function(U){if(!A(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},Tt.Component=x,Tt.Fragment=t,Tt.Profiler=o,Tt.PureComponent=L,Tt.StrictMode=s,Tt.Suspense=h,Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=le,Tt.act=ee,Tt.cloneElement=function(U,q,_e){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var Z=M({},U.props),ce=U.key,ye=U.ref,ve=U._owner;if(q!=null){if(q.ref!==void 0&&(ye=q.ref,ve=T.current),q.key!==void 0&&(ce=""+q.key),U.type&&U.type.defaultProps)var Me=U.type.defaultProps;for(Pe in q)O.call(q,Pe)&&!P.hasOwnProperty(Pe)&&(Z[Pe]=q[Pe]===void 0&&Me!==void 0?Me[Pe]:q[Pe])}var Pe=arguments.length-2;if(Pe===1)Z.children=_e;else if(1<Pe){Me=Array(Pe);for(var je=0;je<Pe;je++)Me[je]=arguments[je+2];Z.children=Me}return{$$typeof:i,type:U.type,key:ce,ref:ye,props:Z,_owner:ve}},Tt.createContext=function(U){return U={$$typeof:c,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},Tt.createElement=N,Tt.createFactory=function(U){var q=N.bind(null,U);return q.type=U,q},Tt.createRef=function(){return{current:null}},Tt.forwardRef=function(U){return{$$typeof:u,render:U}},Tt.isValidElement=A,Tt.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:ae}},Tt.memo=function(U,q){return{$$typeof:f,type:U,compare:q===void 0?null:q}},Tt.startTransition=function(U){var q=B.transition;B.transition={};try{U()}finally{B.transition=q}},Tt.unstable_act=ee,Tt.useCallback=function(U,q){return oe.current.useCallback(U,q)},Tt.useContext=function(U){return oe.current.useContext(U)},Tt.useDebugValue=function(){},Tt.useDeferredValue=function(U){return oe.current.useDeferredValue(U)},Tt.useEffect=function(U,q){return oe.current.useEffect(U,q)},Tt.useId=function(){return oe.current.useId()},Tt.useImperativeHandle=function(U,q,_e){return oe.current.useImperativeHandle(U,q,_e)},Tt.useInsertionEffect=function(U,q){return oe.current.useInsertionEffect(U,q)},Tt.useLayoutEffect=function(U,q){return oe.current.useLayoutEffect(U,q)},Tt.useMemo=function(U,q){return oe.current.useMemo(U,q)},Tt.useReducer=function(U,q,_e){return oe.current.useReducer(U,q,_e)},Tt.useRef=function(U){return oe.current.useRef(U)},Tt.useState=function(U){return oe.current.useState(U)},Tt.useSyncExternalStore=function(U,q,_e){return oe.current.useSyncExternalStore(U,q,_e)},Tt.useTransition=function(){return oe.current.useTransition()},Tt.version="18.3.1",Tt}var Om;function Zh(){return Om||(Om=1,wd.exports=Tx()),wd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bm;function Cx(){if(Bm)return pa;Bm=1;var i=Zh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(u,h,f){var v,p={},g=null,S=null;f!==void 0&&(g=""+f),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(S=h.ref);for(v in h)s.call(h,v)&&!l.hasOwnProperty(v)&&(p[v]=h[v]);if(u&&u.defaultProps)for(v in h=u.defaultProps,h)p[v]===void 0&&(p[v]=h[v]);return{$$typeof:e,type:u,key:g,ref:S,props:p,_owner:o.current}}return pa.Fragment=t,pa.jsx=c,pa.jsxs=c,pa}var Hm;function Ax(){return Hm||(Hm=1,Md.exports=Cx()),Md.exports}var J=Ax(),Un=Zh(),Vl={},Ed={exports:{}},ti={},Td={exports:{}},Cd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vm;function bx(){return Vm||(Vm=1,(function(i){function e(B,le){var ee=B.length;B.push(le);e:for(;0<ee;){var U=ee-1>>>1,q=B[U];if(0<o(q,le))B[U]=le,B[ee]=q,ee=U;else break e}}function t(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var le=B[0],ee=B.pop();if(ee!==le){B[0]=ee;e:for(var U=0,q=B.length,_e=q>>>1;U<_e;){var Z=2*(U+1)-1,ce=B[Z],ye=Z+1,ve=B[ye];if(0>o(ce,ee))ye<q&&0>o(ve,ce)?(B[U]=ve,B[ye]=ee,U=ye):(B[U]=ce,B[Z]=ee,U=Z);else if(ye<q&&0>o(ve,ee))B[U]=ve,B[ye]=ee,U=ye;else break e}}return le}function o(B,le){var ee=B.sortIndex-le.sortIndex;return ee!==0?ee:B.id-le.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;i.unstable_now=function(){return l.now()}}else{var c=Date,u=c.now();i.unstable_now=function(){return c.now()-u}}var h=[],f=[],v=1,p=null,g=3,S=!1,M=!1,w=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(B){for(var le=t(f);le!==null;){if(le.callback===null)s(f);else if(le.startTime<=B)s(f),le.sortIndex=le.expirationTime,e(h,le);else break;le=t(f)}}function E(B){if(w=!1,I(B),!M)if(t(h)!==null)M=!0,ae(O);else{var le=t(f);le!==null&&oe(E,le.startTime-B)}}function O(B,le){M=!1,w&&(w=!1,y(N),N=-1),S=!0;var ee=g;try{for(I(le),p=t(h);p!==null&&(!(p.expirationTime>le)||B&&!z());){var U=p.callback;if(typeof U=="function"){p.callback=null,g=p.priorityLevel;var q=U(p.expirationTime<=le);le=i.unstable_now(),typeof q=="function"?p.callback=q:p===t(h)&&s(h),I(le)}else s(h);p=t(h)}if(p!==null)var _e=!0;else{var Z=t(f);Z!==null&&oe(E,Z.startTime-le),_e=!1}return _e}finally{p=null,g=ee,S=!1}}var T=!1,P=null,N=-1,R=5,A=-1;function z(){return!(i.unstable_now()-A<R)}function G(){if(P!==null){var B=i.unstable_now();A=B;var le=!0;try{le=P(!0,B)}finally{le?V():(T=!1,P=null)}}else T=!1}var V;if(typeof L=="function")V=function(){L(G)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,ue=se.port2;se.port1.onmessage=G,V=function(){ue.postMessage(null)}}else V=function(){x(G,0)};function ae(B){P=B,T||(T=!0,V())}function oe(B,le){N=x(function(){B(i.unstable_now())},le)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(B){B.callback=null},i.unstable_continueExecution=function(){M||S||(M=!0,ae(O))},i.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<B?Math.floor(1e3/B):5},i.unstable_getCurrentPriorityLevel=function(){return g},i.unstable_getFirstCallbackNode=function(){return t(h)},i.unstable_next=function(B){switch(g){case 1:case 2:case 3:var le=3;break;default:le=g}var ee=g;g=le;try{return B()}finally{g=ee}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(B,le){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ee=g;g=B;try{return le()}finally{g=ee}},i.unstable_scheduleCallback=function(B,le,ee){var U=i.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?U+ee:U):ee=U,B){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=ee+q,B={id:v++,callback:le,priorityLevel:B,startTime:ee,expirationTime:q,sortIndex:-1},ee>U?(B.sortIndex=ee,e(f,B),t(h)===null&&B===t(f)&&(w?(y(N),N=-1):w=!0,oe(E,ee-U))):(B.sortIndex=q,e(h,B),M||S||(M=!0,ae(O))),B},i.unstable_shouldYield=z,i.unstable_wrapCallback=function(B){var le=g;return function(){var ee=g;g=le;try{return B.apply(this,arguments)}finally{g=ee}}}})(Cd)),Cd}var Gm;function Rx(){return Gm||(Gm=1,Td.exports=bx()),Td.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wm;function Px(){if(Wm)return ti;Wm=1;var i=Zh(),e=Rx();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)r+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(o[n]=r,n=0;n<r.length;n++)s.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},p={};function g(n){return h.call(p,n)?!0:h.call(v,n)?!1:f.test(n)?p[n]=!0:(v[n]=!0,!1)}function S(n,r,a,d){if(a!==null&&a.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return d?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,a,d){if(r===null||typeof r>"u"||S(n,r,a,d))return!0;if(d)return!1;if(a!==null)switch(a.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function w(n,r,a,d,m,_,b){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=d,this.attributeNamespace=m,this.mustUseProperty=a,this.propertyName=n,this.type=r,this.sanitizeURL=_,this.removeEmptyString=b}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];x[r]=new w(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(y,L);x[r]=new w(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(y,L);x[r]=new w(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(y,L);x[r]=new w(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function I(n,r,a,d){var m=x.hasOwnProperty(r)?x[r]:null;(m!==null?m.type!==0:d||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,a,m,d)&&(a=null),d||m===null?g(r)&&(a===null?n.removeAttribute(r):n.setAttribute(r,""+a)):m.mustUseProperty?n[m.propertyName]=a===null?m.type===3?!1:"":a:(r=m.attributeName,d=m.attributeNamespace,a===null?n.removeAttribute(r):(m=m.type,a=m===3||m===4&&a===!0?"":""+a,d?n.setAttributeNS(d,r,a):n.setAttribute(r,a))))}var E=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),T=Symbol.for("react.portal"),P=Symbol.for("react.fragment"),N=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),z=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),oe=Symbol.for("react.offscreen"),B=Symbol.iterator;function le(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var ee=Object.assign,U;function q(n){if(U===void 0)try{throw Error()}catch(a){var r=a.stack.trim().match(/\n( *(at )?)/);U=r&&r[1]||""}return`
`+U+n}var _e=!1;function Z(n,r){if(!n||_e)return"";_e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(de){var d=de}Reflect.construct(n,[],r)}else{try{r.call()}catch(de){d=de}n.call(r.prototype)}else{try{throw Error()}catch(de){d=de}n()}}catch(de){if(de&&d&&typeof de.stack=="string"){for(var m=de.stack.split(`
`),_=d.stack.split(`
`),b=m.length-1,F=_.length-1;1<=b&&0<=F&&m[b]!==_[F];)F--;for(;1<=b&&0<=F;b--,F--)if(m[b]!==_[F]){if(b!==1||F!==1)do if(b--,F--,0>F||m[b]!==_[F]){var H=`
`+m[b].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=b&&0<=F);break}}}finally{_e=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?q(n):""}function ce(n){switch(n.tag){case 5:return q(n.type);case 16:return q("Lazy");case 13:return q("Suspense");case 19:return q("SuspenseList");case 0:case 2:case 15:return n=Z(n.type,!1),n;case 11:return n=Z(n.type.render,!1),n;case 1:return n=Z(n.type,!0),n;default:return""}}function ye(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case P:return"Fragment";case T:return"Portal";case R:return"Profiler";case N:return"StrictMode";case V:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case G:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return r=n.displayName||null,r!==null?r:ye(n.type)||"Memo";case ae:r=n._payload,n=n._init;try{return ye(n(r))}catch{}}return null}function ve(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(r);case 8:return r===N?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Me(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Pe(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function je(n){var r=Pe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),d=""+n[r];if(!n.hasOwnProperty(r)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var m=a.get,_=a.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return m.call(this)},set:function(b){d=""+b,_.call(this,b)}}),Object.defineProperty(n,r,{enumerable:a.enumerable}),{getValue:function(){return d},setValue:function(b){d=""+b},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function mt(n){n._valueTracker||(n._valueTracker=je(n))}function ut(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var a=r.getValue(),d="";return n&&(d=Pe(n)?n.checked?"true":"false":n.value),n=d,n!==a?(r.setValue(n),!0):!1}function Rt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function $(n,r){var a=r.checked;return ee({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function jt(n,r){var a=r.defaultValue==null?"":r.defaultValue,d=r.checked!=null?r.checked:r.defaultChecked;a=Me(r.value!=null?r.value:a),n._wrapperState={initialChecked:d,initialValue:a,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function vt(n,r){r=r.checked,r!=null&&I(n,"checked",r,!1)}function X(n,r){vt(n,r);var a=Me(r.value),d=r.type;if(a!=null)d==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(d==="submit"||d==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?ze(n,r.type,a):r.hasOwnProperty("defaultValue")&&ze(n,r.type,Me(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function xe(n,r,a){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var d=r.type;if(!(d!=="submit"&&d!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,a||r===n.value||(n.value=r),n.defaultValue=r}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function ze(n,r,a){(r!=="number"||Rt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var we=Array.isArray;function D(n,r,a,d){if(n=n.options,r){r={};for(var m=0;m<a.length;m++)r["$"+a[m]]=!0;for(a=0;a<n.length;a++)m=r.hasOwnProperty("$"+n[a].value),n[a].selected!==m&&(n[a].selected=m),m&&d&&(n[a].defaultSelected=!0)}else{for(a=""+Me(a),r=null,m=0;m<n.length;m++){if(n[m].value===a){n[m].selected=!0,d&&(n[m].defaultSelected=!0);return}r!==null||n[m].disabled||(r=n[m])}r!==null&&(r.selected=!0)}}function C(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ee({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function W(n,r){var a=r.value;if(a==null){if(a=r.children,r=r.defaultValue,a!=null){if(r!=null)throw Error(t(92));if(we(a)){if(1<a.length)throw Error(t(93));a=a[0]}r=a}r==null&&(r=""),a=r}n._wrapperState={initialValue:Me(a)}}function te(n,r){var a=Me(r.value),d=Me(r.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),r.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),d!=null&&(n.defaultValue=""+d)}function ge(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ke(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var be,Ne=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,a,d,m){MSApp.execUnsafeLocalFunction(function(){return n(r,a,d,m)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(be=be||document.createElement("div"),be.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=be.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function tt(n,r){if(r){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=r;return}}n.textContent=r}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){Ve.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ee[r]=Ee[n]})});function st(n,r,a){return r==null||typeof r=="boolean"||r===""?"":a||typeof r!="number"||r===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+r).trim():r+"px"}function ot(n,r){n=n.style;for(var a in r)if(r.hasOwnProperty(a)){var d=a.indexOf("--")===0,m=st(a,r[a],d);a==="float"&&(a="cssFloat"),d?n.setProperty(a,m):n[a]=m}}var He=ee({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function St(n,r){if(r){if(He[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function ht(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function Y(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Fe=null,me=null,Se=null;function We(n){if(n=Jo(n)){if(typeof Fe!="function")throw Error(t(280));var r=n.stateNode;r&&(r=il(r),Fe(n.stateNode,n.type,r))}}function Ge(n){me?Se?Se.push(n):Se=[n]:me=n}function xt(){if(me){var n=me,r=Se;if(Se=me=null,We(n),r)for(n=0;n<r.length;n++)We(r[n])}}function Gt(n,r){return n(r)}function on(){}var It=!1;function qn(n,r,a){if(It)return n(r,a);It=!0;try{return Gt(n,r,a)}finally{It=!1,(me!==null||Se!==null)&&(on(),xt())}}function On(n,r){var a=n.stateNode;if(a===null)return null;var d=il(a);if(d===null)return null;a=d[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,r,typeof a));return a}var Ls=!1;if(u)try{var Sr={};Object.defineProperty(Sr,"passive",{get:function(){Ls=!0}}),window.addEventListener("test",Sr,Sr),window.removeEventListener("test",Sr,Sr)}catch{Ls=!1}function Qi(n,r,a,d,m,_,b,F,H){var de=Array.prototype.slice.call(arguments,3);try{r.apply(a,de)}catch(Ce){this.onError(Ce)}}var Ji=!1,is=null,rs=!1,Mr=null,za={onError:function(n){Ji=!0,is=n}};function Ds(n,r,a,d,m,_,b,F,H){Ji=!1,is=null,Qi.apply(za,arguments)}function Fa(n,r,a,d,m,_,b,F,H){if(Ds.apply(this,arguments),Ji){if(Ji){var de=is;Ji=!1,is=null}else throw Error(t(198));rs||(rs=!0,Mr=de)}}function Bi(n){var r=n,a=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(a=r.return),n=r.return;while(n)}return r.tag===3?a:null}function Oa(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Ba(n){if(Bi(n)!==n)throw Error(t(188))}function Wc(n){var r=n.alternate;if(!r){if(r=Bi(n),r===null)throw Error(t(188));return r!==n?null:n}for(var a=n,d=r;;){var m=a.return;if(m===null)break;var _=m.alternate;if(_===null){if(d=m.return,d!==null){a=d;continue}break}if(m.child===_.child){for(_=m.child;_;){if(_===a)return Ba(m),n;if(_===d)return Ba(m),r;_=_.sibling}throw Error(t(188))}if(a.return!==d.return)a=m,d=_;else{for(var b=!1,F=m.child;F;){if(F===a){b=!0,a=m,d=_;break}if(F===d){b=!0,d=m,a=_;break}F=F.sibling}if(!b){for(F=_.child;F;){if(F===a){b=!0,a=_,d=m;break}if(F===d){b=!0,d=_,a=m;break}F=F.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==d)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:r}function k(n){return n=Wc(n),n!==null?K(n):null}function K(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=K(n);if(r!==null)return r;n=n.sibling}return null}var he=e.unstable_scheduleCallback,fe=e.unstable_cancelCallback,Q=e.unstable_shouldYield,De=e.unstable_requestPaint,Ie=e.unstable_now,Ke=e.unstable_getCurrentPriorityLevel,Ze=e.unstable_ImmediatePriority,ft=e.unstable_UserBlockingPriority,gt=e.unstable_NormalPriority,Qe=e.unstable_LowPriority,bt=e.unstable_IdlePriority,Ut=null,Ct=null;function bn(n){if(Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(Ut,n,void 0,(n.current.flags&128)===128)}catch{}}var _t=Math.clz32?Math.clz32:kt,nt=Math.log,Mi=Math.LN2;function kt(n){return n>>>=0,n===0?32:31-(nt(n)/Mi|0)|0}var Rn=64,wi=4194304;function an(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Hi(n,r){var a=n.pendingLanes;if(a===0)return 0;var d=0,m=n.suspendedLanes,_=n.pingedLanes,b=a&268435455;if(b!==0){var F=b&~m;F!==0?d=an(F):(_&=b,_!==0&&(d=an(_)))}else b=a&~m,b!==0?d=an(b):_!==0&&(d=an(_));if(d===0)return 0;if(r!==0&&r!==d&&(r&m)===0&&(m=d&-d,_=r&-r,m>=_||m===16&&(_&4194240)!==0))return r;if((d&4)!==0&&(d|=a&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=d;0<r;)a=31-_t(r),m=1<<a,d|=n[a],r&=~m;return d}function Ht(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ui(n,r){for(var a=n.suspendedLanes,d=n.pingedLanes,m=n.expirationTimes,_=n.pendingLanes;0<_;){var b=31-_t(_),F=1<<b,H=m[b];H===-1?((F&a)===0||(F&d)!==0)&&(m[b]=Ht(F,r)):H<=r&&(n.expiredLanes|=F),_&=~F}}function er(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Bn(){var n=Rn;return Rn<<=1,(Rn&4194240)===0&&(Rn=64),n}function di(n){for(var r=[],a=0;31>a;a++)r.push(n);return r}function Zn(n,r,a){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-_t(r),n[r]=a}function Ha(n,r){var a=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var d=n.eventTimes;for(n=n.expirationTimes;0<a;){var m=31-_t(a),_=1<<m;r[m]=0,d[m]=-1,n[m]=-1,a&=~_}}function Xc(n,r){var a=n.entangledLanes|=r;for(n=n.entanglements;a;){var d=31-_t(a),m=1<<d;m&r|n[d]&r&&(n[d]|=r),a&=~m}}var zt=0;function gf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var vf,jc,xf,_f,yf,Yc=!1,Va=[],wr=null,Er=null,Tr=null,zo=new Map,Fo=new Map,Cr=[],Xg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Sf(n,r){switch(n){case"focusin":case"focusout":wr=null;break;case"dragenter":case"dragleave":Er=null;break;case"mouseover":case"mouseout":Tr=null;break;case"pointerover":case"pointerout":zo.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(r.pointerId)}}function Oo(n,r,a,d,m,_){return n===null||n.nativeEvent!==_?(n={blockedOn:r,domEventName:a,eventSystemFlags:d,nativeEvent:_,targetContainers:[m]},r!==null&&(r=Jo(r),r!==null&&jc(r)),n):(n.eventSystemFlags|=d,r=n.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),n)}function jg(n,r,a,d,m){switch(r){case"focusin":return wr=Oo(wr,n,r,a,d,m),!0;case"dragenter":return Er=Oo(Er,n,r,a,d,m),!0;case"mouseover":return Tr=Oo(Tr,n,r,a,d,m),!0;case"pointerover":var _=m.pointerId;return zo.set(_,Oo(zo.get(_)||null,n,r,a,d,m)),!0;case"gotpointercapture":return _=m.pointerId,Fo.set(_,Oo(Fo.get(_)||null,n,r,a,d,m)),!0}return!1}function Mf(n){var r=ss(n.target);if(r!==null){var a=Bi(r);if(a!==null){if(r=a.tag,r===13){if(r=Oa(a),r!==null){n.blockedOn=r,yf(n.priority,function(){xf(a)});return}}else if(r===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ga(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var a=Zc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var d=new a.constructor(a.type,a);Pt=d,a.target.dispatchEvent(d),Pt=null}else return r=Jo(a),r!==null&&jc(r),n.blockedOn=a,!1;r.shift()}return!0}function wf(n,r,a){Ga(n)&&a.delete(r)}function Yg(){Yc=!1,wr!==null&&Ga(wr)&&(wr=null),Er!==null&&Ga(Er)&&(Er=null),Tr!==null&&Ga(Tr)&&(Tr=null),zo.forEach(wf),Fo.forEach(wf)}function Bo(n,r){n.blockedOn===r&&(n.blockedOn=null,Yc||(Yc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Yg)))}function Ho(n){function r(m){return Bo(m,n)}if(0<Va.length){Bo(Va[0],n);for(var a=1;a<Va.length;a++){var d=Va[a];d.blockedOn===n&&(d.blockedOn=null)}}for(wr!==null&&Bo(wr,n),Er!==null&&Bo(Er,n),Tr!==null&&Bo(Tr,n),zo.forEach(r),Fo.forEach(r),a=0;a<Cr.length;a++)d=Cr[a],d.blockedOn===n&&(d.blockedOn=null);for(;0<Cr.length&&(a=Cr[0],a.blockedOn===null);)Mf(a),a.blockedOn===null&&Cr.shift()}var ks=E.ReactCurrentBatchConfig,Wa=!0;function qg(n,r,a,d){var m=zt,_=ks.transition;ks.transition=null;try{zt=1,qc(n,r,a,d)}finally{zt=m,ks.transition=_}}function Zg(n,r,a,d){var m=zt,_=ks.transition;ks.transition=null;try{zt=4,qc(n,r,a,d)}finally{zt=m,ks.transition=_}}function qc(n,r,a,d){if(Wa){var m=Zc(n,r,a,d);if(m===null)hu(n,r,d,Xa,a),Sf(n,d);else if(jg(m,n,r,a,d))d.stopPropagation();else if(Sf(n,d),r&4&&-1<Xg.indexOf(n)){for(;m!==null;){var _=Jo(m);if(_!==null&&vf(_),_=Zc(n,r,a,d),_===null&&hu(n,r,d,Xa,a),_===m)break;m=_}m!==null&&d.stopPropagation()}else hu(n,r,d,null,a)}}var Xa=null;function Zc(n,r,a,d){if(Xa=null,n=Y(d),n=ss(n),n!==null)if(r=Bi(n),r===null)n=null;else if(a=r.tag,a===13){if(n=Oa(r),n!==null)return n;n=null}else if(a===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Xa=n,null}function Ef(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ke()){case Ze:return 1;case ft:return 4;case gt:case Qe:return 16;case bt:return 536870912;default:return 16}default:return 16}}var Ar=null,$c=null,ja=null;function Tf(){if(ja)return ja;var n,r=$c,a=r.length,d,m="value"in Ar?Ar.value:Ar.textContent,_=m.length;for(n=0;n<a&&r[n]===m[n];n++);var b=a-n;for(d=1;d<=b&&r[a-d]===m[_-d];d++);return ja=m.slice(n,1<d?1-d:void 0)}function Ya(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function qa(){return!0}function Cf(){return!1}function ni(n){function r(a,d,m,_,b){this._reactName=a,this._targetInst=m,this.type=d,this.nativeEvent=_,this.target=b,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(_):_[F]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?qa:Cf,this.isPropagationStopped=Cf,this}return ee(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=qa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=qa)},persist:function(){},isPersistent:qa}),r}var Ns={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kc=ni(Ns),Vo=ee({},Ns,{view:0,detail:0}),$g=ni(Vo),Qc,Jc,Go,Za=ee({},Vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Go&&(Go&&n.type==="mousemove"?(Qc=n.screenX-Go.screenX,Jc=n.screenY-Go.screenY):Jc=Qc=0,Go=n),Qc)},movementY:function(n){return"movementY"in n?n.movementY:Jc}}),Af=ni(Za),Kg=ee({},Za,{dataTransfer:0}),Qg=ni(Kg),Jg=ee({},Vo,{relatedTarget:0}),eu=ni(Jg),ev=ee({},Ns,{animationName:0,elapsedTime:0,pseudoElement:0}),tv=ni(ev),nv=ee({},Ns,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),iv=ni(nv),rv=ee({},Ns,{data:0}),bf=ni(rv),sv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ov={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},av={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lv(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=av[n])?!!r[n]:!1}function tu(){return lv}var cv=ee({},Vo,{key:function(n){if(n.key){var r=sv[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Ya(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?ov[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tu,charCode:function(n){return n.type==="keypress"?Ya(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ya(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),uv=ni(cv),dv=ee({},Za,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rf=ni(dv),hv=ee({},Vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tu}),fv=ni(hv),pv=ee({},Ns,{propertyName:0,elapsedTime:0,pseudoElement:0}),mv=ni(pv),gv=ee({},Za,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),vv=ni(gv),xv=[9,13,27,32],nu=u&&"CompositionEvent"in window,Wo=null;u&&"documentMode"in document&&(Wo=document.documentMode);var _v=u&&"TextEvent"in window&&!Wo,Pf=u&&(!nu||Wo&&8<Wo&&11>=Wo),If=" ",Lf=!1;function Df(n,r){switch(n){case"keyup":return xv.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Us=!1;function yv(n,r){switch(n){case"compositionend":return kf(r);case"keypress":return r.which!==32?null:(Lf=!0,If);case"textInput":return n=r.data,n===If&&Lf?null:n;default:return null}}function Sv(n,r){if(Us)return n==="compositionend"||!nu&&Df(n,r)?(n=Tf(),ja=$c=Ar=null,Us=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Pf&&r.locale!=="ko"?null:r.data;default:return null}}var Mv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nf(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!Mv[n.type]:r==="textarea"}function Uf(n,r,a,d){Ge(d),r=el(r,"onChange"),0<r.length&&(a=new Kc("onChange","change",null,a,d),n.push({event:a,listeners:r}))}var Xo=null,jo=null;function wv(n){ep(n,0)}function $a(n){var r=Hs(n);if(ut(r))return n}function Ev(n,r){if(n==="change")return r}var zf=!1;if(u){var iu;if(u){var ru="oninput"in document;if(!ru){var Ff=document.createElement("div");Ff.setAttribute("oninput","return;"),ru=typeof Ff.oninput=="function"}iu=ru}else iu=!1;zf=iu&&(!document.documentMode||9<document.documentMode)}function Of(){Xo&&(Xo.detachEvent("onpropertychange",Bf),jo=Xo=null)}function Bf(n){if(n.propertyName==="value"&&$a(jo)){var r=[];Uf(r,jo,n,Y(n)),qn(wv,r)}}function Tv(n,r,a){n==="focusin"?(Of(),Xo=r,jo=a,Xo.attachEvent("onpropertychange",Bf)):n==="focusout"&&Of()}function Cv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return $a(jo)}function Av(n,r){if(n==="click")return $a(r)}function bv(n,r){if(n==="input"||n==="change")return $a(r)}function Rv(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Ei=typeof Object.is=="function"?Object.is:Rv;function Yo(n,r){if(Ei(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var a=Object.keys(n),d=Object.keys(r);if(a.length!==d.length)return!1;for(d=0;d<a.length;d++){var m=a[d];if(!h.call(r,m)||!Ei(n[m],r[m]))return!1}return!0}function Hf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Vf(n,r){var a=Hf(n);n=0;for(var d;a;){if(a.nodeType===3){if(d=n+a.textContent.length,n<=r&&d>=r)return{node:a,offset:r-n};n=d}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Hf(a)}}function Gf(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?Gf(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function Wf(){for(var n=window,r=Rt();r instanceof n.HTMLIFrameElement;){try{var a=typeof r.contentWindow.location.href=="string"}catch{a=!1}if(a)n=r.contentWindow;else break;r=Rt(n.document)}return r}function su(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function Pv(n){var r=Wf(),a=n.focusedElem,d=n.selectionRange;if(r!==a&&a&&a.ownerDocument&&Gf(a.ownerDocument.documentElement,a)){if(d!==null&&su(a)){if(r=d.start,n=d.end,n===void 0&&(n=r),"selectionStart"in a)a.selectionStart=r,a.selectionEnd=Math.min(n,a.value.length);else if(n=(r=a.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var m=a.textContent.length,_=Math.min(d.start,m);d=d.end===void 0?_:Math.min(d.end,m),!n.extend&&_>d&&(m=d,d=_,_=m),m=Vf(a,_);var b=Vf(a,d);m&&b&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),n.removeAllRanges(),_>d?(n.addRange(r),n.extend(b.node,b.offset)):(r.setEnd(b.node,b.offset),n.addRange(r)))}}for(r=[],n=a;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<r.length;a++)n=r[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Iv=u&&"documentMode"in document&&11>=document.documentMode,zs=null,ou=null,qo=null,au=!1;function Xf(n,r,a){var d=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;au||zs==null||zs!==Rt(d)||(d=zs,"selectionStart"in d&&su(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),qo&&Yo(qo,d)||(qo=d,d=el(ou,"onSelect"),0<d.length&&(r=new Kc("onSelect","select",null,r,a),n.push({event:r,listeners:d}),r.target=zs)))}function Ka(n,r){var a={};return a[n.toLowerCase()]=r.toLowerCase(),a["Webkit"+n]="webkit"+r,a["Moz"+n]="moz"+r,a}var Fs={animationend:Ka("Animation","AnimationEnd"),animationiteration:Ka("Animation","AnimationIteration"),animationstart:Ka("Animation","AnimationStart"),transitionend:Ka("Transition","TransitionEnd")},lu={},jf={};u&&(jf=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function Qa(n){if(lu[n])return lu[n];if(!Fs[n])return n;var r=Fs[n],a;for(a in r)if(r.hasOwnProperty(a)&&a in jf)return lu[n]=r[a];return n}var Yf=Qa("animationend"),qf=Qa("animationiteration"),Zf=Qa("animationstart"),$f=Qa("transitionend"),Kf=new Map,Qf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function br(n,r){Kf.set(n,r),l(r,[n])}for(var cu=0;cu<Qf.length;cu++){var uu=Qf[cu],Lv=uu.toLowerCase(),Dv=uu[0].toUpperCase()+uu.slice(1);br(Lv,"on"+Dv)}br(Yf,"onAnimationEnd"),br(qf,"onAnimationIteration"),br(Zf,"onAnimationStart"),br("dblclick","onDoubleClick"),br("focusin","onFocus"),br("focusout","onBlur"),br($f,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Zo));function Jf(n,r,a){var d=n.type||"unknown-event";n.currentTarget=a,Fa(d,r,void 0,n),n.currentTarget=null}function ep(n,r){r=(r&4)!==0;for(var a=0;a<n.length;a++){var d=n[a],m=d.event;d=d.listeners;e:{var _=void 0;if(r)for(var b=d.length-1;0<=b;b--){var F=d[b],H=F.instance,de=F.currentTarget;if(F=F.listener,H!==_&&m.isPropagationStopped())break e;Jf(m,F,de),_=H}else for(b=0;b<d.length;b++){if(F=d[b],H=F.instance,de=F.currentTarget,F=F.listener,H!==_&&m.isPropagationStopped())break e;Jf(m,F,de),_=H}}}if(rs)throw n=Mr,rs=!1,Mr=null,n}function Wt(n,r){var a=r[xu];a===void 0&&(a=r[xu]=new Set);var d=n+"__bubble";a.has(d)||(tp(r,n,2,!1),a.add(d))}function du(n,r,a){var d=0;r&&(d|=4),tp(a,n,d,r)}var Ja="_reactListening"+Math.random().toString(36).slice(2);function $o(n){if(!n[Ja]){n[Ja]=!0,s.forEach(function(a){a!=="selectionchange"&&(kv.has(a)||du(a,!1,n),du(a,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Ja]||(r[Ja]=!0,du("selectionchange",!1,r))}}function tp(n,r,a,d){switch(Ef(r)){case 1:var m=qg;break;case 4:m=Zg;break;default:m=qc}a=m.bind(null,r,a,n),m=void 0,!Ls||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),d?m!==void 0?n.addEventListener(r,a,{capture:!0,passive:m}):n.addEventListener(r,a,!0):m!==void 0?n.addEventListener(r,a,{passive:m}):n.addEventListener(r,a,!1)}function hu(n,r,a,d,m){var _=d;if((r&1)===0&&(r&2)===0&&d!==null)e:for(;;){if(d===null)return;var b=d.tag;if(b===3||b===4){var F=d.stateNode.containerInfo;if(F===m||F.nodeType===8&&F.parentNode===m)break;if(b===4)for(b=d.return;b!==null;){var H=b.tag;if((H===3||H===4)&&(H=b.stateNode.containerInfo,H===m||H.nodeType===8&&H.parentNode===m))return;b=b.return}for(;F!==null;){if(b=ss(F),b===null)return;if(H=b.tag,H===5||H===6){d=_=b;continue e}F=F.parentNode}}d=d.return}qn(function(){var de=_,Ce=Y(a),Re=[];e:{var Te=Kf.get(n);if(Te!==void 0){var Xe=Kc,qe=n;switch(n){case"keypress":if(Ya(a)===0)break e;case"keydown":case"keyup":Xe=uv;break;case"focusin":qe="focus",Xe=eu;break;case"focusout":qe="blur",Xe=eu;break;case"beforeblur":case"afterblur":Xe=eu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Xe=Af;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Xe=Qg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Xe=fv;break;case Yf:case qf:case Zf:Xe=tv;break;case $f:Xe=mv;break;case"scroll":Xe=$g;break;case"wheel":Xe=vv;break;case"copy":case"cut":case"paste":Xe=iv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Xe=Rf}var $e=(r&4)!==0,tn=!$e&&n==="scroll",ne=$e?Te!==null?Te+"Capture":null:Te;$e=[];for(var j=de,re;j!==null;){re=j;var Le=re.stateNode;if(re.tag===5&&Le!==null&&(re=Le,ne!==null&&(Le=On(j,ne),Le!=null&&$e.push(Ko(j,Le,re)))),tn)break;j=j.return}0<$e.length&&(Te=new Xe(Te,qe,null,a,Ce),Re.push({event:Te,listeners:$e}))}}if((r&7)===0){e:{if(Te=n==="mouseover"||n==="pointerover",Xe=n==="mouseout"||n==="pointerout",Te&&a!==Pt&&(qe=a.relatedTarget||a.fromElement)&&(ss(qe)||qe[tr]))break e;if((Xe||Te)&&(Te=Ce.window===Ce?Ce:(Te=Ce.ownerDocument)?Te.defaultView||Te.parentWindow:window,Xe?(qe=a.relatedTarget||a.toElement,Xe=de,qe=qe?ss(qe):null,qe!==null&&(tn=Bi(qe),qe!==tn||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Xe=null,qe=de),Xe!==qe)){if($e=Af,Le="onMouseLeave",ne="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&($e=Rf,Le="onPointerLeave",ne="onPointerEnter",j="pointer"),tn=Xe==null?Te:Hs(Xe),re=qe==null?Te:Hs(qe),Te=new $e(Le,j+"leave",Xe,a,Ce),Te.target=tn,Te.relatedTarget=re,Le=null,ss(Ce)===de&&($e=new $e(ne,j+"enter",qe,a,Ce),$e.target=re,$e.relatedTarget=tn,Le=$e),tn=Le,Xe&&qe)t:{for($e=Xe,ne=qe,j=0,re=$e;re;re=Os(re))j++;for(re=0,Le=ne;Le;Le=Os(Le))re++;for(;0<j-re;)$e=Os($e),j--;for(;0<re-j;)ne=Os(ne),re--;for(;j--;){if($e===ne||ne!==null&&$e===ne.alternate)break t;$e=Os($e),ne=Os(ne)}$e=null}else $e=null;Xe!==null&&np(Re,Te,Xe,$e,!1),qe!==null&&tn!==null&&np(Re,tn,qe,$e,!0)}}e:{if(Te=de?Hs(de):window,Xe=Te.nodeName&&Te.nodeName.toLowerCase(),Xe==="select"||Xe==="input"&&Te.type==="file")var Je=Ev;else if(Nf(Te))if(zf)Je=bv;else{Je=Cv;var at=Tv}else(Xe=Te.nodeName)&&Xe.toLowerCase()==="input"&&(Te.type==="checkbox"||Te.type==="radio")&&(Je=Av);if(Je&&(Je=Je(n,de))){Uf(Re,Je,a,Ce);break e}at&&at(n,Te,de),n==="focusout"&&(at=Te._wrapperState)&&at.controlled&&Te.type==="number"&&ze(Te,"number",Te.value)}switch(at=de?Hs(de):window,n){case"focusin":(Nf(at)||at.contentEditable==="true")&&(zs=at,ou=de,qo=null);break;case"focusout":qo=ou=zs=null;break;case"mousedown":au=!0;break;case"contextmenu":case"mouseup":case"dragend":au=!1,Xf(Re,a,Ce);break;case"selectionchange":if(Iv)break;case"keydown":case"keyup":Xf(Re,a,Ce)}var lt;if(nu)e:{switch(n){case"compositionstart":var pt="onCompositionStart";break e;case"compositionend":pt="onCompositionEnd";break e;case"compositionupdate":pt="onCompositionUpdate";break e}pt=void 0}else Us?Df(n,a)&&(pt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(pt="onCompositionStart");pt&&(Pf&&a.locale!=="ko"&&(Us||pt!=="onCompositionStart"?pt==="onCompositionEnd"&&Us&&(lt=Tf()):(Ar=Ce,$c="value"in Ar?Ar.value:Ar.textContent,Us=!0)),at=el(de,pt),0<at.length&&(pt=new bf(pt,n,null,a,Ce),Re.push({event:pt,listeners:at}),lt?pt.data=lt:(lt=kf(a),lt!==null&&(pt.data=lt)))),(lt=_v?yv(n,a):Sv(n,a))&&(de=el(de,"onBeforeInput"),0<de.length&&(Ce=new bf("onBeforeInput","beforeinput",null,a,Ce),Re.push({event:Ce,listeners:de}),Ce.data=lt))}ep(Re,r)})}function Ko(n,r,a){return{instance:n,listener:r,currentTarget:a}}function el(n,r){for(var a=r+"Capture",d=[];n!==null;){var m=n,_=m.stateNode;m.tag===5&&_!==null&&(m=_,_=On(n,a),_!=null&&d.unshift(Ko(n,_,m)),_=On(n,r),_!=null&&d.push(Ko(n,_,m))),n=n.return}return d}function Os(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function np(n,r,a,d,m){for(var _=r._reactName,b=[];a!==null&&a!==d;){var F=a,H=F.alternate,de=F.stateNode;if(H!==null&&H===d)break;F.tag===5&&de!==null&&(F=de,m?(H=On(a,_),H!=null&&b.unshift(Ko(a,H,F))):m||(H=On(a,_),H!=null&&b.push(Ko(a,H,F)))),a=a.return}b.length!==0&&n.push({event:r,listeners:b})}var Nv=/\r\n?/g,Uv=/\u0000|\uFFFD/g;function ip(n){return(typeof n=="string"?n:""+n).replace(Nv,`
`).replace(Uv,"")}function tl(n,r,a){if(r=ip(r),ip(n)!==r&&a)throw Error(t(425))}function nl(){}var fu=null,pu=null;function mu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var gu=typeof setTimeout=="function"?setTimeout:void 0,zv=typeof clearTimeout=="function"?clearTimeout:void 0,rp=typeof Promise=="function"?Promise:void 0,Fv=typeof queueMicrotask=="function"?queueMicrotask:typeof rp<"u"?function(n){return rp.resolve(null).then(n).catch(Ov)}:gu;function Ov(n){setTimeout(function(){throw n})}function vu(n,r){var a=r,d=0;do{var m=a.nextSibling;if(n.removeChild(a),m&&m.nodeType===8)if(a=m.data,a==="/$"){if(d===0){n.removeChild(m),Ho(r);return}d--}else a!=="$"&&a!=="$?"&&a!=="$!"||d++;a=m}while(a);Ho(r)}function Rr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function sp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(r===0)return n;r--}else a==="/$"&&r++}n=n.previousSibling}return null}var Bs=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Bs,Qo="__reactProps$"+Bs,tr="__reactContainer$"+Bs,xu="__reactEvents$"+Bs,Bv="__reactListeners$"+Bs,Hv="__reactHandles$"+Bs;function ss(n){var r=n[Vi];if(r)return r;for(var a=n.parentNode;a;){if(r=a[tr]||a[Vi]){if(a=r.alternate,r.child!==null||a!==null&&a.child!==null)for(n=sp(n);n!==null;){if(a=n[Vi])return a;n=sp(n)}return r}n=a,a=n.parentNode}return null}function Jo(n){return n=n[Vi]||n[tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Hs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function il(n){return n[Qo]||null}var _u=[],Vs=-1;function Pr(n){return{current:n}}function Xt(n){0>Vs||(n.current=_u[Vs],_u[Vs]=null,Vs--)}function Vt(n,r){Vs++,_u[Vs]=n.current,n.current=r}var Ir={},Pn=Pr(Ir),$n=Pr(!1),os=Ir;function Gs(n,r){var a=n.type.contextTypes;if(!a)return Ir;var d=n.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===r)return d.__reactInternalMemoizedMaskedChildContext;var m={},_;for(_ in a)m[_]=r[_];return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=m),m}function Kn(n){return n=n.childContextTypes,n!=null}function rl(){Xt($n),Xt(Pn)}function op(n,r,a){if(Pn.current!==Ir)throw Error(t(168));Vt(Pn,r),Vt($n,a)}function ap(n,r,a){var d=n.stateNode;if(r=r.childContextTypes,typeof d.getChildContext!="function")return a;d=d.getChildContext();for(var m in d)if(!(m in r))throw Error(t(108,ve(n)||"Unknown",m));return ee({},a,d)}function sl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Ir,os=Pn.current,Vt(Pn,n),Vt($n,$n.current),!0}function lp(n,r,a){var d=n.stateNode;if(!d)throw Error(t(169));a?(n=ap(n,r,os),d.__reactInternalMemoizedMergedChildContext=n,Xt($n),Xt(Pn),Vt(Pn,n)):Xt($n),Vt($n,a)}var nr=null,ol=!1,yu=!1;function cp(n){nr===null?nr=[n]:nr.push(n)}function Vv(n){ol=!0,cp(n)}function Lr(){if(!yu&&nr!==null){yu=!0;var n=0,r=zt;try{var a=nr;for(zt=1;n<a.length;n++){var d=a[n];do d=d(!0);while(d!==null)}nr=null,ol=!1}catch(m){throw nr!==null&&(nr=nr.slice(n+1)),he(Ze,Lr),m}finally{zt=r,yu=!1}}return null}var Ws=[],Xs=0,al=null,ll=0,hi=[],fi=0,as=null,ir=1,rr="";function ls(n,r){Ws[Xs++]=ll,Ws[Xs++]=al,al=n,ll=r}function up(n,r,a){hi[fi++]=ir,hi[fi++]=rr,hi[fi++]=as,as=n;var d=ir;n=rr;var m=32-_t(d)-1;d&=~(1<<m),a+=1;var _=32-_t(r)+m;if(30<_){var b=m-m%5;_=(d&(1<<b)-1).toString(32),d>>=b,m-=b,ir=1<<32-_t(r)+m|a<<m|d,rr=_+n}else ir=1<<_|a<<m|d,rr=n}function Su(n){n.return!==null&&(ls(n,1),up(n,1,0))}function Mu(n){for(;n===al;)al=Ws[--Xs],Ws[Xs]=null,ll=Ws[--Xs],Ws[Xs]=null;for(;n===as;)as=hi[--fi],hi[fi]=null,rr=hi[--fi],hi[fi]=null,ir=hi[--fi],hi[fi]=null}var ii=null,ri=null,Yt=!1,Ti=null;function dp(n,r){var a=vi(5,null,null,0);a.elementType="DELETED",a.stateNode=r,a.return=n,r=n.deletions,r===null?(n.deletions=[a],n.flags|=16):r.push(a)}function hp(n,r){switch(n.tag){case 5:var a=n.type;return r=r.nodeType!==1||a.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ii=n,ri=Rr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ii=n,ri=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(a=as!==null?{id:ir,overflow:rr}:null,n.memoizedState={dehydrated:r,treeContext:a,retryLane:1073741824},a=vi(18,null,null,0),a.stateNode=r,a.return=n,n.child=a,ii=n,ri=null,!0):!1;default:return!1}}function wu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Eu(n){if(Yt){var r=ri;if(r){var a=r;if(!hp(n,r)){if(wu(n))throw Error(t(418));r=Rr(a.nextSibling);var d=ii;r&&hp(n,r)?dp(d,a):(n.flags=n.flags&-4097|2,Yt=!1,ii=n)}}else{if(wu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Yt=!1,ii=n}}}function fp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ii=n}function cl(n){if(n!==ii)return!1;if(!Yt)return fp(n),Yt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!mu(n.type,n.memoizedProps)),r&&(r=ri)){if(wu(n))throw pp(),Error(t(418));for(;r;)dp(n,r),r=Rr(r.nextSibling)}if(fp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(r===0){ri=Rr(n.nextSibling);break e}r--}else a!=="$"&&a!=="$!"&&a!=="$?"||r++}n=n.nextSibling}ri=null}}else ri=ii?Rr(n.stateNode.nextSibling):null;return!0}function pp(){for(var n=ri;n;)n=Rr(n.nextSibling)}function js(){ri=ii=null,Yt=!1}function Tu(n){Ti===null?Ti=[n]:Ti.push(n)}var Gv=E.ReactCurrentBatchConfig;function ea(n,r,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var d=a.stateNode}if(!d)throw Error(t(147,n));var m=d,_=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===_?r.ref:(r=function(b){var F=m.refs;b===null?delete F[_]:F[_]=b},r._stringRef=_,r)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function ul(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function mp(n){var r=n._init;return r(n._payload)}function gp(n){function r(ne,j){if(n){var re=ne.deletions;re===null?(ne.deletions=[j],ne.flags|=16):re.push(j)}}function a(ne,j){if(!n)return null;for(;j!==null;)r(ne,j),j=j.sibling;return null}function d(ne,j){for(ne=new Map;j!==null;)j.key!==null?ne.set(j.key,j):ne.set(j.index,j),j=j.sibling;return ne}function m(ne,j){return ne=Br(ne,j),ne.index=0,ne.sibling=null,ne}function _(ne,j,re){return ne.index=re,n?(re=ne.alternate,re!==null?(re=re.index,re<j?(ne.flags|=2,j):re):(ne.flags|=2,j)):(ne.flags|=1048576,j)}function b(ne){return n&&ne.alternate===null&&(ne.flags|=2),ne}function F(ne,j,re,Le){return j===null||j.tag!==6?(j=gd(re,ne.mode,Le),j.return=ne,j):(j=m(j,re),j.return=ne,j)}function H(ne,j,re,Le){var Je=re.type;return Je===P?Ce(ne,j,re.props.children,Le,re.key):j!==null&&(j.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===ae&&mp(Je)===j.type)?(Le=m(j,re.props),Le.ref=ea(ne,j,re),Le.return=ne,Le):(Le=kl(re.type,re.key,re.props,null,ne.mode,Le),Le.ref=ea(ne,j,re),Le.return=ne,Le)}function de(ne,j,re,Le){return j===null||j.tag!==4||j.stateNode.containerInfo!==re.containerInfo||j.stateNode.implementation!==re.implementation?(j=vd(re,ne.mode,Le),j.return=ne,j):(j=m(j,re.children||[]),j.return=ne,j)}function Ce(ne,j,re,Le,Je){return j===null||j.tag!==7?(j=gs(re,ne.mode,Le,Je),j.return=ne,j):(j=m(j,re),j.return=ne,j)}function Re(ne,j,re){if(typeof j=="string"&&j!==""||typeof j=="number")return j=gd(""+j,ne.mode,re),j.return=ne,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case O:return re=kl(j.type,j.key,j.props,null,ne.mode,re),re.ref=ea(ne,null,j),re.return=ne,re;case T:return j=vd(j,ne.mode,re),j.return=ne,j;case ae:var Le=j._init;return Re(ne,Le(j._payload),re)}if(we(j)||le(j))return j=gs(j,ne.mode,re,null),j.return=ne,j;ul(ne,j)}return null}function Te(ne,j,re,Le){var Je=j!==null?j.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Je!==null?null:F(ne,j,""+re,Le);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case O:return re.key===Je?H(ne,j,re,Le):null;case T:return re.key===Je?de(ne,j,re,Le):null;case ae:return Je=re._init,Te(ne,j,Je(re._payload),Le)}if(we(re)||le(re))return Je!==null?null:Ce(ne,j,re,Le,null);ul(ne,re)}return null}function Xe(ne,j,re,Le,Je){if(typeof Le=="string"&&Le!==""||typeof Le=="number")return ne=ne.get(re)||null,F(j,ne,""+Le,Je);if(typeof Le=="object"&&Le!==null){switch(Le.$$typeof){case O:return ne=ne.get(Le.key===null?re:Le.key)||null,H(j,ne,Le,Je);case T:return ne=ne.get(Le.key===null?re:Le.key)||null,de(j,ne,Le,Je);case ae:var at=Le._init;return Xe(ne,j,re,at(Le._payload),Je)}if(we(Le)||le(Le))return ne=ne.get(re)||null,Ce(j,ne,Le,Je,null);ul(j,Le)}return null}function qe(ne,j,re,Le){for(var Je=null,at=null,lt=j,pt=j=0,gn=null;lt!==null&&pt<re.length;pt++){lt.index>pt?(gn=lt,lt=null):gn=lt.sibling;var Nt=Te(ne,lt,re[pt],Le);if(Nt===null){lt===null&&(lt=gn);break}n&&lt&&Nt.alternate===null&&r(ne,lt),j=_(Nt,j,pt),at===null?Je=Nt:at.sibling=Nt,at=Nt,lt=gn}if(pt===re.length)return a(ne,lt),Yt&&ls(ne,pt),Je;if(lt===null){for(;pt<re.length;pt++)lt=Re(ne,re[pt],Le),lt!==null&&(j=_(lt,j,pt),at===null?Je=lt:at.sibling=lt,at=lt);return Yt&&ls(ne,pt),Je}for(lt=d(ne,lt);pt<re.length;pt++)gn=Xe(lt,ne,pt,re[pt],Le),gn!==null&&(n&&gn.alternate!==null&&lt.delete(gn.key===null?pt:gn.key),j=_(gn,j,pt),at===null?Je=gn:at.sibling=gn,at=gn);return n&&lt.forEach(function(Hr){return r(ne,Hr)}),Yt&&ls(ne,pt),Je}function $e(ne,j,re,Le){var Je=le(re);if(typeof Je!="function")throw Error(t(150));if(re=Je.call(re),re==null)throw Error(t(151));for(var at=Je=null,lt=j,pt=j=0,gn=null,Nt=re.next();lt!==null&&!Nt.done;pt++,Nt=re.next()){lt.index>pt?(gn=lt,lt=null):gn=lt.sibling;var Hr=Te(ne,lt,Nt.value,Le);if(Hr===null){lt===null&&(lt=gn);break}n&&lt&&Hr.alternate===null&&r(ne,lt),j=_(Hr,j,pt),at===null?Je=Hr:at.sibling=Hr,at=Hr,lt=gn}if(Nt.done)return a(ne,lt),Yt&&ls(ne,pt),Je;if(lt===null){for(;!Nt.done;pt++,Nt=re.next())Nt=Re(ne,Nt.value,Le),Nt!==null&&(j=_(Nt,j,pt),at===null?Je=Nt:at.sibling=Nt,at=Nt);return Yt&&ls(ne,pt),Je}for(lt=d(ne,lt);!Nt.done;pt++,Nt=re.next())Nt=Xe(lt,ne,pt,Nt.value,Le),Nt!==null&&(n&&Nt.alternate!==null&&lt.delete(Nt.key===null?pt:Nt.key),j=_(Nt,j,pt),at===null?Je=Nt:at.sibling=Nt,at=Nt);return n&&lt.forEach(function(Mx){return r(ne,Mx)}),Yt&&ls(ne,pt),Je}function tn(ne,j,re,Le){if(typeof re=="object"&&re!==null&&re.type===P&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case O:e:{for(var Je=re.key,at=j;at!==null;){if(at.key===Je){if(Je=re.type,Je===P){if(at.tag===7){a(ne,at.sibling),j=m(at,re.props.children),j.return=ne,ne=j;break e}}else if(at.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===ae&&mp(Je)===at.type){a(ne,at.sibling),j=m(at,re.props),j.ref=ea(ne,at,re),j.return=ne,ne=j;break e}a(ne,at);break}else r(ne,at);at=at.sibling}re.type===P?(j=gs(re.props.children,ne.mode,Le,re.key),j.return=ne,ne=j):(Le=kl(re.type,re.key,re.props,null,ne.mode,Le),Le.ref=ea(ne,j,re),Le.return=ne,ne=Le)}return b(ne);case T:e:{for(at=re.key;j!==null;){if(j.key===at)if(j.tag===4&&j.stateNode.containerInfo===re.containerInfo&&j.stateNode.implementation===re.implementation){a(ne,j.sibling),j=m(j,re.children||[]),j.return=ne,ne=j;break e}else{a(ne,j);break}else r(ne,j);j=j.sibling}j=vd(re,ne.mode,Le),j.return=ne,ne=j}return b(ne);case ae:return at=re._init,tn(ne,j,at(re._payload),Le)}if(we(re))return qe(ne,j,re,Le);if(le(re))return $e(ne,j,re,Le);ul(ne,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,j!==null&&j.tag===6?(a(ne,j.sibling),j=m(j,re),j.return=ne,ne=j):(a(ne,j),j=gd(re,ne.mode,Le),j.return=ne,ne=j),b(ne)):a(ne,j)}return tn}var Ys=gp(!0),vp=gp(!1),dl=Pr(null),hl=null,qs=null,Cu=null;function Au(){Cu=qs=hl=null}function bu(n){var r=dl.current;Xt(dl),n._currentValue=r}function Ru(n,r,a){for(;n!==null;){var d=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,d!==null&&(d.childLanes|=r)):d!==null&&(d.childLanes&r)!==r&&(d.childLanes|=r),n===a)break;n=n.return}}function Zs(n,r){hl=n,Cu=qs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Qn=!0),n.firstContext=null)}function pi(n){var r=n._currentValue;if(Cu!==n)if(n={context:n,memoizedValue:r,next:null},qs===null){if(hl===null)throw Error(t(308));qs=n,hl.dependencies={lanes:0,firstContext:n}}else qs=qs.next=n;return r}var cs=null;function Pu(n){cs===null?cs=[n]:cs.push(n)}function xp(n,r,a,d){var m=r.interleaved;return m===null?(a.next=a,Pu(r)):(a.next=m.next,m.next=a),r.interleaved=a,sr(n,d)}function sr(n,r){n.lanes|=r;var a=n.alternate;for(a!==null&&(a.lanes|=r),a=n,n=n.return;n!==null;)n.childLanes|=r,a=n.alternate,a!==null&&(a.childLanes|=r),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Dr=!1;function Iu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _p(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function or(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function kr(n,r,a){var d=n.updateQueue;if(d===null)return null;if(d=d.shared,(Lt&2)!==0){var m=d.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),d.pending=r,sr(n,a)}return m=d.interleaved,m===null?(r.next=r,Pu(d)):(r.next=m.next,m.next=r),d.interleaved=r,sr(n,a)}function fl(n,r,a){if(r=r.updateQueue,r!==null&&(r=r.shared,(a&4194240)!==0)){var d=r.lanes;d&=n.pendingLanes,a|=d,r.lanes=a,Xc(n,a)}}function yp(n,r){var a=n.updateQueue,d=n.alternate;if(d!==null&&(d=d.updateQueue,a===d)){var m=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?m=_=b:_=_.next=b,a=a.next}while(a!==null);_===null?m=_=r:_=_.next=r}else m=_=r;a={baseState:d.baseState,firstBaseUpdate:m,lastBaseUpdate:_,shared:d.shared,effects:d.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=r:n.next=r,a.lastBaseUpdate=r}function pl(n,r,a,d){var m=n.updateQueue;Dr=!1;var _=m.firstBaseUpdate,b=m.lastBaseUpdate,F=m.shared.pending;if(F!==null){m.shared.pending=null;var H=F,de=H.next;H.next=null,b===null?_=de:b.next=de,b=H;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,F=Ce.lastBaseUpdate,F!==b&&(F===null?Ce.firstBaseUpdate=de:F.next=de,Ce.lastBaseUpdate=H))}if(_!==null){var Re=m.baseState;b=0,Ce=de=H=null,F=_;do{var Te=F.lane,Xe=F.eventTime;if((d&Te)===Te){Ce!==null&&(Ce=Ce.next={eventTime:Xe,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var qe=n,$e=F;switch(Te=r,Xe=a,$e.tag){case 1:if(qe=$e.payload,typeof qe=="function"){Re=qe.call(Xe,Re,Te);break e}Re=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=$e.payload,Te=typeof qe=="function"?qe.call(Xe,Re,Te):qe,Te==null)break e;Re=ee({},Re,Te);break e;case 2:Dr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,Te=m.effects,Te===null?m.effects=[F]:Te.push(F))}else Xe={eventTime:Xe,lane:Te,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Ce===null?(de=Ce=Xe,H=Re):Ce=Ce.next=Xe,b|=Te;if(F=F.next,F===null){if(F=m.shared.pending,F===null)break;Te=F,F=Te.next,Te.next=null,m.lastBaseUpdate=Te,m.shared.pending=null}}while(!0);if(Ce===null&&(H=Re),m.baseState=H,m.firstBaseUpdate=de,m.lastBaseUpdate=Ce,r=m.shared.interleaved,r!==null){m=r;do b|=m.lane,m=m.next;while(m!==r)}else _===null&&(m.shared.lanes=0);hs|=b,n.lanes=b,n.memoizedState=Re}}function Sp(n,r,a){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var d=n[r],m=d.callback;if(m!==null){if(d.callback=null,d=a,typeof m!="function")throw Error(t(191,m));m.call(d)}}}var ta={},Gi=Pr(ta),na=Pr(ta),ia=Pr(ta);function us(n){if(n===ta)throw Error(t(174));return n}function Lu(n,r){switch(Vt(ia,r),Vt(na,n),Vt(Gi,ta),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:ke(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=ke(r,n)}Xt(Gi),Vt(Gi,r)}function $s(){Xt(Gi),Xt(na),Xt(ia)}function Mp(n){us(ia.current);var r=us(Gi.current),a=ke(r,n.type);r!==a&&(Vt(na,n),Vt(Gi,a))}function Du(n){na.current===n&&(Xt(Gi),Xt(na))}var $t=Pr(0);function ml(n){for(var r=n;r!==null;){if(r.tag===13){var a=r.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var ku=[];function Nu(){for(var n=0;n<ku.length;n++)ku[n]._workInProgressVersionPrimary=null;ku.length=0}var gl=E.ReactCurrentDispatcher,Uu=E.ReactCurrentBatchConfig,ds=0,Kt=null,ln=null,pn=null,vl=!1,ra=!1,sa=0,Wv=0;function In(){throw Error(t(321))}function zu(n,r){if(r===null)return!1;for(var a=0;a<r.length&&a<n.length;a++)if(!Ei(n[a],r[a]))return!1;return!0}function Fu(n,r,a,d,m,_){if(ds=_,Kt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,gl.current=n===null||n.memoizedState===null?qv:Zv,n=a(d,m),ra){_=0;do{if(ra=!1,sa=0,25<=_)throw Error(t(301));_+=1,pn=ln=null,r.updateQueue=null,gl.current=$v,n=a(d,m)}while(ra)}if(gl.current=yl,r=ln!==null&&ln.next!==null,ds=0,pn=ln=Kt=null,vl=!1,r)throw Error(t(300));return n}function Ou(){var n=sa!==0;return sa=0,n}function Wi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?Kt.memoizedState=pn=n:pn=pn.next=n,pn}function mi(){if(ln===null){var n=Kt.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var r=pn===null?Kt.memoizedState:pn.next;if(r!==null)pn=r,ln=n;else{if(n===null)throw Error(t(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},pn===null?Kt.memoizedState=pn=n:pn=pn.next=n}return pn}function oa(n,r){return typeof r=="function"?r(n):r}function Bu(n){var r=mi(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var d=ln,m=d.baseQueue,_=a.pending;if(_!==null){if(m!==null){var b=m.next;m.next=_.next,_.next=b}d.baseQueue=m=_,a.pending=null}if(m!==null){_=m.next,d=d.baseState;var F=b=null,H=null,de=_;do{var Ce=de.lane;if((ds&Ce)===Ce)H!==null&&(H=H.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),d=de.hasEagerState?de.eagerState:n(d,de.action);else{var Re={lane:Ce,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};H===null?(F=H=Re,b=d):H=H.next=Re,Kt.lanes|=Ce,hs|=Ce}de=de.next}while(de!==null&&de!==_);H===null?b=d:H.next=F,Ei(d,r.memoizedState)||(Qn=!0),r.memoizedState=d,r.baseState=b,r.baseQueue=H,a.lastRenderedState=d}if(n=a.interleaved,n!==null){m=n;do _=m.lane,Kt.lanes|=_,hs|=_,m=m.next;while(m!==n)}else m===null&&(a.lanes=0);return[r.memoizedState,a.dispatch]}function Hu(n){var r=mi(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var d=a.dispatch,m=a.pending,_=r.memoizedState;if(m!==null){a.pending=null;var b=m=m.next;do _=n(_,b.action),b=b.next;while(b!==m);Ei(_,r.memoizedState)||(Qn=!0),r.memoizedState=_,r.baseQueue===null&&(r.baseState=_),a.lastRenderedState=_}return[_,d]}function wp(){}function Ep(n,r){var a=Kt,d=mi(),m=r(),_=!Ei(d.memoizedState,m);if(_&&(d.memoizedState=m,Qn=!0),d=d.queue,Vu(Ap.bind(null,a,d,n),[n]),d.getSnapshot!==r||_||pn!==null&&pn.memoizedState.tag&1){if(a.flags|=2048,aa(9,Cp.bind(null,a,d,m,r),void 0,null),mn===null)throw Error(t(349));(ds&30)!==0||Tp(a,r,m)}return m}function Tp(n,r,a){n.flags|=16384,n={getSnapshot:r,value:a},r=Kt.updateQueue,r===null?(r={lastEffect:null,stores:null},Kt.updateQueue=r,r.stores=[n]):(a=r.stores,a===null?r.stores=[n]:a.push(n))}function Cp(n,r,a,d){r.value=a,r.getSnapshot=d,bp(r)&&Rp(n)}function Ap(n,r,a){return a(function(){bp(r)&&Rp(n)})}function bp(n){var r=n.getSnapshot;n=n.value;try{var a=r();return!Ei(n,a)}catch{return!0}}function Rp(n){var r=sr(n,1);r!==null&&Ri(r,n,1,-1)}function Pp(n){var r=Wi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:n},r.queue=n,n=n.dispatch=Yv.bind(null,Kt,n),[r.memoizedState,n]}function aa(n,r,a,d){return n={tag:n,create:r,destroy:a,deps:d,next:null},r=Kt.updateQueue,r===null?(r={lastEffect:null,stores:null},Kt.updateQueue=r,r.lastEffect=n.next=n):(a=r.lastEffect,a===null?r.lastEffect=n.next=n:(d=a.next,a.next=n,n.next=d,r.lastEffect=n)),n}function Ip(){return mi().memoizedState}function xl(n,r,a,d){var m=Wi();Kt.flags|=n,m.memoizedState=aa(1|r,a,void 0,d===void 0?null:d)}function _l(n,r,a,d){var m=mi();d=d===void 0?null:d;var _=void 0;if(ln!==null){var b=ln.memoizedState;if(_=b.destroy,d!==null&&zu(d,b.deps)){m.memoizedState=aa(r,a,_,d);return}}Kt.flags|=n,m.memoizedState=aa(1|r,a,_,d)}function Lp(n,r){return xl(8390656,8,n,r)}function Vu(n,r){return _l(2048,8,n,r)}function Dp(n,r){return _l(4,2,n,r)}function kp(n,r){return _l(4,4,n,r)}function Np(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function Up(n,r,a){return a=a!=null?a.concat([n]):null,_l(4,4,Np.bind(null,r,n),a)}function Gu(){}function zp(n,r){var a=mi();r=r===void 0?null:r;var d=a.memoizedState;return d!==null&&r!==null&&zu(r,d[1])?d[0]:(a.memoizedState=[n,r],n)}function Fp(n,r){var a=mi();r=r===void 0?null:r;var d=a.memoizedState;return d!==null&&r!==null&&zu(r,d[1])?d[0]:(n=n(),a.memoizedState=[n,r],n)}function Op(n,r,a){return(ds&21)===0?(n.baseState&&(n.baseState=!1,Qn=!0),n.memoizedState=a):(Ei(a,r)||(a=Bn(),Kt.lanes|=a,hs|=a,n.baseState=!0),r)}function Xv(n,r){var a=zt;zt=a!==0&&4>a?a:4,n(!0);var d=Uu.transition;Uu.transition={};try{n(!1),r()}finally{zt=a,Uu.transition=d}}function Bp(){return mi().memoizedState}function jv(n,r,a){var d=Fr(n);if(a={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null},Hp(n))Vp(r,a);else if(a=xp(n,r,a,d),a!==null){var m=Vn();Ri(a,n,d,m),Gp(a,r,d)}}function Yv(n,r,a){var d=Fr(n),m={lane:d,action:a,hasEagerState:!1,eagerState:null,next:null};if(Hp(n))Vp(r,m);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=r.lastRenderedReducer,_!==null))try{var b=r.lastRenderedState,F=_(b,a);if(m.hasEagerState=!0,m.eagerState=F,Ei(F,b)){var H=r.interleaved;H===null?(m.next=m,Pu(r)):(m.next=H.next,H.next=m),r.interleaved=m;return}}catch{}finally{}a=xp(n,r,m,d),a!==null&&(m=Vn(),Ri(a,n,d,m),Gp(a,r,d))}}function Hp(n){var r=n.alternate;return n===Kt||r!==null&&r===Kt}function Vp(n,r){ra=vl=!0;var a=n.pending;a===null?r.next=r:(r.next=a.next,a.next=r),n.pending=r}function Gp(n,r,a){if((a&4194240)!==0){var d=r.lanes;d&=n.pendingLanes,a|=d,r.lanes=a,Xc(n,a)}}var yl={readContext:pi,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},qv={readContext:pi,useCallback:function(n,r){return Wi().memoizedState=[n,r===void 0?null:r],n},useContext:pi,useEffect:Lp,useImperativeHandle:function(n,r,a){return a=a!=null?a.concat([n]):null,xl(4194308,4,Np.bind(null,r,n),a)},useLayoutEffect:function(n,r){return xl(4194308,4,n,r)},useInsertionEffect:function(n,r){return xl(4,2,n,r)},useMemo:function(n,r){var a=Wi();return r=r===void 0?null:r,n=n(),a.memoizedState=[n,r],n},useReducer:function(n,r,a){var d=Wi();return r=a!==void 0?a(r):r,d.memoizedState=d.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},d.queue=n,n=n.dispatch=jv.bind(null,Kt,n),[d.memoizedState,n]},useRef:function(n){var r=Wi();return n={current:n},r.memoizedState=n},useState:Pp,useDebugValue:Gu,useDeferredValue:function(n){return Wi().memoizedState=n},useTransition:function(){var n=Pp(!1),r=n[0];return n=Xv.bind(null,n[1]),Wi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,a){var d=Kt,m=Wi();if(Yt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=r(),mn===null)throw Error(t(349));(ds&30)!==0||Tp(d,r,a)}m.memoizedState=a;var _={value:a,getSnapshot:r};return m.queue=_,Lp(Ap.bind(null,d,_,n),[n]),d.flags|=2048,aa(9,Cp.bind(null,d,_,a,r),void 0,null),a},useId:function(){var n=Wi(),r=mn.identifierPrefix;if(Yt){var a=rr,d=ir;a=(d&~(1<<32-_t(d)-1)).toString(32)+a,r=":"+r+"R"+a,a=sa++,0<a&&(r+="H"+a.toString(32)),r+=":"}else a=Wv++,r=":"+r+"r"+a.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Zv={readContext:pi,useCallback:zp,useContext:pi,useEffect:Vu,useImperativeHandle:Up,useInsertionEffect:Dp,useLayoutEffect:kp,useMemo:Fp,useReducer:Bu,useRef:Ip,useState:function(){return Bu(oa)},useDebugValue:Gu,useDeferredValue:function(n){var r=mi();return Op(r,ln.memoizedState,n)},useTransition:function(){var n=Bu(oa)[0],r=mi().memoizedState;return[n,r]},useMutableSource:wp,useSyncExternalStore:Ep,useId:Bp,unstable_isNewReconciler:!1},$v={readContext:pi,useCallback:zp,useContext:pi,useEffect:Vu,useImperativeHandle:Up,useInsertionEffect:Dp,useLayoutEffect:kp,useMemo:Fp,useReducer:Hu,useRef:Ip,useState:function(){return Hu(oa)},useDebugValue:Gu,useDeferredValue:function(n){var r=mi();return ln===null?r.memoizedState=n:Op(r,ln.memoizedState,n)},useTransition:function(){var n=Hu(oa)[0],r=mi().memoizedState;return[n,r]},useMutableSource:wp,useSyncExternalStore:Ep,useId:Bp,unstable_isNewReconciler:!1};function Ci(n,r){if(n&&n.defaultProps){r=ee({},r),n=n.defaultProps;for(var a in n)r[a]===void 0&&(r[a]=n[a]);return r}return r}function Wu(n,r,a,d){r=n.memoizedState,a=a(d,r),a=a==null?r:ee({},r,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Sl={isMounted:function(n){return(n=n._reactInternals)?Bi(n)===n:!1},enqueueSetState:function(n,r,a){n=n._reactInternals;var d=Vn(),m=Fr(n),_=or(d,m);_.payload=r,a!=null&&(_.callback=a),r=kr(n,_,m),r!==null&&(Ri(r,n,m,d),fl(r,n,m))},enqueueReplaceState:function(n,r,a){n=n._reactInternals;var d=Vn(),m=Fr(n),_=or(d,m);_.tag=1,_.payload=r,a!=null&&(_.callback=a),r=kr(n,_,m),r!==null&&(Ri(r,n,m,d),fl(r,n,m))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var a=Vn(),d=Fr(n),m=or(a,d);m.tag=2,r!=null&&(m.callback=r),r=kr(n,m,d),r!==null&&(Ri(r,n,d,a),fl(r,n,d))}};function Wp(n,r,a,d,m,_,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,_,b):r.prototype&&r.prototype.isPureReactComponent?!Yo(a,d)||!Yo(m,_):!0}function Xp(n,r,a){var d=!1,m=Ir,_=r.contextType;return typeof _=="object"&&_!==null?_=pi(_):(m=Kn(r)?os:Pn.current,d=r.contextTypes,_=(d=d!=null)?Gs(n,m):Ir),r=new r(a,_),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Sl,n.stateNode=r,r._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=_),r}function jp(n,r,a,d){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(a,d),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(a,d),r.state!==n&&Sl.enqueueReplaceState(r,r.state,null)}function Xu(n,r,a,d){var m=n.stateNode;m.props=a,m.state=n.memoizedState,m.refs={},Iu(n);var _=r.contextType;typeof _=="object"&&_!==null?m.context=pi(_):(_=Kn(r)?os:Pn.current,m.context=Gs(n,_)),m.state=n.memoizedState,_=r.getDerivedStateFromProps,typeof _=="function"&&(Wu(n,r,_,a),m.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&Sl.enqueueReplaceState(m,m.state,null),pl(n,a,m,d),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Ks(n,r){try{var a="",d=r;do a+=ce(d),d=d.return;while(d);var m=a}catch(_){m=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:r,stack:m,digest:null}}function ju(n,r,a){return{value:n,source:null,stack:a??null,digest:r??null}}function Yu(n,r){try{console.error(r.value)}catch(a){setTimeout(function(){throw a})}}var Kv=typeof WeakMap=="function"?WeakMap:Map;function Yp(n,r,a){a=or(-1,a),a.tag=3,a.payload={element:null};var d=r.value;return a.callback=function(){bl||(bl=!0,ld=d),Yu(n,r)},a}function qp(n,r,a){a=or(-1,a),a.tag=3;var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var m=r.value;a.payload=function(){return d(m)},a.callback=function(){Yu(n,r)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){Yu(n,r),typeof d!="function"&&(Ur===null?Ur=new Set([this]):Ur.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})}),a}function Zp(n,r,a){var d=n.pingCache;if(d===null){d=n.pingCache=new Kv;var m=new Set;d.set(r,m)}else m=d.get(r),m===void 0&&(m=new Set,d.set(r,m));m.has(a)||(m.add(a),n=dx.bind(null,n,r,a),r.then(n,n))}function $p(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Kp(n,r,a,d,m){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(r=or(-1,1),r.tag=2,kr(a,r,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Qv=E.ReactCurrentOwner,Qn=!1;function Hn(n,r,a,d){r.child=n===null?vp(r,null,a,d):Ys(r,n.child,a,d)}function Qp(n,r,a,d,m){a=a.render;var _=r.ref;return Zs(r,m),d=Fu(n,r,a,d,_,m),a=Ou(),n!==null&&!Qn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,ar(n,r,m)):(Yt&&a&&Su(r),r.flags|=1,Hn(n,r,d,m),r.child)}function Jp(n,r,a,d,m){if(n===null){var _=a.type;return typeof _=="function"&&!md(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(r.tag=15,r.type=_,em(n,r,_,d,m)):(n=kl(a.type,null,d,r,r.mode,m),n.ref=r.ref,n.return=r,r.child=n)}if(_=n.child,(n.lanes&m)===0){var b=_.memoizedProps;if(a=a.compare,a=a!==null?a:Yo,a(b,d)&&n.ref===r.ref)return ar(n,r,m)}return r.flags|=1,n=Br(_,d),n.ref=r.ref,n.return=r,r.child=n}function em(n,r,a,d,m){if(n!==null){var _=n.memoizedProps;if(Yo(_,d)&&n.ref===r.ref)if(Qn=!1,r.pendingProps=d=_,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Qn=!0);else return r.lanes=n.lanes,ar(n,r,m)}return qu(n,r,a,d,m)}function tm(n,r,a){var d=r.pendingProps,m=d.children,_=n!==null?n.memoizedState:null;if(d.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(Js,si),si|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Vt(Js,si),si|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=_!==null?_.baseLanes:a,Vt(Js,si),si|=d}else _!==null?(d=_.baseLanes|a,r.memoizedState=null):d=a,Vt(Js,si),si|=d;return Hn(n,r,m,a),r.child}function nm(n,r){var a=r.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(r.flags|=512,r.flags|=2097152)}function qu(n,r,a,d,m){var _=Kn(a)?os:Pn.current;return _=Gs(r,_),Zs(r,m),a=Fu(n,r,a,d,_,m),d=Ou(),n!==null&&!Qn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,ar(n,r,m)):(Yt&&d&&Su(r),r.flags|=1,Hn(n,r,a,m),r.child)}function im(n,r,a,d,m){if(Kn(a)){var _=!0;sl(r)}else _=!1;if(Zs(r,m),r.stateNode===null)wl(n,r),Xp(r,a,d),Xu(r,a,d,m),d=!0;else if(n===null){var b=r.stateNode,F=r.memoizedProps;b.props=F;var H=b.context,de=a.contextType;typeof de=="object"&&de!==null?de=pi(de):(de=Kn(a)?os:Pn.current,de=Gs(r,de));var Ce=a.getDerivedStateFromProps,Re=typeof Ce=="function"||typeof b.getSnapshotBeforeUpdate=="function";Re||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==d||H!==de)&&jp(r,b,d,de),Dr=!1;var Te=r.memoizedState;b.state=Te,pl(r,d,b,m),H=r.memoizedState,F!==d||Te!==H||$n.current||Dr?(typeof Ce=="function"&&(Wu(r,a,Ce,d),H=r.memoizedState),(F=Dr||Wp(r,a,F,d,Te,H,de))?(Re||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(r.flags|=4194308)):(typeof b.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=d,r.memoizedState=H),b.props=d,b.state=H,b.context=de,d=F):(typeof b.componentDidMount=="function"&&(r.flags|=4194308),d=!1)}else{b=r.stateNode,_p(n,r),F=r.memoizedProps,de=r.type===r.elementType?F:Ci(r.type,F),b.props=de,Re=r.pendingProps,Te=b.context,H=a.contextType,typeof H=="object"&&H!==null?H=pi(H):(H=Kn(a)?os:Pn.current,H=Gs(r,H));var Xe=a.getDerivedStateFromProps;(Ce=typeof Xe=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==Re||Te!==H)&&jp(r,b,d,H),Dr=!1,Te=r.memoizedState,b.state=Te,pl(r,d,b,m);var qe=r.memoizedState;F!==Re||Te!==qe||$n.current||Dr?(typeof Xe=="function"&&(Wu(r,a,Xe,d),qe=r.memoizedState),(de=Dr||Wp(r,a,de,d,Te,qe,H)||!1)?(Ce||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(d,qe,H),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(d,qe,H)),typeof b.componentDidUpdate=="function"&&(r.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&Te===n.memoizedState||(r.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Te===n.memoizedState||(r.flags|=1024),r.memoizedProps=d,r.memoizedState=qe),b.props=d,b.state=qe,b.context=H,d=de):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&Te===n.memoizedState||(r.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Te===n.memoizedState||(r.flags|=1024),d=!1)}return Zu(n,r,a,d,_,m)}function Zu(n,r,a,d,m,_){nm(n,r);var b=(r.flags&128)!==0;if(!d&&!b)return m&&lp(r,a,!1),ar(n,r,_);d=r.stateNode,Qv.current=r;var F=b&&typeof a.getDerivedStateFromError!="function"?null:d.render();return r.flags|=1,n!==null&&b?(r.child=Ys(r,n.child,null,_),r.child=Ys(r,null,F,_)):Hn(n,r,F,_),r.memoizedState=d.state,m&&lp(r,a,!0),r.child}function rm(n){var r=n.stateNode;r.pendingContext?op(n,r.pendingContext,r.pendingContext!==r.context):r.context&&op(n,r.context,!1),Lu(n,r.containerInfo)}function sm(n,r,a,d,m){return js(),Tu(m),r.flags|=256,Hn(n,r,a,d),r.child}var $u={dehydrated:null,treeContext:null,retryLane:0};function Ku(n){return{baseLanes:n,cachePool:null,transitions:null}}function om(n,r,a){var d=r.pendingProps,m=$t.current,_=!1,b=(r.flags&128)!==0,F;if((F=b)||(F=n!==null&&n.memoizedState===null?!1:(m&2)!==0),F?(_=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Vt($t,m&1),n===null)return Eu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(b=d.children,n=d.fallback,_?(d=r.mode,_=r.child,b={mode:"hidden",children:b},(d&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=b):_=Nl(b,d,0,null),n=gs(n,d,a,null),_.return=r,n.return=r,_.sibling=n,r.child=_,r.child.memoizedState=Ku(a),r.memoizedState=$u,n):Qu(r,b));if(m=n.memoizedState,m!==null&&(F=m.dehydrated,F!==null))return Jv(n,r,b,d,F,m,a);if(_){_=d.fallback,b=r.mode,m=n.child,F=m.sibling;var H={mode:"hidden",children:d.children};return(b&1)===0&&r.child!==m?(d=r.child,d.childLanes=0,d.pendingProps=H,r.deletions=null):(d=Br(m,H),d.subtreeFlags=m.subtreeFlags&14680064),F!==null?_=Br(F,_):(_=gs(_,b,a,null),_.flags|=2),_.return=r,d.return=r,d.sibling=_,r.child=d,d=_,_=r.child,b=n.child.memoizedState,b=b===null?Ku(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},_.memoizedState=b,_.childLanes=n.childLanes&~a,r.memoizedState=$u,d}return _=n.child,n=_.sibling,d=Br(_,{mode:"visible",children:d.children}),(r.mode&1)===0&&(d.lanes=a),d.return=r,d.sibling=null,n!==null&&(a=r.deletions,a===null?(r.deletions=[n],r.flags|=16):a.push(n)),r.child=d,r.memoizedState=null,d}function Qu(n,r){return r=Nl({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Ml(n,r,a,d){return d!==null&&Tu(d),Ys(r,n.child,null,a),n=Qu(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Jv(n,r,a,d,m,_,b){if(a)return r.flags&256?(r.flags&=-257,d=ju(Error(t(422))),Ml(n,r,b,d)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(_=d.fallback,m=r.mode,d=Nl({mode:"visible",children:d.children},m,0,null),_=gs(_,m,b,null),_.flags|=2,d.return=r,_.return=r,d.sibling=_,r.child=d,(r.mode&1)!==0&&Ys(r,n.child,null,b),r.child.memoizedState=Ku(b),r.memoizedState=$u,_);if((r.mode&1)===0)return Ml(n,r,b,null);if(m.data==="$!"){if(d=m.nextSibling&&m.nextSibling.dataset,d)var F=d.dgst;return d=F,_=Error(t(419)),d=ju(_,d,void 0),Ml(n,r,b,d)}if(F=(b&n.childLanes)!==0,Qn||F){if(d=mn,d!==null){switch(b&-b){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(d.suspendedLanes|b))!==0?0:m,m!==0&&m!==_.retryLane&&(_.retryLane=m,sr(n,m),Ri(d,n,m,-1))}return pd(),d=ju(Error(t(421))),Ml(n,r,b,d)}return m.data==="$?"?(r.flags|=128,r.child=n.child,r=hx.bind(null,n),m._reactRetry=r,null):(n=_.treeContext,ri=Rr(m.nextSibling),ii=r,Yt=!0,Ti=null,n!==null&&(hi[fi++]=ir,hi[fi++]=rr,hi[fi++]=as,ir=n.id,rr=n.overflow,as=r),r=Qu(r,d.children),r.flags|=4096,r)}function am(n,r,a){n.lanes|=r;var d=n.alternate;d!==null&&(d.lanes|=r),Ru(n.return,r,a)}function Ju(n,r,a,d,m){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:d,tail:a,tailMode:m}:(_.isBackwards=r,_.rendering=null,_.renderingStartTime=0,_.last=d,_.tail=a,_.tailMode=m)}function lm(n,r,a){var d=r.pendingProps,m=d.revealOrder,_=d.tail;if(Hn(n,r,d.children,a),d=$t.current,(d&2)!==0)d=d&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&am(n,a,r);else if(n.tag===19)am(n,a,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}d&=1}if(Vt($t,d),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(a=r.child,m=null;a!==null;)n=a.alternate,n!==null&&ml(n)===null&&(m=a),a=a.sibling;a=m,a===null?(m=r.child,r.child=null):(m=a.sibling,a.sibling=null),Ju(r,!1,m,a,_);break;case"backwards":for(a=null,m=r.child,r.child=null;m!==null;){if(n=m.alternate,n!==null&&ml(n)===null){r.child=m;break}n=m.sibling,m.sibling=a,a=m,m=n}Ju(r,!0,a,null,_);break;case"together":Ju(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function wl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function ar(n,r,a){if(n!==null&&(r.dependencies=n.dependencies),hs|=r.lanes,(a&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,a=Br(n,n.pendingProps),r.child=a,a.return=r;n.sibling!==null;)n=n.sibling,a=a.sibling=Br(n,n.pendingProps),a.return=r;a.sibling=null}return r.child}function ex(n,r,a){switch(r.tag){case 3:rm(r),js();break;case 5:Mp(r);break;case 1:Kn(r.type)&&sl(r);break;case 4:Lu(r,r.stateNode.containerInfo);break;case 10:var d=r.type._context,m=r.memoizedProps.value;Vt(dl,d._currentValue),d._currentValue=m;break;case 13:if(d=r.memoizedState,d!==null)return d.dehydrated!==null?(Vt($t,$t.current&1),r.flags|=128,null):(a&r.child.childLanes)!==0?om(n,r,a):(Vt($t,$t.current&1),n=ar(n,r,a),n!==null?n.sibling:null);Vt($t,$t.current&1);break;case 19:if(d=(a&r.childLanes)!==0,(n.flags&128)!==0){if(d)return lm(n,r,a);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Vt($t,$t.current),d)break;return null;case 22:case 23:return r.lanes=0,tm(n,r,a)}return ar(n,r,a)}var cm,ed,um,dm;cm=function(n,r){for(var a=r.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===r)break;for(;a.sibling===null;){if(a.return===null||a.return===r)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ed=function(){},um=function(n,r,a,d){var m=n.memoizedProps;if(m!==d){n=r.stateNode,us(Gi.current);var _=null;switch(a){case"input":m=$(n,m),d=$(n,d),_=[];break;case"select":m=ee({},m,{value:void 0}),d=ee({},d,{value:void 0}),_=[];break;case"textarea":m=C(n,m),d=C(n,d),_=[];break;default:typeof m.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=nl)}St(a,d);var b;a=null;for(de in m)if(!d.hasOwnProperty(de)&&m.hasOwnProperty(de)&&m[de]!=null)if(de==="style"){var F=m[de];for(b in F)F.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(o.hasOwnProperty(de)?_||(_=[]):(_=_||[]).push(de,null));for(de in d){var H=d[de];if(F=m!=null?m[de]:void 0,d.hasOwnProperty(de)&&H!==F&&(H!=null||F!=null))if(de==="style")if(F){for(b in F)!F.hasOwnProperty(b)||H&&H.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in H)H.hasOwnProperty(b)&&F[b]!==H[b]&&(a||(a={}),a[b]=H[b])}else a||(_||(_=[]),_.push(de,a)),a=H;else de==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,F=F?F.__html:void 0,H!=null&&F!==H&&(_=_||[]).push(de,H)):de==="children"?typeof H!="string"&&typeof H!="number"||(_=_||[]).push(de,""+H):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(o.hasOwnProperty(de)?(H!=null&&de==="onScroll"&&Wt("scroll",n),_||F===H||(_=[])):(_=_||[]).push(de,H))}a&&(_=_||[]).push("style",a);var de=_;(r.updateQueue=de)&&(r.flags|=4)}},dm=function(n,r,a,d){a!==d&&(r.flags|=4)};function la(n,r){if(!Yt)switch(n.tailMode){case"hidden":r=n.tail;for(var a=null;r!==null;)r.alternate!==null&&(a=r),r=r.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var d=null;a!==null;)a.alternate!==null&&(d=a),a=a.sibling;d===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}}function Ln(n){var r=n.alternate!==null&&n.alternate.child===n.child,a=0,d=0;if(r)for(var m=n.child;m!==null;)a|=m.lanes|m.childLanes,d|=m.subtreeFlags&14680064,d|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)a|=m.lanes|m.childLanes,d|=m.subtreeFlags,d|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=d,n.childLanes=a,r}function tx(n,r,a){var d=r.pendingProps;switch(Mu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ln(r),null;case 1:return Kn(r.type)&&rl(),Ln(r),null;case 3:return d=r.stateNode,$s(),Xt($n),Xt(Pn),Nu(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(cl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Ti!==null&&(dd(Ti),Ti=null))),ed(n,r),Ln(r),null;case 5:Du(r);var m=us(ia.current);if(a=r.type,n!==null&&r.stateNode!=null)um(n,r,a,d,m),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!d){if(r.stateNode===null)throw Error(t(166));return Ln(r),null}if(n=us(Gi.current),cl(r)){d=r.stateNode,a=r.type;var _=r.memoizedProps;switch(d[Vi]=r,d[Qo]=_,n=(r.mode&1)!==0,a){case"dialog":Wt("cancel",d),Wt("close",d);break;case"iframe":case"object":case"embed":Wt("load",d);break;case"video":case"audio":for(m=0;m<Zo.length;m++)Wt(Zo[m],d);break;case"source":Wt("error",d);break;case"img":case"image":case"link":Wt("error",d),Wt("load",d);break;case"details":Wt("toggle",d);break;case"input":jt(d,_),Wt("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!_.multiple},Wt("invalid",d);break;case"textarea":W(d,_),Wt("invalid",d)}St(a,_),m=null;for(var b in _)if(_.hasOwnProperty(b)){var F=_[b];b==="children"?typeof F=="string"?d.textContent!==F&&(_.suppressHydrationWarning!==!0&&tl(d.textContent,F,n),m=["children",F]):typeof F=="number"&&d.textContent!==""+F&&(_.suppressHydrationWarning!==!0&&tl(d.textContent,F,n),m=["children",""+F]):o.hasOwnProperty(b)&&F!=null&&b==="onScroll"&&Wt("scroll",d)}switch(a){case"input":mt(d),xe(d,_,!0);break;case"textarea":mt(d),ge(d);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(d.onclick=nl)}d=m,r.updateQueue=d,d!==null&&(r.flags|=4)}else{b=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=b.createElement(a,{is:d.is}):(n=b.createElement(a),a==="select"&&(b=n,d.multiple?b.multiple=!0:d.size&&(b.size=d.size))):n=b.createElementNS(n,a),n[Vi]=r,n[Qo]=d,cm(n,r,!1,!1),r.stateNode=n;e:{switch(b=ht(a,d),a){case"dialog":Wt("cancel",n),Wt("close",n),m=d;break;case"iframe":case"object":case"embed":Wt("load",n),m=d;break;case"video":case"audio":for(m=0;m<Zo.length;m++)Wt(Zo[m],n);m=d;break;case"source":Wt("error",n),m=d;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),m=d;break;case"details":Wt("toggle",n),m=d;break;case"input":jt(n,d),m=$(n,d),Wt("invalid",n);break;case"option":m=d;break;case"select":n._wrapperState={wasMultiple:!!d.multiple},m=ee({},d,{value:void 0}),Wt("invalid",n);break;case"textarea":W(n,d),m=C(n,d),Wt("invalid",n);break;default:m=d}St(a,m),F=m;for(_ in F)if(F.hasOwnProperty(_)){var H=F[_];_==="style"?ot(n,H):_==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Ne(n,H)):_==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&tt(n,H):typeof H=="number"&&tt(n,""+H):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?H!=null&&_==="onScroll"&&Wt("scroll",n):H!=null&&I(n,_,H,b))}switch(a){case"input":mt(n),xe(n,d,!1);break;case"textarea":mt(n),ge(n);break;case"option":d.value!=null&&n.setAttribute("value",""+Me(d.value));break;case"select":n.multiple=!!d.multiple,_=d.value,_!=null?D(n,!!d.multiple,_,!1):d.defaultValue!=null&&D(n,!!d.multiple,d.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=nl)}switch(a){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Ln(r),null;case 6:if(n&&r.stateNode!=null)dm(n,r,n.memoizedProps,d);else{if(typeof d!="string"&&r.stateNode===null)throw Error(t(166));if(a=us(ia.current),us(Gi.current),cl(r)){if(d=r.stateNode,a=r.memoizedProps,d[Vi]=r,(_=d.nodeValue!==a)&&(n=ii,n!==null))switch(n.tag){case 3:tl(d.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&tl(d.nodeValue,a,(n.mode&1)!==0)}_&&(r.flags|=4)}else d=(a.nodeType===9?a:a.ownerDocument).createTextNode(d),d[Vi]=r,r.stateNode=d}return Ln(r),null;case 13:if(Xt($t),d=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&ri!==null&&(r.mode&1)!==0&&(r.flags&128)===0)pp(),js(),r.flags|=98560,_=!1;else if(_=cl(r),d!==null&&d.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=r.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Vi]=r}else js(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Ln(r),_=!1}else Ti!==null&&(dd(Ti),Ti=null),_=!0;if(!_)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=a,r):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||($t.current&1)!==0?cn===0&&(cn=3):pd())),r.updateQueue!==null&&(r.flags|=4),Ln(r),null);case 4:return $s(),ed(n,r),n===null&&$o(r.stateNode.containerInfo),Ln(r),null;case 10:return bu(r.type._context),Ln(r),null;case 17:return Kn(r.type)&&rl(),Ln(r),null;case 19:if(Xt($t),_=r.memoizedState,_===null)return Ln(r),null;if(d=(r.flags&128)!==0,b=_.rendering,b===null)if(d)la(_,!1);else{if(cn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(b=ml(n),b!==null){for(r.flags|=128,la(_,!1),d=b.updateQueue,d!==null&&(r.updateQueue=d,r.flags|=4),r.subtreeFlags=0,d=a,a=r.child;a!==null;)_=a,n=d,_.flags&=14680066,b=_.alternate,b===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=b.childLanes,_.lanes=b.lanes,_.child=b.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=b.memoizedProps,_.memoizedState=b.memoizedState,_.updateQueue=b.updateQueue,_.type=b.type,n=b.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Vt($t,$t.current&1|2),r.child}n=n.sibling}_.tail!==null&&Ie()>eo&&(r.flags|=128,d=!0,la(_,!1),r.lanes=4194304)}else{if(!d)if(n=ml(b),n!==null){if(r.flags|=128,d=!0,a=n.updateQueue,a!==null&&(r.updateQueue=a,r.flags|=4),la(_,!0),_.tail===null&&_.tailMode==="hidden"&&!b.alternate&&!Yt)return Ln(r),null}else 2*Ie()-_.renderingStartTime>eo&&a!==1073741824&&(r.flags|=128,d=!0,la(_,!1),r.lanes=4194304);_.isBackwards?(b.sibling=r.child,r.child=b):(a=_.last,a!==null?a.sibling=b:r.child=b,_.last=b)}return _.tail!==null?(r=_.tail,_.rendering=r,_.tail=r.sibling,_.renderingStartTime=Ie(),r.sibling=null,a=$t.current,Vt($t,d?a&1|2:a&1),r):(Ln(r),null);case 22:case 23:return fd(),d=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(r.flags|=8192),d&&(r.mode&1)!==0?(si&1073741824)!==0&&(Ln(r),r.subtreeFlags&6&&(r.flags|=8192)):Ln(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function nx(n,r){switch(Mu(r),r.tag){case 1:return Kn(r.type)&&rl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return $s(),Xt($n),Xt(Pn),Nu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Du(r),null;case 13:if(Xt($t),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));js()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Xt($t),null;case 4:return $s(),null;case 10:return bu(r.type._context),null;case 22:case 23:return fd(),null;case 24:return null;default:return null}}var El=!1,Dn=!1,ix=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function Qs(n,r){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(d){Jt(n,r,d)}else a.current=null}function td(n,r,a){try{a()}catch(d){Jt(n,r,d)}}var hm=!1;function rx(n,r){if(fu=Wa,n=Wf(),su(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var d=a.getSelection&&a.getSelection();if(d&&d.rangeCount!==0){a=d.anchorNode;var m=d.anchorOffset,_=d.focusNode;d=d.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var b=0,F=-1,H=-1,de=0,Ce=0,Re=n,Te=null;t:for(;;){for(var Xe;Re!==a||m!==0&&Re.nodeType!==3||(F=b+m),Re!==_||d!==0&&Re.nodeType!==3||(H=b+d),Re.nodeType===3&&(b+=Re.nodeValue.length),(Xe=Re.firstChild)!==null;)Te=Re,Re=Xe;for(;;){if(Re===n)break t;if(Te===a&&++de===m&&(F=b),Te===_&&++Ce===d&&(H=b),(Xe=Re.nextSibling)!==null)break;Re=Te,Te=Re.parentNode}Re=Xe}a=F===-1||H===-1?null:{start:F,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(pu={focusedElem:n,selectionRange:a},Wa=!1,Ye=r;Ye!==null;)if(r=Ye,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Ye=n;else for(;Ye!==null;){r=Ye;try{var qe=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var $e=qe.memoizedProps,tn=qe.memoizedState,ne=r.stateNode,j=ne.getSnapshotBeforeUpdate(r.elementType===r.type?$e:Ci(r.type,$e),tn);ne.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var re=r.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Le){Jt(r,r.return,Le)}if(n=r.sibling,n!==null){n.return=r.return,Ye=n;break}Ye=r.return}return qe=hm,hm=!1,qe}function ca(n,r,a){var d=r.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var m=d=d.next;do{if((m.tag&n)===n){var _=m.destroy;m.destroy=void 0,_!==void 0&&td(r,a,_)}m=m.next}while(m!==d)}}function Tl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&n)===n){var d=a.create;a.destroy=d()}a=a.next}while(a!==r)}}function nd(n){var r=n.ref;if(r!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof r=="function"?r(n):r.current=n}}function fm(n){var r=n.alternate;r!==null&&(n.alternate=null,fm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Vi],delete r[Qo],delete r[xu],delete r[Bv],delete r[Hv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function pm(n){return n.tag===5||n.tag===3||n.tag===4}function mm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||pm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function id(n,r,a){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?a.nodeType===8?a.parentNode.insertBefore(n,r):a.insertBefore(n,r):(a.nodeType===8?(r=a.parentNode,r.insertBefore(n,a)):(r=a,r.appendChild(n)),a=a._reactRootContainer,a!=null||r.onclick!==null||(r.onclick=nl));else if(d!==4&&(n=n.child,n!==null))for(id(n,r,a),n=n.sibling;n!==null;)id(n,r,a),n=n.sibling}function rd(n,r,a){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?a.insertBefore(n,r):a.appendChild(n);else if(d!==4&&(n=n.child,n!==null))for(rd(n,r,a),n=n.sibling;n!==null;)rd(n,r,a),n=n.sibling}var Sn=null,Ai=!1;function Nr(n,r,a){for(a=a.child;a!==null;)gm(n,r,a),a=a.sibling}function gm(n,r,a){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(Ut,a)}catch{}switch(a.tag){case 5:Dn||Qs(a,r);case 6:var d=Sn,m=Ai;Sn=null,Nr(n,r,a),Sn=d,Ai=m,Sn!==null&&(Ai?(n=Sn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Sn.removeChild(a.stateNode));break;case 18:Sn!==null&&(Ai?(n=Sn,a=a.stateNode,n.nodeType===8?vu(n.parentNode,a):n.nodeType===1&&vu(n,a),Ho(n)):vu(Sn,a.stateNode));break;case 4:d=Sn,m=Ai,Sn=a.stateNode.containerInfo,Ai=!0,Nr(n,r,a),Sn=d,Ai=m;break;case 0:case 11:case 14:case 15:if(!Dn&&(d=a.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){m=d=d.next;do{var _=m,b=_.destroy;_=_.tag,b!==void 0&&((_&2)!==0||(_&4)!==0)&&td(a,r,b),m=m.next}while(m!==d)}Nr(n,r,a);break;case 1:if(!Dn&&(Qs(a,r),d=a.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=a.memoizedProps,d.state=a.memoizedState,d.componentWillUnmount()}catch(F){Jt(a,r,F)}Nr(n,r,a);break;case 21:Nr(n,r,a);break;case 22:a.mode&1?(Dn=(d=Dn)||a.memoizedState!==null,Nr(n,r,a),Dn=d):Nr(n,r,a);break;default:Nr(n,r,a)}}function vm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new ix),r.forEach(function(d){var m=fx.bind(null,n,d);a.has(d)||(a.add(d),d.then(m,m))})}}function bi(n,r){var a=r.deletions;if(a!==null)for(var d=0;d<a.length;d++){var m=a[d];try{var _=n,b=r,F=b;e:for(;F!==null;){switch(F.tag){case 5:Sn=F.stateNode,Ai=!1;break e;case 3:Sn=F.stateNode.containerInfo,Ai=!0;break e;case 4:Sn=F.stateNode.containerInfo,Ai=!0;break e}F=F.return}if(Sn===null)throw Error(t(160));gm(_,b,m),Sn=null,Ai=!1;var H=m.alternate;H!==null&&(H.return=null),m.return=null}catch(de){Jt(m,r,de)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)xm(r,n),r=r.sibling}function xm(n,r){var a=n.alternate,d=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(bi(r,n),Xi(n),d&4){try{ca(3,n,n.return),Tl(3,n)}catch($e){Jt(n,n.return,$e)}try{ca(5,n,n.return)}catch($e){Jt(n,n.return,$e)}}break;case 1:bi(r,n),Xi(n),d&512&&a!==null&&Qs(a,a.return);break;case 5:if(bi(r,n),Xi(n),d&512&&a!==null&&Qs(a,a.return),n.flags&32){var m=n.stateNode;try{tt(m,"")}catch($e){Jt(n,n.return,$e)}}if(d&4&&(m=n.stateNode,m!=null)){var _=n.memoizedProps,b=a!==null?a.memoizedProps:_,F=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{F==="input"&&_.type==="radio"&&_.name!=null&&vt(m,_),ht(F,b);var de=ht(F,_);for(b=0;b<H.length;b+=2){var Ce=H[b],Re=H[b+1];Ce==="style"?ot(m,Re):Ce==="dangerouslySetInnerHTML"?Ne(m,Re):Ce==="children"?tt(m,Re):I(m,Ce,Re,de)}switch(F){case"input":X(m,_);break;case"textarea":te(m,_);break;case"select":var Te=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!_.multiple;var Xe=_.value;Xe!=null?D(m,!!_.multiple,Xe,!1):Te!==!!_.multiple&&(_.defaultValue!=null?D(m,!!_.multiple,_.defaultValue,!0):D(m,!!_.multiple,_.multiple?[]:"",!1))}m[Qo]=_}catch($e){Jt(n,n.return,$e)}}break;case 6:if(bi(r,n),Xi(n),d&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,_=n.memoizedProps;try{m.nodeValue=_}catch($e){Jt(n,n.return,$e)}}break;case 3:if(bi(r,n),Xi(n),d&4&&a!==null&&a.memoizedState.isDehydrated)try{Ho(r.containerInfo)}catch($e){Jt(n,n.return,$e)}break;case 4:bi(r,n),Xi(n);break;case 13:bi(r,n),Xi(n),m=n.child,m.flags&8192&&(_=m.memoizedState!==null,m.stateNode.isHidden=_,!_||m.alternate!==null&&m.alternate.memoizedState!==null||(ad=Ie())),d&4&&vm(n);break;case 22:if(Ce=a!==null&&a.memoizedState!==null,n.mode&1?(Dn=(de=Dn)||Ce,bi(r,n),Dn=de):bi(r,n),Xi(n),d&8192){if(de=n.memoizedState!==null,(n.stateNode.isHidden=de)&&!Ce&&(n.mode&1)!==0)for(Ye=n,Ce=n.child;Ce!==null;){for(Re=Ye=Ce;Ye!==null;){switch(Te=Ye,Xe=Te.child,Te.tag){case 0:case 11:case 14:case 15:ca(4,Te,Te.return);break;case 1:Qs(Te,Te.return);var qe=Te.stateNode;if(typeof qe.componentWillUnmount=="function"){d=Te,a=Te.return;try{r=d,qe.props=r.memoizedProps,qe.state=r.memoizedState,qe.componentWillUnmount()}catch($e){Jt(d,a,$e)}}break;case 5:Qs(Te,Te.return);break;case 22:if(Te.memoizedState!==null){Sm(Re);continue}}Xe!==null?(Xe.return=Te,Ye=Xe):Sm(Re)}Ce=Ce.sibling}e:for(Ce=null,Re=n;;){if(Re.tag===5){if(Ce===null){Ce=Re;try{m=Re.stateNode,de?(_=m.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(F=Re.stateNode,H=Re.memoizedProps.style,b=H!=null&&H.hasOwnProperty("display")?H.display:null,F.style.display=st("display",b))}catch($e){Jt(n,n.return,$e)}}}else if(Re.tag===6){if(Ce===null)try{Re.stateNode.nodeValue=de?"":Re.memoizedProps}catch($e){Jt(n,n.return,$e)}}else if((Re.tag!==22&&Re.tag!==23||Re.memoizedState===null||Re===n)&&Re.child!==null){Re.child.return=Re,Re=Re.child;continue}if(Re===n)break e;for(;Re.sibling===null;){if(Re.return===null||Re.return===n)break e;Ce===Re&&(Ce=null),Re=Re.return}Ce===Re&&(Ce=null),Re.sibling.return=Re.return,Re=Re.sibling}}break;case 19:bi(r,n),Xi(n),d&4&&vm(n);break;case 21:break;default:bi(r,n),Xi(n)}}function Xi(n){var r=n.flags;if(r&2){try{e:{for(var a=n.return;a!==null;){if(pm(a)){var d=a;break e}a=a.return}throw Error(t(160))}switch(d.tag){case 5:var m=d.stateNode;d.flags&32&&(tt(m,""),d.flags&=-33);var _=mm(n);rd(n,_,m);break;case 3:case 4:var b=d.stateNode.containerInfo,F=mm(n);id(n,F,b);break;default:throw Error(t(161))}}catch(H){Jt(n,n.return,H)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function sx(n,r,a){Ye=n,_m(n)}function _m(n,r,a){for(var d=(n.mode&1)!==0;Ye!==null;){var m=Ye,_=m.child;if(m.tag===22&&d){var b=m.memoizedState!==null||El;if(!b){var F=m.alternate,H=F!==null&&F.memoizedState!==null||Dn;F=El;var de=Dn;if(El=b,(Dn=H)&&!de)for(Ye=m;Ye!==null;)b=Ye,H=b.child,b.tag===22&&b.memoizedState!==null?Mm(m):H!==null?(H.return=b,Ye=H):Mm(m);for(;_!==null;)Ye=_,_m(_),_=_.sibling;Ye=m,El=F,Dn=de}ym(n)}else(m.subtreeFlags&8772)!==0&&_!==null?(_.return=m,Ye=_):ym(n)}}function ym(n){for(;Ye!==null;){var r=Ye;if((r.flags&8772)!==0){var a=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Dn||Tl(5,r);break;case 1:var d=r.stateNode;if(r.flags&4&&!Dn)if(a===null)d.componentDidMount();else{var m=r.elementType===r.type?a.memoizedProps:Ci(r.type,a.memoizedProps);d.componentDidUpdate(m,a.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var _=r.updateQueue;_!==null&&Sp(r,_,d);break;case 3:var b=r.updateQueue;if(b!==null){if(a=null,r.child!==null)switch(r.child.tag){case 5:a=r.child.stateNode;break;case 1:a=r.child.stateNode}Sp(r,b,a)}break;case 5:var F=r.stateNode;if(a===null&&r.flags&4){a=F;var H=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var de=r.alternate;if(de!==null){var Ce=de.memoizedState;if(Ce!==null){var Re=Ce.dehydrated;Re!==null&&Ho(Re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Dn||r.flags&512&&nd(r)}catch(Te){Jt(r,r.return,Te)}}if(r===n){Ye=null;break}if(a=r.sibling,a!==null){a.return=r.return,Ye=a;break}Ye=r.return}}function Sm(n){for(;Ye!==null;){var r=Ye;if(r===n){Ye=null;break}var a=r.sibling;if(a!==null){a.return=r.return,Ye=a;break}Ye=r.return}}function Mm(n){for(;Ye!==null;){var r=Ye;try{switch(r.tag){case 0:case 11:case 15:var a=r.return;try{Tl(4,r)}catch(H){Jt(r,a,H)}break;case 1:var d=r.stateNode;if(typeof d.componentDidMount=="function"){var m=r.return;try{d.componentDidMount()}catch(H){Jt(r,m,H)}}var _=r.return;try{nd(r)}catch(H){Jt(r,_,H)}break;case 5:var b=r.return;try{nd(r)}catch(H){Jt(r,b,H)}}}catch(H){Jt(r,r.return,H)}if(r===n){Ye=null;break}var F=r.sibling;if(F!==null){F.return=r.return,Ye=F;break}Ye=r.return}}var ox=Math.ceil,Cl=E.ReactCurrentDispatcher,sd=E.ReactCurrentOwner,gi=E.ReactCurrentBatchConfig,Lt=0,mn=null,rn=null,Mn=0,si=0,Js=Pr(0),cn=0,ua=null,hs=0,Al=0,od=0,da=null,Jn=null,ad=0,eo=1/0,lr=null,bl=!1,ld=null,Ur=null,Rl=!1,zr=null,Pl=0,ha=0,cd=null,Il=-1,Ll=0;function Vn(){return(Lt&6)!==0?Ie():Il!==-1?Il:Il=Ie()}function Fr(n){return(n.mode&1)===0?1:(Lt&2)!==0&&Mn!==0?Mn&-Mn:Gv.transition!==null?(Ll===0&&(Ll=Bn()),Ll):(n=zt,n!==0||(n=window.event,n=n===void 0?16:Ef(n.type)),n)}function Ri(n,r,a,d){if(50<ha)throw ha=0,cd=null,Error(t(185));Zn(n,a,d),((Lt&2)===0||n!==mn)&&(n===mn&&((Lt&2)===0&&(Al|=a),cn===4&&Or(n,Mn)),ei(n,d),a===1&&Lt===0&&(r.mode&1)===0&&(eo=Ie()+500,ol&&Lr()))}function ei(n,r){var a=n.callbackNode;ui(n,r);var d=Hi(n,n===mn?Mn:0);if(d===0)a!==null&&fe(a),n.callbackNode=null,n.callbackPriority=0;else if(r=d&-d,n.callbackPriority!==r){if(a!=null&&fe(a),r===1)n.tag===0?Vv(Em.bind(null,n)):cp(Em.bind(null,n)),Fv(function(){(Lt&6)===0&&Lr()}),a=null;else{switch(gf(d)){case 1:a=Ze;break;case 4:a=ft;break;case 16:a=gt;break;case 536870912:a=bt;break;default:a=gt}a=Lm(a,wm.bind(null,n))}n.callbackPriority=r,n.callbackNode=a}}function wm(n,r){if(Il=-1,Ll=0,(Lt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(to()&&n.callbackNode!==a)return null;var d=Hi(n,n===mn?Mn:0);if(d===0)return null;if((d&30)!==0||(d&n.expiredLanes)!==0||r)r=Dl(n,d);else{r=d;var m=Lt;Lt|=2;var _=Cm();(mn!==n||Mn!==r)&&(lr=null,eo=Ie()+500,ps(n,r));do try{cx();break}catch(F){Tm(n,F)}while(!0);Au(),Cl.current=_,Lt=m,rn!==null?r=0:(mn=null,Mn=0,r=cn)}if(r!==0){if(r===2&&(m=er(n),m!==0&&(d=m,r=ud(n,m))),r===1)throw a=ua,ps(n,0),Or(n,d),ei(n,Ie()),a;if(r===6)Or(n,d);else{if(m=n.current.alternate,(d&30)===0&&!ax(m)&&(r=Dl(n,d),r===2&&(_=er(n),_!==0&&(d=_,r=ud(n,_))),r===1))throw a=ua,ps(n,0),Or(n,d),ei(n,Ie()),a;switch(n.finishedWork=m,n.finishedLanes=d,r){case 0:case 1:throw Error(t(345));case 2:ms(n,Jn,lr);break;case 3:if(Or(n,d),(d&130023424)===d&&(r=ad+500-Ie(),10<r)){if(Hi(n,0)!==0)break;if(m=n.suspendedLanes,(m&d)!==d){Vn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=gu(ms.bind(null,n,Jn,lr),r);break}ms(n,Jn,lr);break;case 4:if(Or(n,d),(d&4194240)===d)break;for(r=n.eventTimes,m=-1;0<d;){var b=31-_t(d);_=1<<b,b=r[b],b>m&&(m=b),d&=~_}if(d=m,d=Ie()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*ox(d/1960))-d,10<d){n.timeoutHandle=gu(ms.bind(null,n,Jn,lr),d);break}ms(n,Jn,lr);break;case 5:ms(n,Jn,lr);break;default:throw Error(t(329))}}}return ei(n,Ie()),n.callbackNode===a?wm.bind(null,n):null}function ud(n,r){var a=da;return n.current.memoizedState.isDehydrated&&(ps(n,r).flags|=256),n=Dl(n,r),n!==2&&(r=Jn,Jn=a,r!==null&&dd(r)),n}function dd(n){Jn===null?Jn=n:Jn.push.apply(Jn,n)}function ax(n){for(var r=n;;){if(r.flags&16384){var a=r.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var d=0;d<a.length;d++){var m=a[d],_=m.getSnapshot;m=m.value;try{if(!Ei(_(),m))return!1}catch{return!1}}}if(a=r.child,r.subtreeFlags&16384&&a!==null)a.return=r,r=a;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Or(n,r){for(r&=~od,r&=~Al,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var a=31-_t(r),d=1<<a;n[a]=-1,r&=~d}}function Em(n){if((Lt&6)!==0)throw Error(t(327));to();var r=Hi(n,0);if((r&1)===0)return ei(n,Ie()),null;var a=Dl(n,r);if(n.tag!==0&&a===2){var d=er(n);d!==0&&(r=d,a=ud(n,d))}if(a===1)throw a=ua,ps(n,0),Or(n,r),ei(n,Ie()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,ms(n,Jn,lr),ei(n,Ie()),null}function hd(n,r){var a=Lt;Lt|=1;try{return n(r)}finally{Lt=a,Lt===0&&(eo=Ie()+500,ol&&Lr())}}function fs(n){zr!==null&&zr.tag===0&&(Lt&6)===0&&to();var r=Lt;Lt|=1;var a=gi.transition,d=zt;try{if(gi.transition=null,zt=1,n)return n()}finally{zt=d,gi.transition=a,Lt=r,(Lt&6)===0&&Lr()}}function fd(){si=Js.current,Xt(Js)}function ps(n,r){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,zv(a)),rn!==null)for(a=rn.return;a!==null;){var d=a;switch(Mu(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&rl();break;case 3:$s(),Xt($n),Xt(Pn),Nu();break;case 5:Du(d);break;case 4:$s();break;case 13:Xt($t);break;case 19:Xt($t);break;case 10:bu(d.type._context);break;case 22:case 23:fd()}a=a.return}if(mn=n,rn=n=Br(n.current,null),Mn=si=r,cn=0,ua=null,od=Al=hs=0,Jn=da=null,cs!==null){for(r=0;r<cs.length;r++)if(a=cs[r],d=a.interleaved,d!==null){a.interleaved=null;var m=d.next,_=a.pending;if(_!==null){var b=_.next;_.next=m,d.next=b}a.pending=d}cs=null}return n}function Tm(n,r){do{var a=rn;try{if(Au(),gl.current=yl,vl){for(var d=Kt.memoizedState;d!==null;){var m=d.queue;m!==null&&(m.pending=null),d=d.next}vl=!1}if(ds=0,pn=ln=Kt=null,ra=!1,sa=0,sd.current=null,a===null||a.return===null){cn=1,ua=r,rn=null;break}e:{var _=n,b=a.return,F=a,H=r;if(r=Mn,F.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var de=H,Ce=F,Re=Ce.tag;if((Ce.mode&1)===0&&(Re===0||Re===11||Re===15)){var Te=Ce.alternate;Te?(Ce.updateQueue=Te.updateQueue,Ce.memoizedState=Te.memoizedState,Ce.lanes=Te.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var Xe=$p(b);if(Xe!==null){Xe.flags&=-257,Kp(Xe,b,F,_,r),Xe.mode&1&&Zp(_,de,r),r=Xe,H=de;var qe=r.updateQueue;if(qe===null){var $e=new Set;$e.add(H),r.updateQueue=$e}else qe.add(H);break e}else{if((r&1)===0){Zp(_,de,r),pd();break e}H=Error(t(426))}}else if(Yt&&F.mode&1){var tn=$p(b);if(tn!==null){(tn.flags&65536)===0&&(tn.flags|=256),Kp(tn,b,F,_,r),Tu(Ks(H,F));break e}}_=H=Ks(H,F),cn!==4&&(cn=2),da===null?da=[_]:da.push(_),_=b;do{switch(_.tag){case 3:_.flags|=65536,r&=-r,_.lanes|=r;var ne=Yp(_,H,r);yp(_,ne);break e;case 1:F=H;var j=_.type,re=_.stateNode;if((_.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(Ur===null||!Ur.has(re)))){_.flags|=65536,r&=-r,_.lanes|=r;var Le=qp(_,F,r);yp(_,Le);break e}}_=_.return}while(_!==null)}bm(a)}catch(Je){r=Je,rn===a&&a!==null&&(rn=a=a.return);continue}break}while(!0)}function Cm(){var n=Cl.current;return Cl.current=yl,n===null?yl:n}function pd(){(cn===0||cn===3||cn===2)&&(cn=4),mn===null||(hs&268435455)===0&&(Al&268435455)===0||Or(mn,Mn)}function Dl(n,r){var a=Lt;Lt|=2;var d=Cm();(mn!==n||Mn!==r)&&(lr=null,ps(n,r));do try{lx();break}catch(m){Tm(n,m)}while(!0);if(Au(),Lt=a,Cl.current=d,rn!==null)throw Error(t(261));return mn=null,Mn=0,cn}function lx(){for(;rn!==null;)Am(rn)}function cx(){for(;rn!==null&&!Q();)Am(rn)}function Am(n){var r=Im(n.alternate,n,si);n.memoizedProps=n.pendingProps,r===null?bm(n):rn=r,sd.current=null}function bm(n){var r=n;do{var a=r.alternate;if(n=r.return,(r.flags&32768)===0){if(a=tx(a,r,si),a!==null){rn=a;return}}else{if(a=nx(a,r),a!==null){a.flags&=32767,rn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{cn=6,rn=null;return}}if(r=r.sibling,r!==null){rn=r;return}rn=r=n}while(r!==null);cn===0&&(cn=5)}function ms(n,r,a){var d=zt,m=gi.transition;try{gi.transition=null,zt=1,ux(n,r,a,d)}finally{gi.transition=m,zt=d}return null}function ux(n,r,a,d){do to();while(zr!==null);if((Lt&6)!==0)throw Error(t(327));a=n.finishedWork;var m=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(Ha(n,_),n===mn&&(rn=mn=null,Mn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Rl||(Rl=!0,Lm(gt,function(){return to(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=gi.transition,gi.transition=null;var b=zt;zt=1;var F=Lt;Lt|=4,sd.current=null,rx(n,a),xm(a,n),Pv(pu),Wa=!!fu,pu=fu=null,n.current=a,sx(a),De(),Lt=F,zt=b,gi.transition=_}else n.current=a;if(Rl&&(Rl=!1,zr=n,Pl=m),_=n.pendingLanes,_===0&&(Ur=null),bn(a.stateNode),ei(n,Ie()),r!==null)for(d=n.onRecoverableError,a=0;a<r.length;a++)m=r[a],d(m.value,{componentStack:m.stack,digest:m.digest});if(bl)throw bl=!1,n=ld,ld=null,n;return(Pl&1)!==0&&n.tag!==0&&to(),_=n.pendingLanes,(_&1)!==0?n===cd?ha++:(ha=0,cd=n):ha=0,Lr(),null}function to(){if(zr!==null){var n=gf(Pl),r=gi.transition,a=zt;try{if(gi.transition=null,zt=16>n?16:n,zr===null)var d=!1;else{if(n=zr,zr=null,Pl=0,(Lt&6)!==0)throw Error(t(331));var m=Lt;for(Lt|=4,Ye=n.current;Ye!==null;){var _=Ye,b=_.child;if((Ye.flags&16)!==0){var F=_.deletions;if(F!==null){for(var H=0;H<F.length;H++){var de=F[H];for(Ye=de;Ye!==null;){var Ce=Ye;switch(Ce.tag){case 0:case 11:case 15:ca(8,Ce,_)}var Re=Ce.child;if(Re!==null)Re.return=Ce,Ye=Re;else for(;Ye!==null;){Ce=Ye;var Te=Ce.sibling,Xe=Ce.return;if(fm(Ce),Ce===de){Ye=null;break}if(Te!==null){Te.return=Xe,Ye=Te;break}Ye=Xe}}}var qe=_.alternate;if(qe!==null){var $e=qe.child;if($e!==null){qe.child=null;do{var tn=$e.sibling;$e.sibling=null,$e=tn}while($e!==null)}}Ye=_}}if((_.subtreeFlags&2064)!==0&&b!==null)b.return=_,Ye=b;else e:for(;Ye!==null;){if(_=Ye,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:ca(9,_,_.return)}var ne=_.sibling;if(ne!==null){ne.return=_.return,Ye=ne;break e}Ye=_.return}}var j=n.current;for(Ye=j;Ye!==null;){b=Ye;var re=b.child;if((b.subtreeFlags&2064)!==0&&re!==null)re.return=b,Ye=re;else e:for(b=j;Ye!==null;){if(F=Ye,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Tl(9,F)}}catch(Je){Jt(F,F.return,Je)}if(F===b){Ye=null;break e}var Le=F.sibling;if(Le!==null){Le.return=F.return,Ye=Le;break e}Ye=F.return}}if(Lt=m,Lr(),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(Ut,n)}catch{}d=!0}return d}finally{zt=a,gi.transition=r}}return!1}function Rm(n,r,a){r=Ks(a,r),r=Yp(n,r,1),n=kr(n,r,1),r=Vn(),n!==null&&(Zn(n,1,r),ei(n,r))}function Jt(n,r,a){if(n.tag===3)Rm(n,n,a);else for(;r!==null;){if(r.tag===3){Rm(r,n,a);break}else if(r.tag===1){var d=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Ur===null||!Ur.has(d))){n=Ks(a,n),n=qp(r,n,1),r=kr(r,n,1),n=Vn(),r!==null&&(Zn(r,1,n),ei(r,n));break}}r=r.return}}function dx(n,r,a){var d=n.pingCache;d!==null&&d.delete(r),r=Vn(),n.pingedLanes|=n.suspendedLanes&a,mn===n&&(Mn&a)===a&&(cn===4||cn===3&&(Mn&130023424)===Mn&&500>Ie()-ad?ps(n,0):od|=a),ei(n,r)}function Pm(n,r){r===0&&((n.mode&1)===0?r=1:(r=wi,wi<<=1,(wi&130023424)===0&&(wi=4194304)));var a=Vn();n=sr(n,r),n!==null&&(Zn(n,r,a),ei(n,a))}function hx(n){var r=n.memoizedState,a=0;r!==null&&(a=r.retryLane),Pm(n,a)}function fx(n,r){var a=0;switch(n.tag){case 13:var d=n.stateNode,m=n.memoizedState;m!==null&&(a=m.retryLane);break;case 19:d=n.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(r),Pm(n,a)}var Im;Im=function(n,r,a){if(n!==null)if(n.memoizedProps!==r.pendingProps||$n.current)Qn=!0;else{if((n.lanes&a)===0&&(r.flags&128)===0)return Qn=!1,ex(n,r,a);Qn=(n.flags&131072)!==0}else Qn=!1,Yt&&(r.flags&1048576)!==0&&up(r,ll,r.index);switch(r.lanes=0,r.tag){case 2:var d=r.type;wl(n,r),n=r.pendingProps;var m=Gs(r,Pn.current);Zs(r,a),m=Fu(null,r,d,n,m,a);var _=Ou();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Kn(d)?(_=!0,sl(r)):_=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Iu(r),m.updater=Sl,r.stateNode=m,m._reactInternals=r,Xu(r,d,n,a),r=Zu(null,r,d,!0,_,a)):(r.tag=0,Yt&&_&&Su(r),Hn(null,r,m,a),r=r.child),r;case 16:d=r.elementType;e:{switch(wl(n,r),n=r.pendingProps,m=d._init,d=m(d._payload),r.type=d,m=r.tag=mx(d),n=Ci(d,n),m){case 0:r=qu(null,r,d,n,a);break e;case 1:r=im(null,r,d,n,a);break e;case 11:r=Qp(null,r,d,n,a);break e;case 14:r=Jp(null,r,d,Ci(d.type,n),a);break e}throw Error(t(306,d,""))}return r;case 0:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Ci(d,m),qu(n,r,d,m,a);case 1:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Ci(d,m),im(n,r,d,m,a);case 3:e:{if(rm(r),n===null)throw Error(t(387));d=r.pendingProps,_=r.memoizedState,m=_.element,_p(n,r),pl(r,d,null,a);var b=r.memoizedState;if(d=b.element,_.isDehydrated)if(_={element:d,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},r.updateQueue.baseState=_,r.memoizedState=_,r.flags&256){m=Ks(Error(t(423)),r),r=sm(n,r,d,a,m);break e}else if(d!==m){m=Ks(Error(t(424)),r),r=sm(n,r,d,a,m);break e}else for(ri=Rr(r.stateNode.containerInfo.firstChild),ii=r,Yt=!0,Ti=null,a=vp(r,null,d,a),r.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(js(),d===m){r=ar(n,r,a);break e}Hn(n,r,d,a)}r=r.child}return r;case 5:return Mp(r),n===null&&Eu(r),d=r.type,m=r.pendingProps,_=n!==null?n.memoizedProps:null,b=m.children,mu(d,m)?b=null:_!==null&&mu(d,_)&&(r.flags|=32),nm(n,r),Hn(n,r,b,a),r.child;case 6:return n===null&&Eu(r),null;case 13:return om(n,r,a);case 4:return Lu(r,r.stateNode.containerInfo),d=r.pendingProps,n===null?r.child=Ys(r,null,d,a):Hn(n,r,d,a),r.child;case 11:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Ci(d,m),Qp(n,r,d,m,a);case 7:return Hn(n,r,r.pendingProps,a),r.child;case 8:return Hn(n,r,r.pendingProps.children,a),r.child;case 12:return Hn(n,r,r.pendingProps.children,a),r.child;case 10:e:{if(d=r.type._context,m=r.pendingProps,_=r.memoizedProps,b=m.value,Vt(dl,d._currentValue),d._currentValue=b,_!==null)if(Ei(_.value,b)){if(_.children===m.children&&!$n.current){r=ar(n,r,a);break e}}else for(_=r.child,_!==null&&(_.return=r);_!==null;){var F=_.dependencies;if(F!==null){b=_.child;for(var H=F.firstContext;H!==null;){if(H.context===d){if(_.tag===1){H=or(-1,a&-a),H.tag=2;var de=_.updateQueue;if(de!==null){de=de.shared;var Ce=de.pending;Ce===null?H.next=H:(H.next=Ce.next,Ce.next=H),de.pending=H}}_.lanes|=a,H=_.alternate,H!==null&&(H.lanes|=a),Ru(_.return,a,r),F.lanes|=a;break}H=H.next}}else if(_.tag===10)b=_.type===r.type?null:_.child;else if(_.tag===18){if(b=_.return,b===null)throw Error(t(341));b.lanes|=a,F=b.alternate,F!==null&&(F.lanes|=a),Ru(b,a,r),b=_.sibling}else b=_.child;if(b!==null)b.return=_;else for(b=_;b!==null;){if(b===r){b=null;break}if(_=b.sibling,_!==null){_.return=b.return,b=_;break}b=b.return}_=b}Hn(n,r,m.children,a),r=r.child}return r;case 9:return m=r.type,d=r.pendingProps.children,Zs(r,a),m=pi(m),d=d(m),r.flags|=1,Hn(n,r,d,a),r.child;case 14:return d=r.type,m=Ci(d,r.pendingProps),m=Ci(d.type,m),Jp(n,r,d,m,a);case 15:return em(n,r,r.type,r.pendingProps,a);case 17:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Ci(d,m),wl(n,r),r.tag=1,Kn(d)?(n=!0,sl(r)):n=!1,Zs(r,a),Xp(r,d,m),Xu(r,d,m,a),Zu(null,r,d,!0,n,a);case 19:return lm(n,r,a);case 22:return tm(n,r,a)}throw Error(t(156,r.tag))};function Lm(n,r){return he(n,r)}function px(n,r,a,d){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,r,a,d){return new px(n,r,a,d)}function md(n){return n=n.prototype,!(!n||!n.isReactComponent)}function mx(n){if(typeof n=="function")return md(n)?1:0;if(n!=null){if(n=n.$$typeof,n===G)return 11;if(n===ue)return 14}return 2}function Br(n,r){var a=n.alternate;return a===null?(a=vi(n.tag,r,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=r,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,r=n.dependencies,a.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function kl(n,r,a,d,m,_){var b=2;if(d=n,typeof n=="function")md(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case P:return gs(a.children,m,_,r);case N:b=8,m|=8;break;case R:return n=vi(12,a,r,m|2),n.elementType=R,n.lanes=_,n;case V:return n=vi(13,a,r,m),n.elementType=V,n.lanes=_,n;case se:return n=vi(19,a,r,m),n.elementType=se,n.lanes=_,n;case oe:return Nl(a,m,_,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:b=10;break e;case z:b=9;break e;case G:b=11;break e;case ue:b=14;break e;case ae:b=16,d=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=vi(b,a,r,m),r.elementType=n,r.type=d,r.lanes=_,r}function gs(n,r,a,d){return n=vi(7,n,d,r),n.lanes=a,n}function Nl(n,r,a,d){return n=vi(22,n,d,r),n.elementType=oe,n.lanes=a,n.stateNode={isHidden:!1},n}function gd(n,r,a){return n=vi(6,n,null,r),n.lanes=a,n}function vd(n,r,a){return r=vi(4,n.children!==null?n.children:[],n.key,r),r.lanes=a,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function gx(n,r,a,d,m){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=di(0),this.expirationTimes=di(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=di(0),this.identifierPrefix=d,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function xd(n,r,a,d,m,_,b,F,H){return n=new gx(n,r,a,F,H),r===1?(r=1,_===!0&&(r|=8)):r=0,_=vi(3,null,null,r),n.current=_,_.stateNode=n,_.memoizedState={element:d,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Iu(_),n}function vx(n,r,a){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T,key:d==null?null:""+d,children:n,containerInfo:r,implementation:a}}function Dm(n){if(!n)return Ir;n=n._reactInternals;e:{if(Bi(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Kn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Kn(a))return ap(n,a,r)}return r}function km(n,r,a,d,m,_,b,F,H){return n=xd(a,d,!0,n,m,_,b,F,H),n.context=Dm(null),a=n.current,d=Vn(),m=Fr(a),_=or(d,m),_.callback=r??null,kr(a,_,m),n.current.lanes=m,Zn(n,m,d),ei(n,d),n}function Ul(n,r,a,d){var m=r.current,_=Vn(),b=Fr(m);return a=Dm(a),r.context===null?r.context=a:r.pendingContext=a,r=or(_,b),r.payload={element:n},d=d===void 0?null:d,d!==null&&(r.callback=d),n=kr(m,r,b),n!==null&&(Ri(n,m,b,_),fl(n,m,b)),b}function zl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Nm(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<r?a:r}}function _d(n,r){Nm(n,r),(n=n.alternate)&&Nm(n,r)}function xx(){return null}var Um=typeof reportError=="function"?reportError:function(n){console.error(n)};function yd(n){this._internalRoot=n}Fl.prototype.render=yd.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Ul(n,r,null,null)},Fl.prototype.unmount=yd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;fs(function(){Ul(null,n,null,null)}),r[tr]=null}};function Fl(n){this._internalRoot=n}Fl.prototype.unstable_scheduleHydration=function(n){if(n){var r=_f();n={blockedOn:null,target:n,priority:r};for(var a=0;a<Cr.length&&r!==0&&r<Cr[a].priority;a++);Cr.splice(a,0,n),a===0&&Mf(n)}};function Sd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Ol(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function zm(){}function _x(n,r,a,d,m){if(m){if(typeof d=="function"){var _=d;d=function(){var de=zl(b);_.call(de)}}var b=km(r,d,n,0,null,!1,!1,"",zm);return n._reactRootContainer=b,n[tr]=b.current,$o(n.nodeType===8?n.parentNode:n),fs(),b}for(;m=n.lastChild;)n.removeChild(m);if(typeof d=="function"){var F=d;d=function(){var de=zl(H);F.call(de)}}var H=xd(n,0,!1,null,null,!1,!1,"",zm);return n._reactRootContainer=H,n[tr]=H.current,$o(n.nodeType===8?n.parentNode:n),fs(function(){Ul(r,H,a,d)}),H}function Bl(n,r,a,d,m){var _=a._reactRootContainer;if(_){var b=_;if(typeof m=="function"){var F=m;m=function(){var H=zl(b);F.call(H)}}Ul(r,b,n,m)}else b=_x(a,r,n,m,d);return zl(b)}vf=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var a=an(r.pendingLanes);a!==0&&(Xc(r,a|1),ei(r,Ie()),(Lt&6)===0&&(eo=Ie()+500,Lr()))}break;case 13:fs(function(){var d=sr(n,1);if(d!==null){var m=Vn();Ri(d,n,1,m)}}),_d(n,1)}},jc=function(n){if(n.tag===13){var r=sr(n,134217728);if(r!==null){var a=Vn();Ri(r,n,134217728,a)}_d(n,134217728)}},xf=function(n){if(n.tag===13){var r=Fr(n),a=sr(n,r);if(a!==null){var d=Vn();Ri(a,n,r,d)}_d(n,r)}},_f=function(){return zt},yf=function(n,r){var a=zt;try{return zt=n,r()}finally{zt=a}},Fe=function(n,r,a){switch(r){case"input":if(X(n,a),r=a.name,a.type==="radio"&&r!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<a.length;r++){var d=a[r];if(d!==n&&d.form===n.form){var m=il(d);if(!m)throw Error(t(90));ut(d),X(d,m)}}}break;case"textarea":te(n,a);break;case"select":r=a.value,r!=null&&D(n,!!a.multiple,r,!1)}},Gt=hd,on=fs;var yx={usingClientEntryPoint:!1,Events:[Jo,Hs,il,Ge,xt,hd]},fa={findFiberByHostInstance:ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Sx={bundleType:fa.bundleType,version:fa.version,rendererPackageName:fa.rendererPackageName,rendererConfig:fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:E.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=k(n),n===null?null:n.stateNode},findFiberByHostInstance:fa.findFiberByHostInstance||xx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{Ut=Hl.inject(Sx),Ct=Hl}catch{}}return ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yx,ti.createPortal=function(n,r){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Sd(r))throw Error(t(200));return vx(n,r,null,a)},ti.createRoot=function(n,r){if(!Sd(n))throw Error(t(299));var a=!1,d="",m=Um;return r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(d=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=xd(n,1,!1,null,null,a,!1,d,m),n[tr]=r.current,$o(n.nodeType===8?n.parentNode:n),new yd(r)},ti.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=k(r),n=n===null?null:n.stateNode,n},ti.flushSync=function(n){return fs(n)},ti.hydrate=function(n,r,a){if(!Ol(r))throw Error(t(200));return Bl(null,n,r,!0,a)},ti.hydrateRoot=function(n,r,a){if(!Sd(n))throw Error(t(405));var d=a!=null&&a.hydratedSources||null,m=!1,_="",b=Um;if(a!=null&&(a.unstable_strictMode===!0&&(m=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),r=km(r,null,n,1,a??null,m,!1,_,b),n[tr]=r.current,$o(n),d)for(n=0;n<d.length;n++)a=d[n],m=a._getVersion,m=m(a._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[a,m]:r.mutableSourceEagerHydrationData.push(a,m);return new Fl(r)},ti.render=function(n,r,a){if(!Ol(r))throw Error(t(200));return Bl(null,n,r,!1,a)},ti.unmountComponentAtNode=function(n){if(!Ol(n))throw Error(t(40));return n._reactRootContainer?(fs(function(){Bl(null,null,n,!1,function(){n._reactRootContainer=null,n[tr]=null})}),!0):!1},ti.unstable_batchedUpdates=hd,ti.unstable_renderSubtreeIntoContainer=function(n,r,a,d){if(!Ol(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Bl(n,r,a,!1,d)},ti.version="18.3.1-next-f1338f8080-20240426",ti}var Xm;function Ix(){if(Xm)return Ed.exports;Xm=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),Ed.exports=Px(),Ed.exports}var jm;function Lx(){if(jm)return Vl;jm=1;var i=Ix();return Vl.createRoot=i.createRoot,Vl.hydrateRoot=i.hydrateRoot,Vl}var Dx=Lx();class kx{constructor(){Oe(this,"ctx",null);Oe(this,"masterGain",null);Oe(this,"engineOsc",null);Oe(this,"engineGain",null);Oe(this,"sirenOsc",null);Oe(this,"sirenGain",null);Oe(this,"volume",.7);Oe(this,"sirenPhase",0)}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.volume*.65,this.masterGain.connect(this.ctx.destination),this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=55;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=220,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(t),t.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=620,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start()}catch{}}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.volume*.65,this.ctx.currentTime,.04)}updateContinuous(e,t,s,o,l){if(!this.ctx||!this.engineGain||!this.engineOsc||!this.sirenGain||!this.sirenOsc)return;const c=this.ctx.currentTime;if(l){this.engineGain.gain.setTargetAtTime(0,c,.05),this.sirenGain.gain.setTargetAtTime(0,c,.05);return}if(e){const u=48+Math.min(t,36)*3.1;this.engineOsc.frequency.setTargetAtTime(u,c,.06),this.engineGain.gain.setTargetAtTime(.08+Math.min(t/35,1)*.09,c,.06)}else this.engineGain.gain.setTargetAtTime(0,c,.08);if(s>.05){this.sirenPhase+=o*2.2;const u=610+Math.sin(this.sirenPhase)*240;this.sirenOsc.frequency.setTargetAtTime(u,c,.05),this.sirenGain.gain.setTargetAtTime(Math.min(.09,s*.085),c,.08)}else this.sirenGain.gain.setTargetAtTime(0,c,.08)}playEvents(e){if(!(!this.ctx||!this.masterGain))for(const t of e)switch(t.type){case"gunshot":this.playGunshot(t.byPlayer?.35:.16);break;case"punch":this.playThud(t.hit?.32:.12,t.hit?140:210);break;case"crash":this.playCrash(t.intensity);break;case"ped_hit":this.playThud(.28,110);break;case"horn":this.playTone(340,.24,"square",.16,420);break;case"door":this.playThud(.22,160);break;case"step":this.playThud(t.sprint?.08:.04,t.sprint?190:140);break;case"jump":this.playTone(180,.14,"sine",.1,310);break;case"pickup":this.playChime([660,880,1175],.08);break;case"checkpoint":this.playChime([523,784],.07);break;case"respray":this.playNoiseBurst(.55,1800,.22),setTimeout(()=>this.playChime([523,659,784,1046],.07),320);break;case"alarm":this.playChime([920,680,920,680],.09);break;case"mission_start":this.playChime([261,329,392,523],.1);break;case"mission_passed":this.playChime([392,523,659,784,1046],.13);break;case"mission_failed":this.playChime([311,277,233],.18);break;case"wasted":this.playTone(160,1.35,"sawtooth",.28,48);break;case"busted":this.playChime([587,440,293],.22);break}}playGunshot(e){this.playNoiseBurst(.11,1400,e),this.playTone(130,.1,"triangle",e*.8,42)}playCrash(e){const t=.14+e*.26;this.playNoiseBurst(.24,700,t),this.playThud(t,90)}playThud(e,t){this.playTone(t,.11,"sine",e,48)}playTone(e,t,s,o,l){if(!this.ctx||!this.masterGain)return;const c=this.ctx.currentTime,u=this.ctx.createOscillator(),h=this.ctx.createGain();u.type=s,u.frequency.setValueAtTime(e,c),l!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(20,l),c+t),h.gain.setValueAtTime(o,c),h.gain.exponentialRampToValueAtTime(.001,c+t),u.connect(h),h.connect(this.masterGain),u.start(c),u.stop(c+t+.02)}playNoiseBurst(e,t,s){if(!this.ctx||!this.masterGain)return;const o=this.ctx.currentTime,l=Math.floor(this.ctx.sampleRate*e),c=this.ctx.createBuffer(1,l,this.ctx.sampleRate),u=c.getChannelData(0);for(let p=0;p<l;p++)u[p]=Math.random()*2-1;const h=this.ctx.createBufferSource();h.buffer=c;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=t;const v=this.ctx.createGain();v.gain.setValueAtTime(s,o),v.gain.exponentialRampToValueAtTime(.001,o+e),h.connect(f),f.connect(v),v.connect(this.masterGain),h.start(o)}playChime(e,t){!this.ctx||!this.masterGain||e.forEach((s,o)=>{setTimeout(()=>{this.playTone(s,t*2.2,"triangle",.16)},o*t*1e3)})}dispose(){var e,t,s;try{(e=this.engineOsc)==null||e.stop(),(t=this.sirenOsc)==null||t.stop(),(s=this.ctx)==null||s.close()}catch{}this.ctx=null}}const Ae={title:"Rogue State",cityName:"Palmera City",playerName:"Nico Reyes",words:{missionPassed:"MISSION PASSED",missionFailed:"MISSION FAILED",wasted:"WASTED",busted:"BUSTED",loseCops:"Lose the cops.",pressEnterVehicle:"Press F to enter a vehicle.",respray:"Respray",menuTabs:["MAP","BRIEF","STATS","SETTINGS"],reward:"Reward",time:"Time",checkpoint:"CHECKPOINT"},colors:{sand:"#ead6a6",sea:"#2f9fc2",laneYellow:"#f2c230",crosswalk:"#ece9df",sidewalk:"#cfc8bb",grass:"#6ca156",grassHill:"#789e5a",grassHillFar:"#6b8f64",parkPath:"#d7cdb8",waterFountain:"#55c6e0",buildingSand:"#e3c99b",buildingPeach:"#e8b392",buildingTerracotta:"#c97859",buildingTeal:"#6ba8a9",buildingCream:"#ede4cf",buildingPink:"#e6a5b2",buildingGlassBlue:"#5f8fb5",buildingGlassDark:"#3f6280",buildingConcrete:"#b8bcc2",warehouseGrey:"#8b9096",hudHealth:"#72cc72",hudArmour:"#5aa9e6",hudGold:"#f0c850",hudRed:"#c8262e",hudGreen:"#5ec96f",hudBlue:"#5aa9e6",hudPurple:"#b26ef0",hudRadarBg:"#1b1f26",hudRadarRoad:"#6c737d",hudRadarWater:"#2c6f91",hudRadarPark:"#3d6e43"},skyPalette:{day:{top:"#3f8fd8",horizon:"#c9e4f5",fog:"#c9e2f2",sunColor:"#fff5dd",sunIntensity:2.35,hemiSky:"#a8d4f7",hemiGround:"#b59d78",hemiIntensity:1.05,ambient:.25,nightFactor:0},golden:{top:"#3b7dc4",horizon:"#f7c589",fog:"#f0c597",sunColor:"#ffd28e",sunIntensity:2.5,hemiSky:"#9abfe8",hemiGround:"#a87d56",hemiIntensity:.92,ambient:.24,nightFactor:.08},sunset:{top:"#2e4a8a",horizon:"#f07c56",fog:"#d98468",sunColor:"#ff965a",sunIntensity:1.9,hemiSky:"#7d7fb5",hemiGround:"#754e41",hemiIntensity:.68,ambient:.22,nightFactor:.32},dusk:{top:"#18254d",horizon:"#7a516c",fog:"#493c5e",sunColor:"#b078a8",sunIntensity:.7,hemiSky:"#44507a",hemiGround:"#322d36",hemiIntensity:.5,ambient:.2,nightFactor:.72},night:{top:"#0a1026",horizon:"#1e2b4d",fog:"#192440",sunColor:"#8aa4d6",sunIntensity:.5,hemiSky:"#2e3f6e",hemiGround:"#1a1f29",hemiIntensity:.48,ambient:.22,nightFactor:1}},economy:{startMoney:1200,hospitalBill:300,bailCostBase:250},gameplay:{fixedDt:1/60,startHour:16.5,helpBoxDuration:9,maxWantedStars:5,evadeTimeBase:14,evadeFlashLead:6,healthMax:100,healthRegenCap:50,armourMax:100}},yn=8,En=70,ts=14,bc=En+ts,nn=.18,et=(yn*En+(yn+1)*ts)/2,wn=3.5,ct=Array.from({length:yn+1},(i,e)=>-et+ts/2+e*bc),rt=Array.from({length:yn},(i,e)=>-et+ts+En/2+e*bc),xo={vista_hills:"Vista Hills",downtown:"Downtown",mercado:"Mercado",palm_beach:"Palm Beach",harbor:"Harbor"},Nx=["Ridgeview Rd","Hillside Ave","Cypress Blvd","Grand Ave","Palmera Pkwy","Sunset Blvd","Marina Way","Ocean Ave","Boardwalk Dr"],Ux=["Harbor Quay","Dockside St","Westgate Ave","Central Ave","Parkside Blvd","Mercado St","Citrus Ave","Sunrise Dr","Eastcliff Rd"],zx=[["vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills"],["vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","vista_hills","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","downtown","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","downtown","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","mercado","mercado","mercado"],["harbor","harbor","downtown","downtown","downtown","mercado","mercado","mercado"],["harbor","harbor","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach"],["palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach","palm_beach"]],Nc=[{id:"park",bx:3,bz:4,name:"Palmera Park",shortSign:"PALMERA PARK",spawnPos:{x:rt[3]+18,z:rt[4]+32},zoneCenter:{x:rt[3],z:rt[4]},zoneRadius:12},{id:"hospital",bx:4,bz:4,name:"Palmera General",shortSign:"PALMERA GENERAL",blipLetter:"H",blipColor:"#5ec96f",spawnPos:{x:rt[4],z:rt[4]+33},zoneCenter:{x:rt[4],z:rt[4]+22},zoneRadius:8},{id:"police",bx:2,bz:3,name:"PCPD Station",shortSign:"PCPD",blipLetter:"P",blipColor:"#5aa9e6",spawnPos:{x:rt[2],z:rt[3]+33},zoneCenter:{x:rt[2],z:rt[3]+22},zoneRadius:8},{id:"rico_garage",bx:5,bz:4,name:"Rico's Garage",shortSign:"RICO'S GARAGE",spawnPos:{x:rt[5],z:rt[4]+30},zoneCenter:{x:rt[5],z:rt[4]+18},zoneRadius:8.5},{id:"respray",bx:5,bz:2,name:"Respray",shortSign:"RESPRAY",blipLetter:"S",blipColor:"#f0c850",spawnPos:{x:rt[5],z:rt[2]+31},zoneCenter:{x:rt[5],z:rt[2]+18},zoneRadius:8},{id:"gas_station",bx:3,bz:6,name:"Palmera Fuel",shortSign:"FUEL STOP",spawnPos:{x:rt[3],z:rt[6]+29},zoneCenter:{x:rt[3],z:rt[6]+14},zoneRadius:8}];function yi(i){return Nc.find(e=>e.id===i)}function Uc(i,e){return Nc.find(t=>t.bx===i&&t.bz===e)}function $h(i,e){return e<0?"vista_hills":e>=yn?"palm_beach":i<0?"harbor":i>=yn?"mercado":zx[e][i]}function Fx(i,e){if(e>et)return"palm_beach";if(i<-et)return"harbor";const t=Math.floor((i+et)/bc),s=Math.floor((e+et)/bc);return $h(t,s)}function Ox(i,e){return xo[Fx(i,e)]}function Bx(i,e){let t=0,s=1/0;for(let c=0;c<ct.length;c++){const u=Math.abs(e-ct[c]);u<s&&(s=u,t=c)}let o=0,l=1/0;for(let c=0;c<ct.length;c++){const u=Math.abs(i-ct[c]);u<l&&(l=u,o=c)}return s<=l?Nx[t]:Ux[o]}function ba(i,e){const t=rt[i],s=rt[e],o=En/2;return{cx:t,cz:s,minX:t-o,maxX:t+o,minZ:s-o,maxZ:s+o}}function Hx(i,e,t=0){if(i<-et-t||i>et+t||e<-et-t||e>et+t)return!1;for(let s=0;s<ct.length;s++)if(Math.abs(i-ct[s])<=ts/2+t||Math.abs(e-ct[s])<=ts/2+t)return!0;return!1}function Vx(i,e){return e>et+66||i<-et-16}const ma={x:rt[3]+22,z:rt[4]+33,yaw:Math.PI*1.18},ki={minX:-et-13,maxX:et+45,minZ:-et-45,maxZ:et+62},pr={minX:-et+1,maxX:et-1,minZ:-et+1,maxZ:et-1},Ft={seaStartZ:et+66,beachStartZ:et,harborEdgeX:-et-14},Ad={x:rt[2]+6,z:rt[1]+29},bd={x:rt[4]+18,z:ct[7]+wn},Gx=[{x:ct[5],z:ct[7]},{x:ct[5],z:ct[6]},{x:ct[5],z:ct[4]},{x:ct[4],z:ct[3]},{x:ct[4],z:ct[2]},{x:ct[3],z:ct[2]},{x:ct[2],z:ct[3]},{x:ct[3],z:ct[4]},{x:ct[3],z:ct[5]}],Wx=95,Rd={x:rt[0]+6,z:rt[4]+18},Kr=[{id:"hot_wheels",title:"Hot Wheels",giver:"Rico",giverLetter:"R",reward:2500,description:"Steal the yellow Corvo Stallion parked in Vista Hills. Shake the cops or hit the Respray, then bring it to Rico's Garage.",markerPos:{x:rt[5],z:rt[4]+31},markerColor:"#f0c850"},{id:"rush_hour",title:"Rush Hour",giver:"Dee",giverLetter:"D",reward:1800,description:"Take the Lumen Coupe on Ocean Ave and hit all 9 checkpoints across Downtown before the 95 s timer expires.",markerPos:{x:rt[4],z:rt[6]+32},markerColor:"#f0c850"},{id:"debt_collector",title:"Debt Collector",giver:"Vince",giverLetter:"V",reward:1200,description:"Track down Marco in the Harbor, knock him down, grab the green cash bag, and bring it back to Vince.",markerPos:{x:rt[2]-28,z:rt[5]},markerColor:"#f0c850"}];function Zi(i){return Kr.find(e=>e.id===i)}const Gl={shirtColor:"#2c789c",pantsColor:"#363b47",skinColor:"#d9a684",hairColor:"#261e1a"},_o={rico:{name:"Rico",letter:"R",shirtColor:"#d97a2e",pantsColor:"#30363f",skinColor:"#c98e68",hairColor:"#1f1814"},dee:{name:"Dee",letter:"D",shirtColor:"#48a6b5",pantsColor:"#f0ece1",skinColor:"#9e6d4d",hairColor:"#1c1512"},vince:{name:"Vince",letter:"V",shirtColor:"#8f3943",pantsColor:"#2d2d34",skinColor:"#d6a483",hairColor:"#3b332d"},marco:{name:"Marco",letter:"M",shirtColor:"#c92e36",pantsColor:"#2b2e36",skinColor:"#bf8560",hairColor:"#1a1513"}},Wl={shirts:["#e05a47","#f0b840","#48a68f","#5c8fd6","#e896b0","#f2ede4","#7a63c4","#d97d48","#424a57","#68b058"],pants:["#343b47","#4f5d75","#6e5f4f","#2c3036","#d8d0c0","#3d5870"],skins:["#ebcbb0","#d8a682","#bd8660","#946243","#6e452d"],hairs:["#1e1815","#423023","#7d5634","#c9a35f","#595b60","#2b211c"]},zn={corvo_stallion:{id:"corvo_stallion",name:"Corvo Stallion",category:"Muscle",length:4.7,width:2,height:1.38,wheelRadius:.38,maxSpeed:31,accel:17.5,brake:24,reverseSpeed:11,turnRate:2.55,driftGrip:.58,mass:1.35,hp:160,colors:["#f2c230","#d13a2e","#2d76c4","#2c3038","#e86f2c","#f2efe9"],isSports:!0},lumen_coupe:{id:"lumen_coupe",name:"Lumen Coupe",category:"Sports",length:4.5,width:1.98,height:1.28,wheelRadius:.36,maxSpeed:35,accel:19.5,brake:26,reverseSpeed:12,turnRate:2.8,driftGrip:.65,mass:1.15,hp:135,colors:["#2b9ed9","#e64242","#f2a429","#3ec48f","#f4f4f6","#7b5fd9"],isSports:!0},imperio_sentra:{id:"imperio_sentra",name:"Imperio Sentra",category:"Sedan",length:4.6,width:1.92,height:1.46,wheelRadius:.35,maxSpeed:24,accel:12.5,brake:20,reverseSpeed:9,turnRate:2.35,driftGrip:.72,mass:1.25,hp:130,colors:["#cfd5dc","#5f768c","#9e4440","#5a8f7b","#d9c7a3","#3d454f","#f0ece4"]},imperio_cab:{id:"imperio_cab",name:"Imperio Cab",category:"Taxi",length:4.65,width:1.92,height:1.5,wheelRadius:.35,maxSpeed:25,accel:13.5,brake:21,reverseSpeed:9.5,turnRate:2.4,driftGrip:.7,mass:1.3,hp:140,colors:["#f0be2e"],isTaxi:!0},kessler_bruiser:{id:"kessler_bruiser",name:"Kessler Bruiser",category:"Van",length:5.1,width:2.1,height:2.05,wheelRadius:.4,maxSpeed:20,accel:9.5,brake:17,reverseSpeed:8,turnRate:1.95,driftGrip:.76,mass:1.85,hp:200,colors:["#eceae3","#526f8f","#6b757d","#c76846","#4a6b55"],isVan:!0},ridgeback_hauler:{id:"ridgeback_hauler",name:"Ridgeback Hauler",category:"Pickup",length:5.2,width:2.08,height:1.85,wheelRadius:.43,maxSpeed:23,accel:11.8,brake:18.5,reverseSpeed:9,turnRate:2.1,driftGrip:.68,mass:1.75,hp:185,colors:["#b54337","#3f6e8c","#d9a441","#4d6654","#e0dcd5","#42474f"],isPickup:!0},sentry_cruiser:{id:"sentry_cruiser",name:"Sentry Cruiser",category:"Emergency",length:4.8,width:2,height:1.52,wheelRadius:.37,maxSpeed:29,accel:16.5,brake:24,reverseSpeed:11,turnRate:2.55,driftGrip:.66,mass:1.55,hp:190,colors:["#1e2530"],isPolice:!0}},Xx=["imperio_sentra","imperio_sentra","imperio_cab","corvo_stallion","lumen_coupe","kessler_bruiser","ridgeback_hauler"],Ym=["#2b9ed9","#d13a2e","#3ec48f","#e86f2c","#7b5fd9","#f2efe9","#2d76c4","#c94d8f","#f2c230","#2c3038"];function it(i,e,t){return i<e?e:i>t?t:i}function Bt(i,e,t){return i+(e-i)*t}function Ra(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function $r(i,e,t){return i+Ra(e-i)*t}function qt(i,e,t,s){return Math.hypot(t-i,s-e)}function zc(i){let e=i>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function un(i,e){return e[Math.floor(i()*e.length)%e.length]}function qm(i){const e=i.replace("#",""),t=parseInt(e,16);return[t>>16&255,t>>8&255,t&255]}function jx(i,e,t){const s=o=>it(Math.round(o),0,255).toString(16).padStart(2,"0");return`#${s(i)}${s(e)}${s(t)}`}function no(i,e,t){const[s,o,l]=qm(i),[c,u,h]=qm(e);return jx(Bt(s,c,t),Bt(o,u,t),Bt(l,h,t))}function wo(i){return`${i<0?"-":""}$${Math.abs(Math.round(i)).toLocaleString("en-US")}`}function Yx(i){const e=(i%24+24)%24,t=Math.floor(e),s=Math.floor((e-t)*60);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Kh(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/60),s=e%60;return`${t}:${String(s).padStart(2,"0")}`}function qx(i,e,t,s,o,l){const c=o-t,u=l-s,h=c*c+u*u;let f=0;h>1e-8&&(f=it(((i-t)*c+(e-s)*u)/h,0,1));const v=t+c*f,p=s+u*f,g=i-v,S=e-p;return{distSq:g*g+S*S,cx:v,cz:p,t:f}}function Qh(i,e,t,s,o,l,c){const u=it(i,s,o),h=it(e,l,c),f=i-u,v=e-h,p=f*f+v*v;if(p>=t*t)return{hit:!1,dx:0,dz:0};if(p>1e-6){const y=Math.sqrt(p),L=t-y;return{hit:!0,dx:f/y*L,dz:v/y*L}}const g=i-s,S=o-i,M=e-l,w=c-e,x=Math.min(g,S,M,w);return x===g?{hit:!0,dx:-(g+t),dz:0}:x===S?{hit:!0,dx:S+t,dz:0}:x===M?{hit:!0,dx:0,dz:-(M+t)}:{hit:!0,dx:0,dz:w+t}}function Xl(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=(t^t>>>13)>>>0,t=Math.imul(t,1274126177)>>>0,((t^t>>>16)>>>0)/4294967296}function Pi(i,e,t){const s=it((t-i)/(e-i||1e-6),0,1);return s*s*(3-2*s)}function Ni(i,e){const t=Math.floor(i),s=Math.floor(e),o=i-t,l=e-s,c=o*o*(3-2*o),u=l*l*(3-2*l),h=Xl(t,s),f=Xl(t+1,s),v=Xl(t,s+1),p=Xl(t+1,s+1);return(h+(f-h)*c+(v-h)*u+(h-f-v+p)*c*u)*2-1}function Qr(i,e,t=4,s=2.02,o=.5){let l=0,c=.5,u=1,h=0;for(let f=0;f<t;f++)l+=Ni(i*u,e*u)*c,h+=c,u*=s,c*=o;return h>0?l/h:0}function Zx(i,e,t=4){let s=0,o=.5,l=1,c=0;for(let u=0;u<t;u++){const h=1-Math.abs(Ni(i*l,e*l));s+=h*h*o,c+=o,l*=2.1,o*=.48}return c>0?s/c:0}function ga(i,e,t,s=0){const o=Ni(i*1.7+s*3.1,t*1.7+e*1.3-s*1.9),l=Ni(e*2.3-s*2.7,i*2.1-t*1.9+s);return o*.65+l*.35}function $x(i,e,t){const s=Math.sin(i*.032+e*.045+t*1.35)*.24,o=Math.sin(i*.058-e*.038+t*1.05)*.14,l=Qr(i*.045+t*.22,e*.045-t*.17,2)*.34;return s+o+l}function Jh(i,e){if(e>Ft.beachStartZ&&i>=Ft.harborEdgeX)return"sand";if(e<-et||i>et)return"grass";const t=yi("park"),s=Math.abs(i-t.zoneCenter.x),o=Math.abs(e-t.zoneCenter.z);return s<31&&o<31&&s>3.2&&o>3.2&&Math.hypot(s,o)>8.2?"park":"road"}function An(i,e){let t=0;if(e>Ft.beachStartZ&&i>=Ft.harborEdgeX-4){const f=e-Ft.beachStartZ,v=Pi(0,12,f),p=Pi(Ft.seaStartZ-14,Ft.seaStartZ+18,e),g=Qr(i*.028+11.4,e*.036-5.2,3),S=Ni(i*.11,e*.16)*.18,M=v*(1.15+g*1.15+S),w=Pi(Ft.harborEdgeX-4,Ft.harborEdgeX+14,i);return M*w*(1-p)-p*1.9-.02}const s=yi("park"),o=Math.abs(i-s.zoneCenter.x),l=Math.abs(e-s.zoneCenter.z);if(o<31&&l<31){const f=Pi(31,24,o)*Pi(31,24,l),v=Pi(3,7.5,o),p=Pi(3,7.5,l),g=Pi(7.2,12.5,Math.hypot(o,l)),S=f*v*p*g,M=S>.001?Qr(i*.075+2.3,e*.075-4.1,3):0;return nn+S*Math.max(0,.42+M*.65)}const c=Math.max(0,-et-e),u=Math.max(0,i-et),h=Math.hypot(c,u);if(h>0){const f=Pi(0,42,h),v=Pi(46,210,h),p=Qr(i*.016-3.7,e*.016+8.2,3),g=Zx(i*.0085+1.9,e*.0085-2.4,4),S=Ni(i*.065,e*.065)*.35;if(t=f*(1.8+p*2.2+S)+v*(18+g*78),i<Ft.harborEdgeX+20){const M=Pi(Ft.harborEdgeX-8,Ft.harborEdgeX+20,i);t*=M}return t-.04}return 0}function Pd(i,e,t){return t==="sand"?Ni(i*.42,e*.42)*.075+Ni(i*1.1,e*1.1)*.025:t==="grass"||t==="park"?Ni(i*.35,e*.35)*.06+Ni(i*.95,e*.95)*.02:Ni(i*.55,e*.55)*.012}function ag(i,e){const t=i%8,s=Math.floor(i/8),o=rt[t],l=rt[s],c=32.8;switch(e&3){case 0:return{x:o-c,z:l-c};case 1:return{x:o+c,z:l-c};case 2:return{x:o+c,z:l+c};default:return{x:o-c,z:l+c}}}function Kx(i,e,t,s){if(i.hitFlash>0&&(i.hitFlash=Math.max(0,i.hitFlash-t*4)),i.shootCooldown>0&&(i.shootCooldown-=t),i.punchCooldown>0&&(i.punchCooldown-=t),i.role==="giver"){i.pose="idle",qt(i.x,i.z,e.x,e.z)<10&&(i.yaw=$r(i.yaw,Math.atan2(e.x-i.x,e.z-i.z),t*4));return}if(i.pose==="knocked"){i.knockedTimer-=t,i.vx*=Math.max(0,1-t*6),i.vz*=Math.max(0,1-t*6),i.x+=i.vx*t,i.z+=i.vz*t,i.y=An(i.x,i.z),i.knockedTimer<=0&&i.alive&&(i.role==="cop"?i.pose="idle":(i.pose="flee",i.fleeTimer=8,i.fleeFromX=e.x,i.fleeFromZ=e.z));return}if(i.role==="marco"){if(!i.alive){i.pose="knocked";return}if(qt(i.x,i.z,e.x,e.z)<26&&(i.fleeTimer=Math.max(i.fleeTimer,10),i.fleeFromX=e.x,i.fleeFromZ=e.z),i.fleeTimer>0){i.fleeTimer-=t;const f=i.x-i.fleeFromX,v=i.z-i.fleeFromZ,p=Math.hypot(f,v)||1,g=6.2;i.vx=f/p*g,i.vz=v/p*g,i.yaw=$r(i.yaw,Math.atan2(i.vx,i.vz),t*8),i.pose="flee",i.walkPhase+=t*11}else i.vx=0,i.vz=0,i.pose="idle";yc(i,t,s);return}if(i.role==="cop")return;if(i.fleeTimer>0){i.fleeTimer-=t;const h=i.x-i.fleeFromX,f=i.z-i.fleeFromZ,v=Math.hypot(h,f)||1,p=5.4;i.vx=h/v*p,i.vz=f/v*p,i.yaw=$r(i.yaw,Math.atan2(i.vx,i.vz),t*8),i.pose="flee",i.walkPhase+=t*10,yc(i,t,s);return}const o=ag(i.loopBlockIndex,i.loopCorner),l=o.x-i.x,c=o.z-i.z,u=Math.hypot(l,c);u<1.8?i.loopCorner=(i.loopCorner+i.loopDir+4)%4:(i.vx=l/u*i.speed,i.vz=c/u*i.speed,i.yaw=$r(i.yaw,Math.atan2(i.vx,i.vz),t*6)),i.pose="walk",i.walkPhase+=t*(i.speed*2.4),yc(i,t,s)}function yc(i,e,t){i.x+=i.vx*e,i.z+=i.vz*e;const s=.45;for(let o=0;o<t.length;o++){const l=t[o];if(Math.abs(i.x-(l.minX+l.maxX)*.5)>(l.maxX-l.minX)*.5+1.5||Math.abs(i.z-(l.minZ+l.maxZ)*.5)>(l.maxZ-l.minZ)*.5+1.5)continue;const c=Qh(i.x,i.z,s,l.minX,l.maxX,l.minZ,l.maxZ);c.hit&&(i.x+=c.dx,i.z+=c.dz)}i.x=it(i.x,ki.minX+1.5,ki.maxX-1.5),i.z=it(i.z,ki.minZ+1.5,ki.maxZ-1.5),i.y=An(i.x,i.z)}function ah(i,e,t,s,o=6.5){const l=s*s;for(let c=0;c<i.length;c++){const u=i[c];if(u.role!=="civilian"||u.pose==="knocked")continue;const h=u.x-e,f=u.z-t;h*h+f*f<l&&(u.fleeTimer=Math.max(u.fleeTimer,o),u.fleeFromX=e,u.fleeFromZ=t)}}function lh(i,e,t,s,o){if(i.role==="giver")return!1;const l=i.pose!=="knocked";i.hp-=o,i.hitFlash=.8;const c=i.x-e,u=i.z-t,h=Math.hypot(c,u)||1;return i.vx=c/h*s,i.vz=u/h*s,i.hp<=0?(i.pose="knocked",i.knockedTimer=i.role==="marco"?999:4.2,(i.role==="marco"||i.role==="cop")&&(i.alive=!1),l):(i.pose="knocked",i.knockedTimer=1.6,l)}function Qx(i,e,t,s,o,l,c,u){if(i.fireCooldown>0&&(i.fireCooldown-=s),i.actionTimer>0&&(i.actionTimer-=s),i.muzzleFlashTimer>0&&(i.muzzleFlashTimer-=s),u-i.lastDamageTime>5&&i.health>0&&i.health<Ae.gameplay.healthRegenCap&&(i.health=Math.min(Ae.gameplay.healthRegenCap,i.health+s*4.5)),i.pose==="tumble"||i.pose==="knocked")return i.knockedTimer-=s,i.vx*=Math.max(0,1-s*3.5),i.vz*=Math.max(0,1-s*3.5),i.x+=i.vx*s,i.z+=i.vz*s,Zm(i,o),i.y=An(i.x,i.z),i.knockedTimer<=0&&(i.pose="idle"),Math.hypot(i.vx,i.vz)*s;if(i.enteringVehicleId!==null){const T=l.find(se=>se.id===i.enteringVehicleId);if(!T||T.wrecked)return i.enteringVehicleId=null,0;const P=zn[T.kind],N=T.x-Math.cos(T.yaw)*(P.width*.65+.55),R=T.z+Math.sin(T.yaw)*(P.width*.65+.55),A=qt(i.x,i.z,N,R);if(i.enterTimer+=s,A<1.3||i.enterTimer>1.4)return i.enteringVehicleId=null,i.enterTimer=0,i.inVehicleId=T.id,i.pose="drive",T.parked=!1,c({type:"door"}),0;const z=N-i.x,G=R-i.z,V=6.2;return i.vx=z/A*V,i.vz=G/A*V,i.x+=i.vx*s,i.z+=i.vz*s,i.y=An(i.x,i.z),i.yaw=$r(i.yaw,Math.atan2(z,G),s*12),i.pose="run",i.walkPhase+=s*12,V*s}const h=-Math.sin(t),f=-Math.cos(t),v=Math.cos(t),p=-Math.sin(t);let g=h*e.forward+v*e.right,S=f*e.forward+p*e.right;const M=Math.hypot(g,S);M>.01&&(g/=Math.max(1,M),S/=Math.max(1,M));const x=Jh(i.x,i.z)==="sand"?.86:1,y=(e.sprint?8.6:5)*x;i.vx=g*y,i.vz=S*y,e.jumpOrBrake&&i.onGround&&(i.vy=7.4,i.onGround=!1,c({type:"jump"}));const L=i.x,I=i.z;i.x+=i.vx*s,i.z+=i.vz*s,Zm(i,o);const E=An(i.x,i.z);i.vy-=20*s,i.y+=i.vy*s,i.y<=E?(i.y=E,i.vy=0,i.onGround=!0):i.y-E<.35&&i.vy<=0&&i.onGround&&(i.y=E);for(let T=0;T<l.length;T++){const P=l[T];if(Math.abs(P.x-i.x)>4.2||Math.abs(P.z-i.z)>4.2)continue;const N=zn[P.kind],R=Math.min(N.width,N.length)*.65,A=i.x-P.x,z=i.z-P.z,G=Math.hypot(A,z);G<R+.4&&G>1e-4&&(i.x+=A/G*(R+.4-G)*.7,i.z+=z/G*(R+.4-G)*.7)}const O=Math.floor(i.walkPhase/Math.PI);if(M>.08){const T=Math.atan2(g,S);i.yaw=$r(i.yaw,T,it(s*12,0,1)),i.walkPhase+=s*(e.sprint?12.5:8.2),i.onGround&&Math.floor(i.walkPhase/Math.PI)!==O&&c({type:"step",sprint:e.sprint})}return i.actionTimer>0&&i.weapon==="fists"?i.pose="punch":i.weapon==="pistol"&&(i.actionTimer>0||i.lockTargetId!==null)?i.pose="pistol":i.onGround?M>.08?i.pose=e.sprint?"run":"walk":i.pose="idle":i.pose="jump",Math.hypot(i.x-L,i.z-I)}function Zm(i,e){for(let s=0;s<e.length;s++){const o=e[s];if(Math.abs(i.x-(o.minX+o.maxX)*.5)>(o.maxX-o.minX)*.5+1.5||Math.abs(i.z-(o.minZ+o.maxZ)*.5)>(o.maxZ-o.minZ)*.5+1.5)continue;const l=Qh(i.x,i.z,.48,o.minX,o.maxX,o.minZ,o.maxZ);l.hit&&(i.x+=l.dx,i.z+=l.dz)}i.x=it(i.x,ki.minX+1,ki.maxX-1),i.z=it(i.z,ki.minZ+1,ki.maxZ-1),Vx(i.x,i.z)&&(i.x=it(i.x,-356,ki.maxX),i.z=it(i.z,ki.minZ,405))}function $m(i,e,t=5.5){let s=null,o=t;for(let l=0;l<e.length;l++){const c=e[l];if(c.wrecked)continue;const u=qt(i.x,i.z,c.x,c.z);u<o&&(o=u,s=c)}return s}function Jx(i,e,t){if(i.driverType!=="civilian"&&i.driverType!=="police")return null;const s=zn[i.kind],o=i.x-Math.cos(i.yaw)*(s.width*.8+.9),l=i.z+Math.sin(i.yaw)*(s.width*.8+.9),c=i.driverType==="police",u={id:t(),role:c?"cop":"civilian",name:c?"Officer":"Driver",x:o,y:0,z:l,vx:0,vz:0,yaw:i.yaw+Math.PI/2,hp:c?50:20,maxHp:c?50:20,alive:!0,pose:"knocked",knockedTimer:c?1.5:2.2,fleeTimer:c?0:9,fleeFromX:i.x,fleeFromZ:i.z,walkPhase:0,shirtColor:c?"#1f324f":"#c98a4a",pantsColor:c?"#162030":"#3d4554",skinColor:"#d6a483",hairColor:"#261e1a",hatColor:c?"#152236":void 0,loopBlockIndex:0,loopCorner:0,loopDir:1,speed:2,shootCooldown:.6,punchCooldown:.6,hitFlash:0};return e.push(u),i.driverType="none",u}function e_(i,e,t,s,o,l){if(i.wrecked||i.parked||i.driverType==="none")return{throttle:0,steer:0,handbrake:!0,horn:!1};if(i.aiPath.length<2){const _e=s.findNearestNode(i.x,i.z),Z=s.nodes[_e],ce=Z.neighbors[Math.floor(l()*Z.neighbors.length)%Z.neighbors.length];i.aiPath=[_e,ce],i.aiTargetNode=ce}const c=i.aiPath[0],u=i.aiPath[1],h=s.nodes[c],f=s.nodes[u],v=f.x-h.x,p=f.z-h.z,g=Math.hypot(v,p)||1,S=v/g,M=p/g,w=-M,x=S;i.aiOvertakeTimer>0&&(i.aiOvertakeTimer-=o,i.aiOvertakeTimer<=0&&(i.aiOvertakeSide=0));const y=wn+i.aiOvertakeSide*3,L=i.x-h.x,I=i.z-h.z,E=L*S+I*M,O=it(Math.abs(i.speed)*.9+8,8,20),T=Math.min(g,E+O),P=h.x+S*T+w*y,N=h.z+M*T+x*y;if(g-E<12){const _e=f.neighbors.filter(ce=>ce!==c),Z=_e.length>0?_e[Math.floor(l()*_e.length)%_e.length]:c;i.aiPath=[u,Z],i.aiTargetNode=Z}const R=Math.atan2(P-i.x,N-i.z),A=Ra(R-i.yaw),z=it(-A*1.9,-1,1),G=zn[i.kind],V=Math.min(G.maxSpeed*.48,12.5),se=1-it(Math.abs(A)/1.1,0,.55);let ue=V*se;const ae=Math.sin(i.yaw),oe=Math.cos(i.yaw);let B=1/0,le=0,ee=!1;for(let _e=0;_e<e.length;_e++){const Z=e[_e];if(Z.id===i.id)continue;const ce=Z.x-i.x,ye=Z.z-i.z,ve=ce*ae+ye*oe;if(ve<1.5||ve>18)continue;Math.abs(-ce*oe+ye*ae)<2.55&&ve<B&&(B=ve,le=Z.speed,ee=Math.abs(Z.speed)<1.5)}if(t.inVehicleId===null){const _e=t.x-i.x,Z=t.z-i.z,ce=_e*ae+Z*oe;ce>0&&ce<14&&Math.abs(-_e*oe+Z*ae)<2.1&&ce<B&&(B=ce,le=0,ee=!1)}let U=!1;if(B<7.5?(ue=0,ee&&i.aiOvertakeTimer<=0&&(i.aiOvertakeSide=-1,i.aiOvertakeTimer=3.2,U=l()<.35)):B<16&&(ue=Math.min(ue,Math.max(0,le*.85))),Math.abs(i.speed)<.6&&ue>2){if(i.aiStuckTimer+=o,i.aiStuckTimer>2.2)return i.aiStuckTimer=0,i.aiOvertakeSide=i.aiOvertakeSide===0?-1:0,i.aiOvertakeTimer=2.5,{throttle:-.7,steer:-z,handbrake:!1,horn:!1}}else i.aiStuckTimer=Math.max(0,i.aiStuckTimer-o);let q=0;return i.speed<ue-.6?q=it((ue-i.speed)*.25,.2,.85):i.speed>ue+1.2&&(q=-.65),{throttle:q,steer:z,handbrake:ue===0&&i.speed<2,horn:U}}function t_(i,e,t,s,o,l){if(i.wrecked||i.driverType!=="police")return{throttle:0,steer:0,handbrake:!0,horn:!1};i.sirenOn=o>0,i.aiSirenPhase+=l*7;const c=qt(i.x,i.z,t,s);if(e.inVehicleId===null&&c<12.5)return i.aiPulledUp=!0,{throttle:0,steer:0,handbrake:!0,horn:!1};const u=Math.atan2(t-i.x,s-i.z),h=Ra(u-i.yaw),f=it(-h*2.2,-1,1),v=zn[i.kind],p=Math.min(v.maxSpeed*(.68+o*.06),28),g=Math.abs(h)>2.1&&c<14;if(Math.abs(i.speed)<1&&!g){if(i.aiStuckTimer+=l,i.aiStuckTimer>1.3)return i.aiStuckTimer=0,{throttle:-.9,steer:-f,handbrake:!1,horn:!1}}else i.aiStuckTimer=Math.max(0,i.aiStuckTimer-l);return g?{throttle:-.8,steer:-f,handbrake:!1,horn:!1}:{throttle:i.speed<p?.95:.2,steer:f,handbrake:Math.abs(h)>1.25&&i.speed>10,horn:!1}}function jl(i,e,t,s,o,l){const c=zn[i.kind];i.hitFlash=Math.max(0,i.hitFlash-t*4),i.hornOn=!i.wrecked&&e.horn;const u=Math.sin(i.yaw),h=Math.cos(i.yaw),f=u,v=h,p=h,g=-u,S=Jh(i.x,i.z),M=S==="sand"?9.5:S==="grass"||S==="park"?6.8:5,w=S==="sand"?.62:S==="grass"||S==="park"?.78:1;let x=i.vx*f+i.vz*v,y=i.vx*p+i.vz*g;const L=c.length*.36,I=c.width*.44,E=An(i.x+f*L,i.z+v*L),O=An(i.x-f*L,i.z-v*L),T=An(i.x+p*I,i.z+g*I),P=An(i.x-p*I,i.z-g*I),N=(E-O)/Math.max(.5,L*2);if(i.wrecked){x*=Math.max(0,1-t*2.5),y*=Math.max(0,1-t*4);const q=it(Math.atan2(O-E,L*2),-.42,.42),_e=it(Math.atan2(T-P,I*2),-.38,.38);i.bodyRoll=Bt(i.bodyRoll,_e,t*6),i.bodyPitch=Bt(i.bodyPitch,q,t*6),i.sirenOn=!1}else{const q=it(e.throttle,-1,1),_e=it(e.steer,-1,1)*.55;i.steerAngle=Bt(i.steerAngle,_e,it(t*10,0,1));const Z=S==="sand"?.78:S==="grass"?.88:1;if(q>.05)x<-.5?x+=c.brake*q*t:x+=c.accel*Z*q*t;else if(q<-.05)x>.5?x+=c.brake*q*t:x+=c.accel*.65*Z*q*t;else{const we=Math.sign(x)*Math.min(Math.abs(x),M*t);x-=we}if(x-=it(N,-.45,.45)*9.2*t,e.handbrake){const we=Math.sign(x)*Math.min(Math.abs(x),c.brake*.9*t);x-=we}const ce=S==="sand"?c.maxSpeed*.72:S==="grass"?c.maxSpeed*.85:c.maxSpeed;x=it(x,-c.reverseSpeed,ce);const ye=it(Math.abs(x)/5.5,0,1),ve=1-it((Math.abs(x)-18)/30,0,.42),Me=x>=-.2?1:-1,Pe=e.handbrake&&Math.abs(x)>4?1.48:1,je=-e.steer*c.turnRate*ye*ve*Pe*Me;i.yaw+=je*t;const mt=c.driftGrip*w,ut=e.handbrake?mt*.25:mt;y*=Math.pow(1-ut,t*8.5);const Rt=it(Math.atan2(O-E,L*2),-.42,.42),$=it(Math.atan2(T-P,I*2),-.38,.38),jt=it(Math.abs(x)/22,0,1),vt=Pd(i.x,i.z,S)*jt,X=Pd(i.x+1.3,i.z-.9,S)*jt*.75,xe=it($+e.steer*(x/c.maxSpeed)*(e.handbrake?.14:.08)+X,-.44,.44),ze=it(Rt-q*.04+(e.handbrake?.04:0)+vt*.9,-.46,.46);i.bodyRoll=Bt(i.bodyRoll,xe,it(t*10,0,1)),i.bodyPitch=Bt(i.bodyPitch,ze,it(t*10,0,1))}const R=Math.sin(i.yaw),A=Math.cos(i.yaw);i.vx=R*x+A*y,i.vz=A*x-R*y,i.speed=x;const z=i.x,G=i.z;i.x+=i.vx*t,i.z+=i.vz*t,i.wheelSpin+=x/c.wheelRadius*t;const V=An(i.x,i.z),se=it(Math.abs(i.speed)/18,0,1),ue=Pd(i.x,i.z,S)*se*.65,ae=V>i.y?14:9.5;i.y=Bt(i.y,Math.max(V+ue,-1.5),it(t*ae,0,1));let oe=0;const B=c.length*.34,le=c.width*.48;for(let q=0;q<2;q++){const _e=q===0?B:-B,Z=i.x+R*_e,ce=i.z+A*_e;for(let ye=0;ye<s.length;ye++){const ve=s[ye];if(Math.abs(Z-(ve.minX+ve.maxX)*.5)>(ve.maxX-ve.minX)*.5+4||Math.abs(ce-(ve.minZ+ve.maxZ)*.5)>(ve.maxZ-ve.minZ)*.5+4)continue;const Me=Qh(Z,ce,le,ve.minX,ve.maxX,ve.minZ,ve.maxZ);if(Me.hit){i.x+=Me.dx,i.z+=Me.dz;const Pe=Math.hypot(Me.dx,Me.dz)||1,je=Me.dx/Pe,mt=Me.dz/Pe,ut=i.vx*je+i.vz*mt;ut<0&&(oe=Math.max(oe,-ut),i.vx-=je*ut*1.28,i.vz-=mt*ut*1.28,i.vx*=.72,i.vz*=.72)}}}const ee=l?ki:pr,U=2.5;if(i.x<ee.minX+U?(i.x=ee.minX+U,i.vx<0&&(oe=Math.max(oe,-i.vx*.7),i.vx=-i.vx*.3)):i.x>ee.maxX-U&&(i.x=ee.maxX-U,i.vx>0&&(oe=Math.max(oe,i.vx*.7),i.vx=-i.vx*.3)),i.z<ee.minZ+U?(i.z=ee.minZ+U,i.vz<0&&(oe=Math.max(oe,-i.vz*.7),i.vz=-i.vz*.3)):i.z>ee.maxZ-U&&(i.z=ee.maxZ-U,i.vz>0&&(oe=Math.max(oe,i.vz*.7),i.vz=-i.vz*.3)),oe>4.2&&!i.wrecked){const q=(oe-3.5)*(l?1.8:.6);i.hp=Math.max(0,i.hp-q),i.hitFlash=.6,i.hp<=0&&(i.wrecked=!0,i.sirenOn=!1),l&&o({type:"crash",intensity:it(oe/22,.2,1)})}return Math.hypot(i.x-z,i.z-G)}function n_(i,e,t){let s=0;for(let o=0;o<i.length;o++){const l=i[o],c=zn[l.kind],u=Math.max(c.width,c.length*.56)*.78;for(let h=o+1;h<i.length;h++){const f=i[h],v=f.x-l.x,p=f.z-l.z,g=u+2.8;if(Math.abs(v)>g||Math.abs(p)>g)continue;const S=zn[f.kind],M=Math.max(S.width,S.length*.56)*.78,w=u+M,x=v*v+p*p;if(x>=w*w||x<1e-6)continue;const y=Math.sqrt(x),L=v/y,I=p/y,E=w-y,O=1/c.mass,T=1/S.mass,P=O+T;l.x-=L*E*(O/P),l.z-=I*E*(O/P),f.x+=L*E*(T/P),f.z+=I*E*(T/P);const N=f.vx-l.vx,R=f.vz-l.vz,A=N*L+R*I;if(A<0){const z=-1.25*A/P;l.vx-=L*z*O,l.vz-=I*z*O,f.vx+=L*z*T,f.vz+=I*z*T;const G=-A;G>4.5&&((l.id===e||f.id===e)&&(s=Math.max(s,G),t({type:"crash",intensity:it(G/20,.2,1)})),l.wrecked||(l.hp=Math.max(0,l.hp-G*.8),l.hp<=0&&(l.wrecked=!0)),f.wrecked||(f.hp=Math.max(0,f.hp-G*.8),f.hp<=0&&(f.wrecked=!0)))}}}return s}function i_(i,e){const t=zn[i.kind];i.color=e,i.hp=t.hp,i.wrecked=!1,i.hitFlash=0}function Km(i,e,t,s,o,l,c,u,h){const f=c?-1:1;if(s==="wasted"||s==="busted"){i.yaw+=u*.28;const se=s==="wasted"?11.5:6.2,ue=s==="wasted"?8.5:2.6,ae=e.x+Math.sin(i.yaw)*se,oe=e.z+Math.cos(i.yaw)*se,B=e.y+ue;i.x=Bt(i.x,ae,it(u*3,0,1)),i.y=Bt(i.y,B,it(u*3,0,1)),i.z=Bt(i.z,oe,it(u*3,0,1)),i.lookX=Bt(i.lookX,e.x,it(u*5,0,1)),i.lookY=Bt(i.lookY,e.y+.8,it(u*5,0,1)),i.lookZ=Bt(i.lookZ,e.z,it(u*5,0,1)),i.fov=Bt(i.fov,48,u*3),i.shake=0;return}i.yaw-=o,i.pitch=it(i.pitch+l*f,-.35,.92),i.shake>0&&(i.shake=Math.max(0,i.shake-u*2.8));const v=i.shake>0?Math.sin(i.yaw*17+i.shake*55)*i.shake*.28:0,p=i.shake>0?Math.cos(i.pitch*23+i.shake*47)*i.shake*.22:0;let g=6.2,S=2.6,M=58,w=e.x,x=e.y+1.55,y=e.z;const L=i.distanceMode===0?.78:i.distanceMode===2?1.32:1;if(t){w=t.x,x=t.y+1.65,y=t.z;const se=it(Math.abs(t.speed)/30,0,1);if(g=(8.2+se*4.4)*L,S=(3.1+se*.8)*Math.max(.85,L),M=58+se*14,Math.abs(o)<5e-4&&Math.abs(t.speed)>1.2){const ue=t.speed>=0?t.yaw+Math.PI:t.yaw;i.yaw=$r(i.yaw,ue,it(u*(2.6+se*2.5),0,1))}i.pitch=Bt(i.pitch,.16,it(u*1.4,0,1))}else g=5.6*L,S=2.1*Math.max(.9,L),M=e.weapon==="pistol"&&e.lockTargetId!==null?50:58;const I=Math.cos(i.pitch),E=Math.sin(i.yaw)*I,O=Math.sin(i.pitch),T=Math.cos(i.yaw)*I;let P=g;const N=12;for(let se=1;se<=N;se++){const ue=se/N*g,ae=w+E*ue,oe=x+O*ue+(S-1.8)*(se/N)*.3,B=y+T*ue;let le=!1;for(let ee=0;ee<h.length;ee++){const U=h[ee];if(U.kind!=="prop"&&!(oe>U.height+.4)&&ae>U.minX-.35&&ae<U.maxX+.35&&B>U.minZ-.35&&B<U.maxZ+.35){le=!0;break}}if(le){P=Math.max(1.8,ue-.5);break}}const R=w+E*P,A=An(R,y+T*P),z=Math.max(x+O*P+(S-1.8)*.28,A+1.35),G=y+T*P,V=it(u*(t?11:14),0,1);i.x=Bt(i.x,R,V)+v,i.y=Bt(i.y,z,V)+p,i.z=Bt(i.z,G,V),i.lookX=Bt(i.lookX,w,it(u*18,0,1)),i.lookY=Bt(i.lookY,x,it(u*18,0,1)),i.lookZ=Bt(i.lookZ,y,it(u*18,0,1)),i.fov=Bt(i.fov,M,it(u*5,0,1))}function qi(i,e,t,s,o){const l=it(Math.round(t),1,Ae.gameplay.maxWantedStars);l>i.stars&&(i.stars=l,e.maxStars=Math.max(e.maxStars,i.stars)),i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.lastSeenX=s,i.lastSeenZ=o,i.hasLineOfSight=!0}function Sc(i){i.stars=0,i.heat=0,i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.hasLineOfSight=!1}function Rc(i,e,t,s,o=45){const l=o*o;for(let c=0;c<t.length;c++){const u=t[c];if(u.role==="cop"&&u.alive){if((u.x-i)**2+(u.z-e)**2<l*1.4)return!0}else if(u.role==="civilian"&&u.alive&&(u.x-i)**2+(u.z-e)**2<l*.5)return!0}for(let c=0;c<s.length;c++){const u=s[c];if(u.kind==="sentry_cruiser"&&!u.wrecked&&u.driverType==="police"&&(u.x-i)**2+(u.z-e)**2<l*1.8)return!0}return!1}function r_(i,e,t,s,o,l,c,u){if(i.stars<=0){i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.hasLineOfSight=!1;return}const h=60+i.stars*8;let f=!1,v=0,p=0;for(let S=0;S<t.length;S++){const M=t[S];if(M.kind==="sentry_cruiser"&&!M.wrecked&&M.driverType==="police"&&(v++,qt(M.x,M.z,e.x,e.z)<h&&(f=!0),M.aiPulledUp&&M.aiOccupants>0&&e.inVehicleId===null)){for(let w=0;w<M.aiOccupants;w++){const x=w===0?-1:1;s.push({id:c(),role:"cop",name:"Officer",x:M.x+Math.cos(M.yaw)*x*2.1,y:0,z:M.z-Math.sin(M.yaw)*x*2.1,vx:0,vz:0,yaw:M.yaw,hp:55,maxHp:55,alive:!0,pose:"idle",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:0,shirtColor:"#1f324f",pantsColor:"#162030",skinColor:w===0?"#e0b594":"#946243",hairColor:"#241e1a",hatColor:"#152236",loopBlockIndex:0,loopCorner:0,loopDir:1,speed:4.5,shootCooldown:.7+w*.3,punchCooldown:.5,hitFlash:0})}M.aiOccupants=0,M.driverType="none"}}for(let S=0;S<s.length;S++){const M=s[S];M.role==="cop"&&M.alive&&M.pose!=="knocked"&&(p++,qt(M.x,M.z,e.x,e.z)<42&&(f=!0))}if(i.hasLineOfSight=f,i.evadeRequired=Ae.gameplay.evadeTimeBase+(i.stars-1)*3.5,f)i.evading=!1,i.evadeTimer=0,i.flashing=!1,i.lastSeenX=e.x,i.lastSeenZ=e.z;else if(i.evading=!0,i.evadeTimer+=o,i.flashing=i.evadeTimer>=Math.max(2,i.evadeRequired-Ae.gameplay.evadeFlashLead),i.evadeTimer>=i.evadeRequired){Sc(i);return}const g=Math.min(1+i.stars,5);if(i.spawnTimer-=o,i.spawnTimer<=0&&v<g&&p<8){i.spawnTimer=Math.max(3.5,9-i.stars*1.1);const S=s_(e.x,e.z,u),M=Math.atan2(e.x-S.x,e.z-S.z);t.push({id:l(),kind:"sentry_cruiser",x:S.x,y:0,z:S.z,yaw:M,speed:8,vx:Math.sin(M)*8,vz:Math.cos(M)*8,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:"#1e2530",hp:190,maxHp:190,wrecked:!1,sirenOn:!0,hornOn:!1,driverType:"police",parked:!1,lockedMission:null,aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:u()*Math.PI*2,aiOccupants:2,aiPulledUp:!1,hitFlash:0})}}function s_(i,e,t){for(let s=0;s<24;s++){const o=Math.floor(t()*ct.length),l=t()<.5,c=l?pr.minX+20+t()*(pr.maxX-pr.minX-40):ct[o],u=l?ct[o]:pr.minZ+20+t()*(pr.maxZ-pr.minZ-40),h=qt(i,e,c,u);if(h>82&&h<175)return{x:c,z:u}}return{x:it(i+95,pr.minX+12,pr.maxX-12),z:ct[Math.floor(t()*ct.length)]}}function o_(i,e,t){if(i.inVehicleId!==null||i.weapon!=="pistol"){i.lockTargetId=null,i.lockTargetIsCop=!1;return}const s=-Math.sin(t),o=-Math.cos(t);let l=null,c=1/0;for(let u=0;u<e.length;u++){const h=e[u];if(!h.alive||h.role==="giver"||h.pose==="knocked")continue;const f=h.x-i.x,v=h.z-i.z,p=Math.hypot(f,v);if(p>34||p<1.2)continue;const g=(f*s+v*o)/p;if(g<.72)continue;const S=h.role==="cop"?.65:h.role==="marco"?.55:1,M=p*(1.25-g)*S;M<c&&(c=M,l=h)}i.lockTargetId=l?l.id:null,i.lockTargetIsCop=l?l.role==="cop":!1}function a_(i,e){const{player:t,peds:s,wanted:o,stats:l,tracers:c,sparks:u,nextFxId:h,emit:f}=i;if(t.inVehicleId!==null||t.enteringVehicleId!==null||t.pose==="knocked"||t.pose==="tumble"||t.fireCooldown>0)return;if(t.weapon==="fists"){t.fireCooldown=.42,t.actionTimer=.28;const E=Math.sin(t.yaw),O=Math.cos(t.yaw);let T=!1;for(let P=0;P<s.length;P++){const N=s[P];if(N.role==="giver")continue;const R=qt(t.x,t.z,N.x,N.z);if(R>2.6)continue;const A=(N.x-t.x)/(R||1),z=(N.z-t.z)/(R||1);if(A*E+z*O<.15&&R>1.2)continue;T=!0,lh(N,t.x,t.z,5.2,12)&&l.peopleKnockedDown++,u.push({id:h(),x:N.x,y:1.2,z:N.z,vx:A*2,vy:2.2,vz:z*2,ttl:.22,color:"#ffe082"}),N.role==="cop"?qi(o,l,Math.max(o.stars,2),t.x,t.z):Rc(t.x,t.z,s,i.vehicles,40)&&qi(o,l,1,t.x,t.z),ah(s,t.x,t.z,18,6)}f({type:"punch",hit:T});return}t.ammo<=0&&(t.ammo=t.maxAmmo),t.ammo--,t.fireCooldown=.24,t.actionTimer=.35,t.muzzleFlashTimer=.08,l.shotsFired++;let v=null;t.lockTargetId!==null&&(v=s.find(E=>E.id===t.lockTargetId&&E.alive)??null);let p=-Math.sin(e),g=-Math.cos(e),S=t.x+p*48,M=1.35,w=t.z+g*48;if(v){p=v.x-t.x,g=v.z-t.z;const E=Math.hypot(p,g)||1;p/=E,g/=E,t.yaw=Math.atan2(p,g),S=v.x,M=1.25,w=v.z}const x=t.x+p*.7,y=t.y+1.38,L=t.z+g*.7;let I=v;if(!I){let E=1/0;for(let O=0;O<s.length;O++){const T=s[O];if(T.role==="giver"||!T.alive)continue;const P=qx(T.x,T.z,x,L,S,w);P.distSq<.75*.75&&P.t*48<E&&(E=P.t*48,I=T,S=T.x,w=T.z)}}I?(lh(I,t.x,t.z,6.5,I.role==="cop"?30:25)&&l.peopleKnockedDown++,u.push({id:h(),x:S,y:1.25,z:w,vx:-p*2.5,vy:2.5,vz:-g*2.5,ttl:.25,color:"#ffd56b"}),I.role==="cop"?qi(o,l,Math.max(o.stars,3),t.x,t.z):qi(o,l,Math.max(o.stars,1),t.x,t.z)):Rc(t.x,t.z,s,i.vehicles,55)&&qi(o,l,Math.max(o.stars,1),t.x,t.z),c.push({id:h(),x1:x,y1:y,z1:L,x2:S,y2:M,z2:w,ttl:.1,maxTtl:.1,color:"#ffe88a"}),ah(s,t.x,t.z,34,8),f({type:"gunshot",byPlayer:!0})}function l_(i,e){const{player:t,peds:s,wanted:o,tracers:l,colliders:c,nextFxId:u,emit:h,onDamagePlayer:f,onBusted:v}=i;if(o.stars<=0){for(let p=0;p<s.length;p++){const g=s[p];g.role==="cop"&&g.pose!=="knocked"&&(g.vx=0,g.vz=0,g.pose="idle")}return}for(let p=0;p<s.length;p++){const g=s[p];if(g.role!=="cop"||!g.alive||g.pose==="knocked")continue;const S=qt(g.x,g.z,t.x,t.z),M=(t.x-g.x)/(S||1),w=(t.z-g.z)/(S||1);if(g.yaw=$r(g.yaw,Math.atan2(M,w),e*8),o.stars<=2&&t.inVehicleId===null&&S<2.2){t.pose="hands_up",v();return}const x=o.stars>=2?12:1.5;if(S>x?(g.vx=M*5.4,g.vz=w*5.4,g.pose="run",g.walkPhase+=e*10,yc(g,e,c)):(g.vx=0,g.vz=0,g.pose=o.stars>=2?"shoot":"idle"),o.stars>=2&&S<32&&g.shootCooldown<=0){g.shootCooldown=Math.max(.55,1.45-o.stars*.16);const y=t.inVehicleId!==null?.35:.52,L=(g.id*37+Math.floor(i.timeNow*13))%100/100<y,I=L?0:Math.sin(i.timeNow*11+g.id)*1.4,E=L?0:Math.cos(i.timeNow*7+g.id)*1.4;l.push({id:u(),x1:g.x+M*.6,y1:1.35,z1:g.z+w*.6,x2:t.x+I,y2:1.25,z2:t.z+E,ttl:.11,maxTtl:.11,color:"#ffcf70"}),h({type:"gunshot",byPlayer:!1}),L&&f(t.inVehicleId!==null?6:9,"bullet")}}}function c_(i,e,t,s,o,l,c){for(let u=0;u<i.length;u++){const h=i[u],f=Math.hypot(h.vx,h.vz);if(!(f<3.5))for(let v=0;v<e.length;v++){const p=e[v];if(p.role==="giver"||p.pose==="knocked"||Math.abs(h.x-p.x)>2.6||Math.abs(h.z-p.z)>2.6)continue;if(qt(h.x,h.z,p.x,p.z)<1.85){const S=lh(p,h.x,h.z,7.5+f*.35,22);h.id===t&&(S&&o.peopleKnockedDown++,c({type:"ped_hit"}),p.role==="cop"?qi(s,o,Math.max(s.stars,2),l.x,l.z):Rc(p.x,p.z,e,i,48)&&qi(s,o,Math.max(s.stars,1),l.x,l.z),ah(e,p.x,p.z,22,7))}}}}function u_(){return{phaseLabel:"DEMO: Heading to Rico",route:[],routeTimer:0,lastGoalX:9999,lastGoalZ:9999,startedMission:!1,stuckTimer:0,recoverTimer:0,lastPosX:0,lastPosZ:0}}function d_(i,e,t,s,o,l,c,u){var A;const h={forward:0,right:0,sprint:!1,jumpOrBrake:!1,interactPressed:!1,attackHeld:!1,attackPressed:!1,switchWeaponPressed:!1,hornHeld:!1,cameraCyclePressed:!1,mapPressed:!1,pausePressed:!1,lookYawDelta:0,lookPitchDelta:0};if((A=s.outcome)!=null&&A.passed)return i.phaseLabel="DEMO: MISSION PASSED!",h;let f=Zi("hot_wheels").markerPos,v=!1,p=!1;s.activeId?s.activeId==="hot_wheels"&&(s.stage===0?(i.phaseLabel="DEMO: Heading to Corvo Stallion",f=s.targetPos??f,e.inVehicleId===null&&qt(e.x,e.z,f.x,f.z)<5.2&&(v=!0)):o.stars>0?(i.phaseLabel="DEMO: Police chase — heading to Respray",f=yi("respray").zoneCenter,p=!0):(i.phaseLabel="DEMO: Delivering car to Rico's Garage",f=yi("rico_garage").zoneCenter,p=!0)):(i.phaseLabel="DEMO: Starting Hot Wheels at Rico",f=Zi("hot_wheels").markerPos);const g=qt(f.x,f.z,i.lastGoalX,i.lastGoalZ)>10;for(i.routeTimer-=u,(g||i.route.length===0)&&(i.routeTimer=4,i.lastGoalX=f.x,i.lastGoalZ=f.z,i.route=l.findRoute(e.x,e.z,f.x,f.z),i.route.length>1&&i.route.shift());i.route.length>1&&qt(e.x,e.z,i.route[0].x,i.route[0].z)<13;)i.route.shift();const S=i.route[0]??f,M=qt(e.x,e.z,f.x,f.z);if(v)return h.interactPressed=!0,h;if(i.recoverTimer>0)return i.recoverTimer-=u,t?(h.forward=-.8,h.right=.8):(h.forward=-.4,h.right=1,h.sprint=!0),h;if(qt(e.x,e.z,i.lastPosX,i.lastPosZ)<.015&&M>3.5&&e.enteringVehicleId===null?(i.stuckTimer+=u,i.stuckTimer>1.4&&(i.stuckTimer=0,i.recoverTimer=.9,i.route=l.findRoute(e.x,e.z,f.x,f.z),i.route.length>1&&i.route.shift())):i.stuckTimer=Math.max(0,i.stuckTimer-u*.5),i.lastPosX=e.x,i.lastPosZ=e.z,t){const z=Math.atan2(S.x-t.x,S.z-t.z),G=Ra(z-t.yaw);h.right=it(-G*2.2,-1,1);let V=Math.abs(G)>.7?9:20;return p&&M<16&&(V=7),h.forward=t.speed<V?.95:t.speed>V+3?-.5:.1,Math.abs(G)>1.3&&t.speed>7&&(h.jumpOrBrake=!0),h}const x=S.x-e.x,y=S.z-e.z,L=Math.hypot(x,y)||1,I=x/L,E=y/L,O=-Math.sin(c),T=-Math.cos(c),P=Math.cos(c),N=-Math.sin(c);h.forward=it(I*O+E*T,-1,1),h.right=it(I*P+E*N,-1,1),h.sprint=M>6;const R=Math.atan2(-I,-E);return h.lookYawDelta=-Ra(R-c)*u*2.5,h}function h_(i,e){const{mission:t,vehicles:s,peds:o,pickups:l,nextVehicleId:c,nextPedId:u,emit:h}=i,f=Zi(e);if(i.pickups.splice(0,l.length,...l.filter(v=>!v.missionId)),t.activeId=e,t.stage=0,t.timer=0,t.timeLimit=null,t.checkpoints=[],t.checkpointIndex=0,t.outcome=null,t.titleCardTimer=3.2,t.titleCardText=f.title.toUpperCase(),t.titleCardSub=`${f.giver}  •  $${f.reward.toLocaleString("en-US")}`,t.targetVehicleId=null,t.targetPedId=null,e==="hot_wheels"){const v=c();s.push({id:v,kind:"corvo_stallion",x:Ad.x,y:0,z:Ad.z,yaw:0,speed:0,vx:0,vz:0,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:"#f2c230",hp:160,maxHp:160,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:"none",parked:!0,lockedMission:"hot_wheels",aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:0,aiOccupants:0,aiPulledUp:!1,hitFlash:0}),t.targetVehicleId=v,t.targetPos={...Ad},t.targetColor="blue",t.subtitle=[{text:"Steal the yellow "},{text:"Corvo Stallion",color:"blue"},{text:" in "},{text:"Vista Hills",color:"yellow"},{text:"."}]}else if(e==="rush_hour"){const v=c();s.push({id:v,kind:"lumen_coupe",x:bd.x,y:0,z:bd.z,yaw:Math.PI/2,speed:0,vx:0,vz:0,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:"#2b9ed9",hp:135,maxHp:135,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:"none",parked:!0,lockedMission:"rush_hour",aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:0,aiOccupants:0,aiPulledUp:!1,hitFlash:0}),t.targetVehicleId=v,t.targetPos={...bd},t.targetColor="blue",t.timeLimit=Wx,t.checkpoints=Gx.map((p,g)=>({index:g,x:p.x,z:p.z,radius:7.5})),t.subtitle=[{text:"Get in the "},{text:"Lumen Coupe",color:"blue"},{text:" on "},{text:"Ocean Ave",color:"yellow"},{text:"."}]}else if(e==="debt_collector"){const v=u();o.push({id:v,role:"marco",name:_o.marco.name,x:Rd.x,y:0,z:Rd.z,vx:0,vz:0,yaw:Math.PI/2,hp:32,maxHp:32,alive:!0,pose:"idle",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:0,shirtColor:_o.marco.shirtColor,pantsColor:_o.marco.pantsColor,skinColor:_o.marco.skinColor,hairColor:_o.marco.hairColor,loopBlockIndex:0,loopCorner:0,loopDir:1,speed:3,shootCooldown:0,punchCooldown:0,hitFlash:0,isMissionTarget:!0}),t.targetPedId=v,t.targetPos={...Rd},t.targetColor="red",t.subtitle=[{text:"Find "},{text:"Marco",color:"red"},{text:" in the "},{text:"Harbor",color:"yellow"},{text:" and knock him down."}]}h({type:"mission_start"})}function Yl(i){const{mission:e,addMoney:t,emit:s}=i;if(!e.activeId)return;const o=Zi(e.activeId);e.completedIds.includes(o.id)||e.completedIds.push(o.id),e.outcome={passed:!0,title:Ae.words.missionPassed,reason:o.title,reward:o.reward,duration:e.timer,timer:5.5},e.activeId=null,e.subtitle=[],e.targetPos=null,e.targetVehicleId=null,e.targetPedId=null,e.checkpoints=[],e.timeLimit=null,t(o.reward),s({type:"mission_passed"})}function So(i,e){const{mission:t,emit:s}=i;t.activeId&&(t.outcome={passed:!1,title:Ae.words.missionFailed,reason:e,reward:0,duration:t.timer,timer:4.5},t.activeId=null,t.subtitle=[],t.targetPos=null,t.targetVehicleId=null,t.targetPedId=null,t.checkpoints=[],t.timeLimit=null,s({type:"mission_failed"}))}function f_(i,e){const{mission:t,player:s,vehicles:o,peds:l,pickups:c,wanted:u,stats:h,nextPickupId:f,emit:v}=i;if(t.titleCardTimer>0&&(t.titleCardTimer=Math.max(0,t.titleCardTimer-e)),t.outcome&&(t.outcome.timer-=e,t.outcome.timer<=0&&(t.outcome=null)),!t.activeId){if(s.inVehicleId===null){for(const p of Kr)if(qt(s.x,s.z,p.markerPos.x,p.markerPos.z)<2.8){h_(i,p.id);return}}return}if(t.timer+=e,t.activeId==="hot_wheels"){const p=o.find(g=>g.id===t.targetVehicleId);if(!p||p.wrecked){So(i,"The Corvo Stallion was wrecked.");return}if(t.stage===0)t.targetPos={x:p.x,z:p.z},t.targetColor="blue",s.inVehicleId===p.id&&(t.stage=1,qi(u,h,2,s.x,s.z),v({type:"alarm"}));else if(t.stage===1){const g=yi("rico_garage").zoneCenter,S=yi("respray").zoneCenter;u.stars>0?(t.targetPos={...S},t.targetColor="yellow",t.subtitle=[{text:Ae.words.loseCops+" Or drive into the "},{text:Ae.words.respray,color:"yellow"},{text:"."}]):(t.targetPos={...g},t.targetColor="yellow",t.subtitle=[{text:"Deliver the "},{text:"Corvo Stallion",color:"blue"},{text:" to Rico's Garage",color:"yellow"},{text:"."}],s.inVehicleId===p.id&&qt(p.x,p.z,g.x,g.z)<9&&Yl(i))}return}if(t.activeId==="rush_hour"){const p=o.find(g=>g.id===t.targetVehicleId);if(!p||p.wrecked){So(i,"The Lumen Coupe was wrecked.");return}if(t.stage===0)t.targetPos={x:p.x,z:p.z},t.targetColor="blue",s.inVehicleId===p.id&&(t.stage=1,t.timer=0);else if(t.stage===1){if(t.timeLimit!==null&&t.timer>=t.timeLimit){So(i,"Out of time.");return}const g=t.checkpoints[t.checkpointIndex];if(!g){Yl(i);return}t.targetPos={x:g.x,z:g.z},t.targetColor="yellow",t.subtitle=[{text:"Hit the "},{text:"checkpoints",color:"yellow"},{text:" across "},{text:"Downtown",color:"yellow"},{text:" in the "},{text:"Lumen Coupe",color:"blue"},{text:"."}],s.inVehicleId===p.id&&qt(p.x,p.z,g.x,g.z)<g.radius+2&&(t.checkpointIndex++,v({type:"checkpoint"}),t.checkpointIndex>=t.checkpoints.length&&Yl(i))}return}if(t.activeId==="debt_collector"){if(t.stage===0){const p=l.find(g=>g.id===t.targetPedId);if(!p){So(i,"Marco escaped.");return}t.targetPos={x:p.x,z:p.z},t.targetColor="red",(!p.alive||p.pose==="knocked")&&(p.droppedBag||(p.droppedBag=!0,c.push({id:f(),kind:"cash_bag",x:p.x+1.2,y:.4,z:p.z,value:0,missionId:"debt_collector",label:"Cash Bag",active:!0}),t.stage=1,t.targetColor="green",t.subtitle=[{text:"Pick up the green "},{text:"cash bag",color:"green"},{text:"."}]))}else if(t.stage===1){const p=c.find(g=>g.missionId==="debt_collector"&&g.active);if(!p){t.stage=2;return}if(t.targetPos={x:p.x,z:p.z},t.targetColor="green",qt(s.x,s.z,p.x,p.z)<2.6){p.active=!1,v({type:"pickup"}),t.stage=2;const g=Zi("debt_collector").markerPos;t.targetPos={...g},t.targetColor="yellow",t.subtitle=[{text:"Bring the "},{text:"cash",color:"green"},{text:" back to "},{text:"Vince",color:"yellow"},{text:"."}]}}else if(t.stage===2){const p=Zi("debt_collector").markerPos;t.targetPos={...p},t.targetColor="yellow",qt(s.x,s.z,p.x,p.z)<4.5&&Yl(i)}}}function p_(i=202604){const e=zc(i),t=[],s=[],o=[],l=[];let c=1,u=1;const h=(E,O=!0)=>{const T={id:c++,...E};t.push(T),O&&o.push({minX:E.x-E.w/2,maxX:E.x+E.w/2,minZ:E.z-E.d/2,maxZ:E.z+E.d/2,height:E.h+(E.setbackH??0),kind:E.style==="container"?"container":"building"})},f=(E,O,T=3)=>{s.push({id:u++,...E}),O&&O>0&&o.push({minX:E.x-O,maxX:E.x+O,minZ:E.z-O,maxZ:E.z+O,height:T,kind:"prop"})},v=Ae.colors,p=[v.buildingGlassBlue,v.buildingGlassDark,v.buildingConcrete,v.buildingCream,"#7aa3bd","#4d7391","#d9d3c7"],g=[v.buildingTerracotta,v.buildingPeach,v.buildingTeal,v.buildingSand,v.buildingPink,"#f2c14e","#e88d67"],S=[v.buildingCream,v.buildingPink,v.buildingPeach,"#9ed3d6","#f5e0b8","#f2c7cf"],M=[v.buildingCream,v.buildingSand,"#e6dfd1","#e8c9ad","#cfd9ce","#e6cfc8"],w=["#d13b3b","#2c7cc4","#2e9e6d","#e88b2e","#d95b8f","#f0be2e"],x=["#c94537","#2f6da3","#3b8c60","#d98f2b","#4d5d6e","#a8523e"],y=["#8c4b39","#6e5245","#525b66","#9e5d44","#6d4c41"],L={bx:3,bz:4,cx:rt[3],cz:rt[4]},I={x:rt[2]+6,z:rt[1]+29};for(let E=0;E<yn;E++)for(let O=0;O<yn;O++){const{cx:T,cz:P,minX:N,maxX:R,minZ:A,maxZ:z}=ba(O,E),G=Uc(O,E),V=$h(O,E),se=2,ue=N+se,ae=A+se,oe=R-se,B=z-se;if((O+E)%2===0?(l.push({x:ue,z:ae},{x:oe,z:B}),f({kind:"lamp",x:ue,z:ae,yaw:Math.PI*.25}),f({kind:"lamp",x:oe,z:B,yaw:Math.PI*1.25})):(l.push({x:oe,z:ae},{x:ue,z:B}),f({kind:"lamp",x:oe,z:ae,yaw:Math.PI*.75}),f({kind:"lamp",x:ue,z:B,yaw:Math.PI*1.75})),G){if(G.id==="park"){f({kind:"fountain",x:T,z:P,scale:1},4.2,2.5);const le=9.5;f({kind:"bench",x:T-le,z:P,yaw:Math.PI/2},.8,.9),f({kind:"bench",x:T+le,z:P,yaw:-Math.PI/2},.8,.9),f({kind:"bench",x:T,z:P-le,yaw:0},.8,.9),f({kind:"bench",x:T,z:P+le,yaw:Math.PI},.8,.9);const ee=[[-21,-21,"tree_round"],[-10,-24,"tree_palm"],[10,-24,"tree_palm"],[21,-21,"tree_round"],[-24,-10,"tree_round"],[24,-10,"tree_round"],[-24,10,"tree_round"],[24,10,"tree_round"],[-21,21,"tree_round"],[-10,23,"tree_palm"],[12,22,"tree_palm"],[21,21,"tree_round"]];for(const[U,q,_e]of ee)f({kind:_e,x:T+U,z:P+q,scale:.9+e()*.35},.55,5);h({x:T+2,z:P+27,w:7,d:1.2,h:2.6,district:V,color:"#e6dfd1",style:"special",windowSeed:901,specialLot:"park",signText:G.shortSign,signBg:"#2e6b3e",signColor:"#f6f2e8",signFacing:"south"})}else G.id==="hospital"?(h({x:T,z:P-6,w:44,d:32,h:22,setbackW:26,setbackD:18,setbackH:10,district:V,color:"#f2f0eb",style:"special",windowSeed:902,specialLot:"hospital",signText:G.shortSign,signBg:"#c8262e",signColor:"#ffffff",signFacing:"south"}),f({kind:"tree_palm",x:T-23,z:P+22,scale:1.1},.5,6),f({kind:"tree_palm",x:T+23,z:P+22,scale:1.1},.5,6)):G.id==="police"?(h({x:T,z:P-7,w:42,d:28,h:15,district:V,color:"#6b7e96",style:"special",windowSeed:903,specialLot:"police",signText:G.shortSign,signBg:"#1c3659",signColor:"#f2f6ff",signFacing:"south"}),f({kind:"tree_round",x:T-24,z:P+20,scale:1},.5,4),f({kind:"tree_round",x:T+24,z:P+20,scale:1},.5,4)):G.id==="rico_garage"?(h({x:T,z:P-14,w:44,d:22,h:8.5,district:V,color:"#d98a4a",style:"special",windowSeed:904,specialLot:"rico_garage",signText:G.shortSign,signBg:"#23272e",signColor:"#f0c850",signFacing:"south"}),h({x:T-22,z:P+6,w:6,d:18,h:4.5,district:V,color:"#b8b2a6",style:"warehouse",windowSeed:905}),f({kind:"tree_palm",x:T+24,z:P+22,scale:1.05},.5,6)):G.id==="respray"?(h({x:T,z:P-14,w:38,d:20,h:8,district:V,color:"#4f85a6",style:"special",windowSeed:906,specialLot:"respray",signText:G.shortSign,signBg:"#f0c850",signColor:"#1a1d24",signFacing:"south"}),h({x:T-15,z:P+6,w:4,d:16,h:5.5,district:V,color:"#e6e2d8",style:"warehouse",windowSeed:907}),h({x:T+15,z:P+6,w:4,d:16,h:5.5,district:V,color:"#e6e2d8",style:"warehouse",windowSeed:908})):G.id==="gas_station"&&(h({x:T,z:P-16,w:30,d:14,h:5.5,district:V,color:"#f0ece1",style:"special",windowSeed:909,specialLot:"gas_station",signText:G.shortSign,signBg:"#c8262e",signColor:"#f5d442",signFacing:"south"}),f({kind:"canopy",x:T,z:P+10,color:"#e64242"}),f({kind:"pump",x:T-6,z:P+10},.7,2),f({kind:"pump",x:T+6,z:P+10},.7,2),f({kind:"pole",x:T-11,z:P+5},.4,5),f({kind:"pole",x:T+11,z:P+5},.4,5),f({kind:"pole",x:T-11,z:P+15},.4,5),f({kind:"pole",x:T+11,z:P+15},.4,5));continue}if(V==="downtown"){if((e()<.45?1:2)===1){const ee=32+e()*18,U=32+e()*18,q=42+e()*68,_e=e()<.65;h({x:T,z:P,w:ee,d:U,h:q,setbackW:_e?ee*(.58+e()*.16):void 0,setbackD:_e?U*(.58+e()*.16):void 0,setbackH:_e?12+e()*20:void 0,district:V,color:un(e,p),style:_e?"tower_setback":"tower",windowSeed:Math.floor(e()*1e4)})}else{const ee=e()<.5;for(let U=0;U<2;U++){const q=U===0?-1:1,_e=ee?22+e()*4:36+e()*12,Z=ee?36+e()*12:22+e()*4,ce=30+e()*58,ye=e()<.5;h({x:T+(ee?q*15:0),z:P+(ee?0:q*15),w:_e,d:Z,h:ce,setbackW:ye?_e*.65:void 0,setbackD:ye?Z*.65:void 0,setbackH:ye?8+e()*14:void 0,district:V,color:un(e,p),style:ye?"tower_setback":"tower",windowSeed:Math.floor(e()*1e4)})}}f({kind:"tree_palm",x:T-26,z:P-26,scale:.9},.45,5),f({kind:"tree_palm",x:T+26,z:P+26,scale:.9},.45,5)}else if(V==="mercado"){const le=[P-14,P+14];for(const ee of le)for(let _e=0;_e<3;_e++){const Z=T+(_e-1)*18,ce=7+e()*9;h({x:Z,z:ee,w:16,d:18,h:ce,district:V,color:un(e,g),awningColor:un(e,w),style:"shop",windowSeed:Math.floor(e()*1e4)})}f({kind:"tree_round",x:T,z:P,scale:.85},.45,4)}else if(V==="palm_beach"){for(let U=0;U<2;U++)for(let q=0;q<2;q++){const _e=T+(q===0?-14:14),Z=P+(U===0?-14:14),ce=8+e()*16;h({x:_e,z:Z,w:19+e()*4,d:18+e()*4,h:ce,district:V,color:un(e,S),style:"stucco",awningColor:e()<.6?un(e,w):void 0,windowSeed:Math.floor(e()*1e4)})}f({kind:"tree_palm",x:T,z:P-24,scale:1.05+e()*.25},.45,6),f({kind:"tree_palm",x:T,z:P+24,scale:1+e()*.25},.45,6),f({kind:"tree_palm",x:T-25,z:P,scale:.95+e()*.25},.45,6),f({kind:"tree_palm",x:T+25,z:P,scale:.95+e()*.25},.45,6)}else if(V==="vista_hills"){const le=O===2&&E===1,ee=[[-15,-14],[15,-14],[-15,14],[15,14]];for(let U=0;U<ee.length;U++){const[q,_e]=ee[U];if(le&&U===3){h({x:T+12,z:P+6,w:14,d:12,h:5.5,district:V,color:"#efe6d5",roofColor:"#8c4b39",style:"house",windowSeed:4040}),f({kind:"hedge",x:T+24,z:P+14,yaw:Math.PI/2},.6,1.3);continue}const Z=14+e()*3,ce=12+e()*3,ye=5.2+e()*2.2;h({x:T+q,z:P+_e,w:Z,d:ce,h:ye,district:V,color:un(e,M),roofColor:un(e,y),style:"house",windowSeed:Math.floor(e()*1e4)}),f({kind:"tree_round",x:T+q+(q<0?-9:9),z:P+_e+(_e<0?8:-8),scale:.8+e()*.3},.45,4),f({kind:"hedge",x:T+q,z:P+_e+(_e<0?-11:11)},.6,1.2)}f({kind:"tree_round",x:T,z:P,scale:1},.45,4)}else if(V==="harbor")if(O===0&&E===4)h({x:T-10,z:P-14,w:32,d:18,h:9.5,district:V,color:v.warehouseGrey,style:"warehouse",windowSeed:7001}),h({x:T+18,z:P+6,w:6,d:14,h:5.5,district:V,color:"#c94537",style:"container",windowSeed:7002}),h({x:T-18,z:P+18,w:14,d:6,h:3,district:V,color:"#2f6da3",style:"container",windowSeed:7003});else if((e()<.55?1:2)===1){h({x:T-4,z:P-8,w:40+e()*8,d:24+e()*6,h:9+e()*4,district:V,color:un(e,["#8b9096","#9ea3a8","#788087","#a39789"]),style:"warehouse",windowSeed:Math.floor(e()*1e4)});for(let U=0;U<3;U++){const q=e()<.6;h({x:T-16+U*15,z:P+18,w:12,d:5.2,h:q?6:3,district:V,color:un(e,x),style:"container",windowSeed:Math.floor(e()*1e4)})}}else for(let U=0;U<3;U++)for(let q=0;q<3;q++){if(e()<.2)continue;const _e=e()<.65;h({x:T-17+q*17,z:P-16+U*16,w:13,d:5.5,h:_e?6:3,district:V,color:un(e,x),style:"container",windowSeed:Math.floor(e()*1e4)})}}for(let E=-300;E<=300;E+=55)f({kind:"tree_palm",x:E+(e()-.5)*16,z:362+e()*18,scale:1.05+e()*.35},.45,6);return{buildings:t,props:s,colliders:o,parkBlock:L,lampPositions:l,vistaHouseDriveway:I}}const ji=yn+1;function m_(){const i=[];for(let c=0;c<ji;c++)for(let u=0;u<ji;u++){const h=c*ji+u,f=[];u>0&&f.push(h-1),u<ji-1&&f.push(h+1),c>0&&f.push(h-ji),c<ji-1&&f.push(h+ji),i.push({id:h,ix:u,iz:c,x:ct[u],z:ct[c],neighbors:f})}function e(c,u){let h=0,f=1/0;for(let v=0;v<i.length;v++){const p=i[v],g=c-p.x,S=u-p.z,M=g*g+S*S;M<f&&(f=M,h=v)}return h}function t(c,u){if(c===u)return[u];const h=new Float32Array(i.length).fill(1/0),f=new Float32Array(i.length).fill(1/0),v=new Int32Array(i.length).fill(-1),p=new Uint8Array(i.length),g=[c],S=i[u];for(h[c]=0,f[c]=Math.abs(i[c].x-S.x)+Math.abs(i[c].z-S.z);g.length>0;){let M=0,w=f[g[0]];for(let L=1;L<g.length;L++){const I=f[g[L]];I<w&&(w=I,M=L)}const x=g.splice(M,1)[0];if(x===u){const L=[];let I=x;for(;I!==-1;)L.push(I),I=v[I];return L.reverse(),L}p[x]=1;const y=i[x];for(const L of y.neighbors){if(p[L])continue;const I=i[L],E=h[x]+Math.abs(I.x-y.x)+Math.abs(I.z-y.z);E<h[L]&&(v[L]=x,h[L]=E,f[L]=E+Math.abs(I.x-S.x)+Math.abs(I.z-S.z),g.includes(L)||g.push(L))}}return[u]}function s(c,u,h,f){const v=e(c,u),p=e(h,f),g=t(v,p);let S=0;if(g.length>=2){const w=i[g[0]],x=i[g[1]],y=x.x-w.x,L=x.z-w.z;(c-w.x)*y+(u-w.z)*L>0&&(S=1)}const M=[{x:c,z:u}];for(let w=S;w<g.length;w++){const x=i[g[w]];M.push({x:x.x,z:x.z})}return M.push({x:h,z:f}),M}function o(c,u){const h=i[c],f=i[u],v=f.x-h.x,p=f.z-h.z,g=Math.hypot(v,p)||1,S=v/g,M=p/g,w=-M,x=S;return{x:f.x+w*wn,z:f.z+x*wn,dx:S,dz:M}}function l(c,u){return c<0||c>=ji||u<0||u>=ji?-1:u*ji+c}return{nodes:i,findNearestNode:e,findRoute:s,findNodePath:t,getLanePoint:o,getNeighbor:l}}class g_{constructor(e={}){Oe(this,"layout");Oe(this,"roadGraph");Oe(this,"rng");Oe(this,"phase","playing");Oe(this,"menuTab","MAP");Oe(this,"timeOfDayHours",Ae.gameplay.startHour);Oe(this,"dayCount",1);Oe(this,"simTime",0);Oe(this,"money",Ae.economy.startMoney);Oe(this,"moneyDelta",null);Oe(this,"player");Oe(this,"vehicles",[]);Oe(this,"peds",[]);Oe(this,"pickups",[]);Oe(this,"tracers",[]);Oe(this,"sparks",[]);Oe(this,"wanted");Oe(this,"mission");Oe(this,"camera");Oe(this,"settings");Oe(this,"stats");Oe(this,"helpTimer",Ae.gameplay.helpBoxDuration);Oe(this,"vehicleLabelTimer",0);Oe(this,"lastVehicleName",null);Oe(this,"wastedBustedTimer",0);Oe(this,"resprayFlash",0);Oe(this,"resprayCooldown",0);Oe(this,"hitVignette",0);Oe(this,"waypoint",null);Oe(this,"gpsRoute",[]);Oe(this,"gpsColor",Ae.colors.hudGold);Oe(this,"gpsTimer",0);Oe(this,"demoMode",!1);Oe(this,"demoBot");Oe(this,"events",[]);Oe(this,"nextVehId",1);Oe(this,"nextPedId",1);Oe(this,"nextPickId",1);Oe(this,"nextFxId",1);Oe(this,"nextDeltaId",1);Oe(this,"accumulator",0);Oe(this,"nextVehicleId",()=>this.nextVehId++);Oe(this,"nextPedIdFn",()=>this.nextPedId++);Oe(this,"nextPickupIdFn",()=>this.nextPickId++);Oe(this,"nextFxIdFn",()=>this.nextFxId++);Oe(this,"emit",e=>{this.events.push(e)});Oe(this,"addMoney",e=>{const t=Math.round(e);this.money=Math.max(0,this.money+t),this.moneyDelta={id:this.nextDeltaId++,amount:t,ttl:2.6},this.emit({type:"money",amount:t})});this.rng=zc(987654),this.layout=p_(202604),this.roadGraph=m_(),this.demoMode=!!e.demoMode,this.demoBot=u_();const t=e.saved??null;this.settings=t!=null&&t.settings?{...t.settings}:{timePreset:"auto",mouseSensitivity:1,invertLook:!1,volume:.7,shadows:!0,rotateRadar:!0},this.stats=t!=null&&t.stats?{...t.stats}:{timePlayedSec:0,distanceMeters:0,carsStolen:0,peopleKnockedDown:0,shotsFired:0,maxStars:0,timesWasted:0,timesBusted:0,respraysUsed:0},this.money=(t==null?void 0:t.money)??Ae.economy.startMoney,e.startHour!==void 0&&Number.isFinite(e.startHour)&&(this.timeOfDayHours=(e.startHour%24+24)%24),this.player={x:ma.x,y:0,z:ma.z,vx:0,vy:0,vz:0,yaw:ma.yaw,onGround:!0,health:Ae.gameplay.healthMax,maxHealth:Ae.gameplay.healthMax,armour:50,maxArmour:Ae.gameplay.armourMax,weapon:"fists",ammo:48,maxAmmo:48,inVehicleId:null,enteringVehicleId:null,enterTimer:0,exitingTimer:0,pose:"idle",walkPhase:0,actionTimer:0,fireCooldown:0,knockedTimer:0,lastDamageTime:-10,lockTargetId:null,lockTargetIsCop:!1,shirtColor:Gl.shirtColor,pantsColor:Gl.pantsColor,skinColor:Gl.skinColor,hairColor:Gl.hairColor,muzzleFlashTimer:0},this.wanted={stars:0,heat:0,evading:!1,evadeTimer:0,evadeRequired:Ae.gameplay.evadeTimeBase,flashing:!1,lastSeenX:this.player.x,lastSeenZ:this.player.z,hasLineOfSight:!1,spawnTimer:1.5},this.mission={activeId:null,stage:0,timer:0,timeLimit:null,titleCardTimer:0,titleCardText:"",titleCardSub:"",subtitle:[],targetPos:null,targetColor:"yellow",targetVehicleId:null,targetPedId:null,checkpoints:[],checkpointIndex:0,completedIds:t!=null&&t.completedIds?[...t.completedIds]:[],outcome:null},this.camera={x:this.player.x+5.2,y:2.5,z:this.player.z+4.8,lookX:this.player.x,lookY:1.5,lookZ:this.player.z,yaw:.72,pitch:.16,fov:58,distanceMode:1,shake:0},e.initialMenuTab&&(this.phase="paused",this.menuTab=e.initialMenuTab),this.populateWorld()}drainEvents(){if(this.events.length===0)return[];const e=this.events;return this.events=[],e}populateWorld(){const e=[{key:"rico",mission:Zi("hot_wheels")},{key:"dee",mission:Zi("rush_hour")},{key:"vince",mission:Zi("debt_collector")}];for(const l of e){const c=_o[l.key];this.peds.push({id:this.nextPedIdFn(),role:"giver",name:c.name,x:l.mission.markerPos.x+1.8,y:0,z:l.mission.markerPos.z-1.2,vx:0,vz:0,yaw:0,hp:100,maxHp:100,alive:!0,pose:"idle",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:0,shirtColor:c.shirtColor,pantsColor:c.pantsColor,skinColor:c.skinColor,hairColor:c.hairColor,loopBlockIndex:0,loopCorner:0,loopDir:1,speed:0,shootCooldown:0,punchCooldown:0,hitFlash:0,giverLetter:c.letter})}const t=36;for(let l=0;l<t;l++){const c=(l*7+19)%64,u=l%4,h=ag(c,u);this.peds.push({id:this.nextPedIdFn(),role:"civilian",name:"Citizen",x:h.x+(this.rng()-.5)*1.4,y:0,z:h.z+(this.rng()-.5)*1.4,vx:0,vz:0,yaw:this.rng()*Math.PI*2,hp:20,maxHp:20,alive:!0,pose:"walk",knockedTimer:0,fleeTimer:0,fleeFromX:0,fleeFromZ:0,walkPhase:this.rng()*Math.PI*2,shirtColor:un(this.rng,Wl.shirts),pantsColor:un(this.rng,Wl.pants),skinColor:un(this.rng,Wl.skins),hairColor:un(this.rng,Wl.hairs),loopBlockIndex:c,loopCorner:(u+1)%4,loopDir:l%2===0?1:-1,speed:1.55+this.rng()*.65,shootCooldown:0,punchCooldown:0,hitFlash:0})}this.spawnParkedCar("corvo_stallion",rt[3]+10,ct[5]-wn,Math.PI/2,"#d13a2e");const s=yi("police");this.spawnParkedCar("sentry_cruiser",s.zoneCenter.x+12,s.zoneCenter.z+5,Math.PI/2,"#1e2530");const o=[["lumen_coupe",rt[4]+12,ct[5]+wn,Math.PI/2],["imperio_sentra",rt[2]-8,ct[4]-wn,-Math.PI/2],["imperio_cab",rt[4]-12,ct[4]+wn,Math.PI/2],["ridgeback_hauler",rt[1]+5,ct[2]-wn,-Math.PI/2],["kessler_bruiser",rt[0]+12,ct[5]+wn,Math.PI/2],["corvo_stallion",rt[5]-12,ct[7]+wn,Math.PI/2],["imperio_sentra",rt[6]+4,ct[6]-wn,-Math.PI/2],["lumen_coupe",rt[3]+15,ct[7]-wn,-Math.PI/2],["ridgeback_hauler",rt[5]+14,ct[1]+wn,Math.PI/2]];for(const[l,c,u,h]of o)this.spawnParkedCar(l,c,u,h,un(this.rng,zn[l].colors));for(let l=0;l<20;l++){const c=l===4||l===13,u=c?"sentry_cruiser":un(this.rng,Xx),h=Math.floor(this.rng()*this.roadGraph.nodes.length),f=this.roadGraph.nodes[h],v=f.neighbors[Math.floor(this.rng()*f.neighbors.length)%f.neighbors.length],p=this.roadGraph.getLanePoint(h,v),g=(f.x+this.roadGraph.nodes[v].x)*.5+-p.dz*wn,S=(f.z+this.roadGraph.nodes[v].z)*.5+p.dx*wn,M=Math.atan2(p.dx,p.dz);if(qt(g,S,this.player.x,this.player.z)<16)continue;const w=zn[u];this.vehicles.push({id:this.nextVehicleId(),kind:u,x:g,y:0,z:S,yaw:M,speed:8,vx:p.dx*8,vz:p.dz*8,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:un(this.rng,w.colors),hp:w.hp,maxHp:w.hp,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:c?"police":"civilian",parked:!1,lockedMission:null,aiPath:[h,v],aiTargetNode:v,aiLaneOffset:wn,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:this.rng()*6,aiOccupants:c?2:1,aiPulledUp:!1,hitFlash:0})}}spawnParkedCar(e,t,s,o,l){const c=zn[e];this.vehicles.push({id:this.nextVehicleId(),kind:e,x:t,y:0,z:s,yaw:o,speed:0,vx:0,vz:0,steerAngle:0,wheelSpin:0,bodyRoll:0,bodyPitch:0,color:l,hp:c.hp,maxHp:c.hp,wrecked:!1,sirenOn:!1,hornOn:!1,driverType:"none",parked:!0,lockedMission:null,aiPath:[],aiTargetNode:0,aiLaneOffset:0,aiWaitTimer:0,aiStuckTimer:0,aiOvertakeSide:0,aiOvertakeTimer:0,aiSirenPhase:0,aiOccupants:0,aiPulledUp:!1,hitFlash:0})}advance(e,t){const s=Math.min(e,.05);this.accumulator+=s;const o=Ae.gameplay.fixedDt;t.pausePressed&&(this.phase==="playing"||this.phase==="paused")&&(this.phase=this.phase==="paused"?"playing":"paused"),t.mapPressed&&(this.phase==="playing"||this.phase==="paused")&&(this.phase==="paused"&&this.menuTab==="MAP"?this.phase="playing":(this.phase="paused",this.menuTab="MAP"));let l=!0;for(;this.accumulator>=o;){const c=l?t:{...t,interactPressed:!1,attackPressed:!1,switchWeaponPressed:!1,cameraCyclePressed:!1,mapPressed:!1,pausePressed:!1,lookYawDelta:0,lookPitchDelta:0};this.fixedStep(o,c),this.accumulator-=o,l=!1}}fixedStep(e,t){if(this.phase==="paused")return;const s=this.phase==="wasted"?e*.25:e;if(this.simTime+=s,this.settings.timePreset==="auto"&&(this.timeOfDayHours+=e/60,this.timeOfDayHours>=24&&(this.timeOfDayHours-=24,this.dayCount++)),this.helpTimer>0&&(this.helpTimer=Math.max(0,this.helpTimer-e)),this.vehicleLabelTimer>0&&(this.vehicleLabelTimer=Math.max(0,this.vehicleLabelTimer-e)),this.resprayFlash>0&&(this.resprayFlash=Math.max(0,this.resprayFlash-e*1.4)),this.resprayCooldown>0&&(this.resprayCooldown=Math.max(0,this.resprayCooldown-e)),this.hitVignette>0&&(this.hitVignette=Math.max(0,this.hitVignette-e*2.5)),this.moneyDelta&&(this.moneyDelta.ttl-=e,this.moneyDelta.ttl<=0&&(this.moneyDelta=null)),this.phase==="wasted"||this.phase==="busted"){this.wastedBustedTimer-=e,Km(this.camera,this.player,null,this.phase,0,0,this.settings.invertLook,e,this.layout.colliders),this.wastedBustedTimer<=0&&this.respawnAfterDown();return}this.stats.timePlayedSec+=e;const o=this.player.inVehicleId!==null?this.vehicles.find(v=>v.id===this.player.inVehicleId)??null:null,l=this.demoMode?d_(this.demoBot,this.player,o,this.mission,this.wanted,this.roadGraph,this.camera.yaw,s):t;if(l.cameraCyclePressed&&(this.camera.distanceMode=(this.camera.distanceMode+1)%3),l.switchWeaponPressed&&this.player.inVehicleId===null&&(this.player.weapon=this.player.weapon==="fists"?"pistol":"fists"),l.interactPressed){if(o){const v=zn[o.kind],p=Math.hypot(o.vx,o.vz),g=o.x-Math.cos(o.yaw)*(v.width*.72+.85),S=o.z+Math.sin(o.yaw)*(v.width*.72+.85);this.player.inVehicleId=null,this.player.x=g,this.player.z=S,this.player.y=An(g,S),o.driverType="none",o.hornOn=!1,this.emit({type:"door"}),p>9.5?(this.player.pose="tumble",this.player.knockedTimer=1,this.player.vx=o.vx*.55,this.player.vz=o.vz*.55,this.damagePlayer(8,"car")):(this.player.pose="idle",this.player.vx=0,this.player.vz=0)}else if(this.player.enteringVehicleId===null){const v=$m(this.player,this.vehicles,5.8);if(v){const p=v.kind==="sentry_cruiser"||v.driverType==="police",g=v.driverType==="civilian";(v.driverType==="civilian"||v.driverType==="police")&&Jx(v,this.peds,this.nextPedIdFn),v.driverType="player",v.parked=!1,this.player.enteringVehicleId=v.id,this.player.enterTimer=0,this.stats.carsStolen++,this.lastVehicleName=zn[v.kind].name,this.vehicleLabelTimer=3.2,p?qi(this.wanted,this.stats,Math.max(this.wanted.stars,2),this.player.x,this.player.z):g&&Rc(this.player.x,this.player.z,this.peds,this.vehicles,45)&&qi(this.wanted,this.stats,1,this.player.x,this.player.z)}}}const c=this.player.inVehicleId!==null?this.vehicles.find(v=>v.id===this.player.inVehicleId)??null:null;if(c){l.hornHeld&&(c.hornOn||this.emit({type:"horn"}));const v=jl(c,{throttle:l.forward,steer:l.right,handbrake:l.jumpOrBrake,horn:l.hornHeld},s,this.layout.colliders,this.emit,!0);this.stats.distanceMeters+=v,this.player.x=c.x,this.player.y=c.y,this.player.z=c.z,this.player.yaw=c.yaw,this.player.pose="drive",this.checkRespray(c)}else{const v=Qx(this.player,l,this.camera.yaw,s,this.layout.colliders,this.vehicles,this.emit,this.simTime);this.stats.distanceMeters+=v}for(let v=0;v<this.vehicles.length;v++){const p=this.vehicles[v];if(!(c&&p.id===c.id))if(p.driverType==="police"&&this.wanted.stars>0&&!p.wrecked){const g=t_(p,this.player,this.player.x,this.player.z,this.wanted.stars,s);jl(p,g,s,this.layout.colliders,this.emit,!1)}else if(p.driverType==="civilian"||p.driverType==="police"&&this.wanted.stars===0){p.sirenOn=!1;const g=e_(p,this.vehicles,this.player,this.roadGraph,s,this.rng);jl(p,g,s,this.layout.colliders,this.emit,!1)}else jl(p,{throttle:0,steer:0,handbrake:!0,horn:!1},s,this.layout.colliders,this.emit,!1)}const u=n_(this.vehicles,(c==null?void 0:c.id)??null,this.emit);u>7&&(this.camera.shake=Math.min(1,u/22));for(let v=0;v<this.peds.length;v++)Kx(this.peds[v],this.player,s,this.layout.colliders);c_(this.vehicles,this.peds,(c==null?void 0:c.id)??null,this.wanted,this.stats,this.player,this.emit),o_(this.player,this.peds,this.camera.yaw);const h={player:this.player,peds:this.peds,vehicles:this.vehicles,wanted:this.wanted,stats:this.stats,tracers:this.tracers,sparks:this.sparks,colliders:this.layout.colliders,timeNow:this.simTime,nextFxId:this.nextFxIdFn,emit:this.emit,onDamagePlayer:(v,p)=>this.damagePlayer(v,p),onBusted:()=>this.triggerBusted()};(l.attackPressed||l.attackHeld&&this.player.weapon==="pistol")&&a_(h,this.camera.yaw),l_(h,s),r_(this.wanted,this.player,this.vehicles,this.peds,s,this.nextVehicleId,this.nextPedIdFn,this.rng);const f={mission:this.mission,player:this.player,vehicles:this.vehicles,peds:this.peds,pickups:this.pickups,wanted:this.wanted,stats:this.stats,addMoney:this.addMoney,nextVehicleId:this.nextVehicleId,nextPedId:this.nextPedIdFn,nextPickupId:this.nextPickupIdFn,emit:this.emit};f_(f,s);for(let v=this.tracers.length-1;v>=0;v--)this.tracers[v].ttl-=s,this.tracers[v].ttl<=0&&this.tracers.splice(v,1);for(let v=this.sparks.length-1;v>=0;v--){const p=this.sparks[v];p.x+=p.vx*s,p.y+=p.vy*s,p.z+=p.vz*s,p.vy-=9.8*s,p.ttl-=s,p.ttl<=0&&this.sparks.splice(v,1)}this.gpsTimer-=e,this.gpsTimer<=0&&(this.gpsTimer=.45,this.refreshGpsRoute()),Km(this.camera,this.player,c,this.phase,l.lookYawDelta,l.lookPitchDelta,this.settings.invertLook,e,this.layout.colliders)}checkRespray(e){if(this.resprayCooldown>0)return;const t=yi("respray");if(qt(e.x,e.z,t.zoneCenter.x,t.zoneCenter.z)<t.zoneRadius&&Math.abs(e.speed)<15&&(this.wanted.stars>0||e.hp<e.maxHp*.98)){const s=Ym.filter(l=>l!==e.color),o=un(this.rng,s.length?s:Ym);i_(e,o),Sc(this.wanted),this.addMoney(-250),this.stats.respraysUsed++,this.resprayFlash=1,this.resprayCooldown=5,this.emit({type:"respray"})}}damagePlayer(e,t){if(this.phase!=="playing")return;this.player.lastDamageTime=this.simTime,this.hitVignette=Math.min(1,this.hitVignette+.55),this.camera.shake=Math.min(1,this.camera.shake+.25);let s=e;if(this.player.armour>0){const o=Math.min(this.player.armour,s*.7);this.player.armour-=o,s-=o}this.player.health=Math.max(0,this.player.health-s),this.player.health<=0&&this.triggerWasted()}triggerWasted(){this.phase="wasted",this.player.pose="knocked",this.player.inVehicleId=null,this.wastedBustedTimer=3.8,this.stats.timesWasted++,this.mission.activeId&&So(this.makeMissionCtx(),"You were wasted."),this.emit({type:"wasted"})}triggerBusted(){this.phase==="playing"&&(this.phase="busted",this.player.pose="hands_up",this.player.inVehicleId=null,this.wastedBustedTimer=3.2,this.stats.timesBusted++,this.mission.activeId&&So(this.makeMissionCtx(),"You were busted."),this.emit({type:"busted"}))}respawnAfterDown(){const e=this.phase==="wasted",t=e?yi("hospital").spawnPos:yi("police").spawnPos,s=e?Ae.economy.hospitalBill:Ae.economy.bailCostBase*Math.max(1,this.wanted.stars);this.addMoney(-s),Sc(this.wanted),this.player.x=t.x,this.player.z=t.z,this.player.y=0,this.player.vx=0,this.player.vy=0,this.player.vz=0,this.player.health=this.player.maxHealth,this.player.armour=e?0:25,this.player.pose="idle",this.player.inVehicleId=null,this.player.enteringVehicleId=null,this.phase="playing"}makeMissionCtx(){return{mission:this.mission,player:this.player,vehicles:this.vehicles,peds:this.peds,pickups:this.pickups,wanted:this.wanted,stats:this.stats,addMoney:this.addMoney,nextVehicleId:this.nextVehicleId,nextPedId:this.nextPedIdFn,nextPickupId:this.nextPickupIdFn,emit:this.emit}}refreshGpsRoute(){this.mission.activeId&&this.mission.targetPos?(this.gpsRoute=this.roadGraph.findRoute(this.player.x,this.player.z,this.mission.targetPos.x,this.mission.targetPos.z),this.gpsColor=Ae.colors.hudGold):this.waypoint?(this.gpsRoute=this.roadGraph.findRoute(this.player.x,this.player.z,this.waypoint.x,this.waypoint.z),this.gpsColor=Ae.colors.hudPurple):this.gpsRoute=[]}setWaypoint(e){this.waypoint=e,this.refreshGpsRoute()}setMenuTab(e){this.menuTab=e}setPaused(e){this.phase==="wasted"||this.phase==="busted"||(this.phase=e?"paused":"playing")}updateSettings(e){this.settings={...this.settings,...e}}resetNewGame(){this.money=Ae.economy.startMoney,this.mission.completedIds=[],this.mission.activeId=null,this.mission.outcome=null,this.mission.subtitle=[],this.mission.targetPos=null,this.stats={timePlayedSec:0,distanceMeters:0,carsStolen:0,peopleKnockedDown:0,shotsFired:0,maxStars:0,timesWasted:0,timesBusted:0,respraysUsed:0},Sc(this.wanted),this.player.x=ma.x,this.player.z=ma.z,this.player.y=0,this.player.inVehicleId=null,this.player.health=this.player.maxHealth,this.player.armour=50,this.phase="playing",this.waypoint=null,this.gpsRoute=[]}getSaveData(){return{money:this.money,completedIds:[...this.mission.completedIds],stats:{...this.stats},settings:{...this.settings}}}getHudSnapshot(){const e=this.player.inVehicleId!==null?this.vehicles.find(c=>c.id===this.player.inVehicleId)??null:null;let t=null;if(!e&&this.phase==="playing"&&this.player.enteringVehicleId===null){if($m(this.player,this.vehicles,5.5))t=Ae.words.pressEnterVehicle;else for(const u of Kr)if(!this.mission.activeId&&qt(this.player.x,this.player.z,u.markerPos.x,u.markerPos.z)<6){t=`Walk into marker to start ${u.title}`;break}}const s=[];for(const c of Nc)c.blipLetter&&s.push({id:`lot_${c.id}`,x:c.zoneCenter.x,z:c.zoneCenter.z,kind:c.id==="respray"?"respray":c.id==="hospital"?"hospital":"police",label:c.blipLetter,color:c.blipColor??"#ffffff"});if(!this.mission.activeId)for(const c of Kr)s.push({id:`mission_${c.id}`,x:c.markerPos.x,z:c.markerPos.z,kind:"giver",label:c.giverLetter,color:this.mission.completedIds.includes(c.id)?"#a6c7a8":"#f0c850"});for(const c of this.vehicles)c.kind==="sentry_cruiser"&&c.driverType==="police"&&this.wanted.stars>0&&!c.wrecked&&s.push({id:`copcar_${c.id}`,x:c.x,z:c.z,kind:"cop",color:"#c8262e",flashing:!0});if(this.mission.activeId&&this.mission.targetPos){const c={yellow:Ae.colors.hudGold,blue:Ae.colors.hudBlue,red:Ae.colors.hudRed,green:Ae.colors.hudGreen};s.push({id:"mission_target",x:this.mission.targetPos.x,z:this.mission.targetPos.z,kind:this.mission.activeId==="rush_hour"&&this.mission.stage===1?"checkpoint":"target",color:c[this.mission.targetColor]})}this.waypoint&&s.push({id:"waypoint",x:this.waypoint.x,z:this.waypoint.z,kind:"waypoint",color:Ae.colors.hudPurple});let o=null,l=null;if(this.mission.activeId==="rush_hour"&&this.mission.stage===1){o={label:Ae.words.checkpoint,value:`${this.mission.checkpointIndex}/${this.mission.checkpoints.length}`};const c=Math.max(0,(this.mission.timeLimit??95)-this.mission.timer);l={label:Ae.words.time.toUpperCase(),value:Kh(c),urgent:c<15}}return{phase:this.phase,menuTab:this.menuTab,timeOfDayHours:this.timeOfDayHours,dayCount:this.dayCount,money:this.money,moneyDelta:this.moneyDelta?{...this.moneyDelta}:null,health:this.player.health,maxHealth:this.player.maxHealth,armour:this.player.armour,maxArmour:this.player.maxArmour,weapon:this.player.weapon,ammo:this.player.ammo,maxAmmo:this.player.maxAmmo,stars:this.wanted.stars,starsFlashing:this.wanted.flashing,evading:this.wanted.evading,districtName:Ox(this.player.x,this.player.z),streetName:Bx(this.player.x,this.player.z),vehicleName:e?zn[e.kind].name:this.lastVehicleName,vehicleLabelTimer:this.vehicleLabelTimer,vehicleSpeedKmh:e?Math.round(Math.abs(e.speed)*3.6):0,inVehicle:!!e,playerX:this.player.x,playerZ:this.player.z,playerYaw:this.player.yaw,cameraYaw:this.camera.yaw,reticleVisible:!e&&this.player.weapon==="pistol"&&this.phase==="playing",reticleRed:this.player.lockTargetIsCop,reticleLocked:this.player.lockTargetId!==null,helpTimer:this.helpTimer,contextPrompt:t,subtitle:this.mission.subtitle,titleCard:this.mission.titleCardTimer>0?{title:this.mission.titleCardText,sub:this.mission.titleCardSub,timer:this.mission.titleCardTimer}:null,missionOutcome:this.mission.outcome?{...this.mission.outcome}:null,activeMissionId:this.mission.activeId,missionTitle:this.mission.activeId?Zi(this.mission.activeId).title:null,missionProgressRow:o,missionTimeRow:l,wastedBustedTimer:this.wastedBustedTimer,blips:s,gpsRoute:this.gpsRoute,gpsColor:this.gpsColor,waypoint:this.waypoint,completedIds:[...this.mission.completedIds],stats:{...this.stats},settings:{...this.settings},demoMode:this.demoMode,demoLabel:this.demoBot.phaseLabel,resprayFlash:this.resprayFlash,hitVignette:this.hitVignette}}}function v_({hud:i}){const e=t=>{switch(t){case"yellow":return Ae.colors.hudGold;case"blue":return Ae.colors.hudBlue;case"red":return Ae.colors.hudRed;case"green":return Ae.colors.hudGreen;default:return"#ffffff"}};return J.jsxs(J.Fragment,{children:[i.hitVignette>.02&&J.jsx("div",{style:{position:"fixed",inset:0,pointerEvents:"none",background:`radial-gradient(circle, transparent 48%, rgba(200,38,46,${i.hitVignette*.55}) 100%)`,zIndex:18}}),i.resprayFlash>.02&&J.jsx("div",{style:{position:"fixed",inset:0,pointerEvents:"none",background:`rgba(255,255,255,${i.resprayFlash*.72})`,zIndex:35}}),i.reticleVisible&&J.jsx("div",{style:{position:"fixed",left:"50%",top:"50%",width:i.reticleLocked?22:14,height:i.reticleLocked?22:14,transform:"translate(-50%, -50%)",borderRadius:"50%",border:`2px solid ${i.reticleRed?Ae.colors.hudRed:i.reticleLocked?Ae.colors.hudGold:"#ffffff"}`,boxShadow:"0 0 4px rgba(0,0,0,0.85)",pointerEvents:"none",zIndex:19,transition:"width 0.1s, height 0.1s"},children:J.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",width:4,height:4,borderRadius:"50%",transform:"translate(-50%, -50%)",background:i.reticleRed?Ae.colors.hudRed:"#ffffff"}})}),i.helpTimer>0&&i.phase==="playing"&&!i.demoMode&&J.jsxs("div",{style:{position:"fixed",top:18,left:20,maxWidth:310,background:"rgba(10, 12, 16, 0.78)",borderLeft:`3px solid ${Ae.colors.hudGold}`,padding:"10px 14px",fontSize:13,lineHeight:1.45,color:"#f2f4f8",pointerEvents:"none",zIndex:25,opacity:i.helpTimer<1.5?i.helpTimer/1.5:1},children:[J.jsx("div",{className:"hud-condensed",style:{fontSize:14,fontWeight:700,color:Ae.colors.hudGold,marginBottom:4},children:"PALMERA CITY — CONTROLS"}),J.jsxs("div",{children:[J.jsx("b",{children:"WASD"})," Move / Drive  •  ",J.jsx("b",{children:"Mouse"})," Look"]}),J.jsxs("div",{children:[J.jsx("b",{children:"Shift"})," Sprint  •  ",J.jsx("b",{children:"Space"})," Jump / Handbrake"]}),J.jsxs("div",{children:[J.jsx("b",{children:"F"})," Enter/Exit Car  •  ",J.jsx("b",{children:"Click / J"})," Attack  •  ",J.jsx("b",{children:"Q"})," Weapon"]}),J.jsxs("div",{children:[J.jsx("b",{children:"H"})," Horn  •  ",J.jsx("b",{children:"V"})," Camera  •  ",J.jsx("b",{children:"M"})," Map  •  ",J.jsx("b",{children:"Esc"})," Pause"]})]}),i.demoMode&&J.jsx("div",{style:{position:"fixed",top:18,left:"50%",transform:"translateX(-50%)",background:"rgba(10,12,16,0.82)",border:`1px solid ${Ae.colors.hudGold}`,padding:"5px 16px",borderRadius:20,fontSize:13,fontWeight:700,letterSpacing:"0.08em",color:Ae.colors.hudGold,pointerEvents:"none",zIndex:30},children:i.demoLabel}),i.contextPrompt&&!i.demoMode&&J.jsx("div",{style:{position:"fixed",top:i.helpTimer>0?136:20,left:20,background:"rgba(10, 12, 16, 0.82)",padding:"7px 14px",borderRadius:3,fontSize:14,fontWeight:600,pointerEvents:"none",zIndex:25},children:i.contextPrompt}),i.titleCard&&i.phase==="playing"&&J.jsxs("div",{className:"banner-anim",style:{position:"fixed",left:0,right:0,top:"28%",textAlign:"center",pointerEvents:"none",zIndex:32},children:[J.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:56,fontWeight:800,color:"#fff",letterSpacing:"0.06em"},children:i.titleCard.title}),J.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:22,fontWeight:600,color:Ae.colors.hudGold},children:i.titleCard.sub})]}),i.missionOutcome&&J.jsxs("div",{className:"banner-anim",style:{position:"fixed",left:0,right:0,top:"32%",background:"rgba(0, 0, 0, 0.78)",borderTop:`2px solid ${i.missionOutcome.passed?Ae.colors.hudGold:Ae.colors.hudRed}`,borderBottom:`2px solid ${i.missionOutcome.passed?Ae.colors.hudGold:Ae.colors.hudRed}`,padding:"22px 24px",textAlign:"center",pointerEvents:"none",zIndex:36},children:[J.jsx("div",{className:"wordmark",style:{fontSize:48,color:i.missionOutcome.passed?Ae.colors.hudGold:Ae.colors.hudRed},children:i.missionOutcome.title}),J.jsx("div",{className:"hud-condensed",style:{fontSize:22,color:"#e6e8ec",marginTop:4},children:i.missionOutcome.reason}),i.missionOutcome.passed&&J.jsxs("div",{style:{display:"inline-flex",gap:32,marginTop:14,fontSize:18,fontWeight:600},children:[J.jsxs("div",{children:[J.jsx("span",{style:{color:"rgba(255,255,255,0.65)",marginRight:8},children:Ae.words.reward}),J.jsx("span",{style:{color:Ae.colors.hudGreen},children:wo(i.missionOutcome.reward)})]}),J.jsxs("div",{children:[J.jsx("span",{style:{color:"rgba(255,255,255,0.65)",marginRight:8},children:Ae.words.time}),J.jsx("span",{style:{color:"#fff"},children:Kh(i.missionOutcome.duration)})]})]})]}),(i.phase==="wasted"||i.phase==="busted")&&J.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(20, 22, 26, 0.45)",backdropFilter:"grayscale(1) contrast(1.1)",display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none",zIndex:40},children:J.jsx("div",{className:"banner-anim",style:{width:"100%",padding:"28px 0",background:"linear-gradient(90deg, transparent, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.85) 80%, transparent)",textAlign:"center"},children:J.jsx("div",{className:"wordmark",style:{fontSize:64,color:i.phase==="wasted"?Ae.colors.hudRed:Ae.colors.hudBlue},children:i.phase==="wasted"?Ae.words.wasted:Ae.words.busted})})}),i.subtitle.length>0&&i.phase==="playing"&&J.jsx("div",{style:{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",maxWidth:"58vw",textAlign:"center",pointerEvents:"none",zIndex:24},children:J.jsx("span",{className:"text-outline",style:{fontSize:20,fontWeight:600,lineHeight:1.3,background:"rgba(0,0,0,0.38)",padding:"4px 12px",borderRadius:4},children:i.subtitle.map((t,s)=>J.jsx("span",{style:{color:e(t.color)},children:t.text},s))})})]})}function x_({hud:i,onClose:e,onTabChange:t,onSetWaypoint:s,onUpdateSettings:o,onNewGame:l}){const c=Un.useRef(null),u=460,h=880;Un.useEffect(()=>{if(i.menuTab!=="MAP")return;const p=c.current;if(!p)return;const g=p.getContext("2d");if(!g)return;const S=(T,P)=>({x:(T+h/2)/h*u,y:(P+h/2)/h*u});g.fillStyle="#25313d",g.fillRect(0,0,u,u),g.fillStyle=Ae.colors.hudRadarWater;const M=S(0,Ft.seaStartZ).y;g.fillRect(0,M,u,u-M);const w=S(Ft.harborEdgeX,0).x;g.fillRect(0,0,w,u),g.fillStyle="#b5a37a";const x=S(-et-14,Ft.beachStartZ),y=S(et+60,Ft.seaStartZ);g.fillRect(x.x,x.y,y.x-x.x,y.y-x.y);const L=S(-et,-et),I=S(et,et);g.fillStyle="#6c737d",g.fillRect(L.x,L.y,I.x-L.x,I.y-L.y);for(let T=0;T<yn;T++)for(let P=0;P<yn;P++){const N=ba(P,T),R=S(N.minX,N.minZ),A=S(N.maxX,N.maxZ),z=Uc(P,T);g.fillStyle=(z==null?void 0:z.id)==="park"?"#3d7a47":"#2a2f38",g.fillRect(R.x,R.y,A.x-R.x,A.y-R.y)}g.fillStyle="rgba(255,255,255,0.42)",g.font='bold 13px "Barlow Condensed", sans-serif',g.textAlign="center";const E=[[xo.vista_hills.toUpperCase(),-60,-245],[xo.downtown.toUpperCase(),0,-25],[xo.mercado.toUpperCase(),220,10],[xo.harbor.toUpperCase(),-255,80],[xo.palm_beach.toUpperCase(),40,270]];for(const[T,P,N]of E){const R=S(P,N);g.fillText(T,R.x,R.y)}if(i.gpsRoute.length>1){g.strokeStyle=i.gpsColor,g.lineWidth=4,g.lineCap="round",g.beginPath();const T=S(i.gpsRoute[0].x,i.gpsRoute[0].z);g.moveTo(T.x,T.y);for(let P=1;P<i.gpsRoute.length;P++){const N=S(i.gpsRoute[P].x,i.gpsRoute[P].z);g.lineTo(N.x,N.y)}g.stroke()}for(const T of i.blips){const P=S(T.x,T.z);g.fillStyle=T.color,g.beginPath(),g.arc(P.x,P.y,T.label?9:6,0,Math.PI*2),g.fill(),g.strokeStyle="#000",g.lineWidth=1.5,g.stroke(),T.label&&(g.fillStyle="#000",g.font='bold 11px "Barlow Condensed", sans-serif',g.textAlign="center",g.textBaseline="middle",g.fillText(T.label,P.x,P.y+.5))}const O=S(i.playerX,i.playerZ);g.fillStyle="#ffffff",g.strokeStyle="#000000",g.lineWidth=2,g.beginPath(),g.arc(O.x,O.y,6,0,Math.PI*2),g.fill(),g.stroke()},[i,u]);const f=p=>{const g=p.currentTarget.getBoundingClientRect(),S=(p.clientX-g.left)/g.width,M=(p.clientY-g.top)/g.height,w=(S-.5)*h,x=(M-.5)*h;s({x:w,z:x})},v=Math.round(i.completedIds.length/Kr.length*100);return J.jsxs("div",{style:{position:"fixed",inset:0,background:"rgba(10, 12, 16, 0.9)",backdropFilter:"blur(6px)",display:"flex",flexDirection:"column",zIndex:50,padding:"26px 40px"},children:[J.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",borderBottom:"1px solid rgba(255,255,255,0.18)",paddingBottom:14},children:[J.jsxs("div",{children:[J.jsx("div",{className:"wordmark",style:{fontSize:34,color:"#fff",lineHeight:1},children:Ae.title}),J.jsxs("div",{className:"hud-condensed",style:{fontSize:16,color:Ae.colors.hudGold,marginTop:2},children:[Ae.cityName.toUpperCase()," — ",Ae.playerName.toUpperCase()]})]}),J.jsxs("div",{style:{display:"flex",alignItems:"center",gap:24,fontSize:15},children:[J.jsxs("div",{style:{textAlign:"right"},children:[J.jsxs("div",{style:{color:"rgba(255,255,255,0.65)",fontSize:12},children:["DAY ",i.dayCount,"  •  ",Yx(i.timeOfDayHours)]}),J.jsx("div",{className:"hud-money",style:{fontSize:26,color:Ae.colors.hudGreen},children:wo(i.money)})]}),J.jsx("button",{onClick:e,style:{background:"#fff",color:"#000",border:"none",padding:"8px 18px",fontFamily:"'Barlow Condensed', sans-serif",fontSize:16,fontWeight:700,cursor:"pointer"},children:"RESUME"})]})]}),J.jsx("div",{style:{display:"flex",gap:6,marginTop:14,marginBottom:18},children:Ae.words.menuTabs.map(p=>{const g=i.menuTab===p;return J.jsx("button",{onClick:()=>t(p),style:{flex:1,maxWidth:180,padding:"9px 14px",background:g?"#fff":"rgba(255,255,255,0.08)",color:g?"#000":"#fff",border:"none",borderTop:`3px solid ${g?Ae.colors.hudGold:"transparent"}`,fontFamily:"'Barlow Condensed', sans-serif",fontSize:17,fontWeight:700,letterSpacing:"0.06em",cursor:"pointer"},children:p},p)})}),J.jsxs("div",{style:{flex:1,overflowY:"auto",display:"flex",gap:28,alignItems:"flex-start"},children:[i.menuTab==="MAP"&&J.jsxs(J.Fragment,{children:[J.jsx("canvas",{ref:c,width:u,height:u,onClick:f,style:{width:Math.min(u,460),maxWidth:"100%",aspectRatio:"1",border:"2px solid rgba(255,255,255,0.28)",cursor:"crosshair"}}),J.jsxs("div",{style:{minWidth:220,display:"flex",flexDirection:"column",gap:10},children:[J.jsx("div",{className:"hud-condensed",style:{fontSize:20,fontWeight:700,color:Ae.colors.hudGold},children:"LEGEND"}),J.jsx("div",{style:{fontSize:14,color:"rgba(255,255,255,0.8)"},children:"Click anywhere on the map to drop a purple GPS waypoint."}),J.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:7,fontSize:14,marginTop:4},children:[J.jsxs("div",{children:[J.jsx("b",{style:{color:"#f0c850"},children:"R / D / V"})," — Story Missions"]}),J.jsxs("div",{children:[J.jsx("b",{style:{color:"#f0c850"},children:"S"})," — Respray Shop ($250)"]}),J.jsxs("div",{children:[J.jsx("b",{style:{color:"#5ec96f"},children:"H"})," — Palmera General"]}),J.jsxs("div",{children:[J.jsx("b",{style:{color:"#5aa9e6"},children:"P"})," — PCPD Station"]}),J.jsxs("div",{children:[J.jsx("b",{style:{color:"#b26ef0"},children:"●"})," — Your Waypoint"]}),J.jsxs("div",{children:[J.jsx("b",{style:{color:"#fff"},children:"●"})," — ",Ae.playerName]})]}),i.waypoint&&J.jsx("button",{onClick:()=>s(null),style:{marginTop:8,padding:"7px 14px",background:"rgba(178,110,240,0.25)",border:"1px solid #b26ef0",color:"#fff",cursor:"pointer"},children:"Clear Waypoint"}),J.jsx("div",{style:{marginTop:12,fontSize:13,color:"rgba(255,255,255,0.55)"},children:Nc.map(p=>p.name).join(" • ")})]})]}),i.menuTab==="BRIEF"&&J.jsxs("div",{style:{maxWidth:680,display:"flex",flexDirection:"column",gap:14},children:[J.jsx("div",{className:"hud-condensed",style:{fontSize:22,fontWeight:700,color:Ae.colors.hudGold},children:"STORY JOBS"}),Kr.map(p=>{const g=i.completedIds.includes(p.id),S=i.activeMissionId===p.id;return J.jsxs("div",{style:{background:"rgba(255,255,255,0.06)",borderLeft:`4px solid ${g?Ae.colors.hudGreen:S?Ae.colors.hudGold:"#5a6270"}`,padding:"12px 16px"},children:[J.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[J.jsxs("div",{className:"hud-condensed",style:{fontSize:20,fontWeight:700},children:[p.title," ",J.jsxs("span",{style:{color:"rgba(255,255,255,0.55)",fontSize:15},children:["(",p.giver,")"]})]}),J.jsx("div",{className:"hud-condensed",style:{fontSize:15,fontWeight:700,color:g?Ae.colors.hudGreen:S?Ae.colors.hudGold:"#cfd5dc"},children:g?"PASSED":S?"ACTIVE":wo(p.reward)})]}),J.jsx("div",{style:{fontSize:14,color:"rgba(255,255,255,0.78)",marginTop:4},children:p.description})]},p.id)})]}),i.menuTab==="STATS"&&J.jsxs("div",{style:{maxWidth:520,width:"100%"},children:[J.jsx("div",{className:"hud-condensed",style:{fontSize:22,fontWeight:700,color:Ae.colors.hudGold,marginBottom:12},children:"PALMERA CITY STATS"}),[["Progress",`${v}% (${i.completedIds.length}/${Kr.length})`],["Time Played",Kh(i.stats.timePlayedSec)],["Distance Traveled",`${(i.stats.distanceMeters/1e3).toFixed(2)} km`],["Cars Stolen",String(i.stats.carsStolen)],["People Knocked Down",String(i.stats.peopleKnockedDown)],["Shots Fired",String(i.stats.shotsFired)],["Max Wanted Stars",String(i.stats.maxStars)],["Times Wasted",String(i.stats.timesWasted)],["Times Busted",String(i.stats.timesBusted)],["Resprays Used",String(i.stats.respraysUsed)]].map(([p,g])=>J.jsxs("div",{style:{display:"flex",justifyContent:"space-between",padding:"8px 12px",borderBottom:"1px solid rgba(255,255,255,0.1)",fontSize:15},children:[J.jsx("span",{style:{color:"rgba(255,255,255,0.72)"},children:p}),J.jsx("span",{style:{fontWeight:700},children:g})]},p))]}),i.menuTab==="SETTINGS"&&J.jsxs("div",{style:{maxWidth:520,width:"100%",display:"flex",flexDirection:"column",gap:14},children:[J.jsx("div",{className:"hud-condensed",style:{fontSize:22,fontWeight:700,color:Ae.colors.hudGold},children:"SETTINGS"}),J.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[J.jsx("span",{children:"Time of Day"}),J.jsxs("select",{value:i.settings.timePreset,onChange:p=>o({timePreset:p.target.value}),style:{background:"#1e242e",color:"#fff",border:"1px solid #555",padding:"5px 10px"},children:[J.jsx("option",{value:"auto",children:"Auto (Cycle)"}),J.jsx("option",{value:"day",children:"Day"}),J.jsx("option",{value:"sunset",children:"Sunset"}),J.jsx("option",{value:"night",children:"Night"})]})]}),J.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[J.jsxs("span",{children:["Mouse Sensitivity (",i.settings.mouseSensitivity.toFixed(1),")"]}),J.jsx("input",{type:"range",min:"0.3",max:"2.2",step:"0.1",value:i.settings.mouseSensitivity,onChange:p=>o({mouseSensitivity:parseFloat(p.target.value)})})]}),J.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[J.jsxs("span",{children:["Volume (",Math.round(i.settings.volume*100),"%)"]}),J.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:i.settings.volume,onChange:p=>o({volume:parseFloat(p.target.value)})})]}),J.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[J.jsx("span",{children:"Invert Mouse Look"}),J.jsx("input",{type:"checkbox",checked:i.settings.invertLook,onChange:p=>o({invertLook:p.target.checked})})]}),J.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[J.jsx("span",{children:"Shadows"}),J.jsx("input",{type:"checkbox",checked:i.settings.shadows,onChange:p=>o({shadows:p.target.checked})})]}),J.jsxs("label",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[J.jsx("span",{children:"Rotate Radar"}),J.jsx("input",{type:"checkbox",checked:i.settings.rotateRadar,onChange:p=>o({rotateRadar:p.target.checked})})]}),J.jsx("div",{style:{marginTop:8},children:J.jsx("button",{onClick:l,style:{background:"rgba(200,38,46,0.28)",border:`1px solid ${Ae.colors.hudRed}`,color:"#fff",padding:"8px 18px",fontWeight:700,cursor:"pointer"},children:"Start a New Game"})}),J.jsxs("div",{style:{fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.5,marginTop:6},children:[J.jsx("b",{children:"Controls:"})," WASD move/drive • Mouse look (click locks pointer, drag works) • Shift sprint • Space jump/handbrake • F enter/exit • Click/J attack • Q weapon • H horn • V camera • M map • Esc pause"]})]})]})]})}function __({hud:i,isMobile:e}){const t=Un.useRef(null),s=e?132:178;Un.useEffect(()=>{const c=t.current;if(!c)return;const u=c.getContext("2d");if(!u)return;const h=Math.min(window.devicePixelRatio||1,2);c.width=s*h,c.height=s*h,u.setTransform(h,0,0,h,0,0);const f=s/2,v=s/2,p=s/2-4,g=e?.56:.68,S=i.settings.rotateRadar,M=S?i.cameraYaw:0;u.clearRect(0,0,s,s),u.save(),u.beginPath(),u.roundRect(4,4,s-8,s-8,12),u.clip(),u.fillStyle=Ae.colors.hudRadarBg,u.fillRect(0,0,s,s),u.translate(f,v),S&&u.rotate(M),u.scale(g,g),u.translate(-i.playerX,-i.playerZ),u.fillStyle=Ae.colors.hudRadarWater,u.fillRect(-1e3,Ft.seaStartZ,2e3,600),u.fillRect(-1e3,-1e3,1e3+Ft.harborEdgeX,2e3),u.fillStyle="#807558",u.fillRect(-et-16,Ft.beachStartZ,et*2+80,Ft.seaStartZ-Ft.beachStartZ),u.fillStyle=Ae.colors.hudRadarRoad,u.fillRect(-et,-et,et*2,et*2);for(let I=0;I<yn;I++)for(let E=0;E<yn;E++){const O=ba(E,I),T=Uc(E,I);u.fillStyle=(T==null?void 0:T.id)==="park"?Ae.colors.hudRadarPark:"#262b33",u.fillRect(O.minX,O.minZ,En,En)}u.strokeStyle="rgba(255,255,255,0.12)",u.lineWidth=1;for(const I of ct)u.beginPath(),u.moveTo(-et,I),u.lineTo(et,I),u.stroke(),u.beginPath(),u.moveTo(I,-et),u.lineTo(I,et),u.stroke();if(i.gpsRoute.length>1){u.strokeStyle=i.gpsColor,u.lineWidth=5.5,u.lineCap="round",u.lineJoin="round",u.beginPath(),u.moveTo(i.gpsRoute[0].x,i.gpsRoute[0].z);for(let I=1;I<i.gpsRoute.length;I++)u.lineTo(i.gpsRoute[I].x,i.gpsRoute[I].z);u.stroke()}u.restore();const w=(I,E)=>{let O=(I-i.playerX)*g,T=(E-i.playerZ)*g;if(S){const R=Math.cos(M),A=Math.sin(M),z=O*R-T*A,G=O*A+T*R;O=z,T=G}const P=p-10,N=Math.hypot(O,T);return N>P&&(O=O/N*P,T=T/N*P),{x:f+O,y:v+T}},x=Math.floor(Date.now()/220)%2===0;for(const I of i.blips){const E=w(I.x,I.z);u.save(),I.kind==="cop"?(u.fillStyle=x?"#ff333b":"#3d8bff",u.beginPath(),u.arc(E.x,E.y,4.5,0,Math.PI*2),u.fill(),u.strokeStyle="#000",u.lineWidth=1.2,u.stroke()):I.label?(u.fillStyle=I.color,u.beginPath(),u.arc(E.x,E.y,7.5,0,Math.PI*2),u.fill(),u.strokeStyle="#000",u.lineWidth=1.4,u.stroke(),u.fillStyle="#000",u.font='bold 10px "Barlow Condensed", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(I.label,E.x,E.y+.5)):(u.fillStyle=I.color,u.beginPath(),u.arc(E.x,E.y,I.kind==="waypoint"?6:5.5,0,Math.PI*2),u.fill(),u.strokeStyle="#000",u.lineWidth=1.4,u.stroke()),u.restore()}const y=w(i.playerX,i.playerZ-1e3);u.fillStyle="#000",u.beginPath(),u.arc(y.x,y.y,7,0,Math.PI*2),u.fill(),u.fillStyle="#fff",u.font='bold 10px "Barlow Condensed", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText("N",y.x,y.y+.5),u.save(),u.translate(f,v);const L=S?i.cameraYaw-i.playerYaw+Math.PI:-i.playerYaw+Math.PI;u.rotate(L),u.fillStyle="#ffffff",u.strokeStyle="#000000",u.lineWidth=1.5,u.beginPath(),u.moveTo(0,-7),u.lineTo(5.5,6),u.lineTo(0,3),u.lineTo(-5.5,6),u.closePath(),u.fill(),u.stroke(),u.restore(),u.strokeStyle="rgba(0,0,0,0.88)",u.lineWidth=4,u.beginPath(),u.roundRect(4,4,s-8,s-8,12),u.stroke()},[i,s,e]);const o=Math.max(0,Math.min(100,i.health/i.maxHealth*100)),l=Math.max(0,Math.min(100,i.armour/i.maxArmour*100));return J.jsxs("div",{style:{position:"absolute",...e?{top:14,left:14}:{bottom:20,left:20},width:s,pointerEvents:"none",zIndex:20},children:[J.jsx("canvas",{ref:t,style:{width:s,height:s,borderRadius:12,boxShadow:"0 4px 16px rgba(0,0,0,0.55)"}}),J.jsxs("div",{style:{display:"flex",gap:4,marginTop:5,padding:"0 4px"},children:[J.jsx("div",{style:{flex:1,height:8,background:"rgba(0,0,0,0.68)",borderRadius:2,overflow:"hidden",border:"1px solid rgba(0,0,0,0.8)"},children:J.jsx("div",{style:{width:`${o}%`,height:"100%",background:i.health<25?Ae.colors.hudRed:Ae.colors.hudHealth,transition:"width 0.12s linear"}})}),J.jsx("div",{style:{flex:1,height:8,background:"rgba(0,0,0,0.68)",borderRadius:2,overflow:"hidden",border:"1px solid rgba(0,0,0,0.8)"},children:J.jsx("div",{style:{width:`${l}%`,height:"100%",background:Ae.colors.hudArmour,transition:"width 0.12s linear"}})})]})]})}function y_({hud:i}){return J.jsxs("div",{style:{position:"absolute",top:18,right:22,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6,pointerEvents:"none",zIndex:20},children:[J.jsx("div",{style:{display:"flex",alignItems:"center",gap:8},children:J.jsxs("div",{style:{background:"rgba(0,0,0,0.55)",border:"1px solid rgba(255,255,255,0.18)",borderRadius:4,padding:"3px 9px",display:"flex",alignItems:"center",gap:6},children:[i.weapon==="pistol"?J.jsx("svg",{width:"24",height:"16",viewBox:"0 0 24 16",fill:"#ffffff",children:J.jsx("path",{d:"M2 3h19v4h-6l-2 7h-4l1-7H2V3z"})}):J.jsx("svg",{width:"20",height:"18",viewBox:"0 0 20 18",fill:"#ffffff",children:J.jsx("path",{d:"M4 6h12v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6zM5 3h2v3H5zM8 2h2v4H8zM11 2h2v4h-2zM14 3h2v3h-2z"})}),J.jsx("span",{className:"hud-condensed text-outline",style:{fontSize:16,fontWeight:700,letterSpacing:"0.04em"},children:i.weapon==="pistol"?`${i.ammo}/${i.maxAmmo}`:"FISTS"})]})}),i.stars>0&&J.jsx("div",{style:{display:"flex",gap:3},className:i.starsFlashing?"star-flash":void 0,children:Array.from({length:5},(e,t)=>{const s=t<i.stars;return J.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",style:{filter:"drop-shadow(0 2px 2px rgba(0,0,0,0.85))",opacity:s?1:.25},children:J.jsx("path",{d:"M12 2l2.9 6.2 6.8.9-5 4.8 1.2 6.8L12 17.5 6.1 20.7l1.2-6.8-5-4.8 6.8-.9L12 2z",fill:s?"#ffffff":"#000000",stroke:"#000000",strokeWidth:"1.6"})},t)})}),J.jsx("div",{className:"hud-money",style:{fontSize:34,lineHeight:1,color:"#ffffff"},children:wo(i.money)}),i.moneyDelta&&J.jsx("div",{className:"hud-money delta-anim",style:{fontSize:24,lineHeight:1,color:i.moneyDelta.amount>=0?Ae.colors.hudGreen:Ae.colors.hudRed},children:i.moneyDelta.amount>=0?`+${wo(i.moneyDelta.amount)}`:wo(i.moneyDelta.amount)},i.moneyDelta.id),i.missionProgressRow&&J.jsxs("div",{style:{marginTop:8,display:"flex",flexDirection:"column",gap:4,minWidth:168},children:[J.jsxs("div",{style:{background:"rgba(10,12,16,0.78)",padding:"4px 10px",borderLeft:`3px solid ${Ae.colors.hudGold}`,display:"flex",justifyContent:"space-between",gap:14},children:[J.jsx("span",{className:"hud-condensed",style:{fontSize:14,color:"rgba(255,255,255,0.78)",fontWeight:600},children:i.missionProgressRow.label}),J.jsx("span",{className:"hud-condensed",style:{fontSize:18,color:"#fff",fontWeight:700},children:i.missionProgressRow.value})]}),i.missionTimeRow&&J.jsxs("div",{style:{background:"rgba(10,12,16,0.78)",padding:"4px 10px",borderLeft:`3px solid ${i.missionTimeRow.urgent?Ae.colors.hudRed:"#ffffff"}`,display:"flex",justifyContent:"space-between",gap:14},children:[J.jsx("span",{className:"hud-condensed",style:{fontSize:14,color:"rgba(255,255,255,0.78)",fontWeight:600},children:i.missionTimeRow.label}),J.jsx("span",{className:"hud-condensed",style:{fontSize:18,fontWeight:700,color:i.missionTimeRow.urgent?Ae.colors.hudRed:"#fff"},children:i.missionTimeRow.value})]})]})]})}function S_({touchRef:i,inVehicle:e,onEnterExit:t,onSwitchWeapon:s,onPause:o}){const l=Un.useRef(null),c=Un.useRef(null),u={width:58,height:58,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.45)",background:"rgba(10,12,16,0.62)",color:"#fff",fontFamily:"'Barlow Condensed', sans-serif",fontSize:13,fontWeight:700,letterSpacing:"0.04em",display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none"};return J.jsxs("div",{style:{position:"fixed",inset:0,pointerEvents:"none",zIndex:30},children:[J.jsx("div",{style:{position:"absolute",top:60,right:0,width:"50%",height:"62%",pointerEvents:"auto",touchAction:"none"},onPointerDown:h=>{c.current={x:h.clientX,y:h.clientY}},onPointerMove:h=>{c.current&&(i.current.lookDeltaX+=(h.clientX-c.current.x)*.006,i.current.lookDeltaY+=(h.clientY-c.current.y)*.005,c.current={x:h.clientX,y:h.clientY})},onPointerUp:()=>{c.current=null},onPointerCancel:()=>{c.current=null}}),J.jsx("button",{onClick:o,style:{position:"absolute",top:14,left:"50%",transform:"translateX(-50%)",pointerEvents:"auto",background:"rgba(10,12,16,0.72)",border:"1px solid rgba(255,255,255,0.4)",color:"#fff",borderRadius:6,padding:"6px 14px",fontSize:13,fontWeight:700},children:"PAUSE"}),J.jsx("div",{style:{position:"absolute",bottom:24,left:24,width:112,height:112,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.35)",background:"rgba(10,12,16,0.45)",pointerEvents:"auto",touchAction:"none"},onPointerDown:h=>{const f=h.currentTarget.getBoundingClientRect();l.current={x:f.left+f.width/2,y:f.top+f.height/2},h.currentTarget.setPointerCapture(h.pointerId)},onPointerMove:h=>{if(!l.current)return;const f=(h.clientX-l.current.x)/42,v=(h.clientY-l.current.y)/42,p=Math.hypot(f,v);i.current.moveX=p>1?f/p:f,i.current.moveY=p>1?v/p:v},onPointerUp:()=>{l.current=null,i.current.moveX=0,i.current.moveY=0},onPointerCancel:()=>{l.current=null,i.current.moveX=0,i.current.moveY=0}}),J.jsxs("div",{style:{position:"absolute",bottom:24,right:20,display:"grid",gridTemplateColumns:"58px 58px",gap:12,pointerEvents:"auto"},children:[J.jsx("button",{style:u,onClick:t,children:e?"EXIT":"CAR"}),J.jsx("button",{style:u,onClick:s,children:"GUN"}),J.jsx("button",{style:u,onPointerDown:()=>{i.current.jumpBrake=!0},onPointerUp:()=>{i.current.jumpBrake=!1},onPointerCancel:()=>{i.current.jumpBrake=!1},children:e?"BRAKE":"JUMP"}),J.jsx("button",{style:{...u,background:"rgba(200,38,46,0.72)"},onPointerDown:()=>{i.current.hit=!0},onPointerUp:()=>{i.current.hit=!1},onPointerCancel:()=>{i.current.hit=!1},children:"HIT"})]})]})}function M_({hud:i,isMobile:e,touchRef:t,onClosePause:s,onTabChange:o,onSetWaypoint:l,onUpdateSettings:c,onNewGame:u,onMobileEnterExit:h,onMobileSwitchWeapon:f,onMobilePause:v}){return J.jsxs("div",{style:{position:"fixed",inset:0,pointerEvents:"none",zIndex:10},children:[i.phase!=="paused"&&J.jsxs(J.Fragment,{children:[J.jsx(__,{hud:i,isMobile:e}),J.jsx(y_,{hud:i}),!e&&J.jsxs("div",{style:{position:"absolute",bottom:22,right:24,textAlign:"right",pointerEvents:"none",zIndex:20},children:[i.vehicleName&&(i.vehicleLabelTimer>0||i.inVehicle)&&J.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:28,fontStyle:"italic",fontWeight:700,color:"#ffffff",lineHeight:1.05},children:i.vehicleName}),J.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:19,fontWeight:600,color:"rgba(255,255,255,0.88)",lineHeight:1.15},children:i.streetName}),J.jsx("div",{className:"hud-condensed text-outline",style:{fontSize:22,fontWeight:700,color:"#ffffff",lineHeight:1.05},children:i.districtName})]}),J.jsx(v_,{hud:i}),e&&i.phase==="playing"&&J.jsx(S_,{touchRef:t,inVehicle:i.inVehicle,onEnterExit:h,onSwitchWeapon:f,onPause:v})]}),i.phase==="paused"&&J.jsx("div",{style:{pointerEvents:"auto"},children:J.jsx(x_,{hud:i,onClose:s,onTabChange:o,onSetWaypoint:l,onUpdateSettings:c,onNewGame:u})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ef="170",w_=0,Qm=1,E_=2,lg=1,cg=2,mr=3,ns=0,jn=1,ci=2,Jr=0,Eo=1,Jm=2,e0=3,t0=4,T_=5,Ts=100,C_=101,A_=102,b_=103,R_=104,P_=200,I_=201,L_=202,D_=203,ch=204,uh=205,k_=206,N_=207,U_=208,z_=209,F_=210,O_=211,B_=212,H_=213,V_=214,dh=0,hh=1,fh=2,Ao=3,ph=4,mh=5,gh=6,vh=7,ug=0,G_=1,W_=2,es=0,X_=1,j_=2,Y_=3,dg=4,q_=5,Z_=6,$_=7,hg=300,bo=301,Ro=302,xh=303,_h=304,Fc=306,zi=1e3,As=1001,yh=1002,Oi=1003,K_=1004,ql=1005,$i=1006,Id=1007,bs=1008,_r=1009,fg=1010,pg=1011,Pa=1012,tf=1013,Rs=1014,gr=1015,Da=1016,nf=1017,rf=1018,Po=1020,mg=35902,gg=1021,vg=1022,Fi=1023,xg=1024,_g=1025,To=1026,Io=1027,yg=1028,sf=1029,Sg=1030,of=1031,af=1033,Mc=33776,wc=33777,Ec=33778,Tc=33779,Sh=35840,Mh=35841,wh=35842,Eh=35843,Th=36196,Ch=37492,Ah=37496,bh=37808,Rh=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,kh=37814,Nh=37815,Uh=37816,zh=37817,Fh=37818,Oh=37819,Bh=37820,Hh=37821,Cc=36492,Vh=36494,Gh=36495,Mg=36283,Wh=36284,Xh=36285,jh=36286,Q_=3200,J_=3201,wg=0,ey=1,Zr="",Tn="srgb",Do="srgb-linear",Oc="linear",Ot="srgb",io=7680,n0=519,ty=512,ny=513,iy=514,Eg=515,ry=516,sy=517,oy=518,ay=519,i0=35044,r0="300 es",vr=2e3,Pc=2001;class ko{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let s0=1234567;const Ca=Math.PI/180,Ia=180/Math.PI;function No(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Xn(i,e,t){return Math.max(e,Math.min(t,i))}function lf(i,e){return(i%e+e)%e}function ly(i,e,t,s,o){return s+(i-e)*(o-s)/(t-e)}function cy(i,e,t){return i!==e?(t-i)/(e-i):0}function Aa(i,e,t){return(1-t)*i+t*e}function uy(i,e,t,s){return Aa(i,e,1-Math.exp(-t*s))}function dy(i,e=1){return e-Math.abs(lf(i,e*2)-e)}function hy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function py(i,e){return i+Math.floor(Math.random()*(e-i+1))}function my(i,e){return i+Math.random()*(e-i)}function gy(i){return i*(.5-Math.random())}function vy(i){i!==void 0&&(s0=i);let e=s0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xy(i){return i*Ca}function _y(i){return i*Ia}function yy(i){return(i&i-1)===0&&i!==0}function Sy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function My(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wy(i,e,t,s,o){const l=Math.cos,c=Math.sin,u=l(t/2),h=c(t/2),f=l((e+s)/2),v=c((e+s)/2),p=l((e-s)/2),g=c((e-s)/2),S=l((s-e)/2),M=c((s-e)/2);switch(o){case"XYX":i.set(u*v,h*p,h*g,u*f);break;case"YZY":i.set(h*g,u*v,h*p,u*f);break;case"ZXZ":i.set(h*p,h*g,u*v,u*f);break;case"XZX":i.set(u*v,h*M,h*S,u*f);break;case"YXY":i.set(h*S,u*v,h*M,u*f);break;case"ZYZ":i.set(h*M,h*S,u*v,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function yo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const va={DEG2RAD:Ca,RAD2DEG:Ia,generateUUID:No,clamp:Xn,euclideanModulo:lf,mapLinear:ly,inverseLerp:cy,lerp:Aa,damp:uy,pingpong:dy,smoothstep:hy,smootherstep:fy,randInt:py,randFloat:my,randFloatSpread:gy,seededRandom:vy,degToRad:xy,radToDeg:_y,isPowerOfTwo:yy,ceilPowerOfTwo:Sy,floorPowerOfTwo:My,setQuaternionFromProperEuler:wy,normalize:Gn,denormalize:yo};class At{constructor(e=0,t=0){At.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Xn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*o+e.x,this.y=l*o+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mt{constructor(e,t,s,o,l,c,u,h,f){Mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,u,h,f)}set(e,t,s,o,l,c,u,h,f){const v=this.elements;return v[0]=e,v[1]=o,v[2]=u,v[3]=t,v[4]=l,v[5]=h,v[6]=s,v[7]=c,v[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,c=s[0],u=s[3],h=s[6],f=s[1],v=s[4],p=s[7],g=s[2],S=s[5],M=s[8],w=o[0],x=o[3],y=o[6],L=o[1],I=o[4],E=o[7],O=o[2],T=o[5],P=o[8];return l[0]=c*w+u*L+h*O,l[3]=c*x+u*I+h*T,l[6]=c*y+u*E+h*P,l[1]=f*w+v*L+p*O,l[4]=f*x+v*I+p*T,l[7]=f*y+v*E+p*P,l[2]=g*w+S*L+M*O,l[5]=g*x+S*I+M*T,l[8]=g*y+S*E+M*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],v=e[8];return t*c*v-t*u*f-s*l*v+s*u*h+o*l*f-o*c*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],v=e[8],p=v*c-u*f,g=u*h-v*l,S=f*l-c*h,M=t*p+s*g+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=p*w,e[1]=(o*f-v*s)*w,e[2]=(u*s-o*c)*w,e[3]=g*w,e[4]=(v*t-o*h)*w,e[5]=(o*l-u*t)*w,e[6]=S*w,e[7]=(s*h-f*t)*w,e[8]=(c*t-s*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,c,u){const h=Math.cos(l),f=Math.sin(l);return this.set(s*h,s*f,-s*(h*c+f*u)+c+e,-o*f,o*h,-o*(-f*c+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Ld.makeScale(e,t)),this}rotate(e){return this.premultiply(Ld.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ld.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ld=new Mt;function Tg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ic(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ey(){const i=Ic("canvas");return i.style.display="block",i}const o0={};function Ea(i){i in o0||(o0[i]=!0,console.warn(i))}function Ty(i,e,t){return new Promise(function(s,o){function l(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function Cy(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ay(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Dt={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ot&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ot&&(i.r=Co(i.r),i.g=Co(i.g),i.b=Co(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zr?Oc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const a0=[.64,.33,.3,.6,.15,.06],l0=[.2126,.7152,.0722],c0=[.3127,.329],u0=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d0=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Dt.define({[Do]:{primaries:a0,whitePoint:c0,transfer:Oc,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:l0,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:a0,whitePoint:c0,transfer:Ot,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:l0,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});let ro;class by{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ro===void 0&&(ro=Ic("canvas")),ro.width=e.width,ro.height=e.height;const s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=ro}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ic("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=xr(l[c]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(xr(t[s]/255)*255):t[s]=xr(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ry=0;class Cg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=No(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?l.push(Dd(o[c].image)):l.push(Dd(o[c]))}else l=Dd(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function Dd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?by.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Py=0;class Yn extends ko{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,s=As,o=As,l=$i,c=bs,u=Fi,h=_r,f=Yn.DEFAULT_ANISOTROPY,v=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=No(),this.name="",this.source=new Cg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case As:e.x=e.x<0?0:1;break;case yh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case As:e.y=e.y<0?0:1;break;case yh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=hg;Yn.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,t=0,s=0,o=1){en.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,f=h[0],v=h[4],p=h[8],g=h[1],S=h[5],M=h[9],w=h[2],x=h[6],y=h[10];if(Math.abs(v-g)<.01&&Math.abs(p-w)<.01&&Math.abs(M-x)<.01){if(Math.abs(v+g)<.1&&Math.abs(p+w)<.1&&Math.abs(M+x)<.1&&Math.abs(f+S+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(f+1)/2,E=(S+1)/2,O=(y+1)/2,T=(v+g)/4,P=(p+w)/4,N=(M+x)/4;return I>E&&I>O?I<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(I),o=T/s,l=P/s):E>O?E<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(E),s=T/o,l=N/o):O<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(O),s=P/l,o=N/l),this.set(s,o,l,t),this}let L=Math.sqrt((x-M)*(x-M)+(p-w)*(p-w)+(g-v)*(g-v));return Math.abs(L)<.001&&(L=1),this.x=(x-M)/L,this.y=(p-w)/L,this.z=(g-v)/L,this.w=Math.acos((f+S+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iy extends ko{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Yn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const c=s.count;for(let u=0;u<c;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Cg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ps extends Iy{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Ag extends Yn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ly extends Yn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ka{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,c,u){let h=s[o+0],f=s[o+1],v=s[o+2],p=s[o+3];const g=l[c+0],S=l[c+1],M=l[c+2],w=l[c+3];if(u===0){e[t+0]=h,e[t+1]=f,e[t+2]=v,e[t+3]=p;return}if(u===1){e[t+0]=g,e[t+1]=S,e[t+2]=M,e[t+3]=w;return}if(p!==w||h!==g||f!==S||v!==M){let x=1-u;const y=h*g+f*S+v*M+p*w,L=y>=0?1:-1,I=1-y*y;if(I>Number.EPSILON){const O=Math.sqrt(I),T=Math.atan2(O,y*L);x=Math.sin(x*T)/O,u=Math.sin(u*T)/O}const E=u*L;if(h=h*x+g*E,f=f*x+S*E,v=v*x+M*E,p=p*x+w*E,x===1-u){const O=1/Math.sqrt(h*h+f*f+v*v+p*p);h*=O,f*=O,v*=O,p*=O}}e[t]=h,e[t+1]=f,e[t+2]=v,e[t+3]=p}static multiplyQuaternionsFlat(e,t,s,o,l,c){const u=s[o],h=s[o+1],f=s[o+2],v=s[o+3],p=l[c],g=l[c+1],S=l[c+2],M=l[c+3];return e[t]=u*M+v*p+h*S-f*g,e[t+1]=h*M+v*g+f*p-u*S,e[t+2]=f*M+v*S+u*g-h*p,e[t+3]=v*M-u*p-h*g-f*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,c=e._order,u=Math.cos,h=Math.sin,f=u(s/2),v=u(o/2),p=u(l/2),g=h(s/2),S=h(o/2),M=h(l/2);switch(c){case"XYZ":this._x=g*v*p+f*S*M,this._y=f*S*p-g*v*M,this._z=f*v*M+g*S*p,this._w=f*v*p-g*S*M;break;case"YXZ":this._x=g*v*p+f*S*M,this._y=f*S*p-g*v*M,this._z=f*v*M-g*S*p,this._w=f*v*p+g*S*M;break;case"ZXY":this._x=g*v*p-f*S*M,this._y=f*S*p+g*v*M,this._z=f*v*M+g*S*p,this._w=f*v*p-g*S*M;break;case"ZYX":this._x=g*v*p-f*S*M,this._y=f*S*p+g*v*M,this._z=f*v*M-g*S*p,this._w=f*v*p+g*S*M;break;case"YZX":this._x=g*v*p+f*S*M,this._y=f*S*p+g*v*M,this._z=f*v*M-g*S*p,this._w=f*v*p-g*S*M;break;case"XZY":this._x=g*v*p-f*S*M,this._y=f*S*p-g*v*M,this._z=f*v*M+g*S*p,this._w=f*v*p+g*S*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],c=t[1],u=t[5],h=t[9],f=t[2],v=t[6],p=t[10],g=s+u+p;if(g>0){const S=.5/Math.sqrt(g+1);this._w=.25/S,this._x=(v-h)*S,this._y=(l-f)*S,this._z=(c-o)*S}else if(s>u&&s>p){const S=2*Math.sqrt(1+s-u-p);this._w=(v-h)/S,this._x=.25*S,this._y=(o+c)/S,this._z=(l+f)/S}else if(u>p){const S=2*Math.sqrt(1+u-s-p);this._w=(l-f)/S,this._x=(o+c)/S,this._y=.25*S,this._z=(h+v)/S}else{const S=2*Math.sqrt(1+p-s-u);this._w=(c-o)/S,this._x=(l+f)/S,this._y=(h+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xn(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,c=e._w,u=t._x,h=t._y,f=t._z,v=t._w;return this._x=s*v+c*u+o*f-l*h,this._y=o*v+c*h+l*u-s*f,this._z=l*v+c*f+s*h-o*u,this._w=c*v-s*u-o*h-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,c=this._w;let u=c*e._w+s*e._x+o*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=s,this._y=o,this._z=l,this;const h=1-u*u;if(h<=Number.EPSILON){const S=1-t;return this._w=S*c+t*this._w,this._x=S*s+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const f=Math.sqrt(h),v=Math.atan2(f,u),p=Math.sin((1-t)*v)/f,g=Math.sin(t*v)/f;return this._w=c*p+this._w*g,this._x=s*p+this._x*g,this._y=o*p+this._y*g,this._z=l*p+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ie{constructor(e=0,t=0,s=0){ie.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(h0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(h0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,c=e.y,u=e.z,h=e.w,f=2*(c*o-u*s),v=2*(u*t-l*o),p=2*(l*s-c*t);return this.x=t+h*f+c*p-u*v,this.y=s+h*v+u*f-l*p,this.z=o+h*p+l*v-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,c=t.x,u=t.y,h=t.z;return this.x=o*h-l*u,this.y=l*c-s*h,this.z=s*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return kd.copy(this).projectOnVector(e),this.sub(kd)}reflect(e){return this.sub(kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Xn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kd=new ie,h0=new ka;class Na{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=l.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Ii):Ii.fromBufferAttribute(l,c),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Zl.copy(s.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),$l.subVectors(this.max,xa),so.subVectors(e.a,xa),oo.subVectors(e.b,xa),ao.subVectors(e.c,xa),Vr.subVectors(oo,so),Gr.subVectors(ao,oo),vs.subVectors(so,ao);let t=[0,-Vr.z,Vr.y,0,-Gr.z,Gr.y,0,-vs.z,vs.y,Vr.z,0,-Vr.x,Gr.z,0,-Gr.x,vs.z,0,-vs.x,-Vr.y,Vr.x,0,-Gr.y,Gr.x,0,-vs.y,vs.x,0];return!Nd(t,so,oo,ao,$l)||(t=[1,0,0,0,1,0,0,0,1],!Nd(t,so,oo,ao,$l))?!1:(Kl.crossVectors(Vr,Gr),t=[Kl.x,Kl.y,Kl.z],Nd(t,so,oo,ao,$l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const cr=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],Ii=new ie,Zl=new Na,so=new ie,oo=new ie,ao=new ie,Vr=new ie,Gr=new ie,vs=new ie,xa=new ie,$l=new ie,Kl=new ie,xs=new ie;function Nd(i,e,t,s,o){for(let l=0,c=i.length-3;l<=c;l+=3){xs.fromArray(i,l);const u=o.x*Math.abs(xs.x)+o.y*Math.abs(xs.y)+o.z*Math.abs(xs.z),h=e.dot(xs),f=t.dot(xs),v=s.dot(xs);if(Math.max(-Math.max(h,f,v),Math.min(h,f,v))>u)return!1}return!0}const Dy=new Na,_a=new ie,Ud=new ie;class Ua{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):Dy.setFromPoints(e).getCenter(s);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);const t=_a.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(_a,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(Ud)),this.expandByPoint(_a.copy(e.center).sub(Ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ur=new ie,zd=new ie,Ql=new ie,Wr=new ie,Fd=new ie,Jl=new ie,Od=new ie;class cf{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){zd.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(zd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Ql),u=Wr.dot(this.direction),h=-Wr.dot(Ql),f=Wr.lengthSq(),v=Math.abs(1-c*c);let p,g,S,M;if(v>0)if(p=c*h-u,g=c*u-h,M=l*v,p>=0)if(g>=-M)if(g<=M){const w=1/v;p*=w,g*=w,S=p*(p+c*g+2*u)+g*(c*p+g+2*h)+f}else g=l,p=Math.max(0,-(c*g+u)),S=-p*p+g*(g+2*h)+f;else g=-l,p=Math.max(0,-(c*g+u)),S=-p*p+g*(g+2*h)+f;else g<=-M?(p=Math.max(0,-(-c*l+u)),g=p>0?-l:Math.min(Math.max(-l,-h),l),S=-p*p+g*(g+2*h)+f):g<=M?(p=0,g=Math.min(Math.max(-l,-h),l),S=g*(g+2*h)+f):(p=Math.max(0,-(c*l+u)),g=p>0?l:Math.min(Math.max(-l,-h),l),S=-p*p+g*(g+2*h)+f);else g=c>0?-l:l,p=Math.max(0,-(c*g+u)),S=-p*p+g*(g+2*h)+f;return s&&s.copy(this.origin).addScaledVector(this.direction,p),o&&o.copy(zd).addScaledVector(Ql,g),S}intersectSphere(e,t){ur.subVectors(e.center,this.origin);const s=ur.dot(this.direction),o=ur.dot(ur)-s*s,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),u=s-c,h=s+c;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,c,u,h;const f=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,g=this.origin;return f>=0?(s=(e.min.x-g.x)*f,o=(e.max.x-g.x)*f):(s=(e.max.x-g.x)*f,o=(e.min.x-g.x)*f),v>=0?(l=(e.min.y-g.y)*v,c=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,c=(e.min.y-g.y)*v),s>c||l>o||((l>s||isNaN(s))&&(s=l),(c<o||isNaN(o))&&(o=c),p>=0?(u=(e.min.z-g.z)*p,h=(e.max.z-g.z)*p):(u=(e.max.z-g.z)*p,h=(e.min.z-g.z)*p),s>h||u>o)||((u>s||s!==s)&&(s=u),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,s,o,l){Fd.subVectors(t,e),Jl.subVectors(s,e),Od.crossVectors(Fd,Jl);let c=this.direction.dot(Od),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Wr.subVectors(this.origin,e);const h=u*this.direction.dot(Jl.crossVectors(Wr,Jl));if(h<0)return null;const f=u*this.direction.dot(Fd.cross(Wr));if(f<0||h+f>c)return null;const v=-u*Wr.dot(Od);return v<0?null:this.at(v/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(e,t,s,o,l,c,u,h,f,v,p,g,S,M,w,x){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,u,h,f,v,p,g,S,M,w,x)}set(e,t,s,o,l,c,u,h,f,v,p,g,S,M,w,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=s,y[12]=o,y[1]=l,y[5]=c,y[9]=u,y[13]=h,y[2]=f,y[6]=v,y[10]=p,y[14]=g,y[3]=S,y[7]=M,y[11]=w,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/lo.setFromMatrixColumn(e,0).length(),l=1/lo.setFromMatrixColumn(e,1).length(),c=1/lo.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,c=Math.cos(s),u=Math.sin(s),h=Math.cos(o),f=Math.sin(o),v=Math.cos(l),p=Math.sin(l);if(e.order==="XYZ"){const g=c*v,S=c*p,M=u*v,w=u*p;t[0]=h*v,t[4]=-h*p,t[8]=f,t[1]=S+M*f,t[5]=g-w*f,t[9]=-u*h,t[2]=w-g*f,t[6]=M+S*f,t[10]=c*h}else if(e.order==="YXZ"){const g=h*v,S=h*p,M=f*v,w=f*p;t[0]=g+w*u,t[4]=M*u-S,t[8]=c*f,t[1]=c*p,t[5]=c*v,t[9]=-u,t[2]=S*u-M,t[6]=w+g*u,t[10]=c*h}else if(e.order==="ZXY"){const g=h*v,S=h*p,M=f*v,w=f*p;t[0]=g-w*u,t[4]=-c*p,t[8]=M+S*u,t[1]=S+M*u,t[5]=c*v,t[9]=w-g*u,t[2]=-c*f,t[6]=u,t[10]=c*h}else if(e.order==="ZYX"){const g=c*v,S=c*p,M=u*v,w=u*p;t[0]=h*v,t[4]=M*f-S,t[8]=g*f+w,t[1]=h*p,t[5]=w*f+g,t[9]=S*f-M,t[2]=-f,t[6]=u*h,t[10]=c*h}else if(e.order==="YZX"){const g=c*h,S=c*f,M=u*h,w=u*f;t[0]=h*v,t[4]=w-g*p,t[8]=M*p+S,t[1]=p,t[5]=c*v,t[9]=-u*v,t[2]=-f*v,t[6]=S*p+M,t[10]=g-w*p}else if(e.order==="XZY"){const g=c*h,S=c*f,M=u*h,w=u*f;t[0]=h*v,t[4]=-p,t[8]=f*v,t[1]=g*p+w,t[5]=c*v,t[9]=S*p-M,t[2]=M*p-S,t[6]=u*v,t[10]=w*p+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ky,e,Ny)}lookAt(e,t,s){const o=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Xr.crossVectors(s,oi),Xr.lengthSq()===0&&(Math.abs(s.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Xr.crossVectors(s,oi)),Xr.normalize(),ec.crossVectors(oi,Xr),o[0]=Xr.x,o[4]=ec.x,o[8]=oi.x,o[1]=Xr.y,o[5]=ec.y,o[9]=oi.y,o[2]=Xr.z,o[6]=ec.z,o[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,c=s[0],u=s[4],h=s[8],f=s[12],v=s[1],p=s[5],g=s[9],S=s[13],M=s[2],w=s[6],x=s[10],y=s[14],L=s[3],I=s[7],E=s[11],O=s[15],T=o[0],P=o[4],N=o[8],R=o[12],A=o[1],z=o[5],G=o[9],V=o[13],se=o[2],ue=o[6],ae=o[10],oe=o[14],B=o[3],le=o[7],ee=o[11],U=o[15];return l[0]=c*T+u*A+h*se+f*B,l[4]=c*P+u*z+h*ue+f*le,l[8]=c*N+u*G+h*ae+f*ee,l[12]=c*R+u*V+h*oe+f*U,l[1]=v*T+p*A+g*se+S*B,l[5]=v*P+p*z+g*ue+S*le,l[9]=v*N+p*G+g*ae+S*ee,l[13]=v*R+p*V+g*oe+S*U,l[2]=M*T+w*A+x*se+y*B,l[6]=M*P+w*z+x*ue+y*le,l[10]=M*N+w*G+x*ae+y*ee,l[14]=M*R+w*V+x*oe+y*U,l[3]=L*T+I*A+E*se+O*B,l[7]=L*P+I*z+E*ue+O*le,l[11]=L*N+I*G+E*ae+O*ee,l[15]=L*R+I*V+E*oe+O*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],c=e[1],u=e[5],h=e[9],f=e[13],v=e[2],p=e[6],g=e[10],S=e[14],M=e[3],w=e[7],x=e[11],y=e[15];return M*(+l*h*p-o*f*p-l*u*g+s*f*g+o*u*S-s*h*S)+w*(+t*h*S-t*f*g+l*c*g-o*c*S+o*f*v-l*h*v)+x*(+t*f*p-t*u*S-l*c*p+s*c*S+l*u*v-s*f*v)+y*(-o*u*v-t*h*p+t*u*g+o*c*p-s*c*g+s*h*v)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],u=e[5],h=e[6],f=e[7],v=e[8],p=e[9],g=e[10],S=e[11],M=e[12],w=e[13],x=e[14],y=e[15],L=p*x*f-w*g*f+w*h*S-u*x*S-p*h*y+u*g*y,I=M*g*f-v*x*f-M*h*S+c*x*S+v*h*y-c*g*y,E=v*w*f-M*p*f+M*u*S-c*w*S-v*u*y+c*p*y,O=M*p*h-v*w*h-M*u*g+c*w*g+v*u*x-c*p*x,T=t*L+s*I+o*E+l*O;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return e[0]=L*P,e[1]=(w*g*l-p*x*l-w*o*S+s*x*S+p*o*y-s*g*y)*P,e[2]=(u*x*l-w*h*l+w*o*f-s*x*f-u*o*y+s*h*y)*P,e[3]=(p*h*l-u*g*l-p*o*f+s*g*f+u*o*S-s*h*S)*P,e[4]=I*P,e[5]=(v*x*l-M*g*l+M*o*S-t*x*S-v*o*y+t*g*y)*P,e[6]=(M*h*l-c*x*l-M*o*f+t*x*f+c*o*y-t*h*y)*P,e[7]=(c*g*l-v*h*l+v*o*f-t*g*f-c*o*S+t*h*S)*P,e[8]=E*P,e[9]=(M*p*l-v*w*l-M*s*S+t*w*S+v*s*y-t*p*y)*P,e[10]=(c*w*l-M*u*l+M*s*f-t*w*f-c*s*y+t*u*y)*P,e[11]=(v*u*l-c*p*l-v*s*f+t*p*f+c*s*S-t*u*S)*P,e[12]=O*P,e[13]=(v*w*o-M*p*o+M*s*g-t*w*g-v*s*x+t*p*x)*P,e[14]=(M*u*o-c*w*o-M*s*h+t*w*h+c*s*x-t*u*x)*P,e[15]=(c*p*o-v*u*o+v*s*h-t*p*h-c*s*g+t*u*g)*P,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,c=e.x,u=e.y,h=e.z,f=l*c,v=l*u;return this.set(f*c+s,f*u-o*h,f*h+o*u,0,f*u+o*h,v*u+s,v*h-o*c,0,f*h-o*u,v*h+o*c,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,c){return this.set(1,s,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,c=t._y,u=t._z,h=t._w,f=l+l,v=c+c,p=u+u,g=l*f,S=l*v,M=l*p,w=c*v,x=c*p,y=u*p,L=h*f,I=h*v,E=h*p,O=s.x,T=s.y,P=s.z;return o[0]=(1-(w+y))*O,o[1]=(S+E)*O,o[2]=(M-I)*O,o[3]=0,o[4]=(S-E)*T,o[5]=(1-(g+y))*T,o[6]=(x+L)*T,o[7]=0,o[8]=(M+I)*P,o[9]=(x-L)*P,o[10]=(1-(g+w))*P,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=lo.set(o[0],o[1],o[2]).length();const c=lo.set(o[4],o[5],o[6]).length(),u=lo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Li.copy(this);const f=1/l,v=1/c,p=1/u;return Li.elements[0]*=f,Li.elements[1]*=f,Li.elements[2]*=f,Li.elements[4]*=v,Li.elements[5]*=v,Li.elements[6]*=v,Li.elements[8]*=p,Li.elements[9]*=p,Li.elements[10]*=p,t.setFromRotationMatrix(Li),s.x=l,s.y=c,s.z=u,this}makePerspective(e,t,s,o,l,c,u=vr){const h=this.elements,f=2*l/(t-e),v=2*l/(s-o),p=(t+e)/(t-e),g=(s+o)/(s-o);let S,M;if(u===vr)S=-(c+l)/(c-l),M=-2*c*l/(c-l);else if(u===Pc)S=-c/(c-l),M=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=f,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=v,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,s,o,l,c,u=vr){const h=this.elements,f=1/(t-e),v=1/(s-o),p=1/(c-l),g=(t+e)*f,S=(s+o)*v;let M,w;if(u===vr)M=(c+l)*p,w=-2*p;else if(u===Pc)M=l*p,w=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-g,h[1]=0,h[5]=2*v,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=w,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const lo=new ie,Li=new Zt,ky=new ie(0,0,0),Ny=new ie(1,1,1),Xr=new ie,ec=new ie,oi=new ie,f0=new Zt,p0=new ka;class Ki{constructor(e=0,t=0,s=0,o=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],f=o[5],v=o[9],p=o[2],g=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(Xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(u,S),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-p,l),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Xn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(Xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,f),this._y=Math.atan2(-p,l)):(this._x=0,this._y=Math.atan2(u,S));break;case"XZY":this._z=Math.asin(-Xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return f0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(f0,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return p0.setFromEuler(this),this.setFromQuaternion(p0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class bg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Uy=0;const m0=new ie,co=new ka,dr=new Zt,tc=new ie,ya=new ie,zy=new ie,Fy=new ka,g0=new ie(1,0,0),v0=new ie(0,1,0),x0=new ie(0,0,1),_0={type:"added"},Oy={type:"removed"},uo={type:"childadded",child:null},Bd={type:"childremoved",child:null};class dn extends ko{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=No(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new ie,t=new Ki,s=new ka,o=new ie(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Mt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(g0,e)}rotateY(e){return this.rotateOnAxis(v0,e)}rotateZ(e){return this.rotateOnAxis(x0,e)}translateOnAxis(e,t){return m0.copy(e).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(g0,e)}translateY(e){return this.translateOnAxis(v0,e)}translateZ(e){return this.translateOnAxis(x0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?tc.copy(e):tc.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(ya,tc,this.up):dr.lookAt(tc,ya,this.up),this.quaternion.setFromRotationMatrix(dr),o&&(dr.extractRotation(o.matrixWorld),co.setFromRotationMatrix(dr),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_0),uo.child=e,this.dispatchEvent(uo),uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oy),Bd.child=e,this.dispatchEvent(Bd),Bd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_0),uo.child=e,this.dispatchEvent(uo),uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,zy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Fy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let f=0,v=h.length;f<v;f++){const p=h[f];l(e.shapes,p)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(l(e.materials,this.material[h]));o.material=u}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];o.animations.push(l(e.animations,h))}}if(t){const u=c(e.geometries),h=c(e.materials),f=c(e.textures),v=c(e.images),p=c(e.shapes),g=c(e.skeletons),S=c(e.animations),M=c(e.nodes);u.length>0&&(s.geometries=u),h.length>0&&(s.materials=h),f.length>0&&(s.textures=f),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),g.length>0&&(s.skeletons=g),S.length>0&&(s.animations=S),M.length>0&&(s.nodes=M)}return s.object=o,s;function c(u){const h=[];for(const f in u){const v=u[f];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}dn.DEFAULT_UP=new ie(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new ie,hr=new ie,Hd=new ie,fr=new ie,ho=new ie,fo=new ie,y0=new ie,Vd=new ie,Gd=new ie,Wd=new ie,Xd=new en,jd=new en,Yd=new en;class Ui{constructor(e=new ie,t=new ie,s=new ie){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),Di.subVectors(e,t),o.cross(Di);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){Di.subVectors(o,t),hr.subVectors(s,t),Hd.subVectors(e,t);const c=Di.dot(Di),u=Di.dot(hr),h=Di.dot(Hd),f=hr.dot(hr),v=hr.dot(Hd),p=c*f-u*u;if(p===0)return l.set(0,0,0),null;const g=1/p,S=(f*h-u*v)*g,M=(c*v-u*h)*g;return l.set(1-S-M,M,S)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,s,o,l,c,u,h){return this.getBarycoord(e,t,s,o,fr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,fr.x),h.addScaledVector(c,fr.y),h.addScaledVector(u,fr.z),h)}static getInterpolatedAttribute(e,t,s,o,l,c){return Xd.setScalar(0),jd.setScalar(0),Yd.setScalar(0),Xd.fromBufferAttribute(e,t),jd.fromBufferAttribute(e,s),Yd.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Xd,l.x),c.addScaledVector(jd,l.y),c.addScaledVector(Yd,l.z),c}static isFrontFacing(e,t,s,o){return Di.subVectors(s,t),hr.subVectors(e,t),Di.cross(hr).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Di.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return Ui.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let c,u;ho.subVectors(o,s),fo.subVectors(l,s),Vd.subVectors(e,s);const h=ho.dot(Vd),f=fo.dot(Vd);if(h<=0&&f<=0)return t.copy(s);Gd.subVectors(e,o);const v=ho.dot(Gd),p=fo.dot(Gd);if(v>=0&&p<=v)return t.copy(o);const g=h*p-v*f;if(g<=0&&h>=0&&v<=0)return c=h/(h-v),t.copy(s).addScaledVector(ho,c);Wd.subVectors(e,l);const S=ho.dot(Wd),M=fo.dot(Wd);if(M>=0&&S<=M)return t.copy(l);const w=S*f-h*M;if(w<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(s).addScaledVector(fo,u);const x=v*M-S*p;if(x<=0&&p-v>=0&&S-M>=0)return y0.subVectors(l,o),u=(p-v)/(p-v+(S-M)),t.copy(o).addScaledVector(y0,u);const y=1/(x+w+g);return c=w*y,u=g*y,t.copy(s).addScaledVector(ho,c).addScaledVector(fo,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function qd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class dt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Dt.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=Dt.workingColorSpace){if(e=lf(e,1),t=Xn(t,0,1),s=Xn(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=qd(c,l,e+1/3),this.g=qd(c,l,e),this.b=qd(c,l,e-1/3)}return Dt.toWorkingColorSpace(this,o),this}setStyle(e,t=Tn){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const s=Rg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Co(e.r),this.g=Co(e.g),this.b=Co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Dt.fromWorkingColorSpace(Nn.copy(this),e),Math.round(Xn(Nn.r*255,0,255))*65536+Math.round(Xn(Nn.g*255,0,255))*256+Math.round(Xn(Nn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(Nn.copy(this),t);const s=Nn.r,o=Nn.g,l=Nn.b,c=Math.max(s,o,l),u=Math.min(s,o,l);let h,f;const v=(u+c)/2;if(u===c)h=0,f=0;else{const p=c-u;switch(f=v<=.5?p/(c+u):p/(2-c-u),c){case s:h=(o-l)/p+(o<l?6:0);break;case o:h=(l-s)/p+2;break;case l:h=(s-o)/p+4;break}h/=6}return e.h=h,e.s=f,e.l=v,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Tn){Dt.fromWorkingColorSpace(Nn.copy(this),e);const t=Nn.r,s=Nn.g,o=Nn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(nc);const s=Aa(jr.h,nc.h,t),o=Aa(jr.s,nc.s,t),l=Aa(jr.l,nc.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new dt;dt.NAMES=Rg;let By=0;class Is extends ko{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=No(),this.name="",this.blending=Eo,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=uh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Eo&&(s.blending=this.blending),this.side!==ns&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ch&&(s.blendSrc=this.blendSrc),this.blendDst!==uh&&(s.blendDst=this.blendDst),this.blendEquation!==Ts&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==n0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==io&&(s.stencilFail=this.stencilFail),this.stencilZFail!==io&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==io&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _n extends Is{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=ug,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new ie,ic=new At;class Si{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=i0,this.updateRanges=[],this.gpuType=gr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=yo(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Gn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),s=Gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),s=Gn(s,this.array),o=Gn(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),s=Gn(s,this.array),o=Gn(o,this.array),l=Gn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==i0&&(e.usage=this.usage),e}}class Pg extends Si{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Ig extends Si{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class Qt extends Si{constructor(e,t,s){super(new Float32Array(e),t,s)}}let Hy=0;const xi=new Zt,Zd=new dn,po=new ie,ai=new Na,Sa=new Na,vn=new ie;class Fn extends ko{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=No(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tg(e)?Ig:Pg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new Mt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,s){return xi.makeTranslation(e,t,s),this.applyMatrix4(xi),this}scale(e,t,s){return xi.makeScale(e,t,s),this.applyMatrix4(xi),this}lookAt(e){return Zd.lookAt(e),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Qt(s,3))}else{for(let s=0,o=t.count;s<o;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];ai.setFromBufferAttribute(l),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){const s=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const u=t[l];Sa.setFromBufferAttribute(u),this.morphTargetsRelative?(vn.addVectors(ai.min,Sa.min),ai.expandByPoint(vn),vn.addVectors(ai.max,Sa.max),ai.expandByPoint(vn)):(ai.expandByPoint(Sa.min),ai.expandByPoint(Sa.max))}ai.getCenter(s);let o=0;for(let l=0,c=e.count;l<c;l++)vn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(vn));if(t)for(let l=0,c=t.length;l<c;l++){const u=t[l],h=this.morphTargetsRelative;for(let f=0,v=u.count;f<v;f++)vn.fromBufferAttribute(u,f),h&&(po.fromBufferAttribute(e,f),vn.add(po)),o=Math.max(o,s.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Si(new Float32Array(4*s.count),4));const c=this.getAttribute("tangent"),u=[],h=[];for(let N=0;N<s.count;N++)u[N]=new ie,h[N]=new ie;const f=new ie,v=new ie,p=new ie,g=new At,S=new At,M=new At,w=new ie,x=new ie;function y(N,R,A){f.fromBufferAttribute(s,N),v.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),g.fromBufferAttribute(l,N),S.fromBufferAttribute(l,R),M.fromBufferAttribute(l,A),v.sub(f),p.sub(f),S.sub(g),M.sub(g);const z=1/(S.x*M.y-M.x*S.y);isFinite(z)&&(w.copy(v).multiplyScalar(M.y).addScaledVector(p,-S.y).multiplyScalar(z),x.copy(p).multiplyScalar(S.x).addScaledVector(v,-M.x).multiplyScalar(z),u[N].add(w),u[R].add(w),u[A].add(w),h[N].add(x),h[R].add(x),h[A].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let N=0,R=L.length;N<R;++N){const A=L[N],z=A.start,G=A.count;for(let V=z,se=z+G;V<se;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const I=new ie,E=new ie,O=new ie,T=new ie;function P(N){O.fromBufferAttribute(o,N),T.copy(O);const R=u[N];I.copy(R),I.sub(O.multiplyScalar(O.dot(R))).normalize(),E.crossVectors(T,R);const z=E.dot(h[N])<0?-1:1;c.setXYZW(N,I.x,I.y,I.z,z)}for(let N=0,R=L.length;N<R;++N){const A=L[N],z=A.start,G=A.count;for(let V=z,se=z+G;V<se;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Si(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let g=0,S=s.count;g<S;g++)s.setXYZ(g,0,0,0);const o=new ie,l=new ie,c=new ie,u=new ie,h=new ie,f=new ie,v=new ie,p=new ie;if(e)for(let g=0,S=e.count;g<S;g+=3){const M=e.getX(g+0),w=e.getX(g+1),x=e.getX(g+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),c.fromBufferAttribute(t,x),v.subVectors(c,l),p.subVectors(o,l),v.cross(p),u.fromBufferAttribute(s,M),h.fromBufferAttribute(s,w),f.fromBufferAttribute(s,x),u.add(v),h.add(v),f.add(v),s.setXYZ(M,u.x,u.y,u.z),s.setXYZ(w,h.x,h.y,h.z),s.setXYZ(x,f.x,f.y,f.z)}else for(let g=0,S=t.count;g<S;g+=3)o.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),v.subVectors(c,l),p.subVectors(o,l),v.cross(p),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(u,h){const f=u.array,v=u.itemSize,p=u.normalized,g=new f.constructor(h.length*v);let S=0,M=0;for(let w=0,x=h.length;w<x;w++){u.isInterleavedBufferAttribute?S=h[w]*u.data.stride+u.offset:S=h[w]*v;for(let y=0;y<v;y++)g[M++]=f[S++]}return new Si(g,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Fn,s=this.index.array,o=this.attributes;for(const u in o){const h=o[u],f=e(h,s);t.setAttribute(u,f)}const l=this.morphAttributes;for(const u in l){const h=[],f=l[u];for(let v=0,p=f.length;v<p;v++){const g=f[v],S=e(g,s);h.push(S)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,h=c.length;u<h;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const f=s[h];e.data.attributes[h]=f.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],v=[];for(let p=0,g=f.length;p<g;p++){const S=f[p];v.push(S.toJSON(e.data))}v.length>0&&(o[h]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const f in o){const v=o[f];this.setAttribute(f,v.clone(t))}const l=e.morphAttributes;for(const f in l){const v=[],p=l[f];for(let g=0,S=p.length;g<S;g++)v.push(p[g].clone(t));this.morphAttributes[f]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,v=c.length;f<v;f++){const p=c[f];this.addGroup(p.start,p.count,p.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const S0=new Zt,_s=new cf,rc=new Ua,M0=new ie,sc=new ie,oc=new ie,ac=new ie,$d=new ie,lc=new ie,w0=new ie,cc=new ie;class Ue extends dn{constructor(e=new Fn,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,c=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(l&&u){lc.set(0,0,0);for(let h=0,f=l.length;h<f;h++){const v=u[h],p=l[h];v!==0&&($d.fromBufferAttribute(p,e),c?lc.addScaledVector($d,v):lc.addScaledVector($d.sub(t),v))}t.add(lc)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rc.copy(s.boundingSphere),rc.applyMatrix4(l),_s.copy(e.ray).recast(e.near),!(rc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(rc,M0)===null||_s.origin.distanceToSquared(M0)>(e.far-e.near)**2))&&(S0.copy(l).invert(),_s.copy(e.ray).applyMatrix4(S0),!(s.boundingBox!==null&&_s.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,s){let o;const l=this.geometry,c=this.material,u=l.index,h=l.attributes.position,f=l.attributes.uv,v=l.attributes.uv1,p=l.attributes.normal,g=l.groups,S=l.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const x=g[M],y=c[x.materialIndex],L=Math.max(x.start,S.start),I=Math.min(u.count,Math.min(x.start+x.count,S.start+S.count));for(let E=L,O=I;E<O;E+=3){const T=u.getX(E),P=u.getX(E+1),N=u.getX(E+2);o=uc(this,y,e,s,f,v,p,T,P,N),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),w=Math.min(u.count,S.start+S.count);for(let x=M,y=w;x<y;x+=3){const L=u.getX(x),I=u.getX(x+1),E=u.getX(x+2);o=uc(this,c,e,s,f,v,p,L,I,E),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const x=g[M],y=c[x.materialIndex],L=Math.max(x.start,S.start),I=Math.min(h.count,Math.min(x.start+x.count,S.start+S.count));for(let E=L,O=I;E<O;E+=3){const T=E,P=E+1,N=E+2;o=uc(this,y,e,s,f,v,p,T,P,N),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),w=Math.min(h.count,S.start+S.count);for(let x=M,y=w;x<y;x+=3){const L=x,I=x+1,E=x+2;o=uc(this,c,e,s,f,v,p,L,I,E),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Vy(i,e,t,s,o,l,c,u){let h;if(e.side===jn?h=s.intersectTriangle(c,l,o,!0,u):h=s.intersectTriangle(o,l,c,e.side===ns,u),h===null)return null;cc.copy(u),cc.applyMatrix4(i.matrixWorld);const f=t.ray.origin.distanceTo(cc);return f<t.near||f>t.far?null:{distance:f,point:cc.clone(),object:i}}function uc(i,e,t,s,o,l,c,u,h,f){i.getVertexPosition(u,sc),i.getVertexPosition(h,oc),i.getVertexPosition(f,ac);const v=Vy(i,e,t,s,sc,oc,ac,w0);if(v){const p=new ie;Ui.getBarycoord(w0,sc,oc,ac,p),o&&(v.uv=Ui.getInterpolatedAttribute(o,u,h,f,p,new At)),l&&(v.uv1=Ui.getInterpolatedAttribute(l,u,h,f,p,new At)),c&&(v.normal=Ui.getInterpolatedAttribute(c,u,h,f,p,new ie),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const g={a:u,b:h,c:f,normal:new ie,materialIndex:0};Ui.getNormal(sc,oc,ac,g.normal),v.face=g,v.barycoord=p}return v}class yt extends Fn{constructor(e=1,t=1,s=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:c};const u=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],f=[],v=[],p=[];let g=0,S=0;M("z","y","x",-1,-1,s,t,e,c,l,0),M("z","y","x",1,-1,s,t,-e,c,l,1),M("x","z","y",1,1,e,s,t,o,c,2),M("x","z","y",1,-1,e,s,-t,o,c,3),M("x","y","z",1,-1,e,t,s,o,l,4),M("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(p,2));function M(w,x,y,L,I,E,O,T,P,N,R){const A=E/P,z=O/N,G=E/2,V=O/2,se=T/2,ue=P+1,ae=N+1;let oe=0,B=0;const le=new ie;for(let ee=0;ee<ae;ee++){const U=ee*z-V;for(let q=0;q<ue;q++){const _e=q*A-G;le[w]=_e*L,le[x]=U*I,le[y]=se,f.push(le.x,le.y,le.z),le[w]=0,le[x]=0,le[y]=T>0?1:-1,v.push(le.x,le.y,le.z),p.push(q/P),p.push(1-ee/N),oe+=1}}for(let ee=0;ee<N;ee++)for(let U=0;U<P;U++){const q=g+U+ue*ee,_e=g+U+ue*(ee+1),Z=g+(U+1)+ue*(ee+1),ce=g+(U+1)+ue*ee;h.push(q,_e,ce),h.push(_e,Z,ce),B+=6}u.addGroup(S,B,R),S+=B,g+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Lo(i){const e={};for(const t in i){e[t]={};for(const s in i[t]){const o=i[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function Wn(i){const e={};for(let t=0;t<i.length;t++){const s=Lo(i[t]);for(const o in s)e[o]=s[o]}return e}function Gy(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lg(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Wy={clone:Lo,merge:Wn};var Xy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yr extends Is{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xy,this.fragmentShader=jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=Gy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class Dg extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=vr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yr=new ie,E0=new At,T0=new At;class _i extends Dg{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,t){return this.getViewBounds(e,E0,T0),t.subVectors(T0,E0)}setViewOffset(e,t,s,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ca*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,f=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*s/f,o*=c.width/h,s*=c.height/f}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const mo=-90,go=1;class Yy extends dn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new _i(mo,go,e,t);o.layers=this.layers,this.add(o);const l=new _i(mo,go,e,t);l.layers=this.layers,this.add(l);const c=new _i(mo,go,e,t);c.layers=this.layers,this.add(c);const u=new _i(mo,go,e,t);u.layers=this.layers,this.add(u);const h=new _i(mo,go,e,t);h.layers=this.layers,this.add(h);const f=new _i(mo,go,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,c,u,h]=t;for(const f of t)this.remove(f);if(e===vr)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Pc)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,u,h,f,v]=this.children,p=e.getRenderTarget(),g=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,c),e.setRenderTarget(s,2,o),e.render(t,u),e.setRenderTarget(s,3,o),e.render(t,h),e.setRenderTarget(s,4,o),e.render(t,f),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,o),e.render(t,v),e.setRenderTarget(p,g,S),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class kg extends Yn{constructor(e,t,s,o,l,c,u,h,f,v){e=e!==void 0?e:[],t=t!==void 0?t:bo,super(e,t,s,o,l,c,u,h,f,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qy extends Ps{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new kg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$i}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new yt(5,5,5),l=new yr({name:"CubemapFromEquirect",uniforms:Lo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:jn,blending:Jr});l.uniforms.tEquirect.value=t;const c=new Ue(o,l),u=t.minFilter;return t.minFilter===bs&&(t.minFilter=$i),new Yy(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,o);e.setRenderTarget(l)}}const Kd=new ie,Zy=new ie,$y=new Mt;class ws{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=Kd.subVectors(s,t).cross(Zy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(Kd),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||$y.getNormalMatrix(e),o=this.coplanarPoint(Kd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new Ua,dc=new ie;class uf{constructor(e=new ws,t=new ws,s=new ws,o=new ws,l=new ws,c=new ws){this.planes=[e,t,s,o,l,c]}set(e,t,s,o,l,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(s),u[3].copy(o),u[4].copy(l),u[5].copy(c),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=vr){const s=this.planes,o=e.elements,l=o[0],c=o[1],u=o[2],h=o[3],f=o[4],v=o[5],p=o[6],g=o[7],S=o[8],M=o[9],w=o[10],x=o[11],y=o[12],L=o[13],I=o[14],E=o[15];if(s[0].setComponents(h-l,g-f,x-S,E-y).normalize(),s[1].setComponents(h+l,g+f,x+S,E+y).normalize(),s[2].setComponents(h+c,g+v,x+M,E+L).normalize(),s[3].setComponents(h-c,g-v,x-M,E-L).normalize(),s[4].setComponents(h-u,g-p,x-w,E-I).normalize(),t===vr)s[5].setComponents(h+u,g+p,x+w,E+I).normalize();else if(t===Pc)s[5].setComponents(u,p,w,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(dc.x=o.normal.x>0?e.max.x:e.min.x,dc.y=o.normal.y>0?e.max.y:e.min.y,dc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ng(){let i=null,e=!1,t=null,s=null;function o(l,c){t(l,c),s=i.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=i.requestAnimationFrame(o),e=!0)},stop:function(){i.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){i=l}}}function Ky(i){const e=new WeakMap;function t(u,h){const f=u.array,v=u.usage,p=f.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,f,v),u.onUploadCallback();let S;if(f instanceof Float32Array)S=i.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?S=i.HALF_FLOAT:S=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)S=i.SHORT;else if(f instanceof Uint32Array)S=i.UNSIGNED_INT;else if(f instanceof Int32Array)S=i.INT;else if(f instanceof Int8Array)S=i.BYTE;else if(f instanceof Uint8Array)S=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)S=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:S,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:p}}function s(u,h,f){const v=h.array,p=h.updateRanges;if(i.bindBuffer(f,u),p.length===0)i.bufferSubData(f,0,v);else{p.sort((S,M)=>S.start-M.start);let g=0;for(let S=1;S<p.length;S++){const M=p[g],w=p[S];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++g,p[g]=w)}p.length=g+1;for(let S=0,M=p.length;S<M;S++){const w=p[S];i.bufferSubData(f,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function c(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const v=e.get(u);(!v||v.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,u,h),f.version=u.version}}return{get:o,remove:l,update:c}}class xn extends Fn{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,c=t/2,u=Math.floor(s),h=Math.floor(o),f=u+1,v=h+1,p=e/u,g=t/h,S=[],M=[],w=[],x=[];for(let y=0;y<v;y++){const L=y*g-c;for(let I=0;I<f;I++){const E=I*p-l;M.push(E,-L,0),w.push(0,0,1),x.push(I/u),x.push(1-y/h)}}for(let y=0;y<h;y++)for(let L=0;L<u;L++){const I=L+f*y,E=L+f*(y+1),O=L+1+f*(y+1),T=L+1+f*y;S.push(I,E,T),S.push(E,O,T)}this.setIndex(S),this.setAttribute("position",new Qt(M,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Qy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jy=`#ifdef USE_ALPHAHASH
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
#endif`,eS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rS=`#ifdef USE_AOMAP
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
#endif`,sS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oS=`#ifdef USE_BATCHING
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
#endif`,aS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dS=`#ifdef USE_IRIDESCENCE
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
#endif`,hS=`#ifdef USE_BUMPMAP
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
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_S=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,SS=`#define PI 3.141592653589793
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
} // validated`,MS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wS=`vec3 transformedNormal = objectNormal;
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
#endif`,ES=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,CS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bS="gl_FragColor = linearToOutputTexel( gl_FragColor );",RS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PS=`#ifdef USE_ENVMAP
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
#endif`,IS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,LS=`#ifdef USE_ENVMAP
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
#endif`,DS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kS=`#ifdef USE_ENVMAP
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
#endif`,NS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,US=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OS=`#ifdef USE_GRADIENTMAP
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
}`,BS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GS=`uniform bool receiveShadow;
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
#endif`,WS=`#ifdef USE_ENVMAP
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
#endif`,XS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZS=`PhysicalMaterial material;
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
#endif`,$S=`struct PhysicalMaterial {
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
}`,KS=`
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
#endif`,QS=`#if defined( RE_IndirectDiffuse )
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
#endif`,JS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aM=`#if defined( USE_POINTS_UV )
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
#endif`,lM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fM=`#ifdef USE_MORPHTARGETS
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
#endif`,pM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_M=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yM=`#ifdef USE_NORMALMAP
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
#endif`,SM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,AM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,UM=`float getShadowMask() {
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
}`,zM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FM=`#ifdef USE_SKINNING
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
#endif`,OM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BM=`#ifdef USE_SKINNING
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
#endif`,HM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XM=`#ifdef USE_TRANSMISSION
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
#endif`,jM=`#ifdef USE_TRANSMISSION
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
#endif`,YM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QM=`uniform sampler2D t2D;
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
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,v1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,S1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,E1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,P1=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Qy,alphahash_pars_fragment:Jy,alphamap_fragment:eS,alphamap_pars_fragment:tS,alphatest_fragment:nS,alphatest_pars_fragment:iS,aomap_fragment:rS,aomap_pars_fragment:sS,batching_pars_vertex:oS,batching_vertex:aS,begin_vertex:lS,beginnormal_vertex:cS,bsdfs:uS,iridescence_fragment:dS,bumpmap_pars_fragment:hS,clipping_planes_fragment:fS,clipping_planes_pars_fragment:pS,clipping_planes_pars_vertex:mS,clipping_planes_vertex:gS,color_fragment:vS,color_pars_fragment:xS,color_pars_vertex:_S,color_vertex:yS,common:SS,cube_uv_reflection_fragment:MS,defaultnormal_vertex:wS,displacementmap_pars_vertex:ES,displacementmap_vertex:TS,emissivemap_fragment:CS,emissivemap_pars_fragment:AS,colorspace_fragment:bS,colorspace_pars_fragment:RS,envmap_fragment:PS,envmap_common_pars_fragment:IS,envmap_pars_fragment:LS,envmap_pars_vertex:DS,envmap_physical_pars_fragment:WS,envmap_vertex:kS,fog_vertex:NS,fog_pars_vertex:US,fog_fragment:zS,fog_pars_fragment:FS,gradientmap_pars_fragment:OS,lightmap_pars_fragment:BS,lights_lambert_fragment:HS,lights_lambert_pars_fragment:VS,lights_pars_begin:GS,lights_toon_fragment:XS,lights_toon_pars_fragment:jS,lights_phong_fragment:YS,lights_phong_pars_fragment:qS,lights_physical_fragment:ZS,lights_physical_pars_fragment:$S,lights_fragment_begin:KS,lights_fragment_maps:QS,lights_fragment_end:JS,logdepthbuf_fragment:eM,logdepthbuf_pars_fragment:tM,logdepthbuf_pars_vertex:nM,logdepthbuf_vertex:iM,map_fragment:rM,map_pars_fragment:sM,map_particle_fragment:oM,map_particle_pars_fragment:aM,metalnessmap_fragment:lM,metalnessmap_pars_fragment:cM,morphinstance_vertex:uM,morphcolor_vertex:dM,morphnormal_vertex:hM,morphtarget_pars_vertex:fM,morphtarget_vertex:pM,normal_fragment_begin:mM,normal_fragment_maps:gM,normal_pars_fragment:vM,normal_pars_vertex:xM,normal_vertex:_M,normalmap_pars_fragment:yM,clearcoat_normal_fragment_begin:SM,clearcoat_normal_fragment_maps:MM,clearcoat_pars_fragment:wM,iridescence_pars_fragment:EM,opaque_fragment:TM,packing:CM,premultiplied_alpha_fragment:AM,project_vertex:bM,dithering_fragment:RM,dithering_pars_fragment:PM,roughnessmap_fragment:IM,roughnessmap_pars_fragment:LM,shadowmap_pars_fragment:DM,shadowmap_pars_vertex:kM,shadowmap_vertex:NM,shadowmask_pars_fragment:UM,skinbase_vertex:zM,skinning_pars_vertex:FM,skinning_vertex:OM,skinnormal_vertex:BM,specularmap_fragment:HM,specularmap_pars_fragment:VM,tonemapping_fragment:GM,tonemapping_pars_fragment:WM,transmission_fragment:XM,transmission_pars_fragment:jM,uv_pars_fragment:YM,uv_pars_vertex:qM,uv_vertex:ZM,worldpos_vertex:$M,background_vert:KM,background_frag:QM,backgroundCube_vert:JM,backgroundCube_frag:e1,cube_vert:t1,cube_frag:n1,depth_vert:i1,depth_frag:r1,distanceRGBA_vert:s1,distanceRGBA_frag:o1,equirect_vert:a1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:u1,meshbasic_vert:d1,meshbasic_frag:h1,meshlambert_vert:f1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:v1,meshnormal_frag:x1,meshphong_vert:_1,meshphong_frag:y1,meshphysical_vert:S1,meshphysical_frag:M1,meshtoon_vert:w1,meshtoon_frag:E1,points_vert:T1,points_frag:C1,shadow_vert:A1,shadow_frag:b1,sprite_vert:R1,sprite_frag:P1},Be={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Yi={basic:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new dt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Wn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Wn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new dt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Wn([Be.points,Be.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Wn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Wn([Be.common,Be.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Wn([Be.sprite,Be.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Wn([Be.common,Be.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Wn([Be.lights,Be.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Yi.physical={uniforms:Wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const hc={r:0,b:0,g:0},Ss=new Ki,I1=new Zt;function L1(i,e,t,s,o,l,c){const u=new dt(0);let h=l===!0?0:1,f,v,p=null,g=0,S=null;function M(L){let I=L.isScene===!0?L.background:null;return I&&I.isTexture&&(I=(L.backgroundBlurriness>0?t:e).get(I)),I}function w(L){let I=!1;const E=M(L);E===null?y(u,h):E&&E.isColor&&(y(E,1),I=!0);const O=i.xr.getEnvironmentBlendMode();O==="additive"?s.buffers.color.setClear(0,0,0,1,c):O==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,c),(i.autoClear||I)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(L,I){const E=M(I);E&&(E.isCubeTexture||E.mapping===Fc)?(v===void 0&&(v=new Ue(new yt(1,1,1),new yr({name:"BackgroundCubeMaterial",uniforms:Lo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(O,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(v)),Ss.copy(I.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),v.material.uniforms.envMap.value=E,v.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Ss)),v.material.toneMapped=Dt.getTransfer(E.colorSpace)!==Ot,(p!==E||g!==E.version||S!==i.toneMapping)&&(v.material.needsUpdate=!0,p=E,g=E.version,S=i.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):E&&E.isTexture&&(f===void 0&&(f=new Ue(new xn(2,2),new yr({name:"BackgroundMaterial",uniforms:Lo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=E,f.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,f.material.toneMapped=Dt.getTransfer(E.colorSpace)!==Ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),f.material.uniforms.uvTransform.value.copy(E.matrix),(p!==E||g!==E.version||S!==i.toneMapping)&&(f.material.needsUpdate=!0,p=E,g=E.version,S=i.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null))}function y(L,I){L.getRGB(hc,Lg(i)),s.buffers.color.setClear(hc.r,hc.g,hc.b,I,c)}return{getClearColor:function(){return u},setClearColor:function(L,I=1){u.set(L),h=I,y(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,y(u,h)},render:w,addToRenderList:x}}function D1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},o=g(null);let l=o,c=!1;function u(A,z,G,V,se){let ue=!1;const ae=p(V,G,z);l!==ae&&(l=ae,f(l.object)),ue=S(A,V,G,se),ue&&M(A,V,G,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(ue||c)&&(c=!1,E(A,z,G,V),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function h(){return i.createVertexArray()}function f(A){return i.bindVertexArray(A)}function v(A){return i.deleteVertexArray(A)}function p(A,z,G){const V=G.wireframe===!0;let se=s[A.id];se===void 0&&(se={},s[A.id]=se);let ue=se[z.id];ue===void 0&&(ue={},se[z.id]=ue);let ae=ue[V];return ae===void 0&&(ae=g(h()),ue[V]=ae),ae}function g(A){const z=[],G=[],V=[];for(let se=0;se<t;se++)z[se]=0,G[se]=0,V[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:G,attributeDivisors:V,object:A,attributes:{},index:null}}function S(A,z,G,V){const se=l.attributes,ue=z.attributes;let ae=0;const oe=G.getAttributes();for(const B in oe)if(oe[B].location>=0){const ee=se[B];let U=ue[B];if(U===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(U=A.instanceColor)),ee===void 0||ee.attribute!==U||U&&ee.data!==U.data)return!0;ae++}return l.attributesNum!==ae||l.index!==V}function M(A,z,G,V){const se={},ue=z.attributes;let ae=0;const oe=G.getAttributes();for(const B in oe)if(oe[B].location>=0){let ee=ue[B];ee===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(ee=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(ee=A.instanceColor));const U={};U.attribute=ee,ee&&ee.data&&(U.data=ee.data),se[B]=U,ae++}l.attributes=se,l.attributesNum=ae,l.index=V}function w(){const A=l.newAttributes;for(let z=0,G=A.length;z<G;z++)A[z]=0}function x(A){y(A,0)}function y(A,z){const G=l.newAttributes,V=l.enabledAttributes,se=l.attributeDivisors;G[A]=1,V[A]===0&&(i.enableVertexAttribArray(A),V[A]=1),se[A]!==z&&(i.vertexAttribDivisor(A,z),se[A]=z)}function L(){const A=l.newAttributes,z=l.enabledAttributes;for(let G=0,V=z.length;G<V;G++)z[G]!==A[G]&&(i.disableVertexAttribArray(G),z[G]=0)}function I(A,z,G,V,se,ue,ae){ae===!0?i.vertexAttribIPointer(A,z,G,se,ue):i.vertexAttribPointer(A,z,G,V,se,ue)}function E(A,z,G,V){w();const se=V.attributes,ue=G.getAttributes(),ae=z.defaultAttributeValues;for(const oe in ue){const B=ue[oe];if(B.location>=0){let le=se[oe];if(le===void 0&&(oe==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),oe==="instanceColor"&&A.instanceColor&&(le=A.instanceColor)),le!==void 0){const ee=le.normalized,U=le.itemSize,q=e.get(le);if(q===void 0)continue;const _e=q.buffer,Z=q.type,ce=q.bytesPerElement,ye=Z===i.INT||Z===i.UNSIGNED_INT||le.gpuType===tf;if(le.isInterleavedBufferAttribute){const ve=le.data,Me=ve.stride,Pe=le.offset;if(ve.isInstancedInterleavedBuffer){for(let je=0;je<B.locationSize;je++)y(B.location+je,ve.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let je=0;je<B.locationSize;je++)x(B.location+je);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let je=0;je<B.locationSize;je++)I(B.location+je,U/B.locationSize,Z,ee,Me*ce,(Pe+U/B.locationSize*je)*ce,ye)}else{if(le.isInstancedBufferAttribute){for(let ve=0;ve<B.locationSize;ve++)y(B.location+ve,le.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ve=0;ve<B.locationSize;ve++)x(B.location+ve);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ve=0;ve<B.locationSize;ve++)I(B.location+ve,U/B.locationSize,Z,ee,U*ce,U/B.locationSize*ve*ce,ye)}}else if(ae!==void 0){const ee=ae[oe];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(B.location,ee);break;case 3:i.vertexAttrib3fv(B.location,ee);break;case 4:i.vertexAttrib4fv(B.location,ee);break;default:i.vertexAttrib1fv(B.location,ee)}}}}L()}function O(){N();for(const A in s){const z=s[A];for(const G in z){const V=z[G];for(const se in V)v(V[se].object),delete V[se];delete z[G]}delete s[A]}}function T(A){if(s[A.id]===void 0)return;const z=s[A.id];for(const G in z){const V=z[G];for(const se in V)v(V[se].object),delete V[se];delete z[G]}delete s[A.id]}function P(A){for(const z in s){const G=s[z];if(G[A.id]===void 0)continue;const V=G[A.id];for(const se in V)v(V[se].object),delete V[se];delete G[A.id]}}function N(){R(),c=!0,l!==o&&(l=o,f(l.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:N,resetDefaultState:R,dispose:O,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:x,disableUnusedAttributes:L}}function k1(i,e,t){let s;function o(f){s=f}function l(f,v){i.drawArrays(s,f,v),t.update(v,s,1)}function c(f,v,p){p!==0&&(i.drawArraysInstanced(s,f,v,p),t.update(v,s,p))}function u(f,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,f,0,v,0,p);let S=0;for(let M=0;M<p;M++)S+=v[M];t.update(S,s,1)}function h(f,v,p,g){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<f.length;M++)c(f[M],v[M],g[M]);else{S.multiDrawArraysInstancedWEBGL(s,f,0,v,0,g,0,p);let M=0;for(let w=0;w<p;w++)M+=v[w]*g[w];t.update(M,s,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function N1(i,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(P){return!(P!==Fi&&s.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(P){const N=P===Da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==_r&&s.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==gr&&!N)}function h(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const v=h(f);v!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",v,"instead."),f=v);const p=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=M>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:p,reverseDepthBuffer:g,maxTextures:S,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:L,maxVaryings:I,maxFragmentUniforms:E,vertexTextures:O,maxSamples:T}}function U1(i){const e=this;let t=null,s=0,o=!1,l=!1;const c=new ws,u=new Mt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){const S=p.length!==0||g||s!==0||o;return o=g,s=p.length,S},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(p,g){t=v(p,g,0)},this.setState=function(p,g,S){const M=p.clippingPlanes,w=p.clipIntersection,x=p.clipShadows,y=i.get(p);if(!o||M===null||M.length===0||l&&!x)l?v(null):f();else{const L=l?0:s,I=L*4;let E=y.clippingState||null;h.value=E,E=v(M,g,I,S);for(let O=0;O!==I;++O)E[O]=t[O];y.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,g,S,M){const w=p!==null?p.length:0;let x=null;if(w!==0){if(x=h.value,M!==!0||x===null){const y=S+w*4,L=g.matrixWorldInverse;u.getNormalMatrix(L),(x===null||x.length<y)&&(x=new Float32Array(y));for(let I=0,E=S;I!==w;++I,E+=4)c.copy(p[I]).applyMatrix4(L,u),c.normal.toArray(x,E),x[E+3]=c.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}function z1(i){let e=new WeakMap;function t(c,u){return u===xh?c.mapping=bo:u===_h&&(c.mapping=Ro),c}function s(c){if(c&&c.isTexture){const u=c.mapping;if(u===xh||u===_h)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const f=new qy(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",o),t(f.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class Ug extends Dg{constructor(e=-1,t=1,s=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,c=s+e,u=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,c=l+f*this.view.width,u-=v*this.view.offsetY,h=u-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Mo=4,C0=[.125,.215,.35,.446,.526,.582],Cs=20,Qd=new Ug,A0=new dt;let Jd=null,eh=0,th=0,nh=!1;const Es=(1+Math.sqrt(5))/2,vo=1/Es,b0=[new ie(-Es,vo,0),new ie(Es,vo,0),new ie(-vo,0,Es),new ie(vo,0,Es),new ie(0,Es,-vo),new ie(0,Es,vo),new ie(-1,1,-1),new ie(1,1,-1),new ie(-1,1,1),new ie(1,1,1)];class R0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){Jd=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jd,eh,th),this._renderer.xr.enabled=nh,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bo||e.mapping===Ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jd=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:$i,minFilter:$i,generateMipmaps:!1,type:Da,format:Fi,colorSpace:Do,depthBuffer:!1},o=P0(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F1(l)),this._blurMaterial=O1(l,e,t)}return o}_compileMaterial(e){const t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,Qd)}_sceneToCubeUV(e,t,s,o){const u=new _i(90,1,t,s),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],v=this._renderer,p=v.autoClear,g=v.toneMapping;v.getClearColor(A0),v.toneMapping=es,v.autoClear=!1;const S=new _n({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),M=new Ue(new yt,S);let w=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,w=!0):(S.color.copy(A0),w=!0);for(let y=0;y<6;y++){const L=y%3;L===0?(u.up.set(0,h[y],0),u.lookAt(f[y],0,0)):L===1?(u.up.set(0,0,h[y]),u.lookAt(0,f[y],0)):(u.up.set(0,h[y],0),u.lookAt(0,0,f[y]));const I=this._cubeSize;fc(o,L*I,y>2?I:0,I,I),v.setRenderTarget(o),w&&v.render(M,u),v.render(e,u)}M.geometry.dispose(),M.material.dispose(),v.toneMapping=g,v.autoClear=p,e.background=x}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===bo||e.mapping===Ro;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=I0());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new Ue(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const h=this._cubeSize;fc(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(c,Qd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=b0[(o-l-1)%b0.length];this._blur(e,l-1,l,c,u)}t.autoClear=s}_blur(e,t,s,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,s,o,"latitudinal",l),this._halfBlur(c,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,c,u){const h=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Ue(this._lodPlanes[o],f),g=f.uniforms,S=this._sizeLods[s]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Cs-1),w=l/M,x=isFinite(l)?1+Math.floor(v*w):Cs;x>Cs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Cs}`);const y=[];let L=0;for(let P=0;P<Cs;++P){const N=P/w,R=Math.exp(-N*N/2);y.push(R),P===0?L+=R:P<x&&(L+=2*R)}for(let P=0;P<y.length;P++)y[P]=y[P]/L;g.envMap.value=e.texture,g.samples.value=x,g.weights.value=y,g.latitudinal.value=c==="latitudinal",u&&(g.poleAxis.value=u);const{_lodMax:I}=this;g.dTheta.value=M,g.mipInt.value=I-s;const E=this._sizeLods[o],O=3*E*(o>I-Mo?o-I+Mo:0),T=4*(this._cubeSize-E);fc(t,O,T,3*E,2*E),h.setRenderTarget(t),h.render(p,Qd)}}function F1(i){const e=[],t=[],s=[];let o=i;const l=i-Mo+1+C0.length;for(let c=0;c<l;c++){const u=Math.pow(2,o);t.push(u);let h=1/u;c>i-Mo?h=C0[c-i+Mo-1]:c===0&&(h=0),s.push(h);const f=1/(u-2),v=-f,p=1+f,g=[v,v,p,v,p,p,v,v,p,p,v,p],S=6,M=6,w=3,x=2,y=1,L=new Float32Array(w*M*S),I=new Float32Array(x*M*S),E=new Float32Array(y*M*S);for(let T=0;T<S;T++){const P=T%3*2/3-1,N=T>2?0:-1,R=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];L.set(R,w*M*T),I.set(g,x*M*T);const A=[T,T,T,T,T,T];E.set(A,y*M*T)}const O=new Fn;O.setAttribute("position",new Si(L,w)),O.setAttribute("uv",new Si(I,x)),O.setAttribute("faceIndex",new Si(E,y)),e.push(O),o>Mo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function P0(i,e,t){const s=new Ps(i,e,t);return s.texture.mapping=Fc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function fc(i,e,t,s,o){i.viewport.set(e,t,s,o),i.scissor.set(e,t,s,o)}function O1(i,e,t){const s=new Float32Array(Cs),o=new ie(0,1,0);return new yr({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:df(),fragmentShader:`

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
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function I0(){return new yr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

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
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function L0(){return new yr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function df(){return`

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
	`}function B1(i){let e=new WeakMap,t=null;function s(u){if(u&&u.isTexture){const h=u.mapping,f=h===xh||h===_h,v=h===bo||h===Ro;if(f||v){let p=e.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return t===null&&(t=new R0(i)),p=f?t.fromEquirectangular(u,p):t.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const S=u.image;return f&&S&&S.height>0||v&&S&&o(S)?(t===null&&(t=new R0(i)),p=f?t.fromEquirectangular(u):t.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",l),p.texture):null}}}return u}function o(u){let h=0;const f=6;for(let v=0;v<f;v++)u[v]!==void 0&&h++;return h===f}function l(u){const h=u.target;h.removeEventListener("dispose",l);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:c}}function H1(i){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&Ea("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function V1(i,e,t,s){const o={},l=new WeakMap;function c(p){const g=p.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);for(const M in g.morphAttributes){const w=g.morphAttributes[M];for(let x=0,y=w.length;x<y;x++)e.remove(w[x])}g.removeEventListener("dispose",c),delete o[g.id];const S=l.get(g);S&&(e.remove(S),l.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(p,g){return o[g.id]===!0||(g.addEventListener("dispose",c),o[g.id]=!0,t.memory.geometries++),g}function h(p){const g=p.attributes;for(const M in g)e.update(g[M],i.ARRAY_BUFFER);const S=p.morphAttributes;for(const M in S){const w=S[M];for(let x=0,y=w.length;x<y;x++)e.update(w[x],i.ARRAY_BUFFER)}}function f(p){const g=[],S=p.index,M=p.attributes.position;let w=0;if(S!==null){const L=S.array;w=S.version;for(let I=0,E=L.length;I<E;I+=3){const O=L[I+0],T=L[I+1],P=L[I+2];g.push(O,T,T,P,P,O)}}else if(M!==void 0){const L=M.array;w=M.version;for(let I=0,E=L.length/3-1;I<E;I+=3){const O=I+0,T=I+1,P=I+2;g.push(O,T,T,P,P,O)}}else return;const x=new(Tg(g)?Ig:Pg)(g,1);x.version=w;const y=l.get(p);y&&e.remove(y),l.set(p,x)}function v(p){const g=l.get(p);if(g){const S=p.index;S!==null&&g.version<S.version&&f(p)}else f(p);return l.get(p)}return{get:u,update:h,getWireframeAttribute:v}}function G1(i,e,t){let s;function o(g){s=g}let l,c;function u(g){l=g.type,c=g.bytesPerElement}function h(g,S){i.drawElements(s,S,l,g*c),t.update(S,s,1)}function f(g,S,M){M!==0&&(i.drawElementsInstanced(s,S,l,g*c,M),t.update(S,s,M))}function v(g,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,l,g,0,M);let x=0;for(let y=0;y<M;y++)x+=S[y];t.update(x,s,1)}function p(g,S,M,w){if(M===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<g.length;y++)f(g[y]/c,S[y],w[y]);else{x.multiDrawElementsInstancedWEBGL(s,S,0,l,g,0,w,0,M);let y=0;for(let L=0;L<M;L++)y+=S[L]*w[L];t.update(y,s,1)}}this.setMode=o,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function W1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,u){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=u*(l/3);break;case i.LINES:t.lines+=u*(l/2);break;case i.LINE_STRIP:t.lines+=u*(l-1);break;case i.LINE_LOOP:t.lines+=u*l;break;case i.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function X1(i,e,t){const s=new WeakMap,o=new en;function l(c,u,h){const f=c.morphTargetInfluences,v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=v!==void 0?v.length:0;let g=s.get(u);if(g===void 0||g.count!==p){let A=function(){N.dispose(),s.delete(u),u.removeEventListener("dispose",A)};var S=A;g!==void 0&&g.texture.dispose();const M=u.morphAttributes.position!==void 0,w=u.morphAttributes.normal!==void 0,x=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],I=u.morphAttributes.color||[];let E=0;M===!0&&(E=1),w===!0&&(E=2),x===!0&&(E=3);let O=u.attributes.position.count*E,T=1;O>e.maxTextureSize&&(T=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const P=new Float32Array(O*T*4*p),N=new Ag(P,O,T,p);N.type=gr,N.needsUpdate=!0;const R=E*4;for(let z=0;z<p;z++){const G=y[z],V=L[z],se=I[z],ue=O*T*4*z;for(let ae=0;ae<G.count;ae++){const oe=ae*R;M===!0&&(o.fromBufferAttribute(G,ae),P[ue+oe+0]=o.x,P[ue+oe+1]=o.y,P[ue+oe+2]=o.z,P[ue+oe+3]=0),w===!0&&(o.fromBufferAttribute(V,ae),P[ue+oe+4]=o.x,P[ue+oe+5]=o.y,P[ue+oe+6]=o.z,P[ue+oe+7]=0),x===!0&&(o.fromBufferAttribute(se,ae),P[ue+oe+8]=o.x,P[ue+oe+9]=o.y,P[ue+oe+10]=o.z,P[ue+oe+11]=se.itemSize===4?o.w:1)}}g={count:p,texture:N,size:new At(O,T)},s.set(u,g),u.addEventListener("dispose",A)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let M=0;for(let x=0;x<f.length;x++)M+=f[x];const w=u.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",w),h.getUniforms().setValue(i,"morphTargetInfluences",f)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:l}}function j1(i,e,t,s){let o=new WeakMap;function l(h){const f=s.render.frame,v=h.geometry,p=e.get(h,v);if(o.get(p)!==f&&(e.update(p),o.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),o.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){const g=h.skeleton;o.get(g)!==f&&(g.update(),o.set(g,f))}return p}function c(){o=new WeakMap}function u(h){const f=h.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:c}}class zg extends Yn{constructor(e,t,s,o,l,c,u,h,f,v=To){if(v!==To&&v!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===To&&(s=Rs),s===void 0&&v===Io&&(s=Po),super(null,o,l,c,u,h,v,s,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Oi,this.minFilter=h!==void 0?h:Oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Fg=new Yn,D0=new zg(1,1),Og=new Ag,Bg=new Ly,Hg=new kg,k0=[],N0=[],U0=new Float32Array(16),z0=new Float32Array(9),F0=new Float32Array(4);function Uo(i,e,t){const s=i[0];if(s<=0||s>0)return i;const o=e*t;let l=k0[o];if(l===void 0&&(l=new Float32Array(o),k0[o]=l),e!==0){s.toArray(l,0);for(let c=1,u=0;c!==e;++c)u+=t,i[c].toArray(l,u)}return l}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,s=i.length;t<s;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,s=e.length;t<s;t++)i[t]=e[t]}function Bc(i,e){let t=N0[e];t===void 0&&(t=new Int32Array(e),N0[e]=t);for(let s=0;s!==e;++s)t[s]=i.allocateTextureUnit();return t}function Y1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function Z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function $1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function K1(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,s))return;F0.set(s),i.uniformMatrix2fv(this.addr,!1,F0),fn(t,s)}}function Q1(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,s))return;z0.set(s),i.uniformMatrix3fv(this.addr,!1,z0),fn(t,s)}}function J1(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,s))return;U0.set(s),i.uniformMatrix4fv(this.addr,!1,U0),fn(t,s)}}function ew(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function nw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function iw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function rw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function ow(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function aw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function lw(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o);let l;this.type===i.SAMPLER_2D_SHADOW?(D0.compareFunction=Eg,l=D0):l=Fg,t.setTexture2D(e||l,o)}function cw(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||Bg,o)}function uw(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||Hg,o)}function dw(i,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||Og,o)}function hw(i){switch(i){case 5126:return Y1;case 35664:return q1;case 35665:return Z1;case 35666:return $1;case 35674:return K1;case 35675:return Q1;case 35676:return J1;case 5124:case 35670:return ew;case 35667:case 35671:return tw;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return rw;case 36294:return sw;case 36295:return ow;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return dw}}function fw(i,e){i.uniform1fv(this.addr,e)}function pw(i,e){const t=Uo(e,this.size,2);i.uniform2fv(this.addr,t)}function mw(i,e){const t=Uo(e,this.size,3);i.uniform3fv(this.addr,t)}function gw(i,e){const t=Uo(e,this.size,4);i.uniform4fv(this.addr,t)}function vw(i,e){const t=Uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xw(i,e){const t=Uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _w(i,e){const t=Uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yw(i,e){i.uniform1iv(this.addr,e)}function Sw(i,e){i.uniform2iv(this.addr,e)}function Mw(i,e){i.uniform3iv(this.addr,e)}function ww(i,e){i.uniform4iv(this.addr,e)}function Ew(i,e){i.uniform1uiv(this.addr,e)}function Tw(i,e){i.uniform2uiv(this.addr,e)}function Cw(i,e){i.uniform3uiv(this.addr,e)}function Aw(i,e){i.uniform4uiv(this.addr,e)}function bw(i,e,t){const s=this.cache,o=e.length,l=Bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||Fg,l[c])}function Rw(i,e,t){const s=this.cache,o=e.length,l=Bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Bg,l[c])}function Pw(i,e,t){const s=this.cache,o=e.length,l=Bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||Hg,l[c])}function Iw(i,e,t){const s=this.cache,o=e.length,l=Bc(t,o);hn(s,l)||(i.uniform1iv(this.addr,l),fn(s,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Og,l[c])}function Lw(i){switch(i){case 5126:return fw;case 35664:return pw;case 35665:return mw;case 35666:return gw;case 35674:return vw;case 35675:return xw;case 35676:return _w;case 5124:case 35670:return yw;case 35667:case 35671:return Sw;case 35668:case 35672:return Mw;case 35669:case 35673:return ww;case 5125:return Ew;case 36294:return Tw;case 36295:return Cw;case 36296:return Aw;case 35678:case 36198:case 36298:case 36306:case 35682:return bw;case 35679:case 36299:case 36307:return Rw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Iw}}class Dw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=hw(t.type)}}class kw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lw(t.type)}}class Nw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const u=o[l];u.setValue(e,t[u.id],s)}}}const ih=/(\w+)(\])?(\[|\.)?/g;function O0(i,e){i.seq.push(e),i.map[e.id]=e}function Uw(i,e,t){const s=i.name,o=s.length;for(ih.lastIndex=0;;){const l=ih.exec(s),c=ih.lastIndex;let u=l[1];const h=l[2]==="]",f=l[3];if(h&&(u=u|0),f===void 0||f==="["&&c+2===o){O0(t,f===void 0?new Dw(u,i,e):new kw(u,i,e));break}else{let p=t.map[u];p===void 0&&(p=new Nw(u),O0(t,p)),t=p}}}class Ac{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);Uw(l,c,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,c=t.length;l!==c;++l){const u=t[l],h=s[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&s.push(c)}return s}}function B0(i,e,t){const s=i.createShader(e);return i.shaderSource(s,t),i.compileShader(s),s}const zw=37297;let Fw=0;function Ow(i,e){const t=i.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const u=c+1;s.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return s.join(`
`)}const H0=new Mt;function Bw(i){Dt._getMatrix(H0,Dt.workingColorSpace,i);const e=`mat3( ${H0.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Oc:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function V0(i,e,t){const s=i.getShaderParameter(e,i.COMPILE_STATUS),o=i.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+Ow(i.getShaderSource(e),c)}else return o}function Hw(i,e){const t=Bw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vw(i,e){let t;switch(e){case X_:t="Linear";break;case j_:t="Reinhard";break;case Y_:t="Cineon";break;case dg:t="ACESFilmic";break;case Z_:t="AgX";break;case $_:t="Neutral";break;case q_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pc=new ie;function Gw(){Dt.getLuminanceCoefficients(pc);const i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ww(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Xw(i){const e=[];for(const t in i){const s=i[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function jw(i,e){const t={},s=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=i.getActiveAttrib(e,o),c=l.name;let u=1;l.type===i.FLOAT_MAT2&&(u=2),l.type===i.FLOAT_MAT3&&(u=3),l.type===i.FLOAT_MAT4&&(u=4),t[c]={type:l.type,location:i.getAttribLocation(e,c),locationSize:u}}return t}function Ta(i){return i!==""}function G0(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function W0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(Yw,Zw)}const qw=new Map;function Zw(i,e){let t=wt[e];if(t===void 0){const s=qw.get(e);if(s!==void 0)t=wt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}const $w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(i){return i.replace($w,Kw)}function Kw(i,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function j0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qw(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lg?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mr&&(e="SHADOWMAP_TYPE_VSM"),e}function Jw(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bo:case Ro:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eE(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ro:e="ENVMAP_MODE_REFRACTION";break}return e}function tE(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ug:e="ENVMAP_BLENDING_MULTIPLY";break;case G_:e="ENVMAP_BLENDING_MIX";break;case W_:e="ENVMAP_BLENDING_ADD";break}return e}function nE(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function iE(i,e,t,s){const o=i.getContext(),l=t.defines;let c=t.vertexShader,u=t.fragmentShader;const h=Qw(t),f=Jw(t),v=eE(t),p=tE(t),g=nE(t),S=Ww(t),M=Xw(l),w=o.createProgram();let x,y,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ta).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ta).join(`
`),y.length>0&&(y+=`
`)):(x=[j0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),y=[j0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+v:"",t.envMap?"#define "+p:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?wt.tonemapping_pars_fragment:"",t.toneMapping!==es?Vw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Hw("linearToOutputTexel",t.outputColorSpace),Gw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),c=Yh(c),c=G0(c,t),c=W0(c,t),u=Yh(u),u=G0(u,t),u=W0(u,t),c=X0(c),u=X0(u),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===r0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===r0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const I=L+x+c,E=L+y+u,O=B0(o,o.VERTEX_SHADER,I),T=B0(o,o.FRAGMENT_SHADER,E);o.attachShader(w,O),o.attachShader(w,T),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function P(z){if(i.debug.checkShaderErrors){const G=o.getProgramInfoLog(w).trim(),V=o.getShaderInfoLog(O).trim(),se=o.getShaderInfoLog(T).trim();let ue=!0,ae=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(ue=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,w,O,T);else{const oe=V0(o,O,"vertex"),B=V0(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+oe+`
`+B)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||se==="")&&(ae=!1);ae&&(z.diagnostics={runnable:ue,programLog:G,vertexShader:{log:V,prefix:x},fragmentShader:{log:se,prefix:y}})}o.deleteShader(O),o.deleteShader(T),N=new Ac(o,w),R=jw(o,w)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(w,zw)),A},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fw++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=O,this.fragmentShader=T,this}let rE=0;class sE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new oE(e),t.set(e,s)),s}}class oE{constructor(e){this.id=rE++,this.code=e,this.usedTimes=0}}function aE(i,e,t,s,o,l,c){const u=new bg,h=new sE,f=new Set,v=[],p=o.logarithmicDepthBuffer,g=o.vertexTextures;let S=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(R){return f.add(R),R===0?"uv":`uv${R}`}function x(R,A,z,G,V){const se=G.fog,ue=V.geometry,ae=R.isMeshStandardMaterial?G.environment:null,oe=(R.isMeshStandardMaterial?t:e).get(R.envMap||ae),B=oe&&oe.mapping===Fc?oe.image.height:null,le=M[R.type];R.precision!==null&&(S=o.getMaxPrecision(R.precision),S!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",S,"instead."));const ee=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,U=ee!==void 0?ee.length:0;let q=0;ue.morphAttributes.position!==void 0&&(q=1),ue.morphAttributes.normal!==void 0&&(q=2),ue.morphAttributes.color!==void 0&&(q=3);let _e,Z,ce,ye;if(le){const It=Yi[le];_e=It.vertexShader,Z=It.fragmentShader}else _e=R.vertexShader,Z=R.fragmentShader,h.update(R),ce=h.getVertexShaderID(R),ye=h.getFragmentShaderID(R);const ve=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Pe=V.isInstancedMesh===!0,je=V.isBatchedMesh===!0,mt=!!R.map,ut=!!R.matcap,Rt=!!oe,$=!!R.aoMap,jt=!!R.lightMap,vt=!!R.bumpMap,X=!!R.normalMap,xe=!!R.displacementMap,ze=!!R.emissiveMap,we=!!R.metalnessMap,D=!!R.roughnessMap,C=R.anisotropy>0,W=R.clearcoat>0,te=R.dispersion>0,ge=R.iridescence>0,pe=R.sheen>0,ke=R.transmission>0,be=C&&!!R.anisotropyMap,Ne=W&&!!R.clearcoatMap,tt=W&&!!R.clearcoatNormalMap,Ee=W&&!!R.clearcoatRoughnessMap,Ve=ge&&!!R.iridescenceMap,st=ge&&!!R.iridescenceThicknessMap,ot=pe&&!!R.sheenColorMap,He=pe&&!!R.sheenRoughnessMap,St=!!R.specularMap,ht=!!R.specularColorMap,Pt=!!R.specularIntensityMap,Y=ke&&!!R.transmissionMap,Fe=ke&&!!R.thicknessMap,me=!!R.gradientMap,Se=!!R.alphaMap,We=R.alphaTest>0,Ge=!!R.alphaHash,xt=!!R.extensions;let Gt=es;R.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const on={shaderID:le,shaderType:R.type,shaderName:R.name,vertexShader:_e,fragmentShader:Z,defines:R.defines,customVertexShaderID:ce,customFragmentShaderID:ye,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:S,batching:je,batchingColor:je&&V._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&V.instanceColor!==null,instancingMorph:Pe&&V.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Do,alphaToCoverage:!!R.alphaToCoverage,map:mt,matcap:ut,envMap:Rt,envMapMode:Rt&&oe.mapping,envMapCubeUVHeight:B,aoMap:$,lightMap:jt,bumpMap:vt,normalMap:X,displacementMap:g&&xe,emissiveMap:ze,normalMapObjectSpace:X&&R.normalMapType===ey,normalMapTangentSpace:X&&R.normalMapType===wg,metalnessMap:we,roughnessMap:D,anisotropy:C,anisotropyMap:be,clearcoat:W,clearcoatMap:Ne,clearcoatNormalMap:tt,clearcoatRoughnessMap:Ee,dispersion:te,iridescence:ge,iridescenceMap:Ve,iridescenceThicknessMap:st,sheen:pe,sheenColorMap:ot,sheenRoughnessMap:He,specularMap:St,specularColorMap:ht,specularIntensityMap:Pt,transmission:ke,transmissionMap:Y,thicknessMap:Fe,gradientMap:me,opaque:R.transparent===!1&&R.blending===Eo&&R.alphaToCoverage===!1,alphaMap:Se,alphaTest:We,alphaHash:Ge,combine:R.combine,mapUv:mt&&w(R.map.channel),aoMapUv:$&&w(R.aoMap.channel),lightMapUv:jt&&w(R.lightMap.channel),bumpMapUv:vt&&w(R.bumpMap.channel),normalMapUv:X&&w(R.normalMap.channel),displacementMapUv:xe&&w(R.displacementMap.channel),emissiveMapUv:ze&&w(R.emissiveMap.channel),metalnessMapUv:we&&w(R.metalnessMap.channel),roughnessMapUv:D&&w(R.roughnessMap.channel),anisotropyMapUv:be&&w(R.anisotropyMap.channel),clearcoatMapUv:Ne&&w(R.clearcoatMap.channel),clearcoatNormalMapUv:tt&&w(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&w(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&w(R.iridescenceMap.channel),iridescenceThicknessMapUv:st&&w(R.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&w(R.sheenColorMap.channel),sheenRoughnessMapUv:He&&w(R.sheenRoughnessMap.channel),specularMapUv:St&&w(R.specularMap.channel),specularColorMapUv:ht&&w(R.specularColorMap.channel),specularIntensityMapUv:Pt&&w(R.specularIntensityMap.channel),transmissionMapUv:Y&&w(R.transmissionMap.channel),thicknessMapUv:Fe&&w(R.thicknessMap.channel),alphaMapUv:Se&&w(R.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(X||C),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ue.attributes.uv&&(mt||Se),fog:!!se,useFog:R.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Me,skinning:V.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:q,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:mt&&R.map.isVideoTexture===!0&&Dt.getTransfer(R.map.colorSpace)===Ot,decodeVideoTextureEmissive:ze&&R.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(R.emissiveMap.colorSpace)===Ot,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===ci,flipSided:R.side===jn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:xt&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&R.extensions.multiDraw===!0||je)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return on.vertexUv1s=f.has(1),on.vertexUv2s=f.has(2),on.vertexUv3s=f.has(3),f.clear(),on}function y(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)A.push(z),A.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(L(A,R),I(A,R),A.push(i.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function L(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function I(R,A){u.disableAll(),A.supportsVertexTextures&&u.enable(0),A.instancing&&u.enable(1),A.instancingColor&&u.enable(2),A.instancingMorph&&u.enable(3),A.matcap&&u.enable(4),A.envMap&&u.enable(5),A.normalMapObjectSpace&&u.enable(6),A.normalMapTangentSpace&&u.enable(7),A.clearcoat&&u.enable(8),A.iridescence&&u.enable(9),A.alphaTest&&u.enable(10),A.vertexColors&&u.enable(11),A.vertexAlphas&&u.enable(12),A.vertexUv1s&&u.enable(13),A.vertexUv2s&&u.enable(14),A.vertexUv3s&&u.enable(15),A.vertexTangents&&u.enable(16),A.anisotropy&&u.enable(17),A.alphaHash&&u.enable(18),A.batching&&u.enable(19),A.dispersion&&u.enable(20),A.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),A.fog&&u.enable(0),A.useFog&&u.enable(1),A.flatShading&&u.enable(2),A.logarithmicDepthBuffer&&u.enable(3),A.reverseDepthBuffer&&u.enable(4),A.skinning&&u.enable(5),A.morphTargets&&u.enable(6),A.morphNormals&&u.enable(7),A.morphColors&&u.enable(8),A.premultipliedAlpha&&u.enable(9),A.shadowMapEnabled&&u.enable(10),A.doubleSided&&u.enable(11),A.flipSided&&u.enable(12),A.useDepthPacking&&u.enable(13),A.dithering&&u.enable(14),A.transmission&&u.enable(15),A.sheen&&u.enable(16),A.opaque&&u.enable(17),A.pointsUvs&&u.enable(18),A.decodeVideoTexture&&u.enable(19),A.decodeVideoTextureEmissive&&u.enable(20),A.alphaToCoverage&&u.enable(21),R.push(u.mask)}function E(R){const A=M[R.type];let z;if(A){const G=Yi[A];z=Wy.clone(G.uniforms)}else z=R.uniforms;return z}function O(R,A){let z;for(let G=0,V=v.length;G<V;G++){const se=v[G];if(se.cacheKey===A){z=se,++z.usedTimes;break}}return z===void 0&&(z=new iE(i,A,R,l),v.push(z)),z}function T(R){if(--R.usedTimes===0){const A=v.indexOf(R);v[A]=v[v.length-1],v.pop(),R.destroy()}}function P(R){h.remove(R)}function N(){h.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:E,acquireProgram:O,releaseProgram:T,releaseShaderCache:P,programs:v,dispose:N}}function lE(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let u=i.get(c);return u===void 0&&(u={},i.set(c,u)),u}function s(c){i.delete(c)}function o(c,u,h){i.get(c)[u]=h}function l(){i=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function cE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function q0(){const i=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function c(p,g,S,M,w,x){let y=i[e];return y===void 0?(y={id:p.id,object:p,geometry:g,material:S,groupOrder:M,renderOrder:p.renderOrder,z:w,group:x},i[e]=y):(y.id=p.id,y.object=p,y.geometry=g,y.material=S,y.groupOrder=M,y.renderOrder=p.renderOrder,y.z=w,y.group=x),e++,y}function u(p,g,S,M,w,x){const y=c(p,g,S,M,w,x);S.transmission>0?s.push(y):S.transparent===!0?o.push(y):t.push(y)}function h(p,g,S,M,w,x){const y=c(p,g,S,M,w,x);S.transmission>0?s.unshift(y):S.transparent===!0?o.unshift(y):t.unshift(y)}function f(p,g){t.length>1&&t.sort(p||cE),s.length>1&&s.sort(g||Y0),o.length>1&&o.sort(g||Y0)}function v(){for(let p=e,g=i.length;p<g;p++){const S=i[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:u,unshift:h,finish:v,sort:f}}function uE(){let i=new WeakMap;function e(s,o){const l=i.get(s);let c;return l===void 0?(c=new q0,i.set(s,[c])):o>=l.length?(c=new q0,l.push(c)):c=l[o],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function dE(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new dt};break;case"SpotLight":t={position:new ie,direction:new ie,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function hE(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fE=0;function pE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mE(i){const e=new dE,t=hE(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new ie);const o=new ie,l=new Zt,c=new Zt;function u(f){let v=0,p=0,g=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let S=0,M=0,w=0,x=0,y=0,L=0,I=0,E=0,O=0,T=0,P=0;f.sort(pE);for(let R=0,A=f.length;R<A;R++){const z=f[R],G=z.color,V=z.intensity,se=z.distance,ue=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)v+=G.r*V,p+=G.g*V,g+=G.b*V;else if(z.isLightProbe){for(let ae=0;ae<9;ae++)s.probe[ae].addScaledVector(z.sh.coefficients[ae],V);P++}else if(z.isDirectionalLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const oe=z.shadow,B=t.get(z);B.shadowIntensity=oe.intensity,B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,s.directionalShadow[S]=B,s.directionalShadowMap[S]=ue,s.directionalShadowMatrix[S]=z.shadow.matrix,L++}s.directional[S]=ae,S++}else if(z.isSpotLight){const ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(G).multiplyScalar(V),ae.distance=se,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,s.spot[w]=ae;const oe=z.shadow;if(z.map&&(s.spotLightMap[O]=z.map,O++,oe.updateMatrices(z),z.castShadow&&T++),s.spotLightMatrix[w]=oe.matrix,z.castShadow){const B=t.get(z);B.shadowIntensity=oe.intensity,B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,s.spotShadow[w]=B,s.spotShadowMap[w]=ue,E++}w++}else if(z.isRectAreaLight){const ae=e.get(z);ae.color.copy(G).multiplyScalar(V),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),s.rectArea[x]=ae,x++}else if(z.isPointLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){const oe=z.shadow,B=t.get(z);B.shadowIntensity=oe.intensity,B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,B.shadowCameraNear=oe.camera.near,B.shadowCameraFar=oe.camera.far,s.pointShadow[M]=B,s.pointShadowMap[M]=ue,s.pointShadowMatrix[M]=z.shadow.matrix,I++}s.point[M]=ae,M++}else if(z.isHemisphereLight){const ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(V),ae.groundColor.copy(z.groundColor).multiplyScalar(V),s.hemi[y]=ae,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Be.LTC_FLOAT_1,s.rectAreaLTC2=Be.LTC_FLOAT_2):(s.rectAreaLTC1=Be.LTC_HALF_1,s.rectAreaLTC2=Be.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=g;const N=s.hash;(N.directionalLength!==S||N.pointLength!==M||N.spotLength!==w||N.rectAreaLength!==x||N.hemiLength!==y||N.numDirectionalShadows!==L||N.numPointShadows!==I||N.numSpotShadows!==E||N.numSpotMaps!==O||N.numLightProbes!==P)&&(s.directional.length=S,s.spot.length=w,s.rectArea.length=x,s.point.length=M,s.hemi.length=y,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=E+O-T,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=P,N.directionalLength=S,N.pointLength=M,N.spotLength=w,N.rectAreaLength=x,N.hemiLength=y,N.numDirectionalShadows=L,N.numPointShadows=I,N.numSpotShadows=E,N.numSpotMaps=O,N.numLightProbes=P,s.version=fE++)}function h(f,v){let p=0,g=0,S=0,M=0,w=0;const x=v.matrixWorldInverse;for(let y=0,L=f.length;y<L;y++){const I=f[y];if(I.isDirectionalLight){const E=s.directional[p];E.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(x),p++}else if(I.isSpotLight){const E=s.spot[S];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(x),S++}else if(I.isRectAreaLight){const E=s.rectArea[M];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(x),c.identity(),l.copy(I.matrixWorld),l.premultiply(x),c.extractRotation(l),E.halfWidth.set(I.width*.5,0,0),E.halfHeight.set(0,I.height*.5,0),E.halfWidth.applyMatrix4(c),E.halfHeight.applyMatrix4(c),M++}else if(I.isPointLight){const E=s.point[g];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(x),g++}else if(I.isHemisphereLight){const E=s.hemi[w];E.direction.setFromMatrixPosition(I.matrixWorld),E.direction.transformDirection(x),w++}}}return{setup:u,setupView:h,state:s}}function Z0(i){const e=new mE(i),t=[],s=[];function o(v){f.camera=v,t.length=0,s.length=0}function l(v){t.push(v)}function c(v){s.push(v)}function u(){e.setup(t)}function h(v){e.setupView(t,v)}const f={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:u,setupLightsView:h,pushLight:l,pushShadow:c}}function gE(i){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let u;return c===void 0?(u=new Z0(i),e.set(o,[u])):l>=c.length?(u=new Z0(i),c.push(u)):u=c[l],u}function s(){e=new WeakMap}return{get:t,dispose:s}}class vE extends Is{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Q_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xE extends Is{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _E=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yE=`uniform sampler2D shadow_pass;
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
}`;function SE(i,e,t){let s=new uf;const o=new At,l=new At,c=new en,u=new vE({depthPacking:J_}),h=new xE,f={},v=t.maxTextureSize,p={[ns]:jn,[jn]:ns,[ci]:ci},g=new yr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:_E,fragmentShader:yE}),S=g.clone();S.defines.HORIZONTAL_PASS=1;const M=new Fn;M.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Ue(M,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lg;let y=this.type;this.render=function(T,P,N){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;const R=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Jr),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const V=y!==mr&&this.type===mr,se=y===mr&&this.type!==mr;for(let ue=0,ae=T.length;ue<ae;ue++){const oe=T[ue],B=oe.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const le=B.getFrameExtents();if(o.multiply(le),l.copy(B.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/le.x),o.x=l.x*le.x,B.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/le.y),o.y=l.y*le.y,B.mapSize.y=l.y)),B.map===null||V===!0||se===!0){const U=this.type!==mr?{minFilter:Oi,magFilter:Oi}:{};B.map!==null&&B.map.dispose(),B.map=new Ps(o.x,o.y,U),B.map.texture.name=oe.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const ee=B.getViewportCount();for(let U=0;U<ee;U++){const q=B.getViewport(U);c.set(l.x*q.x,l.y*q.y,l.x*q.z,l.y*q.w),G.viewport(c),B.updateMatrices(oe,U),s=B.getFrustum(),E(P,N,B.camera,oe,this.type)}B.isPointLightShadow!==!0&&this.type===mr&&L(B,N),B.needsUpdate=!1}y=this.type,x.needsUpdate=!1,i.setRenderTarget(R,A,z)};function L(T,P){const N=e.update(w);g.defines.VSM_SAMPLES!==T.blurSamples&&(g.defines.VSM_SAMPLES=T.blurSamples,S.defines.VSM_SAMPLES=T.blurSamples,g.needsUpdate=!0,S.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ps(o.x,o.y)),g.uniforms.shadow_pass.value=T.map.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,N,g,w,null),S.uniforms.shadow_pass.value=T.mapPass.texture,S.uniforms.resolution.value=T.mapSize,S.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,N,S,w,null)}function I(T,P,N,R){let A=null;const z=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)A=z;else if(A=N.isPointLight===!0?h:u,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const G=A.uuid,V=P.uuid;let se=f[G];se===void 0&&(se={},f[G]=se);let ue=se[V];ue===void 0&&(ue=A.clone(),se[V]=ue,P.addEventListener("dispose",O)),A=ue}if(A.visible=P.visible,A.wireframe=P.wireframe,R===mr?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:p[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,N.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const G=i.properties.get(A);G.light=N}return A}function E(T,P,N,R,A){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===mr)&&(!T.frustumCulled||s.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);const V=e.update(T),se=T.material;if(Array.isArray(se)){const ue=V.groups;for(let ae=0,oe=ue.length;ae<oe;ae++){const B=ue[ae],le=se[B.materialIndex];if(le&&le.visible){const ee=I(T,le,R,A);T.onBeforeShadow(i,T,P,N,V,ee,B),i.renderBufferDirect(N,null,V,ee,T,B),T.onAfterShadow(i,T,P,N,V,ee,B)}}}else if(se.visible){const ue=I(T,se,R,A);T.onBeforeShadow(i,T,P,N,V,ue,null),i.renderBufferDirect(N,null,V,ue,T,null),T.onAfterShadow(i,T,P,N,V,ue,null)}}const G=T.children;for(let V=0,se=G.length;V<se;V++)E(G[V],P,N,R,A)}function O(T){T.target.removeEventListener("dispose",O);for(const N in f){const R=f[N],A=T.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const ME={[dh]:hh,[fh]:gh,[ph]:vh,[Ao]:mh,[hh]:dh,[gh]:fh,[vh]:ph,[mh]:Ao};function wE(i,e){function t(){let Y=!1;const Fe=new en;let me=null;const Se=new en(0,0,0,0);return{setMask:function(We){me!==We&&!Y&&(i.colorMask(We,We,We,We),me=We)},setLocked:function(We){Y=We},setClear:function(We,Ge,xt,Gt,on){on===!0&&(We*=Gt,Ge*=Gt,xt*=Gt),Fe.set(We,Ge,xt,Gt),Se.equals(Fe)===!1&&(i.clearColor(We,Ge,xt,Gt),Se.copy(Fe))},reset:function(){Y=!1,me=null,Se.set(-1,0,0,0)}}}function s(){let Y=!1,Fe=!1,me=null,Se=null,We=null;return{setReversed:function(Ge){if(Fe!==Ge){const xt=e.get("EXT_clip_control");Fe?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT);const Gt=We;We=null,this.setClear(Gt)}Fe=Ge},getReversed:function(){return Fe},setTest:function(Ge){Ge?ve(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Ge){me!==Ge&&!Y&&(i.depthMask(Ge),me=Ge)},setFunc:function(Ge){if(Fe&&(Ge=ME[Ge]),Se!==Ge){switch(Ge){case dh:i.depthFunc(i.NEVER);break;case hh:i.depthFunc(i.ALWAYS);break;case fh:i.depthFunc(i.LESS);break;case Ao:i.depthFunc(i.LEQUAL);break;case ph:i.depthFunc(i.EQUAL);break;case mh:i.depthFunc(i.GEQUAL);break;case gh:i.depthFunc(i.GREATER);break;case vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Ge}},setLocked:function(Ge){Y=Ge},setClear:function(Ge){We!==Ge&&(Fe&&(Ge=1-Ge),i.clearDepth(Ge),We=Ge)},reset:function(){Y=!1,me=null,Se=null,We=null,Fe=!1}}}function o(){let Y=!1,Fe=null,me=null,Se=null,We=null,Ge=null,xt=null,Gt=null,on=null;return{setTest:function(It){Y||(It?ve(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(It){Fe!==It&&!Y&&(i.stencilMask(It),Fe=It)},setFunc:function(It,qn,On){(me!==It||Se!==qn||We!==On)&&(i.stencilFunc(It,qn,On),me=It,Se=qn,We=On)},setOp:function(It,qn,On){(Ge!==It||xt!==qn||Gt!==On)&&(i.stencilOp(It,qn,On),Ge=It,xt=qn,Gt=On)},setLocked:function(It){Y=It},setClear:function(It){on!==It&&(i.clearStencil(It),on=It)},reset:function(){Y=!1,Fe=null,me=null,Se=null,We=null,Ge=null,xt=null,Gt=null,on=null}}}const l=new t,c=new s,u=new o,h=new WeakMap,f=new WeakMap;let v={},p={},g=new WeakMap,S=[],M=null,w=!1,x=null,y=null,L=null,I=null,E=null,O=null,T=null,P=new dt(0,0,0),N=0,R=!1,A=null,z=null,G=null,V=null,se=null;const ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,oe=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(B)[1]),ae=oe>=1):B.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),ae=oe>=2);let le=null,ee={};const U=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),_e=new en().fromArray(U),Z=new en().fromArray(q);function ce(Y,Fe,me,Se){const We=new Uint8Array(4),Ge=i.createTexture();i.bindTexture(Y,Ge),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<me;xt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Fe,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,We):i.texImage2D(Fe+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,We);return Ge}const ye={};ye[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),u.setClear(0),ve(i.DEPTH_TEST),c.setFunc(Ao),vt(!1),X(Qm),ve(i.CULL_FACE),$(Jr);function ve(Y){v[Y]!==!0&&(i.enable(Y),v[Y]=!0)}function Me(Y){v[Y]!==!1&&(i.disable(Y),v[Y]=!1)}function Pe(Y,Fe){return p[Y]!==Fe?(i.bindFramebuffer(Y,Fe),p[Y]=Fe,Y===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Fe),Y===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Fe),!0):!1}function je(Y,Fe){let me=S,Se=!1;if(Y){me=g.get(Fe),me===void 0&&(me=[],g.set(Fe,me));const We=Y.textures;if(me.length!==We.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ge=0,xt=We.length;Ge<xt;Ge++)me[Ge]=i.COLOR_ATTACHMENT0+Ge;me.length=We.length,Se=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Se=!0);Se&&i.drawBuffers(me)}function mt(Y){return M!==Y?(i.useProgram(Y),M=Y,!0):!1}const ut={[Ts]:i.FUNC_ADD,[C_]:i.FUNC_SUBTRACT,[A_]:i.FUNC_REVERSE_SUBTRACT};ut[b_]=i.MIN,ut[R_]=i.MAX;const Rt={[P_]:i.ZERO,[I_]:i.ONE,[L_]:i.SRC_COLOR,[ch]:i.SRC_ALPHA,[F_]:i.SRC_ALPHA_SATURATE,[U_]:i.DST_COLOR,[k_]:i.DST_ALPHA,[D_]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[z_]:i.ONE_MINUS_DST_COLOR,[N_]:i.ONE_MINUS_DST_ALPHA,[O_]:i.CONSTANT_COLOR,[B_]:i.ONE_MINUS_CONSTANT_COLOR,[H_]:i.CONSTANT_ALPHA,[V_]:i.ONE_MINUS_CONSTANT_ALPHA};function $(Y,Fe,me,Se,We,Ge,xt,Gt,on,It){if(Y===Jr){w===!0&&(Me(i.BLEND),w=!1);return}if(w===!1&&(ve(i.BLEND),w=!0),Y!==T_){if(Y!==x||It!==R){if((y!==Ts||E!==Ts)&&(i.blendEquation(i.FUNC_ADD),y=Ts,E=Ts),It)switch(Y){case Eo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jm:i.blendFunc(i.ONE,i.ONE);break;case e0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case t0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case e0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case t0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}L=null,I=null,O=null,T=null,P.set(0,0,0),N=0,x=Y,R=It}return}We=We||Fe,Ge=Ge||me,xt=xt||Se,(Fe!==y||We!==E)&&(i.blendEquationSeparate(ut[Fe],ut[We]),y=Fe,E=We),(me!==L||Se!==I||Ge!==O||xt!==T)&&(i.blendFuncSeparate(Rt[me],Rt[Se],Rt[Ge],Rt[xt]),L=me,I=Se,O=Ge,T=xt),(Gt.equals(P)===!1||on!==N)&&(i.blendColor(Gt.r,Gt.g,Gt.b,on),P.copy(Gt),N=on),x=Y,R=!1}function jt(Y,Fe){Y.side===ci?Me(i.CULL_FACE):ve(i.CULL_FACE);let me=Y.side===jn;Fe&&(me=!me),vt(me),Y.blending===Eo&&Y.transparent===!1?$(Jr):$(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),c.setFunc(Y.depthFunc),c.setTest(Y.depthTest),c.setMask(Y.depthWrite),l.setMask(Y.colorWrite);const Se=Y.stencilWrite;u.setTest(Se),Se&&(u.setMask(Y.stencilWriteMask),u.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),u.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ze(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(Y){A!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),A=Y)}function X(Y){Y!==w_?(ve(i.CULL_FACE),Y!==z&&(Y===Qm?i.cullFace(i.BACK):Y===E_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),z=Y}function xe(Y){Y!==G&&(ae&&i.lineWidth(Y),G=Y)}function ze(Y,Fe,me){Y?(ve(i.POLYGON_OFFSET_FILL),(V!==Fe||se!==me)&&(i.polygonOffset(Fe,me),V=Fe,se=me)):Me(i.POLYGON_OFFSET_FILL)}function we(Y){Y?ve(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function D(Y){Y===void 0&&(Y=i.TEXTURE0+ue-1),le!==Y&&(i.activeTexture(Y),le=Y)}function C(Y,Fe,me){me===void 0&&(le===null?me=i.TEXTURE0+ue-1:me=le);let Se=ee[me];Se===void 0&&(Se={type:void 0,texture:void 0},ee[me]=Se),(Se.type!==Y||Se.texture!==Fe)&&(le!==me&&(i.activeTexture(me),le=me),i.bindTexture(Y,Fe||ye[Y]),Se.type=Y,Se.texture=Fe)}function W(){const Y=ee[le];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ke(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ee(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ve(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(Y){_e.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),_e.copy(Y))}function He(Y){Z.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function St(Y,Fe){let me=f.get(Fe);me===void 0&&(me=new WeakMap,f.set(Fe,me));let Se=me.get(Y);Se===void 0&&(Se=i.getUniformBlockIndex(Fe,Y.name),me.set(Y,Se))}function ht(Y,Fe){const Se=f.get(Fe).get(Y);h.get(Fe)!==Se&&(i.uniformBlockBinding(Fe,Se,Y.__bindingPointIndex),h.set(Fe,Se))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),v={},le=null,ee={},p={},g=new WeakMap,S=[],M=null,w=!1,x=null,y=null,L=null,I=null,E=null,O=null,T=null,P=new dt(0,0,0),N=0,R=!1,A=null,z=null,G=null,V=null,se=null,_e.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),l.reset(),c.reset(),u.reset()}return{buffers:{color:l,depth:c,stencil:u},enable:ve,disable:Me,bindFramebuffer:Pe,drawBuffers:je,useProgram:mt,setBlending:$,setMaterial:jt,setFlipSided:vt,setCullFace:X,setLineWidth:xe,setPolygonOffset:ze,setScissorTest:we,activeTexture:D,bindTexture:C,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:ge,texImage2D:Ve,texImage3D:st,updateUBOMapping:St,uniformBlockBinding:ht,texStorage2D:tt,texStorage3D:Ee,texSubImage2D:pe,texSubImage3D:ke,compressedTexSubImage2D:be,compressedTexSubImage3D:Ne,scissor:ot,viewport:He,reset:Pt}}function $0(i,e,t,s){const o=EE(s);switch(t){case gg:return i*e;case xg:return i*e;case _g:return i*e*2;case yg:return i*e/o.components*o.byteLength;case sf:return i*e/o.components*o.byteLength;case Sg:return i*e*2/o.components*o.byteLength;case of:return i*e*2/o.components*o.byteLength;case vg:return i*e*3/o.components*o.byteLength;case Fi:return i*e*4/o.components*o.byteLength;case af:return i*e*4/o.components*o.byteLength;case Mc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Eh:return Math.max(i,16)*Math.max(e,8)/4;case Sh:case wh:return Math.max(i,8)*Math.max(e,8)/2;case Th:case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Vh:case Gh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mg:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xh:case jh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EE(i){switch(i){case _r:case fg:return{byteLength:1,components:1};case Pa:case pg:case Da:return{byteLength:2,components:1};case nf:case rf:return{byteLength:2,components:4};case Rs:case tf:case gr:return{byteLength:4,components:1};case mg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function TE(i,e,t,s,o,l,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new At,v=new WeakMap;let p;const g=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,C){return S?new OffscreenCanvas(D,C):Ic("canvas")}function w(D,C,W){let te=1;const ge=we(D);if((ge.width>W||ge.height>W)&&(te=W/Math.max(ge.width,ge.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const pe=Math.floor(te*ge.width),ke=Math.floor(te*ge.height);p===void 0&&(p=M(pe,ke));const be=C?M(pe,ke):p;return be.width=pe,be.height=ke,be.getContext("2d").drawImage(D,0,0,pe,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+pe+"x"+ke+")."),be}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function x(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(D,C,W,te,ge=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pe=C;if(C===i.RED&&(W===i.FLOAT&&(pe=i.R32F),W===i.HALF_FLOAT&&(pe=i.R16F),W===i.UNSIGNED_BYTE&&(pe=i.R8)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(pe=i.R8UI),W===i.UNSIGNED_SHORT&&(pe=i.R16UI),W===i.UNSIGNED_INT&&(pe=i.R32UI),W===i.BYTE&&(pe=i.R8I),W===i.SHORT&&(pe=i.R16I),W===i.INT&&(pe=i.R32I)),C===i.RG&&(W===i.FLOAT&&(pe=i.RG32F),W===i.HALF_FLOAT&&(pe=i.RG16F),W===i.UNSIGNED_BYTE&&(pe=i.RG8)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(pe=i.RG8UI),W===i.UNSIGNED_SHORT&&(pe=i.RG16UI),W===i.UNSIGNED_INT&&(pe=i.RG32UI),W===i.BYTE&&(pe=i.RG8I),W===i.SHORT&&(pe=i.RG16I),W===i.INT&&(pe=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),W===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),W===i.UNSIGNED_INT&&(pe=i.RGB32UI),W===i.BYTE&&(pe=i.RGB8I),W===i.SHORT&&(pe=i.RGB16I),W===i.INT&&(pe=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),W===i.UNSIGNED_INT&&(pe=i.RGBA32UI),W===i.BYTE&&(pe=i.RGBA8I),W===i.SHORT&&(pe=i.RGBA16I),W===i.INT&&(pe=i.RGBA32I)),C===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),C===i.RGBA){const ke=ge?Oc:Dt.getTransfer(te);W===i.FLOAT&&(pe=i.RGBA32F),W===i.HALF_FLOAT&&(pe=i.RGBA16F),W===i.UNSIGNED_BYTE&&(pe=ke===Ot?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function E(D,C){let W;return D?C===null||C===Rs||C===Po?W=i.DEPTH24_STENCIL8:C===gr?W=i.DEPTH32F_STENCIL8:C===Pa&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Rs||C===Po?W=i.DEPTH_COMPONENT24:C===gr?W=i.DEPTH_COMPONENT32F:C===Pa&&(W=i.DEPTH_COMPONENT16),W}function O(D,C){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==Oi&&D.minFilter!==$i?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function T(D){const C=D.target;C.removeEventListener("dispose",T),N(C),C.isVideoTexture&&v.delete(C)}function P(D){const C=D.target;C.removeEventListener("dispose",P),A(C)}function N(D){const C=s.get(D);if(C.__webglInit===void 0)return;const W=D.source,te=g.get(W);if(te){const ge=te[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&R(D),Object.keys(te).length===0&&g.delete(W)}s.remove(D)}function R(D){const C=s.get(D);i.deleteTexture(C.__webglTexture);const W=D.source,te=g.get(W);delete te[C.__cacheKey],c.memory.textures--}function A(D){const C=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let ge=0;ge<C.__webglFramebuffer[te].length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[te][ge]);else i.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)i.deleteFramebuffer(C.__webglFramebuffer[te]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const W=D.textures;for(let te=0,ge=W.length;te<ge;te++){const pe=s.get(W[te]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),c.memory.textures--),s.remove(W[te])}s.remove(D)}let z=0;function G(){z=0}function V(){const D=z;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),z+=1,D}function se(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function ue(D,C){const W=s.get(D);if(D.isVideoTexture&&xe(D),D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){const te=D.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,D,C);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function ae(D,C){const W=s.get(D);if(D.version>0&&W.__version!==D.version){Z(W,D,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function oe(D,C){const W=s.get(D);if(D.version>0&&W.__version!==D.version){Z(W,D,C);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function B(D,C){const W=s.get(D);if(D.version>0&&W.__version!==D.version){ce(W,D,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}const le={[zi]:i.REPEAT,[As]:i.CLAMP_TO_EDGE,[yh]:i.MIRRORED_REPEAT},ee={[Oi]:i.NEAREST,[K_]:i.NEAREST_MIPMAP_NEAREST,[ql]:i.NEAREST_MIPMAP_LINEAR,[$i]:i.LINEAR,[Id]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},U={[ty]:i.NEVER,[ay]:i.ALWAYS,[ny]:i.LESS,[Eg]:i.LEQUAL,[iy]:i.EQUAL,[oy]:i.GEQUAL,[ry]:i.GREATER,[sy]:i.NOTEQUAL};function q(D,C){if(C.type===gr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===$i||C.magFilter===Id||C.magFilter===ql||C.magFilter===bs||C.minFilter===$i||C.minFilter===Id||C.minFilter===ql||C.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,le[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,le[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,le[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ee[C.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ee[C.minFilter]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,U[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Oi||C.minFilter!==ql&&C.minFilter!==bs||C.type===gr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function _e(D,C){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",T));const te=C.source;let ge=g.get(te);ge===void 0&&(ge={},g.set(te,ge));const pe=se(C);if(pe!==D.__cacheKey){ge[pe]===void 0&&(ge[pe]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,W=!0),ge[pe].usedTimes++;const ke=ge[D.__cacheKey];ke!==void 0&&(ge[D.__cacheKey].usedTimes--,ke.usedTimes===0&&R(C)),D.__cacheKey=pe,D.__webglTexture=ge[pe].texture}return W}function Z(D,C,W){let te=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(te=i.TEXTURE_3D);const ge=_e(D,C),pe=C.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+W);const ke=s.get(pe);if(pe.version!==ke.__version||ge===!0){t.activeTexture(i.TEXTURE0+W);const be=Dt.getPrimaries(Dt.workingColorSpace),Ne=C.colorSpace===Zr?null:Dt.getPrimaries(C.colorSpace),tt=C.colorSpace===Zr||be===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Ee=w(C.image,!1,o.maxTextureSize);Ee=ze(C,Ee);const Ve=l.convert(C.format,C.colorSpace),st=l.convert(C.type);let ot=I(C.internalFormat,Ve,st,C.colorSpace,C.isVideoTexture);q(te,C);let He;const St=C.mipmaps,ht=C.isVideoTexture!==!0,Pt=ke.__version===void 0||ge===!0,Y=pe.dataReady,Fe=O(C,Ee);if(C.isDepthTexture)ot=E(C.format===Io,C.type),Pt&&(ht?t.texStorage2D(i.TEXTURE_2D,1,ot,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,ot,Ee.width,Ee.height,0,Ve,st,null));else if(C.isDataTexture)if(St.length>0){ht&&Pt&&t.texStorage2D(i.TEXTURE_2D,Fe,ot,St[0].width,St[0].height);for(let me=0,Se=St.length;me<Se;me++)He=St[me],ht?Y&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,He.width,He.height,Ve,st,He.data):t.texImage2D(i.TEXTURE_2D,me,ot,He.width,He.height,0,Ve,st,He.data);C.generateMipmaps=!1}else ht?(Pt&&t.texStorage2D(i.TEXTURE_2D,Fe,ot,Ee.width,Ee.height),Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Ve,st,Ee.data)):t.texImage2D(i.TEXTURE_2D,0,ot,Ee.width,Ee.height,0,Ve,st,Ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ht&&Pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,ot,St[0].width,St[0].height,Ee.depth);for(let me=0,Se=St.length;me<Se;me++)if(He=St[me],C.format!==Fi)if(Ve!==null)if(ht){if(Y)if(C.layerUpdates.size>0){const We=$0(He.width,He.height,C.format,C.type);for(const Ge of C.layerUpdates){const xt=He.data.subarray(Ge*We/He.data.BYTES_PER_ELEMENT,(Ge+1)*We/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ge,He.width,He.height,1,Ve,xt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,He.width,He.height,Ee.depth,Ve,He.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ot,He.width,He.height,Ee.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,He.width,He.height,Ee.depth,Ve,st,He.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ot,He.width,He.height,Ee.depth,0,Ve,st,He.data)}else{ht&&Pt&&t.texStorage2D(i.TEXTURE_2D,Fe,ot,St[0].width,St[0].height);for(let me=0,Se=St.length;me<Se;me++)He=St[me],C.format!==Fi?Ve!==null?ht?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,He.width,He.height,Ve,He.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ot,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Y&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,He.width,He.height,Ve,st,He.data):t.texImage2D(i.TEXTURE_2D,me,ot,He.width,He.height,0,Ve,st,He.data)}else if(C.isDataArrayTexture)if(ht){if(Pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,ot,Ee.width,Ee.height,Ee.depth),Y)if(C.layerUpdates.size>0){const me=$0(Ee.width,Ee.height,C.format,C.type);for(const Se of C.layerUpdates){const We=Ee.data.subarray(Se*me/Ee.data.BYTES_PER_ELEMENT,(Se+1)*me/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,Ee.width,Ee.height,1,Ve,st,We)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ve,st,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,Ee.width,Ee.height,Ee.depth,0,Ve,st,Ee.data);else if(C.isData3DTexture)ht?(Pt&&t.texStorage3D(i.TEXTURE_3D,Fe,ot,Ee.width,Ee.height,Ee.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ve,st,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,ot,Ee.width,Ee.height,Ee.depth,0,Ve,st,Ee.data);else if(C.isFramebufferTexture){if(Pt)if(ht)t.texStorage2D(i.TEXTURE_2D,Fe,ot,Ee.width,Ee.height);else{let me=Ee.width,Se=Ee.height;for(let We=0;We<Fe;We++)t.texImage2D(i.TEXTURE_2D,We,ot,me,Se,0,Ve,st,null),me>>=1,Se>>=1}}else if(St.length>0){if(ht&&Pt){const me=we(St[0]);t.texStorage2D(i.TEXTURE_2D,Fe,ot,me.width,me.height)}for(let me=0,Se=St.length;me<Se;me++)He=St[me],ht?Y&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ve,st,He):t.texImage2D(i.TEXTURE_2D,me,ot,Ve,st,He);C.generateMipmaps=!1}else if(ht){if(Pt){const me=we(Ee);t.texStorage2D(i.TEXTURE_2D,Fe,ot,me.width,me.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ve,st,Ee)}else t.texImage2D(i.TEXTURE_2D,0,ot,Ve,st,Ee);x(C)&&y(te),ke.__version=pe.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ce(D,C,W){if(C.image.length!==6)return;const te=_e(D,C),ge=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+W);const pe=s.get(ge);if(ge.version!==pe.__version||te===!0){t.activeTexture(i.TEXTURE0+W);const ke=Dt.getPrimaries(Dt.workingColorSpace),be=C.colorSpace===Zr?null:Dt.getPrimaries(C.colorSpace),Ne=C.colorSpace===Zr||ke===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const tt=C.isCompressedTexture||C.image[0].isCompressedTexture,Ee=C.image[0]&&C.image[0].isDataTexture,Ve=[];for(let Se=0;Se<6;Se++)!tt&&!Ee?Ve[Se]=w(C.image[Se],!0,o.maxCubemapSize):Ve[Se]=Ee?C.image[Se].image:C.image[Se],Ve[Se]=ze(C,Ve[Se]);const st=Ve[0],ot=l.convert(C.format,C.colorSpace),He=l.convert(C.type),St=I(C.internalFormat,ot,He,C.colorSpace),ht=C.isVideoTexture!==!0,Pt=pe.__version===void 0||te===!0,Y=ge.dataReady;let Fe=O(C,st);q(i.TEXTURE_CUBE_MAP,C);let me;if(tt){ht&&Pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,St,st.width,st.height);for(let Se=0;Se<6;Se++){me=Ve[Se].mipmaps;for(let We=0;We<me.length;We++){const Ge=me[We];C.format!==Fi?ot!==null?ht?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,0,0,Ge.width,Ge.height,ot,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,St,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,0,0,Ge.width,Ge.height,ot,He,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We,St,Ge.width,Ge.height,0,ot,He,Ge.data)}}}else{if(me=C.mipmaps,ht&&Pt){me.length>0&&Fe++;const Se=we(Ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,St,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ee){ht?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ve[Se].width,Ve[Se].height,ot,He,Ve[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,St,Ve[Se].width,Ve[Se].height,0,ot,He,Ve[Se].data);for(let We=0;We<me.length;We++){const xt=me[We].image[Se].image;ht?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,0,0,xt.width,xt.height,ot,He,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,St,xt.width,xt.height,0,ot,He,xt.data)}}else{ht?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ot,He,Ve[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,St,ot,He,Ve[Se]);for(let We=0;We<me.length;We++){const Ge=me[We];ht?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,0,0,ot,He,Ge.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,We+1,St,ot,He,Ge.image[Se])}}}x(C)&&y(i.TEXTURE_CUBE_MAP),pe.__version=ge.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ye(D,C,W,te,ge,pe){const ke=l.convert(W.format,W.colorSpace),be=l.convert(W.type),Ne=I(W.internalFormat,ke,be,W.colorSpace),tt=s.get(C),Ee=s.get(W);if(Ee.__renderTarget=C,!tt.__hasExternalTextures){const Ve=Math.max(1,C.width>>pe),st=Math.max(1,C.height>>pe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,pe,Ne,Ve,st,C.depth,0,ke,be,null):t.texImage2D(ge,pe,Ne,Ve,st,0,ke,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),X(C)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ge,Ee.__webglTexture,0,vt(C)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ge,Ee.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(D,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){const te=C.depthTexture,ge=te&&te.isDepthTexture?te.type:null,pe=E(C.stencilBuffer,ge),ke=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=vt(C);X(C)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,pe,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,pe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,D)}else{const te=C.textures;for(let ge=0;ge<te.length;ge++){const pe=te[ge],ke=l.convert(pe.format,pe.colorSpace),be=l.convert(pe.type),Ne=I(pe.internalFormat,ke,be,pe.colorSpace),tt=vt(C);W&&X(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,Ne,C.width,C.height):X(C)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,Ne,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=s.get(C.depthTexture);te.__renderTarget=C,(!te.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ue(C.depthTexture,0);const ge=te.__webglTexture,pe=vt(C);if(C.depthTexture.format===To)X(C)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(C.depthTexture.format===Io)X(C)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Pe(D){const C=s.get(D),W=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const te=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),te){const ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,te.removeEventListener("dispose",ge)};te.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=te}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Me(C.__webglFramebuffer,D)}else if(W){C.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[te]),C.__webglDepthbuffer[te]===void 0)C.__webglDepthbuffer[te]=i.createRenderbuffer(),ve(C.__webglDepthbuffer[te],D,!1);else{const ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ve(C.__webglDepthbuffer,D,!1);else{const te=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(D,C,W){const te=s.get(D);C!==void 0&&ye(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Pe(D)}function mt(D){const C=D.texture,W=s.get(D),te=s.get(C);D.addEventListener("dispose",P);const ge=D.textures,pe=D.isWebGLCubeRenderTarget===!0,ke=ge.length>1;if(ke||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=C.version,c.memory.textures++),pe){W.__webglFramebuffer=[];for(let be=0;be<6;be++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[be]=[];for(let Ne=0;Ne<C.mipmaps.length;Ne++)W.__webglFramebuffer[be][Ne]=i.createFramebuffer()}else W.__webglFramebuffer[be]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let be=0;be<C.mipmaps.length;be++)W.__webglFramebuffer[be]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ke)for(let be=0,Ne=ge.length;be<Ne;be++){const tt=s.get(ge[be]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),c.memory.textures++)}if(D.samples>0&&X(D)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let be=0;be<ge.length;be++){const Ne=ge[be];W.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[be]);const tt=l.convert(Ne.format,Ne.colorSpace),Ee=l.convert(Ne.type),Ve=I(Ne.internalFormat,tt,Ee,Ne.colorSpace,D.isXRRenderTarget===!0),st=vt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Ve,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,W.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),q(i.TEXTURE_CUBE_MAP,C);for(let be=0;be<6;be++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ne=0;Ne<C.mipmaps.length;Ne++)ye(W.__webglFramebuffer[be][Ne],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne);else ye(W.__webglFramebuffer[be],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);x(C)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let be=0,Ne=ge.length;be<Ne;be++){const tt=ge[be],Ee=s.get(tt);t.bindTexture(i.TEXTURE_2D,Ee.__webglTexture),q(i.TEXTURE_2D,tt),ye(W.__webglFramebuffer,D,tt,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),x(tt)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(be=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,te.__webglTexture),q(be,C),C.mipmaps&&C.mipmaps.length>0)for(let Ne=0;Ne<C.mipmaps.length;Ne++)ye(W.__webglFramebuffer[Ne],D,C,i.COLOR_ATTACHMENT0,be,Ne);else ye(W.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,be,0);x(C)&&y(be),t.unbindTexture()}D.depthBuffer&&Pe(D)}function ut(D){const C=D.textures;for(let W=0,te=C.length;W<te;W++){const ge=C[W];if(x(ge)){const pe=L(D),ke=s.get(ge).__webglTexture;t.bindTexture(pe,ke),y(pe),t.unbindTexture()}}}const Rt=[],$=[];function jt(D){if(D.samples>0){if(X(D)===!1){const C=D.textures,W=D.width,te=D.height;let ge=i.COLOR_BUFFER_BIT;const pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=s.get(D),be=C.length>1;if(be)for(let Ne=0;Ne<C.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ne=0;Ne<C.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);const tt=s.get(C[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,W,te,0,0,W,te,ge,i.NEAREST),h===!0&&(Rt.length=0,$.length=0,Rt.push(i.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Rt.push(pe),$.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ne=0;Ne<C.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ne]);const tt=s.get(C[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function vt(D){return Math.min(o.maxSamples,D.samples)}function X(D){const C=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xe(D){const C=c.render.frame;v.get(D)!==C&&(v.set(D,C),D.update())}function ze(D,C){const W=D.colorSpace,te=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Do&&W!==Zr&&(Dt.getTransfer(W)===Ot?(te!==Fi||ge!==_r)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function we(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=ue,this.setTexture2DArray=ae,this.setTexture3D=oe,this.setTextureCube=B,this.rebindTextures=je,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=X}function CE(i,e){function t(s,o=Zr){let l;const c=Dt.getTransfer(o);if(s===_r)return i.UNSIGNED_BYTE;if(s===nf)return i.UNSIGNED_SHORT_4_4_4_4;if(s===rf)return i.UNSIGNED_SHORT_5_5_5_1;if(s===mg)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===fg)return i.BYTE;if(s===pg)return i.SHORT;if(s===Pa)return i.UNSIGNED_SHORT;if(s===tf)return i.INT;if(s===Rs)return i.UNSIGNED_INT;if(s===gr)return i.FLOAT;if(s===Da)return i.HALF_FLOAT;if(s===gg)return i.ALPHA;if(s===vg)return i.RGB;if(s===Fi)return i.RGBA;if(s===xg)return i.LUMINANCE;if(s===_g)return i.LUMINANCE_ALPHA;if(s===To)return i.DEPTH_COMPONENT;if(s===Io)return i.DEPTH_STENCIL;if(s===yg)return i.RED;if(s===sf)return i.RED_INTEGER;if(s===Sg)return i.RG;if(s===of)return i.RG_INTEGER;if(s===af)return i.RGBA_INTEGER;if(s===Mc||s===wc||s===Ec||s===Tc)if(c===Ot)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Mc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===wc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ec)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Mc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===wc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ec)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Sh||s===Mh||s===wh||s===Eh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Sh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Mh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===wh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Eh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Th||s===Ch||s===Ah)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Th||s===Ch)return c===Ot?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Ah)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===bh||s===Rh||s===Ph||s===Ih||s===Lh||s===Dh||s===kh||s===Nh||s===Uh||s===zh||s===Fh||s===Oh||s===Bh||s===Hh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===bh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Rh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ph)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ih)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Lh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Dh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===kh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Nh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Uh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===zh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Fh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Oh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Bh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Hh)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cc||s===Vh||s===Gh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Cc)return c===Ot?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Vh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Gh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Mg||s===Wh||s===Xh||s===jh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Cc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Wh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Xh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===jh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Po?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:t}}class AE extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cn extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bE={type:"move"};class rh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,c=null;const u=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const w of e.hand.values()){const x=t.getJointPose(w,s),y=this._getHandJoint(f,w);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],g=v.position.distanceTo(p.position),S=.02,M=.005;f.inputState.pinching&&g>S+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=S-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(bE)))}return u!==null&&(u.visible=o!==null),h!==null&&(h.visible=l!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new Cn;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const RE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PE=`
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

}`;class IE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new Yn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new yr({vertexShader:RE,fragmentShader:PE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new xn(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LE extends ko{constructor(e,t){super();const s=this;let o=null,l=1,c=null,u="local-floor",h=1,f=null,v=null,p=null,g=null,S=null,M=null;const w=new IE,x=t.getContextAttributes();let y=null,L=null;const I=[],E=[],O=new At;let T=null;const P=new _i;P.viewport=new en;const N=new _i;N.viewport=new en;const R=[P,N],A=new AE;let z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=I[Z];return ce===void 0&&(ce=new rh,I[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=I[Z];return ce===void 0&&(ce=new rh,I[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=I[Z];return ce===void 0&&(ce=new rh,I[Z]=ce),ce.getHandSpace()};function V(Z){const ce=E.indexOf(Z.inputSource);if(ce===-1)return;const ye=I[ce];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,f||c),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function se(){o.removeEventListener("select",V),o.removeEventListener("selectstart",V),o.removeEventListener("selectend",V),o.removeEventListener("squeeze",V),o.removeEventListener("squeezestart",V),o.removeEventListener("squeezeend",V),o.removeEventListener("end",se),o.removeEventListener("inputsourceschange",ue);for(let Z=0;Z<I.length;Z++){const ce=E[Z];ce!==null&&(E[Z]=null,I[Z].disconnect(ce))}z=null,G=null,w.reset(),e.setRenderTarget(y),S=null,g=null,p=null,o=null,L=null,_e.stop(),s.isPresenting=!1,e.setPixelRatio(T),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){u=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return g!==null?g:S},this.getBinding=function(){return p},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",V),o.addEventListener("selectstart",V),o.addEventListener("selectend",V),o.addEventListener("squeeze",V),o.addEventListener("squeezestart",V),o.addEventListener("squeezeend",V),o.addEventListener("end",se),o.addEventListener("inputsourceschange",ue),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(O),o.renderState.layers===void 0){const ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,ce),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),L=new Ps(S.framebufferWidth,S.framebufferHeight,{format:Fi,type:_r,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ce=null,ye=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=x.stencil?Io:To,ye=x.stencil?Po:Rs);const Me={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:l};p=new XRWebGLBinding(o,t),g=p.createProjectionLayer(Me),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),L=new Ps(g.textureWidth,g.textureHeight,{format:Fi,type:_r,depthTexture:new zg(g.textureWidth,g.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),f=null,c=await o.requestReferenceSpace(u),_e.setContext(o),_e.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ue(Z){for(let ce=0;ce<Z.removed.length;ce++){const ye=Z.removed[ce],ve=E.indexOf(ye);ve>=0&&(E[ve]=null,I[ve].disconnect(ye))}for(let ce=0;ce<Z.added.length;ce++){const ye=Z.added[ce];let ve=E.indexOf(ye);if(ve===-1){for(let Pe=0;Pe<I.length;Pe++)if(Pe>=E.length){E.push(ye),ve=Pe;break}else if(E[Pe]===null){E[Pe]=ye,ve=Pe;break}if(ve===-1)break}const Me=I[ve];Me&&Me.connect(ye)}}const ae=new ie,oe=new ie;function B(Z,ce,ye){ae.setFromMatrixPosition(ce.matrixWorld),oe.setFromMatrixPosition(ye.matrixWorld);const ve=ae.distanceTo(oe),Me=ce.projectionMatrix.elements,Pe=ye.projectionMatrix.elements,je=Me[14]/(Me[10]-1),mt=Me[14]/(Me[10]+1),ut=(Me[9]+1)/Me[5],Rt=(Me[9]-1)/Me[5],$=(Me[8]-1)/Me[0],jt=(Pe[8]+1)/Pe[0],vt=je*$,X=je*jt,xe=ve/(-$+jt),ze=xe*-$;if(ce.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ze),Z.translateZ(xe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Me[10]===-1)Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const we=je+xe,D=mt+xe,C=vt-ze,W=X+(ve-ze),te=ut*mt/D*we,ge=Rt*mt/D*we;Z.projectionMatrix.makePerspective(C,W,te,ge,we,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function le(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let ce=Z.near,ye=Z.far;w.texture!==null&&(w.depthNear>0&&(ce=w.depthNear),w.depthFar>0&&(ye=w.depthFar)),A.near=N.near=P.near=ce,A.far=N.far=P.far=ye,(z!==A.near||G!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,G=A.far),P.layers.mask=Z.layers.mask|2,N.layers.mask=Z.layers.mask|4,A.layers.mask=P.layers.mask|N.layers.mask;const ve=Z.parent,Me=A.cameras;le(A,ve);for(let Pe=0;Pe<Me.length;Pe++)le(Me[Pe],ve);Me.length===2?B(A,P,N):A.projectionMatrix.copy(P.projectionMatrix),ee(Z,A,ve)};function ee(Z,ce,ye){ye===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ia*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(g===null&&S===null))return h},this.setFoveation=function(Z){h=Z,g!==null&&(g.fixedFoveation=Z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Z)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(A)};let U=null;function q(Z,ce){if(v=ce.getViewerPose(f||c),M=ce,v!==null){const ye=v.views;S!==null&&(e.setRenderTargetFramebuffer(L,S.framebuffer),e.setRenderTarget(L));let ve=!1;ye.length!==A.cameras.length&&(A.cameras.length=0,ve=!0);for(let Pe=0;Pe<ye.length;Pe++){const je=ye[Pe];let mt=null;if(S!==null)mt=S.getViewport(je);else{const Rt=p.getViewSubImage(g,je);mt=Rt.viewport,Pe===0&&(e.setRenderTargetTextures(L,Rt.colorTexture,g.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(L))}let ut=R[Pe];ut===void 0&&(ut=new _i,ut.layers.enable(Pe),ut.viewport=new en,R[Pe]=ut),ut.matrix.fromArray(je.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(je.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(mt.x,mt.y,mt.width,mt.height),Pe===0&&(A.matrix.copy(ut.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ve===!0&&A.cameras.push(ut)}const Me=o.enabledFeatures;if(Me&&Me.includes("depth-sensing")){const Pe=p.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&w.init(e,Pe,o.renderState)}}for(let ye=0;ye<I.length;ye++){const ve=E[ye],Me=I[ye];ve!==null&&Me!==void 0&&Me.update(ve,ce,f||c)}U&&U(Z,ce),ce.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ce}),M=null}const _e=new Ng;_e.setAnimationLoop(q),this.setAnimationLoop=function(Z){U=Z},this.dispose=function(){}}}const Ms=new Ki,DE=new Zt;function kE(i,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function s(x,y){y.color.getRGB(x.fogColor.value,Lg(i)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function o(x,y,L,I,E){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(x,y):y.isMeshToonMaterial?(l(x,y),p(x,y)):y.isMeshPhongMaterial?(l(x,y),v(x,y)):y.isMeshStandardMaterial?(l(x,y),g(x,y),y.isMeshPhysicalMaterial&&S(x,y,E)):y.isMeshMatcapMaterial?(l(x,y),M(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),w(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(c(x,y),y.isLineDashedMaterial&&u(x,y)):y.isPointsMaterial?h(x,y,L,I):y.isSpriteMaterial?f(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===jn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===jn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const L=e.get(y),I=L.envMap,E=L.envMapRotation;I&&(x.envMap.value=I,Ms.copy(E),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),x.envMapRotation.value.setFromMatrix4(DE.makeRotationFromEuler(Ms)),x.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function c(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function u(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function h(x,y,L,I){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*L,x.scale.value=I*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function f(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function p(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function g(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function S(x,y,L){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===jn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,y){y.matcap&&(x.matcap.value=y.matcap)}function w(x,y){const L=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function NE(i,e,t,s){let o={},l={},c=[];const u=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,I){const E=I.program;s.uniformBlockBinding(L,E)}function f(L,I){let E=o[L.id];E===void 0&&(M(L),E=v(L),o[L.id]=E,L.addEventListener("dispose",x));const O=I.program;s.updateUBOMapping(L,O);const T=e.render.frame;l[L.id]!==T&&(g(L),l[L.id]=T)}function v(L){const I=p();L.__bindingPointIndex=I;const E=i.createBuffer(),O=L.__size,T=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,O,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,E),E}function p(){for(let L=0;L<u;L++)if(c.indexOf(L)===-1)return c.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(L){const I=o[L.id],E=L.uniforms,O=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,P=E.length;T<P;T++){const N=Array.isArray(E[T])?E[T]:[E[T]];for(let R=0,A=N.length;R<A;R++){const z=N[R];if(S(z,T,R,O)===!0){const G=z.__offset,V=Array.isArray(z.value)?z.value:[z.value];let se=0;for(let ue=0;ue<V.length;ue++){const ae=V[ue],oe=w(ae);typeof ae=="number"||typeof ae=="boolean"?(z.__data[0]=ae,i.bufferSubData(i.UNIFORM_BUFFER,G+se,z.__data)):ae.isMatrix3?(z.__data[0]=ae.elements[0],z.__data[1]=ae.elements[1],z.__data[2]=ae.elements[2],z.__data[3]=0,z.__data[4]=ae.elements[3],z.__data[5]=ae.elements[4],z.__data[6]=ae.elements[5],z.__data[7]=0,z.__data[8]=ae.elements[6],z.__data[9]=ae.elements[7],z.__data[10]=ae.elements[8],z.__data[11]=0):(ae.toArray(z.__data,se),se+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function S(L,I,E,O){const T=L.value,P=I+"_"+E;if(O[P]===void 0)return typeof T=="number"||typeof T=="boolean"?O[P]=T:O[P]=T.clone(),!0;{const N=O[P];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return O[P]=T,!0}else if(N.equals(T)===!1)return N.copy(T),!0}return!1}function M(L){const I=L.uniforms;let E=0;const O=16;for(let P=0,N=I.length;P<N;P++){const R=Array.isArray(I[P])?I[P]:[I[P]];for(let A=0,z=R.length;A<z;A++){const G=R[A],V=Array.isArray(G.value)?G.value:[G.value];for(let se=0,ue=V.length;se<ue;se++){const ae=V[se],oe=w(ae),B=E%O,le=B%oe.boundary,ee=B+le;E+=le,ee!==0&&O-ee<oe.storage&&(E+=O-ee),G.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=E,E+=oe.storage}}}const T=E%O;return T>0&&(E+=O-T),L.__size=E,L.__cache={},this}function w(L){const I={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(I.boundary=4,I.storage=4):L.isVector2?(I.boundary=8,I.storage=8):L.isVector3||L.isColor?(I.boundary=16,I.storage=12):L.isVector4?(I.boundary=16,I.storage=16):L.isMatrix3?(I.boundary=48,I.storage=48):L.isMatrix4?(I.boundary=64,I.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),I}function x(L){const I=L.target;I.removeEventListener("dispose",x);const E=c.indexOf(I.__bindingPointIndex);c.splice(E,1),i.deleteBuffer(o[I.id]),delete o[I.id],delete l[I.id]}function y(){for(const L in o)i.deleteBuffer(o[L]);c=[],o={},l={}}return{bind:h,update:f,dispose:y}}class UE{constructor(e={}){const{canvas:t=Ey(),context:s=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=c;const M=new Uint32Array(4),w=new Int32Array(4);let x=null,y=null;const L=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=es,this.toneMappingExposure=1;const E=this;let O=!1,T=0,P=0,N=null,R=-1,A=null;const z=new en,G=new en;let V=null;const se=new dt(0);let ue=0,ae=t.width,oe=t.height,B=1,le=null,ee=null;const U=new en(0,0,ae,oe),q=new en(0,0,ae,oe);let _e=!1;const Z=new uf;let ce=!1,ye=!1;const ve=new Zt,Me=new Zt,Pe=new ie,je=new en,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Rt(){return N===null?B:1}let $=s;function jt(k,K){return t.getContext(k,K)}try{const k={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ef}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),$===null){const K="webgl2";if($=jt(K,k),$===null)throw jt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let vt,X,xe,ze,we,D,C,W,te,ge,pe,ke,be,Ne,tt,Ee,Ve,st,ot,He,St,ht,Pt,Y;function Fe(){vt=new H1($),vt.init(),ht=new CE($,vt),X=new N1($,vt,e,ht),xe=new wE($,vt),X.reverseDepthBuffer&&g&&xe.buffers.depth.setReversed(!0),ze=new W1($),we=new lE,D=new TE($,vt,xe,we,X,ht,ze),C=new z1(E),W=new B1(E),te=new Ky($),Pt=new D1($,te),ge=new V1($,te,ze,Pt),pe=new j1($,ge,te,ze),ot=new X1($,X,D),Ee=new U1(we),ke=new aE(E,C,W,vt,X,Pt,Ee),be=new kE(E,we),Ne=new uE,tt=new gE(vt),st=new L1(E,C,W,xe,pe,S,h),Ve=new SE(E,pe,X),Y=new NE($,ze,X,xe),He=new k1($,vt,ze),St=new G1($,vt,ze),ze.programs=ke.programs,E.capabilities=X,E.extensions=vt,E.properties=we,E.renderLists=Ne,E.shadowMap=Ve,E.state=xe,E.info=ze}Fe();const me=new LE(E,$);this.xr=me,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const k=vt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=vt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(k){k!==void 0&&(B=k,this.setSize(ae,oe,!1))},this.getSize=function(k){return k.set(ae,oe)},this.setSize=function(k,K,he=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=k,oe=K,t.width=Math.floor(k*B),t.height=Math.floor(K*B),he===!0&&(t.style.width=k+"px",t.style.height=K+"px"),this.setViewport(0,0,k,K)},this.getDrawingBufferSize=function(k){return k.set(ae*B,oe*B).floor()},this.setDrawingBufferSize=function(k,K,he){ae=k,oe=K,B=he,t.width=Math.floor(k*he),t.height=Math.floor(K*he),this.setViewport(0,0,k,K)},this.getCurrentViewport=function(k){return k.copy(z)},this.getViewport=function(k){return k.copy(U)},this.setViewport=function(k,K,he,fe){k.isVector4?U.set(k.x,k.y,k.z,k.w):U.set(k,K,he,fe),xe.viewport(z.copy(U).multiplyScalar(B).round())},this.getScissor=function(k){return k.copy(q)},this.setScissor=function(k,K,he,fe){k.isVector4?q.set(k.x,k.y,k.z,k.w):q.set(k,K,he,fe),xe.scissor(G.copy(q).multiplyScalar(B).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(k){xe.setScissorTest(_e=k)},this.setOpaqueSort=function(k){le=k},this.setTransparentSort=function(k){ee=k},this.getClearColor=function(k){return k.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(k=!0,K=!0,he=!0){let fe=0;if(k){let Q=!1;if(N!==null){const De=N.texture.format;Q=De===af||De===of||De===sf}if(Q){const De=N.texture.type,Ie=De===_r||De===Rs||De===Pa||De===Po||De===nf||De===rf,Ke=st.getClearColor(),Ze=st.getClearAlpha(),ft=Ke.r,gt=Ke.g,Qe=Ke.b;Ie?(M[0]=ft,M[1]=gt,M[2]=Qe,M[3]=Ze,$.clearBufferuiv($.COLOR,0,M)):(w[0]=ft,w[1]=gt,w[2]=Qe,w[3]=Ze,$.clearBufferiv($.COLOR,0,w))}else fe|=$.COLOR_BUFFER_BIT}K&&(fe|=$.DEPTH_BUFFER_BIT),he&&(fe|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Ne.dispose(),tt.dispose(),we.dispose(),C.dispose(),W.dispose(),pe.dispose(),Pt.dispose(),Y.dispose(),ke.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ls),me.removeEventListener("sessionend",Sr),Qi.stop()};function Se(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const k=ze.autoReset,K=Ve.enabled,he=Ve.autoUpdate,fe=Ve.needsUpdate,Q=Ve.type;Fe(),ze.autoReset=k,Ve.enabled=K,Ve.autoUpdate=he,Ve.needsUpdate=fe,Ve.type=Q}function Ge(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function xt(k){const K=k.target;K.removeEventListener("dispose",xt),Gt(K)}function Gt(k){on(k),we.remove(k)}function on(k){const K=we.get(k).programs;K!==void 0&&(K.forEach(function(he){ke.releaseProgram(he)}),k.isShaderMaterial&&ke.releaseShaderCache(k))}this.renderBufferDirect=function(k,K,he,fe,Q,De){K===null&&(K=mt);const Ie=Q.isMesh&&Q.matrixWorld.determinant()<0,Ke=Oa(k,K,he,fe,Q);xe.setMaterial(fe,Ie);let Ze=he.index,ft=1;if(fe.wireframe===!0){if(Ze=ge.getWireframeAttribute(he),Ze===void 0)return;ft=2}const gt=he.drawRange,Qe=he.attributes.position;let bt=gt.start*ft,Ut=(gt.start+gt.count)*ft;De!==null&&(bt=Math.max(bt,De.start*ft),Ut=Math.min(Ut,(De.start+De.count)*ft)),Ze!==null?(bt=Math.max(bt,0),Ut=Math.min(Ut,Ze.count)):Qe!=null&&(bt=Math.max(bt,0),Ut=Math.min(Ut,Qe.count));const Ct=Ut-bt;if(Ct<0||Ct===1/0)return;Pt.setup(Q,fe,Ke,he,Ze);let bn,_t=He;if(Ze!==null&&(bn=te.get(Ze),_t=St,_t.setIndex(bn)),Q.isMesh)fe.wireframe===!0?(xe.setLineWidth(fe.wireframeLinewidth*Rt()),_t.setMode($.LINES)):_t.setMode($.TRIANGLES);else if(Q.isLine){let nt=fe.linewidth;nt===void 0&&(nt=1),xe.setLineWidth(nt*Rt()),Q.isLineSegments?_t.setMode($.LINES):Q.isLineLoop?_t.setMode($.LINE_LOOP):_t.setMode($.LINE_STRIP)}else Q.isPoints?_t.setMode($.POINTS):Q.isSprite&&_t.setMode($.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)_t.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))_t.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const nt=Q._multiDrawStarts,Mi=Q._multiDrawCounts,kt=Q._multiDrawCount,Rn=Ze?te.get(Ze).bytesPerElement:1,wi=we.get(fe).currentProgram.getUniforms();for(let an=0;an<kt;an++)wi.setValue($,"_gl_DrawID",an),_t.render(nt[an]/Rn,Mi[an])}else if(Q.isInstancedMesh)_t.renderInstances(bt,Ct,Q.count);else if(he.isInstancedBufferGeometry){const nt=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Mi=Math.min(he.instanceCount,nt);_t.renderInstances(bt,Ct,Mi)}else _t.render(bt,Ct)};function It(k,K,he){k.transparent===!0&&k.side===ci&&k.forceSinglePass===!1?(k.side=jn,k.needsUpdate=!0,Ds(k,K,he),k.side=ns,k.needsUpdate=!0,Ds(k,K,he),k.side=ci):Ds(k,K,he)}this.compile=function(k,K,he=null){he===null&&(he=k),y=tt.get(he),y.init(K),I.push(y),he.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),k!==he&&k.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights();const fe=new Set;return k.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const De=Q.material;if(De)if(Array.isArray(De))for(let Ie=0;Ie<De.length;Ie++){const Ke=De[Ie];It(Ke,he,Q),fe.add(Ke)}else It(De,he,Q),fe.add(De)}),I.pop(),y=null,fe},this.compileAsync=function(k,K,he=null){const fe=this.compile(k,K,he);return new Promise(Q=>{function De(){if(fe.forEach(function(Ie){we.get(Ie).currentProgram.isReady()&&fe.delete(Ie)}),fe.size===0){Q(k);return}setTimeout(De,10)}vt.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let qn=null;function On(k){qn&&qn(k)}function Ls(){Qi.stop()}function Sr(){Qi.start()}const Qi=new Ng;Qi.setAnimationLoop(On),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(k){qn=k,me.setAnimationLoop(k),k===null?Qi.stop():Qi.start()},me.addEventListener("sessionstart",Ls),me.addEventListener("sessionend",Sr),this.render=function(k,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(K),K=me.getCamera()),k.isScene===!0&&k.onBeforeRender(E,k,K,N),y=tt.get(k,I.length),y.init(K),I.push(y),Me.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z.setFromProjectionMatrix(Me),ye=this.localClippingEnabled,ce=Ee.init(this.clippingPlanes,ye),x=Ne.get(k,L.length),x.init(),L.push(x),me.enabled===!0&&me.isPresenting===!0){const De=E.xr.getDepthSensingMesh();De!==null&&Ji(De,K,-1/0,E.sortObjects)}Ji(k,K,0,E.sortObjects),x.finish(),E.sortObjects===!0&&x.sort(le,ee),ut=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ut&&st.addToRenderList(x,k),this.info.render.frame++,ce===!0&&Ee.beginShadows();const he=y.state.shadowsArray;Ve.render(he,k,K),ce===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const fe=x.opaque,Q=x.transmissive;if(y.setupLights(),K.isArrayCamera){const De=K.cameras;if(Q.length>0)for(let Ie=0,Ke=De.length;Ie<Ke;Ie++){const Ze=De[Ie];rs(fe,Q,k,Ze)}ut&&st.render(k);for(let Ie=0,Ke=De.length;Ie<Ke;Ie++){const Ze=De[Ie];is(x,k,Ze,Ze.viewport)}}else Q.length>0&&rs(fe,Q,k,K),ut&&st.render(k),is(x,k,K);N!==null&&(D.updateMultisampleRenderTarget(N),D.updateRenderTargetMipmap(N)),k.isScene===!0&&k.onAfterRender(E,k,K),Pt.resetDefaultState(),R=-1,A=null,I.pop(),I.length>0?(y=I[I.length-1],ce===!0&&Ee.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function Ji(k,K,he,fe){if(k.visible===!1)return;if(k.layers.test(K.layers)){if(k.isGroup)he=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(K);else if(k.isLight)y.pushLight(k),k.castShadow&&y.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||Z.intersectsSprite(k)){fe&&je.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Me);const Ie=pe.update(k),Ke=k.material;Ke.visible&&x.push(k,Ie,Ke,he,je.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||Z.intersectsObject(k))){const Ie=pe.update(k),Ke=k.material;if(fe&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),je.copy(k.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),je.copy(Ie.boundingSphere.center)),je.applyMatrix4(k.matrixWorld).applyMatrix4(Me)),Array.isArray(Ke)){const Ze=Ie.groups;for(let ft=0,gt=Ze.length;ft<gt;ft++){const Qe=Ze[ft],bt=Ke[Qe.materialIndex];bt&&bt.visible&&x.push(k,Ie,bt,he,je.z,Qe)}}else Ke.visible&&x.push(k,Ie,Ke,he,je.z,null)}}const De=k.children;for(let Ie=0,Ke=De.length;Ie<Ke;Ie++)Ji(De[Ie],K,he,fe)}function is(k,K,he,fe){const Q=k.opaque,De=k.transmissive,Ie=k.transparent;y.setupLightsView(he),ce===!0&&Ee.setGlobalState(E.clippingPlanes,he),fe&&xe.viewport(z.copy(fe)),Q.length>0&&Mr(Q,K,he),De.length>0&&Mr(De,K,he),Ie.length>0&&Mr(Ie,K,he),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function rs(k,K,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[fe.id]===void 0&&(y.state.transmissionRenderTarget[fe.id]=new Ps(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Da:_r,minFilter:bs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const De=y.state.transmissionRenderTarget[fe.id],Ie=fe.viewport||z;De.setSize(Ie.z,Ie.w);const Ke=E.getRenderTarget();E.setRenderTarget(De),E.getClearColor(se),ue=E.getClearAlpha(),ue<1&&E.setClearColor(16777215,.5),E.clear(),ut&&st.render(he);const Ze=E.toneMapping;E.toneMapping=es;const ft=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),y.setupLightsView(fe),ce===!0&&Ee.setGlobalState(E.clippingPlanes,fe),Mr(k,he,fe),D.updateMultisampleRenderTarget(De),D.updateRenderTargetMipmap(De),vt.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Qe=0,bt=K.length;Qe<bt;Qe++){const Ut=K[Qe],Ct=Ut.object,bn=Ut.geometry,_t=Ut.material,nt=Ut.group;if(_t.side===ci&&Ct.layers.test(fe.layers)){const Mi=_t.side;_t.side=jn,_t.needsUpdate=!0,za(Ct,he,fe,bn,_t,nt),_t.side=Mi,_t.needsUpdate=!0,gt=!0}}gt===!0&&(D.updateMultisampleRenderTarget(De),D.updateRenderTargetMipmap(De))}E.setRenderTarget(Ke),E.setClearColor(se,ue),ft!==void 0&&(fe.viewport=ft),E.toneMapping=Ze}function Mr(k,K,he){const fe=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,De=k.length;Q<De;Q++){const Ie=k[Q],Ke=Ie.object,Ze=Ie.geometry,ft=fe===null?Ie.material:fe,gt=Ie.group;Ke.layers.test(he.layers)&&za(Ke,K,he,Ze,ft,gt)}}function za(k,K,he,fe,Q,De){k.onBeforeRender(E,K,he,fe,Q,De),k.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Q.onBeforeRender(E,K,he,fe,k,De),Q.transparent===!0&&Q.side===ci&&Q.forceSinglePass===!1?(Q.side=jn,Q.needsUpdate=!0,E.renderBufferDirect(he,K,fe,Q,k,De),Q.side=ns,Q.needsUpdate=!0,E.renderBufferDirect(he,K,fe,Q,k,De),Q.side=ci):E.renderBufferDirect(he,K,fe,Q,k,De),k.onAfterRender(E,K,he,fe,Q,De)}function Ds(k,K,he){K.isScene!==!0&&(K=mt);const fe=we.get(k),Q=y.state.lights,De=y.state.shadowsArray,Ie=Q.state.version,Ke=ke.getParameters(k,Q.state,De,K,he),Ze=ke.getProgramCacheKey(Ke);let ft=fe.programs;fe.environment=k.isMeshStandardMaterial?K.environment:null,fe.fog=K.fog,fe.envMap=(k.isMeshStandardMaterial?W:C).get(k.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&k.envMap===null?K.environmentRotation:k.envMapRotation,ft===void 0&&(k.addEventListener("dispose",xt),ft=new Map,fe.programs=ft);let gt=ft.get(Ze);if(gt!==void 0){if(fe.currentProgram===gt&&fe.lightsStateVersion===Ie)return Bi(k,Ke),gt}else Ke.uniforms=ke.getUniforms(k),k.onBeforeCompile(Ke,E),gt=ke.acquireProgram(Ke,Ze),ft.set(Ze,gt),fe.uniforms=Ke.uniforms;const Qe=fe.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Qe.clippingPlanes=Ee.uniform),Bi(k,Ke),fe.needsLights=Wc(k),fe.lightsStateVersion=Ie,fe.needsLights&&(Qe.ambientLightColor.value=Q.state.ambient,Qe.lightProbe.value=Q.state.probe,Qe.directionalLights.value=Q.state.directional,Qe.directionalLightShadows.value=Q.state.directionalShadow,Qe.spotLights.value=Q.state.spot,Qe.spotLightShadows.value=Q.state.spotShadow,Qe.rectAreaLights.value=Q.state.rectArea,Qe.ltc_1.value=Q.state.rectAreaLTC1,Qe.ltc_2.value=Q.state.rectAreaLTC2,Qe.pointLights.value=Q.state.point,Qe.pointLightShadows.value=Q.state.pointShadow,Qe.hemisphereLights.value=Q.state.hemi,Qe.directionalShadowMap.value=Q.state.directionalShadowMap,Qe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Qe.spotShadowMap.value=Q.state.spotShadowMap,Qe.spotLightMatrix.value=Q.state.spotLightMatrix,Qe.spotLightMap.value=Q.state.spotLightMap,Qe.pointShadowMap.value=Q.state.pointShadowMap,Qe.pointShadowMatrix.value=Q.state.pointShadowMatrix),fe.currentProgram=gt,fe.uniformsList=null,gt}function Fa(k){if(k.uniformsList===null){const K=k.currentProgram.getUniforms();k.uniformsList=Ac.seqWithValue(K.seq,k.uniforms)}return k.uniformsList}function Bi(k,K){const he=we.get(k);he.outputColorSpace=K.outputColorSpace,he.batching=K.batching,he.batchingColor=K.batchingColor,he.instancing=K.instancing,he.instancingColor=K.instancingColor,he.instancingMorph=K.instancingMorph,he.skinning=K.skinning,he.morphTargets=K.morphTargets,he.morphNormals=K.morphNormals,he.morphColors=K.morphColors,he.morphTargetsCount=K.morphTargetsCount,he.numClippingPlanes=K.numClippingPlanes,he.numIntersection=K.numClipIntersection,he.vertexAlphas=K.vertexAlphas,he.vertexTangents=K.vertexTangents,he.toneMapping=K.toneMapping}function Oa(k,K,he,fe,Q){K.isScene!==!0&&(K=mt),D.resetTextureUnits();const De=K.fog,Ie=fe.isMeshStandardMaterial?K.environment:null,Ke=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Do,Ze=(fe.isMeshStandardMaterial?W:C).get(fe.envMap||Ie),ft=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,gt=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Qe=!!he.morphAttributes.position,bt=!!he.morphAttributes.normal,Ut=!!he.morphAttributes.color;let Ct=es;fe.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ct=E.toneMapping);const bn=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,_t=bn!==void 0?bn.length:0,nt=we.get(fe),Mi=y.state.lights;if(ce===!0&&(ye===!0||k!==A)){const Bn=k===A&&fe.id===R;Ee.setState(fe,k,Bn)}let kt=!1;fe.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Mi.state.version||nt.outputColorSpace!==Ke||Q.isBatchedMesh&&nt.batching===!1||!Q.isBatchedMesh&&nt.batching===!0||Q.isBatchedMesh&&nt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&nt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&nt.instancing===!1||!Q.isInstancedMesh&&nt.instancing===!0||Q.isSkinnedMesh&&nt.skinning===!1||!Q.isSkinnedMesh&&nt.skinning===!0||Q.isInstancedMesh&&nt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&nt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&nt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&nt.instancingMorph===!1&&Q.morphTexture!==null||nt.envMap!==Ze||fe.fog===!0&&nt.fog!==De||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Ee.numPlanes||nt.numIntersection!==Ee.numIntersection)||nt.vertexAlphas!==ft||nt.vertexTangents!==gt||nt.morphTargets!==Qe||nt.morphNormals!==bt||nt.morphColors!==Ut||nt.toneMapping!==Ct||nt.morphTargetsCount!==_t)&&(kt=!0):(kt=!0,nt.__version=fe.version);let Rn=nt.currentProgram;kt===!0&&(Rn=Ds(fe,K,Q));let wi=!1,an=!1,Hi=!1;const Ht=Rn.getUniforms(),ui=nt.uniforms;if(xe.useProgram(Rn.program)&&(wi=!0,an=!0,Hi=!0),fe.id!==R&&(R=fe.id,an=!0),wi||A!==k){xe.buffers.depth.getReversed()?(ve.copy(k.projectionMatrix),Cy(ve),Ay(ve),Ht.setValue($,"projectionMatrix",ve)):Ht.setValue($,"projectionMatrix",k.projectionMatrix),Ht.setValue($,"viewMatrix",k.matrixWorldInverse);const di=Ht.map.cameraPosition;di!==void 0&&di.setValue($,Pe.setFromMatrixPosition(k.matrixWorld)),X.logarithmicDepthBuffer&&Ht.setValue($,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Ht.setValue($,"isOrthographic",k.isOrthographicCamera===!0),A!==k&&(A=k,an=!0,Hi=!0)}if(Q.isSkinnedMesh){Ht.setOptional($,Q,"bindMatrix"),Ht.setOptional($,Q,"bindMatrixInverse");const Bn=Q.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Ht.setValue($,"boneTexture",Bn.boneTexture,D))}Q.isBatchedMesh&&(Ht.setOptional($,Q,"batchingTexture"),Ht.setValue($,"batchingTexture",Q._matricesTexture,D),Ht.setOptional($,Q,"batchingIdTexture"),Ht.setValue($,"batchingIdTexture",Q._indirectTexture,D),Ht.setOptional($,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ht.setValue($,"batchingColorTexture",Q._colorsTexture,D));const er=he.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&ot.update(Q,he,Rn),(an||nt.receiveShadow!==Q.receiveShadow)&&(nt.receiveShadow=Q.receiveShadow,Ht.setValue($,"receiveShadow",Q.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(ui.envMap.value=Ze,ui.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&K.environment!==null&&(ui.envMapIntensity.value=K.environmentIntensity),an&&(Ht.setValue($,"toneMappingExposure",E.toneMappingExposure),nt.needsLights&&Ba(ui,Hi),De&&fe.fog===!0&&be.refreshFogUniforms(ui,De),be.refreshMaterialUniforms(ui,fe,B,oe,y.state.transmissionRenderTarget[k.id]),Ac.upload($,Fa(nt),ui,D)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Ac.upload($,Fa(nt),ui,D),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Ht.setValue($,"center",Q.center),Ht.setValue($,"modelViewMatrix",Q.modelViewMatrix),Ht.setValue($,"normalMatrix",Q.normalMatrix),Ht.setValue($,"modelMatrix",Q.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){const Bn=fe.uniformsGroups;for(let di=0,Zn=Bn.length;di<Zn;di++){const Ha=Bn[di];Y.update(Ha,Rn),Y.bind(Ha,Rn)}}return Rn}function Ba(k,K){k.ambientLightColor.needsUpdate=K,k.lightProbe.needsUpdate=K,k.directionalLights.needsUpdate=K,k.directionalLightShadows.needsUpdate=K,k.pointLights.needsUpdate=K,k.pointLightShadows.needsUpdate=K,k.spotLights.needsUpdate=K,k.spotLightShadows.needsUpdate=K,k.rectAreaLights.needsUpdate=K,k.hemisphereLights.needsUpdate=K}function Wc(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(k,K,he){we.get(k.texture).__webglTexture=K,we.get(k.depthTexture).__webglTexture=he;const fe=we.get(k);fe.__hasExternalTextures=!0,fe.__autoAllocateDepthBuffer=he===void 0,fe.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,K){const he=we.get(k);he.__webglFramebuffer=K,he.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(k,K=0,he=0){N=k,T=K,P=he;let fe=!0,Q=null,De=!1,Ie=!1;if(k){const Ze=we.get(k);if(Ze.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer($.FRAMEBUFFER,null),fe=!1;else if(Ze.__webglFramebuffer===void 0)D.setupRenderTarget(k);else if(Ze.__hasExternalTextures)D.rebindTextures(k,we.get(k.texture).__webglTexture,we.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const Qe=k.depthTexture;if(Ze.__boundDepthTexture!==Qe){if(Qe!==null&&we.has(Qe)&&(k.width!==Qe.image.width||k.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(k)}}const ft=k.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Ie=!0);const gt=we.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(gt[K])?Q=gt[K][he]:Q=gt[K],De=!0):k.samples>0&&D.useMultisampledRTT(k)===!1?Q=we.get(k).__webglMultisampledFramebuffer:Array.isArray(gt)?Q=gt[he]:Q=gt,z.copy(k.viewport),G.copy(k.scissor),V=k.scissorTest}else z.copy(U).multiplyScalar(B).floor(),G.copy(q).multiplyScalar(B).floor(),V=_e;if(xe.bindFramebuffer($.FRAMEBUFFER,Q)&&fe&&xe.drawBuffers(k,Q),xe.viewport(z),xe.scissor(G),xe.setScissorTest(V),De){const Ze=we.get(k.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ze.__webglTexture,he)}else if(Ie){const Ze=we.get(k.texture),ft=K||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ze.__webglTexture,he||0,ft)}R=-1},this.readRenderTargetPixels=function(k,K,he,fe,Q,De,Ie){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=we.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ke=Ke[Ie]),Ke){xe.bindFramebuffer($.FRAMEBUFFER,Ke);try{const Ze=k.texture,ft=Ze.format,gt=Ze.type;if(!X.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=k.width-fe&&he>=0&&he<=k.height-Q&&$.readPixels(K,he,fe,Q,ht.convert(ft),ht.convert(gt),De)}finally{const Ze=N!==null?we.get(N).__webglFramebuffer:null;xe.bindFramebuffer($.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(k,K,he,fe,Q,De,Ie){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=we.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ke=Ke[Ie]),Ke){const Ze=k.texture,ft=Ze.format,gt=Ze.type;if(!X.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=k.width-fe&&he>=0&&he<=k.height-Q){xe.bindFramebuffer($.FRAMEBUFFER,Ke);const Qe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.bufferData($.PIXEL_PACK_BUFFER,De.byteLength,$.STREAM_READ),$.readPixels(K,he,fe,Q,ht.convert(ft),ht.convert(gt),0);const bt=N!==null?we.get(N).__webglFramebuffer:null;xe.bindFramebuffer($.FRAMEBUFFER,bt);const Ut=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Ty($,Ut,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,De),$.deleteBuffer(Qe),$.deleteSync(Ut),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,K=null,he=0){k.isTexture!==!0&&(Ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,k=arguments[1]);const fe=Math.pow(2,-he),Q=Math.floor(k.image.width*fe),De=Math.floor(k.image.height*fe),Ie=K!==null?K.x:0,Ke=K!==null?K.y:0;D.setTexture2D(k,0),$.copyTexSubImage2D($.TEXTURE_2D,he,0,0,Ie,Ke,Q,De),xe.unbindTexture()},this.copyTextureToTexture=function(k,K,he=null,fe=null,Q=0){k.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture function signature has changed."),fe=arguments[0]||null,k=arguments[1],K=arguments[2],Q=arguments[3]||0,he=null);let De,Ie,Ke,Ze,ft,gt,Qe,bt,Ut;const Ct=k.isCompressedTexture?k.mipmaps[Q]:k.image;he!==null?(De=he.max.x-he.min.x,Ie=he.max.y-he.min.y,Ke=he.isBox3?he.max.z-he.min.z:1,Ze=he.min.x,ft=he.min.y,gt=he.isBox3?he.min.z:0):(De=Ct.width,Ie=Ct.height,Ke=Ct.depth||1,Ze=0,ft=0,gt=0),fe!==null?(Qe=fe.x,bt=fe.y,Ut=fe.z):(Qe=0,bt=0,Ut=0);const bn=ht.convert(K.format),_t=ht.convert(K.type);let nt;K.isData3DTexture?(D.setTexture3D(K,0),nt=$.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(D.setTexture2DArray(K,0),nt=$.TEXTURE_2D_ARRAY):(D.setTexture2D(K,0),nt=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,K.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,K.unpackAlignment);const Mi=$.getParameter($.UNPACK_ROW_LENGTH),kt=$.getParameter($.UNPACK_IMAGE_HEIGHT),Rn=$.getParameter($.UNPACK_SKIP_PIXELS),wi=$.getParameter($.UNPACK_SKIP_ROWS),an=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Ct.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ct.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ze),$.pixelStorei($.UNPACK_SKIP_ROWS,ft),$.pixelStorei($.UNPACK_SKIP_IMAGES,gt);const Hi=k.isDataArrayTexture||k.isData3DTexture,Ht=K.isDataArrayTexture||K.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){const ui=we.get(k),er=we.get(K),Bn=we.get(ui.__renderTarget),di=we.get(er.__renderTarget);xe.bindFramebuffer($.READ_FRAMEBUFFER,Bn.__webglFramebuffer),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let Zn=0;Zn<Ke;Zn++)Hi&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,we.get(k).__webglTexture,Q,gt+Zn),k.isDepthTexture?(Ht&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,we.get(K).__webglTexture,Q,Ut+Zn),$.blitFramebuffer(Ze,ft,De,Ie,Qe,bt,De,Ie,$.DEPTH_BUFFER_BIT,$.NEAREST)):Ht?$.copyTexSubImage3D(nt,Q,Qe,bt,Ut+Zn,Ze,ft,De,Ie):$.copyTexSubImage2D(nt,Q,Qe,bt,Ut+Zn,Ze,ft,De,Ie);xe.bindFramebuffer($.READ_FRAMEBUFFER,null),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ht?k.isDataTexture||k.isData3DTexture?$.texSubImage3D(nt,Q,Qe,bt,Ut,De,Ie,Ke,bn,_t,Ct.data):K.isCompressedArrayTexture?$.compressedTexSubImage3D(nt,Q,Qe,bt,Ut,De,Ie,Ke,bn,Ct.data):$.texSubImage3D(nt,Q,Qe,bt,Ut,De,Ie,Ke,bn,_t,Ct):k.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Q,Qe,bt,De,Ie,bn,_t,Ct.data):k.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Q,Qe,bt,Ct.width,Ct.height,bn,Ct.data):$.texSubImage2D($.TEXTURE_2D,Q,Qe,bt,De,Ie,bn,_t,Ct);$.pixelStorei($.UNPACK_ROW_LENGTH,Mi),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,kt),$.pixelStorei($.UNPACK_SKIP_PIXELS,Rn),$.pixelStorei($.UNPACK_SKIP_ROWS,wi),$.pixelStorei($.UNPACK_SKIP_IMAGES,an),Q===0&&K.generateMipmaps&&$.generateMipmap(nt),xe.unbindTexture()},this.copyTextureToTexture3D=function(k,K,he=null,fe=null,Q=0){return k.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),he=arguments[0]||null,fe=arguments[1]||null,k=arguments[2],K=arguments[3],Q=arguments[4]||0),Ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,K,he,fe,Q)},this.initRenderTarget=function(k){we.get(k).__webglFramebuffer===void 0&&D.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?D.setTextureCube(k,0):k.isData3DTexture?D.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?D.setTexture2DArray(k,0):D.setTexture2D(k,0),xe.unbindTexture()},this.resetState=function(){T=0,P=0,N=null,xe.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class hf{constructor(e,t=1,s=1e3){this.isFog=!0,this.name="",this.color=new dt(e),this.near=t,this.far=s}clone(){return new hf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zE extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Vg extends Is{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lc=new ie,Dc=new ie,K0=new Zt,Ma=new cf,mc=new Ua,sh=new ie,Q0=new ie;class FE extends dn{constructor(e=new Fn,t=new Vg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)Lc.fromBufferAttribute(t,o-1),Dc.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=Lc.distanceTo(Dc);e.setAttribute("lineDistance",new Qt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),mc.copy(s.boundingSphere),mc.applyMatrix4(o),mc.radius+=l,e.ray.intersectsSphere(mc)===!1)return;K0.copy(o).invert(),Ma.copy(e.ray).applyMatrix4(K0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=this.isLineSegments?2:1,v=s.index,g=s.attributes.position;if(v!==null){const S=Math.max(0,c.start),M=Math.min(v.count,c.start+c.count);for(let w=S,x=M-1;w<x;w+=f){const y=v.getX(w),L=v.getX(w+1),I=gc(this,e,Ma,h,y,L);I&&t.push(I)}if(this.isLineLoop){const w=v.getX(M-1),x=v.getX(S),y=gc(this,e,Ma,h,w,x);y&&t.push(y)}}else{const S=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let w=S,x=M-1;w<x;w+=f){const y=gc(this,e,Ma,h,w,w+1);y&&t.push(y)}if(this.isLineLoop){const w=gc(this,e,Ma,h,M-1,S);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function gc(i,e,t,s,o,l){const c=i.geometry.attributes.position;if(Lc.fromBufferAttribute(c,o),Dc.fromBufferAttribute(c,l),t.distanceSqToSegment(Lc,Dc,sh,Q0)>s)return;sh.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(sh);if(!(h<e.near||h>e.far))return{distance:h,point:Q0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Gg extends Is{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const J0=new Zt,qh=new cf,vc=new Ua,xc=new ie;class OE extends dn{constructor(e=new Fn,t=new Gg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(o),vc.radius+=l,e.ray.intersectsSphere(vc)===!1)return;J0.copy(o).invert(),qh.copy(e.ray).applyMatrix4(J0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=s.index,p=s.attributes.position;if(f!==null){const g=Math.max(0,c.start),S=Math.min(f.count,c.start+c.count);for(let M=g,w=S;M<w;M++){const x=f.getX(M);xc.fromBufferAttribute(p,x),eg(xc,x,h,o,e,t,this)}}else{const g=Math.max(0,c.start),S=Math.min(p.count,c.start+c.count);for(let M=g,w=S;M<w;M++)xc.fromBufferAttribute(p,M),eg(xc,M,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function eg(i,e,t,s,o,l,c){const u=qh.distanceSqToPoint(i);if(u<t){const h=new ie;qh.closestPointToPoint(i,h),h.applyMatrix4(s);const f=o.ray.origin.distanceTo(h);if(f<o.near||f>o.far)return;l.push({distance:f,distanceToRay:Math.sqrt(u),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class La extends Yn{constructor(e,t,s,o,l,c,u,h,f){super(e,t,s,o,l,c,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hc extends Fn{constructor(e=1,t=32,s=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:o},t=Math.max(3,t);const l=[],c=[],u=[],h=[],f=new ie,v=new At;c.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let p=0,g=3;p<=t;p++,g+=3){const S=s+p/t*o;f.x=e*Math.cos(S),f.y=e*Math.sin(S),c.push(f.x,f.y,f.z),u.push(0,0,1),v.x=(c[g]/e+1)/2,v.y=(c[g+1]/e+1)/2,h.push(v.x,v.y)}for(let p=1;p<=t;p++)l.push(p,p+1,0);this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class li extends Fn{constructor(e=1,t=1,s=1,o=32,l=1,c=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:u,thetaLength:h};const f=this;o=Math.floor(o),l=Math.floor(l);const v=[],p=[],g=[],S=[];let M=0;const w=[],x=s/2;let y=0;L(),c===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(v),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(S,2));function L(){const E=new ie,O=new ie;let T=0;const P=(t-e)/s;for(let N=0;N<=l;N++){const R=[],A=N/l,z=A*(t-e)+e;for(let G=0;G<=o;G++){const V=G/o,se=V*h+u,ue=Math.sin(se),ae=Math.cos(se);O.x=z*ue,O.y=-A*s+x,O.z=z*ae,p.push(O.x,O.y,O.z),E.set(ue,P,ae).normalize(),g.push(E.x,E.y,E.z),S.push(V,1-A),R.push(M++)}w.push(R)}for(let N=0;N<o;N++)for(let R=0;R<l;R++){const A=w[R][N],z=w[R+1][N],G=w[R+1][N+1],V=w[R][N+1];(e>0||R!==0)&&(v.push(A,z,V),T+=3),(t>0||R!==l-1)&&(v.push(z,G,V),T+=3)}f.addGroup(y,T,0),y+=T}function I(E){const O=M,T=new At,P=new ie;let N=0;const R=E===!0?e:t,A=E===!0?1:-1;for(let G=1;G<=o;G++)p.push(0,x*A,0),g.push(0,A,0),S.push(.5,.5),M++;const z=M;for(let G=0;G<=o;G++){const se=G/o*h+u,ue=Math.cos(se),ae=Math.sin(se);P.x=R*ae,P.y=x*A,P.z=R*ue,p.push(P.x,P.y,P.z),g.push(0,A,0),T.x=ue*.5+.5,T.y=ae*.5*A+.5,S.push(T.x,T.y),M++}for(let G=0;G<o;G++){const V=O+G,se=z+G;E===!0?v.push(se,se+1,V):v.push(se+1,se,V),N+=3}f.addGroup(y,N,E===!0?1:2),y+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends li{constructor(e=1,t=1,s=32,o=1,l=!1,c=0,u=Math.PI*2){super(0,e,t,s,o,l,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:u}}static fromJSON(e){return new Vc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ff extends Fn{constructor(e=[],t=[],s=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:o};const l=[],c=[];u(o),f(s),v(),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(l.slice(),3)),this.setAttribute("uv",new Qt(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function u(L){const I=new ie,E=new ie,O=new ie;for(let T=0;T<t.length;T+=3)S(t[T+0],I),S(t[T+1],E),S(t[T+2],O),h(I,E,O,L)}function h(L,I,E,O){const T=O+1,P=[];for(let N=0;N<=T;N++){P[N]=[];const R=L.clone().lerp(E,N/T),A=I.clone().lerp(E,N/T),z=T-N;for(let G=0;G<=z;G++)G===0&&N===T?P[N][G]=R:P[N][G]=R.clone().lerp(A,G/z)}for(let N=0;N<T;N++)for(let R=0;R<2*(T-N)-1;R++){const A=Math.floor(R/2);R%2===0?(g(P[N][A+1]),g(P[N+1][A]),g(P[N][A])):(g(P[N][A+1]),g(P[N+1][A+1]),g(P[N+1][A]))}}function f(L){const I=new ie;for(let E=0;E<l.length;E+=3)I.x=l[E+0],I.y=l[E+1],I.z=l[E+2],I.normalize().multiplyScalar(L),l[E+0]=I.x,l[E+1]=I.y,l[E+2]=I.z}function v(){const L=new ie;for(let I=0;I<l.length;I+=3){L.x=l[I+0],L.y=l[I+1],L.z=l[I+2];const E=x(L)/2/Math.PI+.5,O=y(L)/Math.PI+.5;c.push(E,1-O)}M(),p()}function p(){for(let L=0;L<c.length;L+=6){const I=c[L+0],E=c[L+2],O=c[L+4],T=Math.max(I,E,O),P=Math.min(I,E,O);T>.9&&P<.1&&(I<.2&&(c[L+0]+=1),E<.2&&(c[L+2]+=1),O<.2&&(c[L+4]+=1))}}function g(L){l.push(L.x,L.y,L.z)}function S(L,I){const E=L*3;I.x=e[E+0],I.y=e[E+1],I.z=e[E+2]}function M(){const L=new ie,I=new ie,E=new ie,O=new ie,T=new At,P=new At,N=new At;for(let R=0,A=0;R<l.length;R+=9,A+=6){L.set(l[R+0],l[R+1],l[R+2]),I.set(l[R+3],l[R+4],l[R+5]),E.set(l[R+6],l[R+7],l[R+8]),T.set(c[A+0],c[A+1]),P.set(c[A+2],c[A+3]),N.set(c[A+4],c[A+5]),O.copy(L).add(I).add(E).divideScalar(3);const z=x(O);w(T,A+0,L,z),w(P,A+2,I,z),w(N,A+4,E,z)}}function w(L,I,E,O){O<0&&L.x===1&&(c[I]=L.x-1),E.x===0&&E.z===0&&(c[I]=O/2/Math.PI+.5)}function x(L){return Math.atan2(L.z,-L.x)}function y(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.vertices,e.indices,e.radius,e.details)}}class kc extends ff{constructor(e=1,t=0){const s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new kc(e.radius,e.detail)}}class pf extends Fn{constructor(e=.5,t=1,s=32,o=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:o,thetaStart:l,thetaLength:c},s=Math.max(3,s),o=Math.max(1,o);const u=[],h=[],f=[],v=[];let p=e;const g=(t-e)/o,S=new ie,M=new At;for(let w=0;w<=o;w++){for(let x=0;x<=s;x++){const y=l+x/s*c;S.x=p*Math.cos(y),S.y=p*Math.sin(y),h.push(S.x,S.y,S.z),f.push(0,0,1),M.x=(S.x/t+1)/2,M.y=(S.y/t+1)/2,v.push(M.x,M.y)}p+=g}for(let w=0;w<o;w++){const x=w*(s+1);for(let y=0;y<s;y++){const L=y+x,I=L,E=L+s+1,O=L+s+2,T=L+1;u.push(I,E,T),u.push(E,O,T)}}this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Gc extends Fn{constructor(e=1,t=32,s=16,o=0,l=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:o,phiLength:l,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const h=Math.min(c+u,Math.PI);let f=0;const v=[],p=new ie,g=new ie,S=[],M=[],w=[],x=[];for(let y=0;y<=s;y++){const L=[],I=y/s;let E=0;y===0&&c===0?E=.5/t:y===s&&h===Math.PI&&(E=-.5/t);for(let O=0;O<=t;O++){const T=O/t;p.x=-e*Math.cos(o+T*l)*Math.sin(c+I*u),p.y=e*Math.cos(c+I*u),p.z=e*Math.sin(o+T*l)*Math.sin(c+I*u),M.push(p.x,p.y,p.z),g.copy(p).normalize(),w.push(g.x,g.y,g.z),x.push(T+E,1-I),L.push(f++)}v.push(L)}for(let y=0;y<s;y++)for(let L=0;L<t;L++){const I=v[y][L+1],E=v[y][L],O=v[y+1][L],T=v[y+1][L+1];(y!==0||c>0)&&S.push(I,E,T),(y!==s-1||h<Math.PI)&&S.push(E,O,T)}this.setIndex(S),this.setAttribute("position",new Qt(M,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Et extends Is{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wg,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mf extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class BE extends mf{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const oh=new Zt,tg=new ie,ng=new ie;class HE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uf,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(tg),ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ng),t.updateMatrixWorld(),oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class VE extends HE{constructor(){super(new Ug(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class GE extends mf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new VE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class WE extends mf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ef}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ef);const qr=[{hour:0,p:Ae.skyPalette.night},{hour:5,p:Ae.skyPalette.night},{hour:6.5,p:Ae.skyPalette.dusk},{hour:8,p:Ae.skyPalette.golden},{hour:10.5,p:Ae.skyPalette.day},{hour:15.5,p:Ae.skyPalette.day},{hour:16.5,p:Ae.skyPalette.golden},{hour:18.2,p:Ae.skyPalette.sunset},{hour:19.6,p:Ae.skyPalette.dusk},{hour:21,p:Ae.skyPalette.night},{hour:24,p:Ae.skyPalette.night}];function XE(i,e){return e==="day"?12.5:e==="sunset"?18:e==="night"?22.5:(i%24+24)%24}function jE(i,e="auto"){const t=XE(i,e);let s=qr[0],o=qr[qr.length-1];for(let M=0;M<qr.length-1;M++)if(t>=qr[M].hour&&t<=qr[M+1].hour){s=qr[M],o=qr[M+1];break}const l=o.hour-s.hour||1,c=it((t-s.hour)/l,0,1),u=(t-6)/13*Math.PI,h=Math.sin(u),f=Math.cos(u),v=.38,p=h<-.05,g=p?Math.max(.35,-h*.8):Math.max(.14,h),S=Math.hypot(f,g,v)||1;return{topColor:no(s.p.top,o.p.top,c),horizonColor:no(s.p.horizon,o.p.horizon,c),fogColor:no(s.p.fog,o.p.fog,c),sunColor:no(s.p.sunColor,o.p.sunColor,c),sunIntensity:Bt(s.p.sunIntensity,o.p.sunIntensity,c),sunDir:{x:(p?-f:f)/S,y:g/S,z:v/S},hemiSky:no(s.p.hemiSky,o.p.hemiSky,c),hemiGround:no(s.p.hemiGround,o.p.hemiGround,c),hemiIntensity:Bt(s.p.hemiIntensity,o.p.hemiIntensity,c),ambient:Bt(s.p.ambient,o.p.ambient,c),nightFactor:Bt(s.p.nightFactor,o.p.nightFactor,c)}}const ig=new Map;function YE(i,e,t){const s=t%5,o=`${e}_${i}_${s}`,l=ig.get(o);if(l)return l;const c=128,u=128,h=document.createElement("canvas");h.width=c,h.height=u;const f=h.getContext("2d"),v=document.createElement("canvas");v.width=c,v.height=u;const p=v.getContext("2d"),g=zc(1e3+s*77+e.length*13);f.fillStyle=i,f.fillRect(0,0,c,u),p.fillStyle="#000000",p.fillRect(0,0,c,u);for(let x=0;x<60;x++){const y=g()*c,L=g()*u;f.fillStyle=g()<.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.05)",f.fillRect(y,L,4+g()*14,2+g()*8)}if(e==="container"){for(let x=0;x<c;x+=8)f.fillStyle="rgba(0,0,0,0.16)",f.fillRect(x,0,2,u),f.fillStyle="rgba(255,255,255,0.09)",f.fillRect(x+2,0,2,u);f.strokeStyle="rgba(0,0,0,0.28)",f.lineWidth=4,f.strokeRect(2,2,c-4,u-4)}else if(e==="warehouse"){for(let x=0;x<u;x+=16)f.fillStyle="rgba(0,0,0,0.08)",f.fillRect(0,x,c,2);for(let x=0;x<4;x++){const y=10+x*29;f.fillStyle="#36414f",f.fillRect(y,18,20,14),g()<.45&&(p.fillStyle="#ffd58a",p.fillRect(y,18,20,14))}f.fillStyle="#5c6269",f.fillRect(36,76,56,52);for(let x=82;x<128;x+=8)f.fillStyle="rgba(0,0,0,0.25)",f.fillRect(36,x,56,2)}else{const x=e==="tower"?4:e==="house"?2:3,y=e==="tower"?6:e==="house"?2:3,L=c/x,I=u/y,E=L*(e==="tower"?.62:.48),O=I*(e==="tower"?.56:.46);for(let T=0;T<y;T++){f.fillStyle="rgba(0,0,0,0.09)",f.fillRect(0,T*I,c,2);for(let P=0;P<x;P++){const N=P*L+(L-E)*.5,R=T*I+(I-O)*.5;f.fillStyle=e==="tower"?"#253c54":"#354556",f.fillRect(N-1,R-1,E+2,O+2),f.fillStyle=e==="tower"?"#88b4d8":"#638099",f.fillRect(N,R,E,O),f.fillStyle="rgba(255,255,255,0.2)",f.fillRect(N,R,E*.4,O*.45);const A=e==="tower"?.42:e==="house"?.55:.36;if(g()<A){const z=g()<.78?"#ffd68a":"#bfe3ff";p.fillStyle=z,p.fillRect(N,R,E,O)}}}}const S=new La(h);S.colorSpace=Tn,S.wrapS=zi,S.wrapT=zi;const M=new La(v);M.colorSpace=Tn,M.wrapS=zi,M.wrapT=zi;const w={map:S,emissiveMap:M};return ig.set(o,w),w}function qE(i,e,t){const s=document.createElement("canvas");s.width=512,s.height=128;const o=s.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.strokeStyle=t,o.lineWidth=8,o.strokeRect(8,8,496,112),o.fillStyle=t,o.font='bold 56px "Barlow Condensed", sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,66);const l=new La(s);return l.colorSpace=Tn,l}function ZE(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#575a60",e.fillRect(0,0,128,128);const t=zc(555);for(let o=0;o<900;o++){const l=75+Math.floor(t()*34);e.fillStyle=`rgb(${l},${l+2},${l+5})`,e.fillRect(t()*128,t()*128,2,2)}const s=new La(i);return s.colorSpace=Tn,s.wrapS=zi,s.wrapT=zi,s.repeat.set(36,36),s}const rg=new Map;function _c(i,e=.08,t=3,s=12){const o=`${i}_${e}_${t}_${s}`,l=rg.get(o);if(l)return l;const c=128,u=document.createElement("canvas");u.width=c,u.height=c;const h=u.getContext("2d"),f=h.createImageData(c,c),v=i.split("").reduce((g,S)=>g+S.charCodeAt(0)*13,0)*.17;for(let g=0;g<c;g++)for(let S=0;S<c;S++){const M=S/c*Math.PI*2,w=g/c*Math.PI*2,x=Qr(Math.cos(M)*e*18+Math.sin(M)*e*6+v,Math.cos(w)*e*18+Math.sin(w)*e*6-v*.7,t),y=Math.max(0,Math.min(255,Math.round(128+x*110))),L=(g*c+S)*4;f.data[L]=y,f.data[L+1]=y,f.data[L+2]=y,f.data[L+3]=255}h.putImageData(f,0,0);const p=new La(u);return p.wrapS=zi,p.wrapT=zi,p.repeat.set(s,s),rg.set(o,p),p}function $E(i,e){const t=new Cn,s=[],o=Ae.colors,l=ZE(),c=_c("asphalt",.14,3,44),u=new xn(et*2,et*2);u.rotateX(-Math.PI/2);const h=new Ue(u,new Et({map:l,bumpMap:c,bumpScale:.06,roughness:.9,metalness:.04}));h.receiveShadow=e,t.add(h);const f=new _n({color:o.laneYellow}),v=new _n({color:o.crosswalk}),p=.03;for(let X=0;X<ct.length;X++){const xe=ct[X];for(let ze=0;ze<yn;ze++){const we=ba(ze,ze),D=En-2;for(const C of[-.22,.22]){const W=new xn(D,.16);W.rotateX(-Math.PI/2);const te=new Ue(W,f);te.position.set(we.cx,p,xe+C),t.add(te)}for(const C of[-.22,.22]){const W=new xn(.16,D);W.rotateX(-Math.PI/2);const te=new Ue(W,f);te.position.set(xe+C,p,we.cz),t.add(te)}}}const g=new xn(2.6,.65);g.rotateX(-Math.PI/2);const S=new xn(.65,2.6);S.rotateX(-Math.PI/2);for(let X=0;X<ct.length;X++)for(let xe=0;xe<ct.length;xe++){const ze=ct[xe],we=ct[X];for(let D=-4;D<=4;D+=2){if(xe<yn){const C=new Ue(g,v);C.position.set(ze+ts*.5+1.8,p,we+D*1.1),t.add(C)}if(X<yn){const C=new Ue(S,v);C.position.set(ze+D*1.1,p,we+ts*.5+1.8),t.add(C)}}}const M=new Et({color:o.sidewalk,roughness:.9}),w=_c("grass",.12,3,8),x=new Et({color:o.grass,bumpMap:w,bumpScale:.09,roughness:.95}),y=new Et({color:o.parkPath,roughness:.9}),L=new Et({color:"#b7b3aa",roughness:.9}),I=new yt(En,nn,En);for(let X=0;X<yn;X++)for(let xe=0;xe<yn;xe++){const{cx:ze,cz:we}=ba(xe,X),D=new Ue(I,M);D.position.set(ze,nn*.5,we),D.receiveShadow=e,t.add(D);const C=Uc(xe,X),W=$h(xe,X);if((C==null?void 0:C.id)==="park"){const te=new xn(En-8,En-8,28,28);te.rotateX(-Math.PI/2);const ge=te.attributes.position;for(let Ne=0;Ne<ge.count;Ne++){const tt=ze+ge.getX(Ne),Ee=we+ge.getZ(Ne);ge.setY(Ne,An(tt,Ee)+.015)}te.computeVertexNormals();const pe=new Ue(te,new Et({color:o.grass,bumpMap:w,bumpScale:.1,roughness:.94,flatShading:!0}));pe.position.set(ze,0,we),pe.receiveShadow=e,t.add(pe);const ke=new Ue(new xn(En-8,5.5),y);ke.rotation.x=-Math.PI/2,ke.position.set(ze,nn+.025,we),t.add(ke);const be=new Ue(new xn(5.5,En-8),y);be.rotation.x=-Math.PI/2,be.position.set(ze,nn+.025,we),t.add(be)}else if(W==="vista_hills"){const te=new Ue(new xn(En-8,En-8),x);te.rotation.x=-Math.PI/2,te.position.set(ze,nn+.015,we),te.receiveShadow=e,t.add(te)}else if((C==null?void 0:C.id)==="respray"||(C==null?void 0:C.id)==="rico_garage"||(C==null?void 0:C.id)==="gas_station"){const te=new Ue(new xn(En-8,En-8),L);te.rotation.x=-Math.PI/2,te.position.set(ze,nn+.015,we),te.receiveShadow=e,t.add(te)}}const E=(X,xe,ze,we,D,C,W,te,ge=.12)=>{const pe=xe-X,ke=we-ze,be=(X+xe)*.5,Ne=(ze+we)*.5,tt=new xn(pe,ke,D,C);tt.rotateX(-Math.PI/2);const Ee=tt.attributes.position,Ve=new Float32Array(Ee.count*3);for(let He=0;He<Ee.count;He++){const St=be+Ee.getX(He),ht=Ne+Ee.getZ(He),Pt=An(St,ht);Ee.setY(He,Pt);const Y=W(St,Pt,ht);Ve[He*3]=Y.r,Ve[He*3+1]=Y.g,Ve[He*3+2]=Y.b}tt.setAttribute("color",new Si(Ve,3)),tt.computeVertexNormals();const st=new Et({vertexColors:!0,bumpMap:te,bumpScale:ge,roughness:.94,flatShading:!0}),ot=new Ue(tt,st);return ot.position.set(be,0,Ne),ot.receiveShadow=e,ot},O=_c("sand",.11,3,18),T=new dt(o.sand),P=new dt("#f2dfae"),N=new dt("#bfa578"),R=E(-et-14,et+420,Ft.beachStartZ,Ft.seaStartZ+38,110,24,(X,xe,ze)=>{const we=va.clamp((ze-(Ft.seaStartZ-16))/24,0,1),D=va.clamp(xe/2.2,0,1);return T.clone().lerp(P,D*.65).lerp(N,we*.85)},O,.1);t.add(R);const A=new yt(16,1.4,et*2+20),z=new Ue(A,new Et({color:"#9c9b97",roughness:.9}));z.position.set(-et-8,-.52,0),t.add(z);const G=_c("water",.09,2,16),V=new Et({color:o.sea,bumpMap:G,bumpScale:.14,roughness:.22,metalness:.24,flatShading:!0}),se=(X,xe,ze,we,D,C)=>{const W=new xn(ze,we,D,C);W.rotateX(-Math.PI/2);const te=W.attributes.position,ge=new Float32Array(te.count*2);for(let ke=0;ke<te.count;ke++)ge[ke*2]=X+te.getX(ke),ge[ke*2+1]=xe+te.getZ(ke);const pe=new Ue(W,V);return pe.position.set(X,-.82,xe),t.add(pe),{mesh:pe,geo:W,worldXZ:ge}},ue=se(-80,Ft.seaStartZ+320,2200,680,72,26),ae=ue.mesh,oe=se(Ft.harborEdgeX-300,50,620,1200,24,48);let B=-1;const le=X=>{G.offset.set(X*.025,-X*.018);for(const xe of[ue,oe]){const ze=xe.geo.attributes.position,we=xe.worldXZ;for(let D=0;D<ze.count;D++)ze.setY(D,$x(we[D*2],we[D*2+1],X));ze.needsUpdate=!0,(X-B>.04||B<0)&&xe.geo.computeVertexNormals()}(X-B>.04||B<0)&&(B=X)};le(0);const ee=new dt(o.grassHill),U=new dt(o.grassHillFar),q=new dt("#9c9668"),_e=new dt("#7f7a73"),Z=(X,xe,ze)=>xe<10?ee.clone().lerp(U,va.clamp(xe/10,0,1)):xe<30?U.clone().lerp(q,va.clamp((xe-10)/20,0,1)):q.clone().lerp(_e,va.clamp((xe-30)/36,0,1)),ce=E(et,et+420,-et,Ft.beachStartZ+.5,48,72,Z,w,.16);t.add(ce);const ye=E(-et-16,et+420,-et-420,-et,88,46,Z,w,.16);t.add(ye);const ve=new Et({color:"#7d7a72",roughness:.92,flatShading:!0});for(let X=0;X<16;X++){const xe=-290+X*42+Qr(X*1.7,3.1,2)*14,ze=Ft.seaStartZ-14+Qr(X*2.3,-1.9,2)*10,we=1.6+Math.abs(Qr(X*.9,4.7,2))*2.6,D=new kc(we,1),C=D.attributes.position;for(let te=0;te<C.count;te++){const ge=C.getX(te),pe=C.getY(te),ke=C.getZ(te),be=1+ga(ge*.6,pe*.6,ke*.6,X*1.7)*.36;C.setXYZ(te,ge*be*1.15,pe*be*.72,ke*be)}D.computeVertexNormals();const W=new Ue(D,ve);W.position.set(xe,An(xe,ze)+we*.25,ze),W.castShadow=e,W.receiveShadow=e,t.add(W)}const Me=new Et({color:"#787b80",roughness:.88}),Pe=new Map,je=(X,xe)=>{const ze=`${xe}_${X.color}_${X.windowSeed%5}`;let we=Pe.get(ze);if(!we){const{map:D,emissiveMap:C}=YE(X.color,xe,X.windowSeed);we=new Et({map:D,emissive:new dt("#ffdca3"),emissiveMap:C,emissiveIntensity:0,roughness:xe==="tower"?.35:.78,metalness:xe==="tower"?.25:.05}),Pe.set(ze,we),s.push(we)}return we};for(const X of i.buildings){const xe=X.style==="tower_setback"?"tower":X.style,ze=je(X,xe),we=new Ue(new yt(X.w,X.h,X.d),ze);if(we.position.set(X.x,nn+X.h*.5,X.z),we.castShadow=e,we.receiveShadow=e,t.add(we),X.setbackW&&X.setbackD&&X.setbackH){const D=new Ue(new yt(X.setbackW,X.setbackH,X.setbackD),ze);D.position.set(X.x,nn+X.h+X.setbackH*.5,X.z),D.castShadow=e,D.receiveShadow=e,t.add(D)}else if(X.style==="house"){const D=new Vc(Math.max(X.w,X.d)*.76,3.6,4);D.rotateY(Math.PI/4);const C=new Ue(D,new Et({color:X.roofColor??"#8c4b39",roughness:.9,flatShading:!0}));C.position.set(X.x,nn+X.h+1.8,X.z),C.scale.set(X.w/Math.max(X.w,X.d),1,X.d/Math.max(X.w,X.d)),C.castShadow=e,t.add(C)}else if(X.style==="tower"||X.style==="tower_setback"){const D=new Ue(new yt(X.w+.5,.5,X.d+.5),Me);D.position.set(X.x,nn+X.h+.25,X.z),t.add(D)}if(X.awningColor){const D=new Ue(new yt(X.w*.92,.35,2.2),new Et({color:X.awningColor,roughness:.75}));D.position.set(X.x,nn+3.2,X.z+X.d*.5+1),D.rotation.x=.25,t.add(D)}if(X.signText&&X.signBg&&X.signColor){const D=qE(X.signText,X.signBg,X.signColor),C=Math.min(X.w*.9,14),W=C*.25,te=new Ue(new xn(C,W),new _n({map:D}));te.position.set(X.x,nn+Math.min(X.h-1.2,6.2),X.z+X.d*.5+.2),t.add(te)}}const mt=new Et({color:"#6e5038",roughness:.95}),ut=new Et({color:"#4d8a42",roughness:.9,flatShading:!0}),Rt=new Et({color:"#5fa34c",roughness:.85,flatShading:!0}),$=new Et({color:"#3b424c",roughness:.5,metalness:.5}),jt=new Et({color:"#fff6d6",emissive:new dt("#ffd37a"),emissiveIntensity:0,roughness:.2}),vt=X=>{const xe=X.scale??1,we=X.z>Ft.beachStartZ||X.z<-et||X.x>et?An(X.x,X.z):Math.max(nn,An(X.x,X.z));if(X.kind==="tree_round"){const D=new Cn,C=new Ue(new li(.28*xe,.4*xe,2.8*xe,6),mt);C.position.y=1.4*xe,C.castShadow=e,D.add(C);const W=new kc(2.15*xe,1),te=W.attributes.position;for(let pe=0;pe<te.count;pe++){const ke=te.getX(pe),be=te.getY(pe),Ne=te.getZ(pe),tt=1+ga(ke*.55,be*.55,Ne*.55,X.id*.73)*.28;te.setXYZ(pe,ke*tt,be*tt*.92,Ne*tt)}W.computeVertexNormals();const ge=new Ue(W,ut);ge.position.y=3.8*xe,ge.castShadow=e,D.add(ge),D.position.set(X.x,we,X.z),t.add(D)}else if(X.kind==="tree_palm"){const D=new Cn,C=.06+ga(X.x*.05,0,X.z*.05,X.id)*.09,W=new Ue(new li(.22*xe,.36*xe,7.6*xe,6),mt);W.position.y=3.8*xe,W.rotation.z=C,W.castShadow=e,D.add(W);const te=-Math.sin(C)*3.8*xe;for(let ge=0;ge<6;ge++){const pe=ge/6*Math.PI*2+X.id*.3,ke=new yt(3.4*xe,.16*xe,.88*xe,4,1,1),be=ke.attributes.position;for(let tt=0;tt<be.count;tt++){const Ee=be.getX(tt),Ve=(Ee/(1.7*xe)+1)*.5;be.setY(tt,be.getY(tt)-Ve*Ve*.55*xe+ga(Ee,0,be.getZ(tt),ge+X.id)*.08*xe)}ke.computeVertexNormals();const Ne=new Ue(ke,Rt);Ne.position.set(te+Math.cos(pe)*1.45*xe,7.45*xe,Math.sin(pe)*1.45*xe),Ne.rotation.y=-pe,Ne.rotation.z=-.22,D.add(Ne)}D.position.set(X.x,we-.12,X.z),t.add(D)}else if(X.kind==="hedge"){const D=new yt(6.5,1.3,1.3,6,2,2),C=D.attributes.position;for(let te=0;te<C.count;te++){const ge=C.getX(te),pe=C.getY(te),ke=C.getZ(te);if(pe>-.5){const be=ga(ge*.45,pe*.8,ke*.7,X.id*1.1)*.18;C.setXYZ(te,ge,pe+Math.abs(be),ke+be*.65)}}D.computeVertexNormals();const W=new Ue(D,ut);W.position.set(X.x,we+.65,X.z),W.rotation.y=X.yaw??0,W.castShadow=e,t.add(W)}else if(X.kind==="lamp"){const D=new Cn,C=new Ue(new li(.1,.14,6.2,6),$);C.position.y=3.1,D.add(C);const W=new Ue(new yt(1.5,.12,.14),$);W.position.set(.7,6.1,0),D.add(W);const te=new Ue(new yt(.55,.18,.35),jt);te.position.set(1.25,5.98,0),D.add(te),D.rotation.y=X.yaw??0,D.position.set(X.x,nn,X.z),t.add(D)}else if(X.kind==="bench"){const D=new Cn,C=new Ue(new yt(2.6,.18,.7),mt);C.position.y=.52,D.add(C);const W=new Ue(new yt(2.6,.55,.12),mt);W.position.set(0,.85,-.3),D.add(W),D.rotation.y=X.yaw??0,D.position.set(X.x,nn,X.z),t.add(D)}else if(X.kind==="fountain"){const D=new Cn,C=new Ue(new li(4.4,4.7,.85,16),new Et({color:"#ddd6c7",roughness:.8}));C.position.y=.42,D.add(C);const W=new Ue(new li(3.8,3.8,.65,16),new Et({color:o.waterFountain,roughness:.18,metalness:.25}));W.position.y=.5,D.add(W);const te=new Ue(new li(.45,.9,2.5,10),new Et({color:"#e6dfd1",roughness:.8}));te.position.y=1.6,D.add(te),D.position.set(X.x,nn,X.z),t.add(D)}else if(X.kind==="canopy"){const D=new Ue(new yt(26,.85,14),new Et({color:X.color??"#c8262e",roughness:.55}));D.position.set(X.x,nn+5.1,X.z),D.castShadow=e,t.add(D)}else if(X.kind==="pump"){const D=new Ue(new yt(1.1,2,.7),new Et({color:"#f0ece1",roughness:.6}));D.position.set(X.x,nn+1,X.z),t.add(D)}else if(X.kind==="pole"){const D=new Ue(new li(.26,.26,5,8),$);D.position.set(X.x,nn+2.5,X.z),t.add(D)}};for(const X of i.props)vt(X);return{group:t,facadeMaterials:s,lampBulbMaterial:jt,seaMesh:ae,updateWater:le}}function sg(i){const e=new Cn,t=new Cn;e.add(t);const s=new Ue(new yt(.54,.62,.28),new Et({color:i.shirt,roughness:.8}));s.position.y=1.05,s.castShadow=!0,t.add(s);const o=new Ue(new yt(.36,.36,.36),new Et({color:i.skin,roughness:.7}));o.position.y=1.56,o.castShadow=!0,t.add(o);const l=new Ue(new yt(.38,.14,.38),new Et({color:i.hair,roughness:.85}));if(l.position.set(0,.15,-.02),o.add(l),i.hat){const y=new Ue(new yt(.41,.1,.44),new Et({color:i.hat,roughness:.7}));y.position.set(0,.2,.04),o.add(y)}const c=new Et({color:i.shirt,roughness:.8}),u=new yt(.18,.56,.18);u.translate(0,-.22,0);const h=new Ue(u,c);h.position.set(-.36,1.32,0),t.add(h);const f=new Ue(u,c);f.position.set(.36,1.32,0),t.add(f);const v=new Ue(new yt(.08,.12,.3),new Et({color:"#1c1f24",metalness:.6,roughness:.4}));v.position.set(0,-.45,.16),v.visible=!1,f.add(v);const p=new Ue(new Gc(.14,6,6),new _n({color:"#ffe57f"}));p.position.set(0,-.45,.36),p.visible=!1,f.add(p);const g=new Et({color:i.pants,roughness:.85}),S=new yt(.21,.68,.22);S.translate(0,-.34,0);const M=new Ue(S,g);M.position.set(-.14,.72,0),t.add(M);const w=new Ue(S,g);w.position.set(.14,.72,0),t.add(w);const x=new Ue(new Hc(.45,12),new _n({color:"#000000",transparent:!0,opacity:.28,depthWrite:!1}));return x.rotation.x=-Math.PI/2,x.position.y=.03,e.add(x),{root:e,body:t,head:o,leftArm:h,rightArm:f,leftLeg:M,rightLeg:w,gun:v,muzzle:p,shadow:x}}function og(i,e,t,s,o=!1){if(i.body.rotation.set(0,0,0),i.body.position.set(0,0,0),i.leftArm.rotation.set(0,0,0),i.rightArm.rotation.set(0,0,0),i.leftLeg.rotation.set(0,0,0),i.rightLeg.rotation.set(0,0,0),i.gun.visible=s,i.muzzle.visible=o,e==="walk"||e==="run"||e==="flee"){const l=e==="walk"?.55:.95,c=Math.sin(t)*l;i.leftLeg.rotation.x=c,i.rightLeg.rotation.x=-c,i.leftArm.rotation.x=-c*.85,i.rightArm.rotation.x=s?-Math.PI*.48:c*.85,i.body.position.y=Math.abs(Math.cos(t))*.05}else e==="jump"?(i.leftLeg.rotation.x=-.35,i.rightLeg.rotation.x=.35,i.leftArm.rotation.x=-.7,i.rightArm.rotation.x=-.7):e==="punch"?(i.rightArm.rotation.x=-Math.PI*.55,i.leftArm.rotation.x=-.5,i.body.rotation.y=.28):e==="pistol"||e==="shoot"?(i.rightArm.rotation.x=-Math.PI*.5,i.gun.visible=!0):e==="hands_up"?(i.leftArm.rotation.x=-Math.PI*.92,i.rightArm.rotation.x=-Math.PI*.92):(e==="knocked"||e==="tumble")&&(i.body.rotation.x=Math.PI*.48,i.body.position.y=.24)}function KE(i,e){const t=zn[i],s=new Cn,o=new Cn;s.add(o);const l=new Et({color:e,roughness:.38,metalness:.25}),c=new Et({color:"#26384a",roughness:.15,metalness:.6}),u=new Et({color:"#24272e",roughness:.7}),h=new Et({color:"#fff6d4",emissive:new dt("#fff1b5"),emissiveIntensity:.15}),f=new Et({color:"#a81e24",emissive:new dt("#ff2b34"),emissiveIntensity:.18}),v=t.isVan?t.height*.78:t.isPickup?.65:.62,p=new Ue(new yt(t.width,v,t.length),l);if(p.position.y=t.wheelRadius+v*.5+.05,p.castShadow=!0,p.receiveShadow=!0,o.add(p),t.isVan){const T=new Ue(new yt(t.width*.94,.36,t.length*.88),l);T.position.set(0,t.wheelRadius+v+.18,-.1),o.add(T);const P=new Ue(new yt(t.width*.86,.52,.12),c);P.position.set(0,t.wheelRadius+v-.18,t.length*.46),o.add(P)}else if(t.isPickup){const T=new Ue(new yt(t.width*.9,.72,t.length*.42),l);T.position.set(0,t.wheelRadius+v+.34,t.length*.08),T.castShadow=!0,o.add(T);const P=new Ue(new yt(t.width*.84,.46,t.length*.36),c);P.position.set(0,t.wheelRadius+v+.34,t.length*.08),o.add(P)}else{const T=t.isSports?t.length*.48:t.length*.56,P=t.isSports?.52:.62,N=new Ue(new yt(t.width*.86,P,T),t.isPolice?new Et({color:"#f0f3f7",roughness:.4}):l);N.position.set(0,t.wheelRadius+v+P*.45,-t.length*.06),N.castShadow=!0,o.add(N);const R=new Ue(new yt(t.width*.89,P*.68,T*.82),c);R.position.set(0,t.wheelRadius+v+P*.43,-t.length*.06),o.add(R)}let g,S;if(t.isPolice){const T=new Ue(new yt(1.1,.14,.3),u);T.position.set(0,t.wheelRadius+v+.66,-.1),o.add(T),g=new _n({color:"#c8262e"}),S=new _n({color:"#2b7de9"});const P=new Ue(new yt(.45,.16,.32),g);P.position.set(-.3,t.wheelRadius+v+.72,-.1),o.add(P);const N=new Ue(new yt(.45,.16,.32),S);N.position.set(.3,t.wheelRadius+v+.72,-.1),o.add(N)}else if(t.isTaxi){const T=new Ue(new yt(.75,.22,.28),new _n({color:"#fff3a8"}));T.position.set(0,t.wheelRadius+v+.7,-.1),o.add(T)}const M=new Ue(new yt(t.width*1.01,.22,.18),u);M.position.set(0,t.wheelRadius+.14,t.length*.5),o.add(M);const w=M.clone();w.position.z=-t.length*.5,o.add(w);for(const T of[-1,1]){const P=new Ue(new yt(.38,.18,.08),h);P.position.set(T*(t.width*.32),t.wheelRadius+.42,t.length*.5+.02),o.add(P);const N=new Ue(new yt(.44,.18,.08),f);N.position.set(T*(t.width*.32),t.wheelRadius+.42,-t.length*.5-.02),o.add(N)}const x=[],y=[],L=new li(t.wheelRadius,t.wheelRadius,.28,12);L.rotateZ(Math.PI/2);const I=new Et({color:"#1f2228",roughness:.9}),E=[[-t.width*.48,t.length*.32,!0],[t.width*.48,t.length*.32,!0],[-t.width*.48,-t.length*.32,!1],[t.width*.48,-t.length*.32,!1]];for(const[T,P,N]of E){const R=new Ue(L,I);if(N){const A=new Cn;A.position.set(T,t.wheelRadius,P),A.add(R),s.add(A),y.push(A)}else R.position.set(T,t.wheelRadius,P),s.add(R);x.push(R)}const O=new Ue(new xn(t.width*1.15,t.length*1.08),new _n({color:"#000000",transparent:!0,opacity:.32,depthWrite:!1}));return O.rotation.x=-Math.PI/2,O.position.y=.03,s.add(O),{root:s,bodyGroup:o,paintMat:l,wheels:x,frontWheelPivots:y,headlightMat:h,taillightMat:f,sirenRed:g,sirenBlue:S}}function QE(i,e,t,s){if(i.root.position.set(e.x,e.y,e.z),i.root.rotation.y=e.yaw,i.bodyGroup.rotation.z=e.bodyRoll,i.bodyGroup.rotation.x=e.bodyPitch,e.wrecked)i.paintMat.color.set("#2b2c30"),i.headlightMat.emissiveIntensity=0,i.taillightMat.emissiveIntensity=0;else{i.paintMat.color.set(e.color);const o=e.driverType!=="none";i.headlightMat.emissiveIntensity=o?.25+t*2.2:t*.1,i.taillightMat.emissiveIntensity=o?.35+t*1.8:.05}for(const o of i.wheels)o.rotation.x=e.wheelSpin;for(const o of i.frontWheelPivots)o.rotation.y=e.steerAngle;if(i.sirenRed&&i.sirenBlue)if(e.sirenOn&&!e.wrecked){const o=Math.sin(s*14+e.aiSirenPhase)>0;i.sirenRed.color.set(o?"#ff2430":"#4a1216"),i.sirenBlue.color.set(o?"#12294a":"#2ea0ff")}else i.sirenRed.color.set("#7a1c22"),i.sirenBlue.color.set("#1f4b82")}function JE(){const i=new Cn,e=new yr({side:jn,depthWrite:!1,uniforms:{uTopColor:{value:new dt("#3f8fd8")},uHorizonColor:{value:new dt("#c9e4f5")}},vertexShader:`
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
    `}),t=new Ue(new Gc(950,24,16),e);i.add(t);const s=new Hc(38,24),o=new _n({color:"#fff3cc",depthWrite:!1,fog:!1}),l=new Ue(s,o);i.add(l);const c=260,u=new Float32Array(c*3);for(let p=0;p<c;p++){const g=Math.random()*Math.PI*2,S=Math.acos(.15+Math.random()*.85),M=820;u[p*3]=Math.sin(S)*Math.cos(g)*M,u[p*3+1]=Math.cos(S)*M,u[p*3+2]=Math.sin(S)*Math.sin(g)*M}const h=new Fn;h.setAttribute("position",new Si(u,3));const f=new Gg({color:"#ffffff",size:4.5,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),v=new OE(h,f);return i.add(v),{group:i,update(p,g){i.position.copy(g),e.uniforms.uTopColor.value.set(p.topColor),e.uniforms.uHorizonColor.value.set(p.horizonColor),l.position.set(p.sunDir.x*760,p.sunDir.y*760,p.sunDir.z*760),l.lookAt(g),o.color.set(p.sunColor),l.visible=p.nightFactor<.72,f.opacity=Math.max(0,(p.nightFactor-.35)*1.4)}}}class eT{constructor(e,t){Oe(this,"renderer");Oe(this,"scene");Oe(this,"camera");Oe(this,"skyRig");Oe(this,"cityBundle");Oe(this,"sunLight");Oe(this,"hemiLight");Oe(this,"ambientLight");Oe(this,"playerMesh");Oe(this,"vehicleMeshes",new Map);Oe(this,"pedMeshes",new Map);Oe(this,"missionMarkers",[]);Oe(this,"targetChevron");Oe(this,"checkpointRing");Oe(this,"cashBagMesh");Oe(this,"tracerLines",new Map);Oe(this,"sparkMeshes",new Map);Oe(this,"resprayRing");Oe(this,"ricoRing");Oe(this,"resizeHandler");this.renderer=new UE({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.toneMapping=dg,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=t.settings.shadows,this.renderer.shadowMap.type=cg,this.renderer.outputColorSpace=Tn,e.appendChild(this.renderer.domElement),this.scene=new zE,this.scene.fog=new hf("#c9e2f2",110,560),this.camera=new _i(58,(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight),.4,1400),this.skyRig=JE(),this.scene.add(this.skyRig.group),this.hemiLight=new BE("#a8d4f7","#b59d78",1),this.scene.add(this.hemiLight),this.ambientLight=new WE("#ffffff",.22),this.scene.add(this.ambientLight),this.sunLight=new GE("#fff5dd",2.3),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=20,this.sunLight.shadow.camera.far=280;const s=90;this.sunLight.shadow.camera.left=-s,this.sunLight.shadow.camera.right=s,this.sunLight.shadow.camera.top=s,this.sunLight.shadow.camera.bottom=-s,this.sunLight.shadow.bias=-6e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.cityBundle=$E(t.layout,!0),this.scene.add(this.cityBundle.group),this.playerMesh=sg({shirt:t.player.shirtColor,pants:t.player.pantsColor,skin:t.player.skinColor,hair:t.player.hairColor}),this.scene.add(this.playerMesh.root);const o=new li(2.1,2.1,3.6,20,1,!0);for(const f of Kr){const v=new _n({color:f.markerColor,transparent:!0,opacity:.42,side:ci,depthWrite:!1}),p=new Ue(o,v);p.position.set(f.markerPos.x,1.9,f.markerPos.z),this.scene.add(p),this.missionMarkers.push(p)}const l=new pf(4.6,5.2,24);l.rotateX(-Math.PI/2),this.resprayRing=new Ue(l,new _n({color:"#f0c850",transparent:!0,opacity:.55,side:ci}));const c=yi("respray").zoneCenter;this.resprayRing.position.set(c.x,.23,c.z),this.scene.add(this.resprayRing),this.ricoRing=new Ue(l,new _n({color:"#5ec96f",transparent:!0,opacity:.45,side:ci}));const u=yi("rico_garage").zoneCenter;this.ricoRing.position.set(u.x,.23,u.z),this.scene.add(this.ricoRing),this.targetChevron=new Cn;const h=new Ue(new Vc(.95,1.9,4),new _n({color:"#f0c850"}));h.rotation.x=Math.PI,this.targetChevron.add(h),this.targetChevron.visible=!1,this.scene.add(this.targetChevron),this.checkpointRing=new Ue(new li(6.8,6.8,9,24,1,!0),new _n({color:"#f0c850",transparent:!0,opacity:.34,side:ci,depthWrite:!1})),this.checkpointRing.visible=!1,this.scene.add(this.checkpointRing),this.cashBagMesh=new Ue(new yt(.95,.6,.6),new Et({color:"#5ec96f",emissive:new dt("#2fa34b"),emissiveIntensity:.5})),this.cashBagMesh.visible=!1,this.scene.add(this.cashBagMesh),this.resizeHandler=()=>{const f=e.clientWidth||window.innerWidth,v=Math.max(1,e.clientHeight||window.innerHeight);this.camera.aspect=f/v,this.camera.updateProjectionMatrix(),this.renderer.setSize(f,v)},window.addEventListener("resize",this.resizeHandler)}render(e){const t=e.simTime;this.cityBundle.updateWater(t),this.renderer.shadowMap.enabled!==e.settings.shadows&&(this.renderer.shadowMap.enabled=e.settings.shadows,this.sunLight.castShadow=e.settings.shadows,this.renderer.shadowMap.needsUpdate=!0);const s=e.camera;this.camera.position.set(s.x,s.y,s.z),this.camera.lookAt(s.lookX,s.lookY,s.lookZ),Math.abs(this.camera.fov-s.fov)>.05&&(this.camera.fov=s.fov,this.camera.updateProjectionMatrix());const o=jE(e.timeOfDayHours,e.settings.timePreset);this.skyRig.update(o,this.camera.position),this.scene.fog.color.set(o.fogColor),this.sunLight.color.set(o.sunColor),this.sunLight.intensity=o.sunIntensity,this.sunLight.position.set(e.player.x+o.sunDir.x*110,o.sunDir.y*110,e.player.z+o.sunDir.z*110),this.sunLight.target.position.set(e.player.x,0,e.player.z),this.hemiLight.color.set(o.hemiSky),this.hemiLight.groundColor.set(o.hemiGround),this.hemiLight.intensity=o.hemiIntensity,this.ambientLight.intensity=o.ambient;const l=Math.max(0,(o.nightFactor-.15)*1.35);for(const M of this.cityBundle.facadeMaterials)M.emissiveIntensity=l;this.cityBundle.lampBulbMaterial.emissiveIntensity=o.nightFactor>.2?o.nightFactor*2.8:0;const c=(M,w,x)=>Math.abs(M)<et&&Math.abs(w)<et&&!Hx(M,w)&&Jh(M,w)!=="park"?x+nn:x,u=e.player.inVehicleId===null;this.playerMesh.root.visible=u,u&&(this.playerMesh.root.position.set(e.player.x,c(e.player.x,e.player.z,e.player.y),e.player.z),this.playerMesh.root.rotation.y=e.player.yaw,og(this.playerMesh,e.player.pose,e.player.walkPhase,e.player.weapon==="pistol",e.player.muzzleFlashTimer>0));const h=new Set;for(const M of e.vehicles){h.add(M.id);let w=this.vehicleMeshes.get(M.id);w||(w=KE(M.kind,M.color),this.scene.add(w.root),this.vehicleMeshes.set(M.id,w)),QE(w,M,o.nightFactor,t)}for(const[M,w]of this.vehicleMeshes.entries())h.has(M)||(this.scene.remove(w.root),this.vehicleMeshes.delete(M));const f=new Set;for(const M of e.peds){f.add(M.id);let w=this.pedMeshes.get(M.id);w||(w=sg({shirt:M.shirtColor,pants:M.pantsColor,skin:M.skinColor,hair:M.hairColor,hat:M.hatColor}),this.scene.add(w.root),this.pedMeshes.set(M.id,w)),w.root.position.set(M.x,c(M.x,M.z,M.y),M.z),w.root.rotation.y=M.yaw,og(w,M.pose,M.walkPhase,M.role==="cop"&&e.wanted.stars>=2,!1)}for(const[M,w]of this.pedMeshes.entries())f.has(M)||(this.scene.remove(w.root),this.pedMeshes.delete(M));const v=!e.mission.activeId;for(let M=0;M<this.missionMarkers.length;M++){const w=this.missionMarkers[M];if(w.visible=v,v){const x=.3+Math.sin(t*3.5+M)*.14;w.material.opacity=x}}if(e.mission.activeId&&e.mission.targetPos){const M=e.mission.targetPos;this.targetChevron.visible=!0,this.targetChevron.position.set(M.x,4.6+Math.sin(t*5)*.5,M.z),this.targetChevron.rotation.y=t*2.2;const w=e.mission.targetColor==="blue"?"#5aa9e6":e.mission.targetColor==="red"?"#c8262e":e.mission.targetColor==="green"?"#5ec96f":"#f0c850";this.targetChevron.children[0].material.color.set(w),e.mission.activeId==="rush_hour"&&e.mission.stage===1?(this.checkpointRing.visible=!0,this.checkpointRing.position.set(M.x,4.5,M.z)):this.checkpointRing.visible=!1}else this.targetChevron.visible=!1,this.checkpointRing.visible=!1;const p=e.pickups.find(M=>M.kind==="cash_bag"&&M.active);p?(this.cashBagMesh.visible=!0,this.cashBagMesh.position.set(p.x,.7+Math.sin(t*4)*.16,p.z),this.cashBagMesh.rotation.y=t*2.5):this.cashBagMesh.visible=!1;const g=new Set;for(const M of e.tracers)if(g.add(M.id),!this.tracerLines.has(M.id)){const w=new Fn().setFromPoints([new ie(M.x1,M.y1,M.z1),new ie(M.x2,M.y2,M.z2)]),x=new FE(w,new Vg({color:M.color}));this.scene.add(x),this.tracerLines.set(M.id,x)}for(const[M,w]of this.tracerLines.entries())g.has(M)||(this.scene.remove(w),w.geometry.dispose(),this.tracerLines.delete(M));const S=new Set;for(const M of e.sparks){S.add(M.id);let w=this.sparkMeshes.get(M.id);w||(w=new Ue(new yt(.18,.18,.18),new _n({color:M.color})),this.scene.add(w),this.sparkMeshes.set(M.id,w)),w.position.set(M.x,M.y,M.z)}for(const[M,w]of this.sparkMeshes.entries())S.has(M)||(this.scene.remove(w),this.sparkMeshes.delete(M));this.resprayRing.visible=e.wanted.stars>0||e.player.inVehicleId!==null,this.ricoRing.visible=e.mission.activeId==="hot_wheels"&&e.mission.stage===1,this.renderer.render(this.scene,this.camera)}dispose(){window.removeEventListener("resize",this.resizeHandler),this.renderer.dispose(),this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}}const Wg="palmera_city_gta_save_v1";function tT(i){if(i)return null;try{const e=window.localStorage.getItem(Wg);return e?JSON.parse(e):null}catch{return null}}function wa(i){try{window.localStorage.setItem(Wg,JSON.stringify(i))}catch{}}function nT(){const i=Un.useRef(null),e=Un.useRef(null),t=Un.useRef(null),s=Un.useRef({moveX:0,moveY:0,jumpBrake:!1,hit:!1,lookDeltaX:0,lookDeltaY:0}),o=Un.useRef({interact:!1,switchWeapon:!1,pause:!1}),[l,c]=Un.useState(null),[u,h]=Un.useState(()=>typeof window<"u"&&(window.innerWidth<=820||"ontouchstart"in window));Un.useEffect(()=>{const M=()=>{h(window.innerWidth<=820||"ontouchstart"in window)};return window.addEventListener("resize",M),()=>window.removeEventListener("resize",M)},[]),Un.useEffect(()=>{const M=i.current;if(!M)return;const w=new URLSearchParams(window.location.search),x=w.get("demo")==="1",y=w.get("hour"),L=y!==null?parseFloat(y):void 0,E=w.get("menu")==="map"?"MAP":null,O=w.get("fresh")==="1",T=new g_({demoMode:x,startHour:L,initialMenuTab:E,saved:tT(O||x)});e.current=T;const P=new kx;P.setVolume(T.settings.volume),t.current=P;const N=new eT(M,T);c(T.getHudSnapshot());const R=new Set,A={interact:!1,attack:!1,switchWeapon:!1,cameraCycle:!1,map:!1,pause:!1,lookYaw:0,lookPitch:0};let z=!1,G=!1,V=0,se=0;const ue=()=>P.unlock(),ae=Me=>{ue();const Pe=Me.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Pe)&&Me.preventDefault(),R.has(Pe)||(Pe==="KeyF"&&(A.interact=!0),Pe==="KeyJ"&&(A.attack=!0),Pe==="KeyQ"&&(A.switchWeapon=!0),Pe==="KeyV"&&(A.cameraCycle=!0),Pe==="KeyM"&&(A.map=!0),Pe==="Escape"&&(A.pause=!0)),R.add(Pe)},oe=Me=>{R.delete(Me.code)},B=Me=>{if(Me.target===N.renderer.domElement&&(ue(),T.phase==="playing"&&(z=!0,A.attack=!0,G=!0,V=Me.clientX,se=Me.clientY,document.pointerLockElement!==N.renderer.domElement&&N.renderer.domElement.requestPointerLock)))try{N.renderer.domElement.requestPointerLock()}catch{}},le=()=>{z=!1,G=!1},ee=Me=>{if(T.phase!=="playing")return;const Pe=T.settings.mouseSensitivity*.0028;document.pointerLockElement===N.renderer.domElement?(A.lookYaw+=Me.movementX*Pe,A.lookPitch+=Me.movementY*Pe):G&&(A.lookYaw+=(Me.clientX-V)*Pe*1.4,A.lookPitch+=(Me.clientY-se)*Pe*1.4,V=Me.clientX,se=Me.clientY)},U=()=>{R.clear(),z=!1,G=!1},q=()=>{x||wa(T.getSaveData())};window.addEventListener("keydown",ae),window.addEventListener("keyup",oe),window.addEventListener("mousedown",B),window.addEventListener("mouseup",le),window.addEventListener("mousemove",ee),window.addEventListener("blur",U),window.addEventListener("beforeunload",q);let _e=0,Z=performance.now(),ce=0,ye=0;const ve=Me=>{_e=requestAnimationFrame(ve);const Pe=Math.min((Me-Z)/1e3,.05);Z=Me;const je=s.current,mt=o.current,ut=(R.has("KeyW")||R.has("ArrowUp")?1:0)-(R.has("KeyS")||R.has("ArrowDown")?1:0),Rt=(R.has("KeyD")||R.has("ArrowRight")?1:0)-(R.has("KeyA")||R.has("ArrowLeft")?1:0),$={forward:ut!==0?ut:-je.moveY,right:Rt!==0?Rt:je.moveX,sprint:R.has("ShiftLeft")||R.has("ShiftRight"),jumpOrBrake:R.has("Space")||je.jumpBrake,interactPressed:A.interact||mt.interact,attackHeld:z||R.has("KeyJ")||je.hit,attackPressed:A.attack,switchWeaponPressed:A.switchWeapon||mt.switchWeapon,hornHeld:R.has("KeyH"),cameraCyclePressed:A.cameraCycle,mapPressed:A.map,pausePressed:A.pause||mt.pause,lookYawDelta:A.lookYaw+je.lookDeltaX,lookPitchDelta:A.lookPitch+je.lookDeltaY};A.interact=!1,A.attack=!1,A.switchWeapon=!1,A.cameraCycle=!1,A.map=!1,A.pause=!1,A.lookYaw=0,A.lookPitch=0,je.lookDeltaX=0,je.lookDeltaY=0,mt.interact=!1,mt.switchWeapon=!1,mt.pause=!1;const jt=T.phase;if(T.advance(Pe,$),T.phase==="paused"&&jt!=="paused"&&document.pointerLockElement)try{document.exitPointerLock()}catch{}const vt=T.drainEvents();vt.length>0&&P.playEvents(vt);const X=T.player.inVehicleId!==null?T.vehicles.find(ze=>ze.id===T.player.inVehicleId)??null:null;let xe=0;if(T.wanted.stars>0){for(const ze of T.vehicles)if(ze.sirenOn&&!ze.wrecked){const we=Math.hypot(ze.x-T.player.x,ze.z-T.player.z);xe=Math.max(xe,Math.max(0,1-we/110))}}P.updateContinuous(!!X,X?Math.abs(X.speed):0,xe,Pe,T.phase==="paused"),N.render(T),ce+=Pe,(ce>=.05||vt.length>0||jt!==T.phase)&&(ce=0,c(T.getHudSnapshot())),ye+=Pe,ye>=2.5&&(ye=0,x||wa(T.getSaveData()))};return _e=requestAnimationFrame(ve),()=>{cancelAnimationFrame(_e),window.removeEventListener("keydown",ae),window.removeEventListener("keyup",oe),window.removeEventListener("mousedown",B),window.removeEventListener("mouseup",le),window.removeEventListener("mousemove",ee),window.removeEventListener("blur",U),window.removeEventListener("beforeunload",q),x||wa(T.getSaveData()),P.dispose(),N.dispose()}},[]);const f=()=>{var M,w;(M=e.current)==null||M.setPaused(!1),c(((w=e.current)==null?void 0:w.getHudSnapshot())??null)},v=M=>{var w,x;(w=e.current)==null||w.setMenuTab(M),c(((x=e.current)==null?void 0:x.getHudSnapshot())??null)},p=M=>{var w,x;(w=e.current)==null||w.setWaypoint(M),c(((x=e.current)==null?void 0:x.getHudSnapshot())??null)},g=M=>{var w;e.current&&(e.current.updateSettings(M),M.volume!==void 0&&((w=t.current)==null||w.setVolume(M.volume)),wa(e.current.getSaveData()),c(e.current.getHudSnapshot()))},S=()=>{e.current&&(e.current.resetNewGame(),wa(e.current.getSaveData()),c(e.current.getHudSnapshot()))};return J.jsxs("div",{style:{width:"100vw",height:"100vh",position:"relative",overflow:"hidden"},children:[J.jsx("div",{ref:i,style:{width:"100%",height:"100%"}}),l&&J.jsx(M_,{hud:l,isMobile:u,touchRef:s,onClosePause:f,onTabChange:v,onSetWaypoint:p,onUpdateSettings:g,onNewGame:S,onMobileEnterExit:()=>{var M;(M=t.current)==null||M.unlock(),o.current.interact=!0},onMobileSwitchWeapon:()=>{var M;(M=t.current)==null||M.unlock(),o.current.switchWeapon=!0},onMobilePause:()=>{var M;(M=t.current)==null||M.unlock(),o.current.pause=!0}})]})}Dx.createRoot(document.getElementById("root")).render(J.jsx(Un.StrictMode,{children:J.jsx(nT,{})}));
