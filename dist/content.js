"use strict";(()=>{var N=(e,t)=>()=>(e&&(t=e(e=0)),t);function ht(){if(window===window.top)return null;try{let e=window.frameElement;if(!e||e.id!==Ne||e.ownerDocument!==window.parent.document||e.ownerDocument.getElementById(Ne)!==e||window.parent.location.origin!==location.origin)return null;let t=e.getAttribute("data-he-worker-id")??"";return/^\d{1,10}(?:-\d{1,10}){3}$/.test(t)?t:null}catch{return null}}function nl(){return window===window.top||ht()!==null}var Ne,gn=N(()=>{"use strict";Ne="hitomi-enhancer-gallery-preview-frame"});function Oe(e,t){for(var n in t)e[n]=t[n];return e}function $a(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Wd(e,t,n){var r,a,o,s={};for(o in t)o=="key"?r=t[o]:o=="ref"?a=t[o]:s[o]=t[o];if(arguments.length>2&&(s.children=arguments.length>3?ur.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)s[o]===void 0&&(s[o]=e.defaultProps[o]);return ir(e,s,r,a,null)}function ir(e,t,n,r,a){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++ll,__i:-1,__u:0};return a==null&&$.vnode!=null&&$.vnode(o),o}function se(e){return e.children}function lr(e,t){this.props=e,this.context=t}function gt(e,t){if(t==null)return e.__?gt(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?gt(e):null}function Yd(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],a=[],o=Oe({},t);o.__v=t.__v+1,$.vnode&&$.vnode(o),Na(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??gt(t),!!(32&t.__u),a),o.__v=t.__v,o.__.__k[o.__i]=o,ml(r,o,a),t.__e=t.__=null,o.__e!=n&&ul(o)}}function ul(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),ul(e)}function al(e){(!e.__d&&(e.__d=!0)&&Ze.push(e)&&!dr.__r++||rl!=$.debounceRendering)&&((rl=$.debounceRendering)||sl)(dr)}function dr(){try{for(var e,t=1;Ze.length;)Ze.length>t&&Ze.sort(cl),e=Ze.shift(),t=Ze.length,Yd(e)}finally{Ze.length=dr.__r=0}}function hl(e,t,n,r,a,o,s,c,d,u,f){var b,h,m,w,_,M,k=r&&r.__k||cr,E=t.length;for(d=Vd(n,t,k,d,E),b=0;b<E;b++)(m=n.__k[b])!=null&&(h=m.__i!=-1&&k[m.__i]||sr,m.__i=b,M=Na(e,m,h,a,o,s,c,d,u,f),w=m.__e,m.ref&&h.ref!=m.ref&&(h.ref&&Oa(h.ref,null,m),f.push(m.ref,m.__c||w,m)),_==null&&w!=null&&(_=w),4&m.__u?(d=gl(m,d,e),h.__e&&(h.__e=null)):typeof m.type=="function"&&M!==void 0?d=M:w&&(d=w.nextSibling),m.__u&=-7);return n.__e=_,d}function Vd(e,t,n,r,a){var o,s,c,d,u,f=n.length,b=f,h=0;for(e.__k=new Array(a),o=0;o<a;o++)(s=t[o])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[o]=ir(null,s,null,null,null):hr(s)?s=e.__k[o]=ir(se,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[o]=ir(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[o]=s,d=o+h,s.__=e,s.__b=e.__b+1,c=null,(u=s.__i=Jd(s,n,d,b))!=-1&&(b--,(c=n[u])&&(c.__u|=2)),c==null||c.__v==null?(u==-1&&(a>f?h--:a<f&&h++),typeof s.type!="function"&&(s.__u|=4)):u!=d&&(u==d-1?h--:u==d+1?h++:(u>d?h--:h++,s.__u|=4))):e.__k[o]=null;if(b)for(o=0;o<f;o++)(c=n[o])!=null&&!(2&c.__u)&&(c.__e==r&&(r=gt(c)),bl(c,c));return r}function gl(e,t,n){var r,a;if(typeof e.type=="function"){for(r=e.__k,a=0;r&&a<r.length;a++)r[a]&&(r[a].__=e,t=gl(r[a],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=gt(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Jd(e,t,n,r){var a,o,s,c=e.key,d=e.type,u=t[n],f=u!=null&&(2&u.__u)==0;if(u===null&&c==null||f&&c==u.key&&d==u.type)return n;if(r>(f?1:0)){for(a=n-1,o=n+1;a>=0||o<t.length;)if((u=t[s=a>=0?a--:o++])!=null&&!(2&u.__u)&&c==u.key&&d==u.type)return s}return-1}function ol(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Kd.test(t)?n:n+"px"}function ar(e,t,n,r,a){var o,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||ol(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||ol(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(dl,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[fn]=r[fn]:(n[fn]=Da,e.addEventListener(t,o?Ra:Ia,o)):e.removeEventListener(t,o?Ra:Ia,o);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function il(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[or]==null)t[or]=Da++;else if(t[or]<n[fn])return;return n($.event?$.event(t):t)}}}function Na(e,t,n,r,a,o,s,c,d,u){var f,b,h,m,w,_,M,k,E,I,W,ee,V,be,Le,O,G=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),o=[c=t.__e=n.__e]),(f=$.__b)&&f(t);e:if(typeof G=="function"){b=s.length;try{if(E=t.props,I=G.prototype&&G.prototype.render,W=(f=G.contextType)&&r[f.__c],ee=f?W?W.props.value:f.__:r,n.__c?k=(h=t.__c=n.__c).__=h.__E:(I?t.__c=h=new G(E,ee):(t.__c=h=new lr(E,ee),h.constructor=G,h.render=Zd),W&&W.sub(h),h.state||(h.state={}),h.__n=r,m=h.__d=!0,h.__h=[],h._sb=[]),I&&h.__s==null&&(h.__s=h.state),I&&G.getDerivedStateFromProps!=null&&(h.__s==h.state&&(h.__s=Oe({},h.__s)),Oe(h.__s,G.getDerivedStateFromProps(E,h.__s))),w=h.props,_=h.state,h.__v=t,m)I&&G.getDerivedStateFromProps==null&&h.componentWillMount!=null&&h.componentWillMount(),I&&h.componentDidMount!=null&&h.__h.push(h.componentDidMount);else{if(I&&G.getDerivedStateFromProps==null&&E!==w&&h.componentWillReceiveProps!=null&&h.componentWillReceiveProps(E,ee),t.__v==n.__v||!h.__e&&h.shouldComponentUpdate!=null&&h.shouldComponentUpdate(E,h.__s,ee)===!1){t.__v!=n.__v&&(h.props=E,h.state=h.__s,h.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(ae){ae&&(ae.__=t)}),cr.push.apply(h.__h,h._sb),h._sb=[],h.__h.length&&s.push(h),c=gt(n);break e}h.componentWillUpdate!=null&&h.componentWillUpdate(E,h.__s,ee),I&&h.componentDidUpdate!=null&&h.__h.push(function(){h.componentDidUpdate(w,_,M)})}if(h.context=ee,h.props=E,h.__P=e,h.__e=!1,V=$.__r,be=0,I)h.state=h.__s,h.__d=!1,V&&V(t),f=h.render(h.props,h.state,h.context),cr.push.apply(h.__h,h._sb),h._sb=[];else do h.__d=!1,V&&V(t),f=h.render(h.props,h.state,h.context),h.state=h.__s;while(h.__d&&++be<25);h.state=h.__s,h.getChildContext!=null&&(r=Oe(Oe({},r),h.getChildContext())),I&&!m&&h.getSnapshotBeforeUpdate!=null&&(M=h.getSnapshotBeforeUpdate(w,_)),Le=f!=null&&f.type===se&&f.key==null?pl(f.props.children):f,c=hl(e,hr(Le)?Le:[Le],t,n,r,a,o,s,c,d,u),h.base=t.__e,t.__u&=-161,h.__h.length&&s.push(h),k&&(h.__E=h.__=null)}catch(ae){if(s.length=b,t.__v=null,d||o!=null){if(ae.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),t.__e=c}else if(o!=null)for(O=o.length;O--;)$a(o[O])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),ae.then||fl(t),$.__e(ae,t,n)}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Xd(n.__e,t,n,r,a,o,s,d,u);return(f=$.diffed)&&f(t),128&t.__u?void 0:c}function fl(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(fl))}function ml(e,t,n){for(var r=0;r<n.length;r++)Oa(n[r],n[++r],n[++r]);$.__c&&$.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){$.__e(o,a.__v)}})}function pl(e){return typeof e!="object"||e==null||e.__b>0?e:hr(e)?e.map(pl):e.constructor!==void 0?null:Oe({},e)}function Xd(e,t,n,r,a,o,s,c,d){var u,f,b,h,m,w,_,M=n.props||sr,k=t.props,E=t.type;if(E=="svg"?a="http://www.w3.org/2000/svg":E=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!E&&(E?m.localName==E:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(E==null)return document.createTextNode(k);e=document.createElementNS(a,E,k.is&&k),c&&($.__m&&$.__m(t,o),c=!1),o=null}if(E==null)M===k||c&&e.data==k||(e.data=k);else{if(o=E=="textarea"&&k.defaultValue!=null?null:o&&ur.call(e.childNodes),!c&&o!=null)for(M={},u=0;u<e.attributes.length;u++)M[(m=e.attributes[u]).name]=m.value;for(u in M)m=M[u],u=="dangerouslySetInnerHTML"?b=m:u=="children"||u in k||u=="value"&&"defaultValue"in k||u=="checked"&&"defaultChecked"in k||ar(e,u,null,m,a);for(u in k)m=k[u],u=="children"?h=m:u=="dangerouslySetInnerHTML"?f=m:u=="value"?w=m:u=="checked"?_=m:c&&typeof m!="function"||M[u]===m||ar(e,u,m,M[u],a);if(f)c||b&&(f.__html==b.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(b&&(e.innerHTML=""),hl(t.type=="template"?e.content:e,hr(h)?h:[h],t,n,r,E=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,s,o?o[0]:n.__k&&gt(n,0),c,d),o!=null)for(u=o.length;u--;)$a(o[u]);c&&E!="textarea"||(u="value",E=="progress"&&w==null?e.removeAttribute("value"):w!=null&&(w!==e[u]||E=="progress"&&!w||E=="option"&&w!=M[u])&&ar(e,u,w,M[u],a),u="checked",_!=null&&_!=e[u]&&ar(e,u,_,M[u],a))}return e}function Oa(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(a){$.__e(a,n)}}function bl(e,t,n){var r,a;if($.unmount&&$.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Oa(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){$.__e(o,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(a=0;a<r.length;a++)r[a]&&bl(r[a],t,n||typeof e.type!="function");n||$a(e.__e),e.__c=e.__=e.__e=void 0}function Zd(e,t,n){return this.constructor(e,n)}function qa(e,t,n){var r,a,o,s;t==document&&(t=document.documentElement),$.__&&$.__(e,t),a=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],s=[],Na(t,e=(!r&&n||t).__k=Wd(se,null,[e]),a||sr,sr,t.namespaceURI,!r&&n?[n]:a?null:t.firstChild?ur.call(t.childNodes):null,o,!r&&n?n:a?a.__e:t.firstChild,r,s),ml(o,e,s),e.props.children=null}var ur,$,ll,Gd,Ze,rl,sl,cl,Ha,or,fn,dl,Da,Ia,Ra,Ud,sr,cr,Kd,hr,mn=N(()=>{sr={},cr=[],Kd=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,hr=Array.isArray;ur=cr.slice,$={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,r||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},ll=0,Gd=function(e){return e!=null&&e.constructor===void 0},lr.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Oe({},this.state),typeof e=="function"&&(e=e(Oe({},n),this.props)),e&&Oe(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),al(this))},lr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),al(this))},lr.prototype.render=se,Ze=[],sl=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,cl=function(e,t){return e.__v.__b-t.__v.__b},dr.__r=0,Ha=Math.random().toString(8),or="__d"+Ha,fn="__a"+Ha,dl=/(PointerCapture)$|Capture$/i,Da=0,Ia=il(!1),Ra=il(!0),Ud=0});function mr(e,t){U.__h&&U.__h(B,e,fr||t),fr=0;var n=B.__H||(B.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function j(e){return fr=1,Qd(Cl,e)}function Qd(e,t,n){var r=mr(Pt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Cl(void 0,t),function(c){var d=r.__N?r.__N[0]:r.__[0],u=r.t(d,c);d!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}))}],r.__c=B,!B.__f)){var a=function(c,d,u){if(!r.__c.__H)return!0;var f=!1,b=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){f=!0;var w=m.__[0];m.__=m.__N,m.__N=void 0,w!==m.__[0]&&(b=!0)}}),o){var h=o.call(this,c,d,u);return f?h||b:h}return!f||b};B.__f=!0;var o=B.shouldComponentUpdate,s=B.componentWillUpdate;B.componentWillUpdate=function(c,d,u){if(this.__e){var f=o;o=void 0,a(c,d,u),o=f}s&&s.call(this,c,d,u)},B.shouldComponentUpdate=a}return r.__N||r.__}function pn(e,t){var n=mr(Pt++,3);!U.__s&&Fa(n.__H,t)&&(n.__=e,n.u=t,B.__H.__h.push(n))}function Sl(e,t){var n=mr(Pt++,4);!U.__s&&Fa(n.__H,t)&&(n.__=e,n.u=t,B.__h.push(n))}function bn(e){return fr=5,eu(function(){return{current:e}},[])}function eu(e,t){var n=mr(Pt++,7);return Fa(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function tu(){for(var e;e=Ll.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(gr),t.__h.some(ja),t.__h=[]}catch(n){t.__h=[],U.__e(n,e.__v)}}}function nu(e){var t,n=function(){clearTimeout(r),Tl&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Tl&&(t=requestAnimationFrame(n))}function gr(e){var t=B,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),B=t}function ja(e){var t=B;e.__c=e.__(),B=t}function Fa(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Cl(e,t){return typeof t=="function"?t(e):t}var Pt,B,za,vl,fr,Ll,U,yl,wl,xl,kl,_l,El,Tl,Ml=N(()=>{mn();fr=0,Ll=[],U=$,yl=U.__b,wl=U.__r,xl=U.diffed,kl=U.__c,_l=U.unmount,El=U.__;U.__b=function(e){B=null,yl&&yl(e)},U.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),El&&El(e,t)},U.__r=function(e){wl&&wl(e),Pt=0;var t=(B=e.__c).__H;t&&(za===B?(t.__h=[],B.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(gr),t.__h.some(ja),t.__h=[],Pt=0)),za=B},U.diffed=function(e){xl&&xl(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Ll.push(t)!==1&&vl===U.requestAnimationFrame||((vl=U.requestAnimationFrame)||nu)(tu)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),za=B=null},U.__c=function(e,t){t.some(function(n){try{n.__h.some(gr),n.__h=n.__h.filter(function(r){return!r.__||ja(r)})}catch(r){t.some(function(a){a.__h&&(a.__h=[])}),t=[],U.__e(r,n.__v)}}),kl&&kl(e,t)},U.unmount=function(e){_l&&_l(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{gr(r)}catch(a){t=a}}),n.__H=void 0,t&&U.__e(t,n.__v))};Tl=typeof requestAnimationFrame=="function"});function vn(e){return typeof e=="string"&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(e)}function yn(e){let t=e&&typeof e=="object"&&!Array.isArray(e)?e:{};return{mode:t.mode==="dark"||t.mode==="auto"?t.mode:"light",start:vn(t.start)?t.start:pr.start,end:vn(t.end)?t.end:pr.end}}function Ba(e,t=new Date){if(e.mode==="dark")return!0;if(e.mode!=="auto")return!1;let n=yn(e),r=c=>Number(c.slice(0,2))*60+Number(c.slice(3,5)),a=r(n.start),o=r(n.end),s=t.getHours()*60+t.getMinutes();return a===o?!1:a<o?s>=a&&s<o:s>=a||s<o}function Al(e,t){let n=yn(e),r=0,a=!1,o=()=>{if(a)return;window.clearTimeout(r);let s=new Date;if(t(Ba(n,s)),n.mode==="auto"){let c=6e4-(s.getSeconds()*1e3+s.getMilliseconds())+25;r=window.setTimeout(o,c)}};return window.addEventListener("focus",o),document.addEventListener("visibilitychange",o),o(),{update(s){n=yn(s),o()},dispose(){a=!0,window.clearTimeout(r),window.removeEventListener("focus",o),document.removeEventListener("visibilitychange",o)}}}var pr,wn=N(()=>{"use strict";pr={mode:"light",start:"20:00",end:"07:00"}});var ce,Ht,Pl,Ga,te,br,qe,Ua,ue,Ka,ye,Qe=N(()=>{"use strict";wn();ce="hitomi-enhancer",Ht=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Pl=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],Ga=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],te={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,pagesByType:{},blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0,image:!1,imageMaxEdge:1568,imagePrefetch:6},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...Ga],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0,navMerge:!0,showHints:!0,theme:{...pr}},toolbar:{quick:["adblock","translateUi","translateTags","seamless","readerOverlay"]},bridge:{enabled:!0,inject:"detail",autoJump:!1,language:"chinese"}},br="dl:job:",qe="dl:history",Ua="dl:debug:last",ue="ehtag:dict",Ka="adblock:subs",ye="tagAuto"});function J(e,t,n){return Math.min(Math.max(e,t),n)}function Hl(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,a]of Object.entries(t)){let o=e[r];Array.isArray(o)?n[r]=Array.isArray(a)?a:o:o&&typeof o=="object"?n[r]=Hl(o,a):a!==void 0&&(n[r]=a)}return n}function ru(e){let t=e.filter??{};return{...structuredClone(te),filter:{...te.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...te.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...te.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:J(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function xn(e){if(!e||typeof e!="object")return structuredClone(te);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return ru(t);let n=Hl(structuredClone(te),t);n.enabled=n.enabled!==!1,n.download.concurrency=J(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=J(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=J(Number(n.download.historyLimit)||0,0,100),n.reader.preload=J(Number(n.reader.preload)||10,1,50),n.translate.imageMaxEdge=J(Number(n.translate.imageMaxEdge)||1568,512,4096),n.translate.image=n.translate.image===!0,n.translate.imagePrefetch=J(Number(n.translate.imagePrefetch)||6,0,20),["auto","index","google","bing"].includes(n.translate.provider)||(n.translate.provider="auto"),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=J(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let a=n.highlight[r];n.highlight[r]=(Array.isArray(a)?a:[]).filter(o=>typeof o=="string"&&o.trim().length>0).map(o=>o.trim())}n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0);{let r=n.filter.pagesByType??{},a={};for(let o of Ht){let s=r[o.key];if(!s||typeof s!="object")continue;let c=Math.min(9999,Math.max(0,Number(s.min)||0)),d=Math.min(9999,Math.max(0,Number(s.max)||0));(c>0||d>0)&&(a[o.key]={min:c,max:d})}n.filter.pagesByType=a}return n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...Ga]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n.ui.theme=yn(n.ui.theme),n.ui.navMerge=n.ui.navMerge!==!1,n.ui.showHints=n.ui.showHints!==!1,n.bridge.inject!=="detailList"&&(n.bridge.inject="detail"),n.bridge.autoJump=n.bridge.autoJump===!0,n.bridge.language!=="all"&&(n.bridge.language="chinese"),n.bridge.enabled=n.bridge.enabled!==!1,n.toolbar.quick=[...new Set((Array.isArray(n.toolbar.quick)?n.toolbar.quick:[]).filter(r=>typeof r=="string"&&r.trim().length>0))].slice(0,20),n.toolbar.quick.length===0&&(n.toolbar.quick=[...te.toolbar.quick]),n}async function It(){try{let e=await chrome.storage.local.get(["settings",Wa,Ya,Va]),t=xn(e.settings),n=!1;if(e[Wa]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Ya]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[Va]){let r=t.filter.blacklist??[],a=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:a}},n=!0}return n&&await chrome.storage.local.set({settings:t,[Wa]:!0,[Ya]:!0,[Va]:!0}),t}catch{return structuredClone(te)}}async function ft(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Wa,Ya,Va,kn=N(()=>{"use strict";Qe();wn();Wa="readerScrollMigrated",Ya="readerFitMigrated",Va="highlightBlockedMigrated"});function de(e){return typeof e=="string"&&e.startsWith(Ja)}function vr(e){return de(e)?e.slice(Ja.length):e}function Xa(e){let t=(e??"").replace(/\s+/g," ").trim();return t?Ja+t:""}var Ja,Za=N(()=>{"use strict";Ja="title:"});function i(e,t,n,r,a,o){t||(t={});var s,c,d=t;if("ref"in d)for(c in d={},t)c=="ref"?s=t[c]:d[c]=t[c];var u={type:e,props:d,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--au,__i:-1,__u:0,__source:a,__self:o};if(typeof e=="function"&&(s=e.defaultProps))for(c in s)d[c]===void 0&&(d[c]=s[c]);return $.vnode&&$.vnode(u),u}var au,Zg,_n=N(()=>{mn();mn();au=0,Zg=Array.isArray});function Il(e){let t=(r,a)=>{if(Array.isArray(r))return Array.isArray(a)?a:r;if(r&&typeof r=="object"){let o=a&&typeof a=="object"&&!Array.isArray(a)?a:{};return Object.fromEntries(Object.entries(r).map(([s,c])=>[s,t(c,o[s])]))}return a===void 0?r:a},n=t(te,e);return n.filter.pagesByType=Object.fromEntries(Ht.flatMap(({key:r})=>{let a=e.filter.pagesByType[r];return a?[[r,{min:a.min,max:a.max}]]:[]})),n}function lu(e){return e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Y({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function su(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Rl(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function ze(e){let[t,n]=j(String(e.value)),r=bn(!1),a=bn(!1),o=bn(!1);pn(()=>{r.current||n(String(e.value))},[e.value]);let s=c=>{let d=c.trim(),u=d===""?NaN:Number(d);if(!Number.isFinite(u)){n(String(e.value));return}let f=su(u,e.min,e.max);n(String(f)),f!==e.value&&e.onChange(f)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let d=c.target;if(c.isComposing)return;let u=Rl(d.value);/^-?\d*$/.test(u)?(u!==d.value&&(d.value=u),a.current=!0,n(u)):d.value=t},onCompositionEnd:c=>{let d=c.target,u=Rl(d.value).replace(/\D/g,"");d.value=u,a.current=!0,n(u)},onBlur:c=>{r.current=!1;let d=c.target,u=a.current;if(a.current=!1,o.current){o.current=!1,n(String(e.value));return}if(!u){n(String(e.value));return}s(d.value)},onKeyDown:c=>{let d=c.target;c.key==="Enter"?d.blur():c.key==="Escape"&&(o.current=!0,d.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Dl(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function $l(e){let[t,n]=j("filter"),[r,a]=j(""),[o,s]=j(!1),c=bn(null),[d,u]=j(""),[f,b]=j(!1),[h,m]=j(""),[w,_]=j("\u8BFB\u53D6\u4E2D\u2026"),[M,k]=j([]),[E,I]=j(null),[W,ee]=j(""),[V,be]=j(""),[Le,O]=j(!1),[G,ae]=j(""),[Ve,ln]=j("\u8BFB\u53D6\u4E2D\u2026"),kd=l=>l?`${l.count} \u6761 \xB7 ${new Date(l.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",_d=l=>l&&l.count?`${l.count} \u6761\u57DF\u540D \xB7 ${new Date(l.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";pn(()=>{(async()=>{try{let l=await chrome.storage.local.get(ue);_(kd(l[ue]))}catch{_("\u8BFB\u53D6\u5931\u8D25")}})()},[]),pn(()=>{(async()=>{try{let l=await chrome.storage.local.get(Ka);ln(_d(l[Ka]))}catch{ln("\u8BFB\u53D6\u5931\u8D25")}})()},[]);let wa=e.gallery?.galleryid;pn(()=>{let l=wa?br+wa:null,g=!0,p=!1,x=!1;I(null);let A=(D,F)=>{if(F==="local"){if(D[qe]){p=!0;let De=D[qe].newValue;k(Array.isArray(De)?De:[])}l&&D[l]&&(x=!0,I(D[l].newValue??null))}};return chrome.storage.onChanged.addListener(A),chrome.storage.local.get(l?[qe,l]:[qe]).then(D=>{if(!g)return;let F=D[qe];p||k(Array.isArray(F)?F:[]),!x&&l&&I(D[l]??null)}).catch(()=>{}),()=>{g=!1,chrome.storage.onChanged.removeListener(A)}},[wa]);async function Ed(){if(e.gallery){be("");try{let l=await chrome.runtime.sendMessage({type:`${ce}:retry-failed`,workerId:e.downloadWorkerId,galleryid:e.gallery.galleryid});be(l?.ok?"\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002":l?.error??"\u4E0B\u8F7D\u5668\u672A\u54CD\u5E94\u3002")}catch(l){be(`\u91CD\u8BD5\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}}async function Td(){ee("");try{let l=[Ua,qe];e.gallery&&l.push(`${br}${e.gallery.galleryid}`),await chrome.runtime.sendMessage({type:`${ce}:download-debug-flush`,workerId:e.downloadWorkerId}).catch(()=>{});let g=await chrome.storage.local.get(l),p={exportedAt:new Date().toISOString(),note:"\u4E0D\u5305\u542B\u56FE\u7247\u5185\u5BB9\u548C\u539F\u59CB\u56FE\u7247 URL\uFF1B\u7528\u4E8E\u6392\u67E5\u957F\u4EFB\u52A1\u8FDB\u5EA6\u3001\u91CD\u8BD5\u548C\u5E76\u53D1\u53D8\u5316\u3002",currentProgress:e.progress,debug:g[Ua]??null,currentJob:e.gallery?g[`${br}${e.gallery.galleryid}`]??null:null,recentHistory:g[qe]??[]},x=new Blob([JSON.stringify(p,null,2)],{type:"application/json"}),A=URL.createObjectURL(x),D=document.createElement("a");D.href=A,D.download=`hitomi-download-debug-${Date.now()}.json`,D.click(),window.setTimeout(()=>URL.revokeObjectURL(A),1e3),ee("\u5DF2\u5BFC\u51FA\u8BCA\u65AD JSON\u3002")}catch(l){ee(`\u5BFC\u51FA\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}async function Ld(){b(!0),m("");try{let l=await chrome.runtime.sendMessage({type:`${ce}:dict-update`});l?.ok?(m(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u8BCD\u6761`),_(`${l.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{b(!1)}}async function Sd(){try{await chrome.storage.local.set({[qe]:[]}),k([])}catch{}}async function Cd(){O(!0),ae("");try{let l=await chrome.runtime.sendMessage({type:`${ce}:subs-update`});l?.ok?(ae(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u62E6\u622A\u57DF\u540D`),ln(`${l.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):ae(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){ae(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{O(!1)}}function Md(){let l={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:Il(e.settings)},g=new Blob([JSON.stringify(l,null,2)],{type:"application/json"}),p=URL.createObjectURL(g),x=document.createElement("a");x.href=p,x.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,x.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),u("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Ad(l){let g=l.target,p=g.files?.[0];if(g.value="",!!p)try{let x=JSON.parse(await p.text());if(!x||typeof x!="object"||Array.isArray(x))throw new Error("\u914D\u7F6E\u5FC5\u987B\u662F\u5BF9\u8C61");let A=x;if(Object.hasOwn(A,"app")&&A.app!=="hitomi-enhancer")throw new Error("\u4E0D\u662F\u672C\u6269\u5C55\u7684\u914D\u7F6E");let D=Object.hasOwn(A,"app")||Object.hasOwn(A,"settings")?A.settings:x;if(!D||typeof D!="object"||Array.isArray(D))throw new Error("\u7F3A\u5C11\u8BBE\u7F6E\u5185\u5BB9");let F=D,De=["filter","highlight","enhance","download","translate","adblock","reader","ui","toolbar","bridge"],$e=[...De,"enabled","preferFormat","concurrency"].filter(ve=>Object.hasOwn(F,ve));if(!$e.length||Object.hasOwn(F,"enabled")&&typeof F.enabled!="boolean")throw new Error("\u6CA1\u6709\u6709\u6548\u8BBE\u7F6E");if(De.some(ve=>Object.hasOwn(F,ve)&&(!F[ve]||typeof F[ve]!="object"||Array.isArray(F[ve]))))throw new Error("\u8BBE\u7F6E\u683C\u5F0F\u65E0\u6548");let rr=Object.fromEntries($e.map(ve=>[ve,F[ve]])),Aa=Il(xn(rr));e.onReplace(Aa),u("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{u("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u65E0\u6709\u6548\u8BBE\u7F6E\uFF0C\u5F53\u524D\u914D\u7F6E\u672A\u66F4\u6539\u3002")}}let v=e.settings,{stats:Zn,gallery:Re,progress:C}=e,Ni=C&&C.total>0?Math.round(Math.min(C.total,C.settled??C.done+C.failed)/C.total*100):0,Oi=C?.startedAt?Math.max(1,(Date.now()-C.startedAt)/1e3):0,Pd=C&&Oi?(C.bytesFetched??0)/Oi/(1024*1024):0,Mt=(l,g)=>e.onPatch(p=>({...p,filter:{...p.filter,[l]:g}})),qi=(l,g)=>{e.onPatch(p=>{let x={...p.filter.pagesByType??{}};return g.min<=0&&g.max<=0?delete x[l]:x[l]=g,{...p,filter:{...p.filter,pagesByType:x}}})},ct=(l,g)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[l]:g}})),Je=(l,g)=>e.onPatch(p=>({...p,reader:{...p.reader,[l]:g}})),zi=(l,g)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[l]:g}})),xa=(l,g)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[l]:g}})),ji=(l,g)=>l.includes(g)?l.filter(p=>p!==g):[...l,g],Hd=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(g=>({ok:!1,error:String(g)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[dt,sn]=j(null),[Fi,Qn]=j(""),[er,Id]=j(!1),[Rd,ka]=j(!1),[_a,cn]=j(null),[Bi,Ea]=j(null),[Gi,Xe]=j(null);Sl(()=>{cn(null),sn(null),Qn(""),Xe(null),we?.from==="page"&&(we=null)},[e.pageContextRevision]);let tr=e.pageTags,Ui=l=>de(l)?vr(l):e.labelTag(l),dn=l=>de(l)?"":e.tagPath(l),Ki=l=>{let g=new Map;for(let p of l){let x=de(p)?"title":e.kindOf(p)||"tag",A=g.get(x);A?A.push(p):g.set(x,[p])}return[...g.entries()].sort((p,x)=>At(p[0])-At(x[0])||x[1].length-p[1].length).map(([p,x])=>({kind:p,slugs:x}))},[Ta,Wi]=j({}),Dd=new Set([...v.highlight.favorite,...v.highlight.disliked,...v.highlight.blocked]),un=tr.filter(l=>!Dd.has(l.slug)),Yi=["tag","title","artist","series","character","type","language","group","circle"],La={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},At=l=>{let g=Yi.indexOf(l);return g<0?Yi.length:g},Sa=[...un].sort((l,g)=>At(l.kind)-At(g.kind)||g.count-l.count||l.slug.localeCompare(g.slug)).reduce((l,g)=>{let p=l[l.length-1];return p&&p.kind===g.kind?p.tags.push(g):l.push({kind:g.kind,tags:[g]}),l},[]),Vi=Sa.map(l=>({...l,tags:l.kind==="tag"?l.tags:l.tags.filter(g=>g.currentCredit)})).filter(l=>l.tags.length>0),$d=Sa.some(l=>l.kind!=="tag"&&l.tags.some(g=>!g.currentCredit)),Ji=l=>!we&&!!l.dataTransfer&&[...l.dataTransfer.types].some(g=>g==="text/uri-list"||g==="application/x-he-title"||g==="text/plain"),Nd=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,Xi=l=>{let g=l.dataTransfer;if(!g)return null;let p=g.getData("application/x-he-title");if(p)return p.trim()||null;for(let D of["text/plain","text/uri-list"]){let F=g.getData(D);if(F&&de(F.trim()))return F.trim()}let x=g.getData("text/uri-list")||g.getData("text/plain");if(!x)return null;let A=Nd.exec(x.trim());if(!A)return null;try{return decodeURIComponent(A[1])}catch{return A[1]}},nr=(l,g,p)=>{e.onPatch(x=>{let A={...x.highlight};for(let D of["favorite","disliked","blocked"]){let F=A[D].filter(De=>De!==g);A[D]=D===l&&p?[...F,g]:F}return{...x,highlight:A}})},Zi=(l,g)=>nr(l,g,!1),Qi=(l,g)=>{let p=g||we?.slug||null;if(we=null,Xe(null),!!p){if(l==="page"){e.onPatch(x=>{let A={...x.highlight};for(let D of["favorite","disliked","blocked"])A[D]=A[D].filter(F=>F!==p);return{...x,highlight:A}});return}nr(l,p,!0)}},hn=v.highlight.picking,el=un.filter(l=>{let g=Fi.trim().toLowerCase();return g?l.slug.toLowerCase().includes(g)||l.label.toLowerCase().includes(g):!0}),Od=[...el].sort((l,g)=>At(l.kind)-At(g.kind)||l.slug.localeCompare(g.slug)).reduce((l,g)=>{let p=l[l.length-1];return p&&p.kind===g.kind?p.tags.push(g):l.push({kind:g.kind,tags:[g]}),l},[]),[qd,zd]=j({}),jd=dt?Qa.find(l=>l.key===dt).title:"",tl=l=>xa("picking",hn===l?"off":l),Fd=l=>{v.highlight[l].length!==0&&(xa(l,[]),Ea(null))},Ca=r.trim().toLowerCase(),Ma=Pl.filter(l=>!Ca||l.label.toLowerCase().includes(Ca)||l.key.includes(Ca)),Bd=o||r?Ma:Ma.slice(0,8);return i("div",{class:`${e.mode==="embedded"?"panel embedded":"panel drawer"}${v.ui.showHints?"":" no-hints"}`,style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:v.enabled?"master on":"master off",onClick:()=>e.onPatch(l=>({...l,enabled:!l.enabled})),title:"\u5DE5\u5177\u680F\u9762\u677F\uFF08\u70B9\u6269\u5C55\u56FE\u6807\uFF09\u91CC\u4E5F\u6709\u540C\u4E00\u4E2A\u603B\u5F00\u5173",children:v.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:ou.map(l=>i("button",{class:t===l.id?"tab on":"tab",onClick:()=>n(l.id),children:l.label},l.id))}),e.siteNav.length>0?i("div",{class:"sitenav",children:[i("div",{class:"sec",children:["\u7AD9\u5185\u5BFC\u822A",i("em",{children:"\u9876\u680F\u5DF2\u6536\u8FDB\u8FD9\u91CC"})]}),i("div",{class:"sitenav-links",children:e.siteNav.map(l=>l.href?i("a",{class:"sitenav-link",href:l.href,title:l.href,children:l.label},l.label):i("span",{class:"sitenav-link static",title:"\u7AD9\u70B9\u7528\u4E0B\u62C9\u83DC\u5355\u5C55\u793A\uFF0C\u8BF7\u5728\u5BBD\u5C4F\u4E0B\u4F7F\u7528",children:l.label},l.label))})]}):null,t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(Y,{checked:v.filter.enabled,onChange:l=>Mt("enabled",l)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Zn.visible," / ",Zn.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Dl,{options:Ht.map(l=>({key:l.key,label:l.label,title:`${l.key} \xB7 ${l.en}`})),selected:v.filter.types,counts:Zn.types,onToggle:l=>Mt("types",ji(v.filter.types,l))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:l=>a(l.target.value)}),i(Dl,{options:Bd.map(l=>({key:l.key,label:l.label,title:l.key})),selected:v.filter.languages,counts:Zn.languages,onToggle:l=>Mt("languages",ji(v.filter.languages,l))}),!o&&!r?i("button",{class:"more",onClick:()=>s(!0),children:["\u5C55\u5F00\u5168\u90E8 ",Ma.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(ze,{value:v.filter.minPages,min:0,max:9999,onChange:l=>Mt("minPages",l)}),i("span",{class:"dash",children:"\u2014"}),i(ze,{value:v.filter.maxPages,min:0,max:9999,onChange:l=>Mt("maxPages",l)})]}),i("div",{class:"sec",children:["\u6309\u7C7B\u578B\u8986\u76D6",i("em",{children:"\u7559\u7A7A\u6CBF\u7528\u4E0A\u9762"})]}),Ht.map(l=>{let g=v.filter.pagesByType?.[l.key];return i("div",{class:"row pages-by-type",children:[i("span",{class:"lbl",children:l.label}),i(ze,{value:g?.min??0,min:0,max:9999,onChange:p=>qi(l.key,{min:p,max:g?.max??0})}),i("span",{class:"dash",children:"\u2014"}),i(ze,{value:g?.max??0,min:0,max:9999,onChange:p=>qi(l.key,{min:g?.min??0,max:p})})]},l.key)}),i("div",{class:"hint hint-desc",children:"\u4F8B\uFF1A\u540C\u4EBA\u5FD7 0\u201410\u3001\u753B\u5E08CG 0\u2014100\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(Y,{checked:v.filter.autoNext,onChange:l=>Mt("autoNext",l)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:Gi==="page"?"tagzone drop":"tagzone",onDragOver:l=>{!we&&!Ji(l)||(l.preventDefault(),Xe("page"))},onDragLeave:()=>Xe(l=>l==="page"?null:l),onDrop:l=>{l.preventDefault(),Qi("page",Xi(l))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:un.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),un.length===0?i("div",{class:"hint",children:tr.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${tr.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(se,{children:[(er?Sa:Vi).map(l=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:La[l.kind]??l.kind}),i("div",{class:"chips",children:(er?l.tags:l.tags.slice(0,40)).map(g=>i("button",{class:"chip page",title:`${g.slug}${g.kind?` \xB7 ${g.kind}`:""}${g.count>1?` \xB7 \u51FA\u73B0 ${g.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{we={from:"page",slug:g.slug}},onDragEnd:()=>{we=null,Xe(null)},onClick:()=>cn({slug:g.slug,label:g.label,kind:g.kind}),children:[g.label,g.count>1?i("em",{children:g.count}):null]},`${g.kind}:${g.slug}`))})]},l.kind)),er||$d||Vi.some(l=>l.tags.length>40)?i("button",{class:"more",onClick:()=>Id(l=>!l),children:er?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${un.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),Qa.map(l=>{let g=v.highlight[l.key];return i("div",{class:Gi===l.key?`tagzone drop ${l.cls}`:"tagzone",onDragOver:p=>{!we&&!Ji(p)||(p.preventDefault(),Xe(l.key))},onDragLeave:()=>Xe(p=>p===l.key?null:p),onDrop:p=>{p.preventDefault(),Qi(l.key,Xi(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[l.title,i("em",{children:g.length})]}),i("span",{class:"row-actions",children:[i("button",{class:hn===l.key?"mini on":"mini",onClick:()=>tl(l.key),title:hn===l.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>sn(l.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:g.length===0,onClick:()=>Ea(Bi===l.key?null:l.key),children:"\u6E05\u7A7A"})]})]}),Bi===l.key?i(se,{children:[i("div",{class:"resetwarn",children:[i("b",{children:["\u786E\u8BA4\u6E05\u7A7A",l.title,"\uFF1F"]}),"\u5171 ",g.length," \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>Fd(l.key),children:"\u786E\u8BA4\u6E05\u7A7A"}),i("button",{class:"btn",onClick:()=>Ea(null),children:"\u53D6\u6D88"})]})]}):null,g.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(Ta[l.key]?Ki(g):Ki(g).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[La[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(x=>i("div",{class:`chip on ${l.cls}`,title:v.highlight.chipOpen?`${x} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${x} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{we={from:l.key,slug:x}},onDragEnd:()=>{we=null,Xe(null)},onClick:()=>{v.highlight.chipOpen||Zi(l.key,x)},onContextMenu:A=>{dn(x)&&(A.preventDefault(),A.stopPropagation(),window.open(dn(x),"_blank","noopener"))},onTouchStart:A=>{if(!dn(x))return;let D=A.touches[0];if(!D)return;let F=D.clientX,De=D.clientY,ut=A.currentTarget,$e=()=>{window.clearTimeout(Aa),ut.removeEventListener("touchmove",rr),ut.removeEventListener("touchend",$e),ut.removeEventListener("touchcancel",$e)},rr=ve=>{let Pa=ve.touches[0];(!Pa||Math.abs(Pa.clientX-F)>10||Math.abs(Pa.clientY-De)>10)&&$e()},Aa=window.setTimeout(()=>{$e(),window.open(dn(x),"_blank","noopener")},500);ut.addEventListener("touchmove",rr,{passive:!0}),ut.addEventListener("touchend",$e),ut.addEventListener("touchcancel",$e)},children:v.highlight.chipOpen?i(se,{children:[i("a",{class:"chip-main",href:dn(x)||void 0,target:"_blank",rel:"noopener",onClick:A=>A.stopPropagation(),children:Ui(x)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:A=>{A.stopPropagation(),Zi(l.key,x)},children:"\xD7"})]}):i(se,{children:[Ui(x),i("em",{children:"\xD7"})]})},x))})]},p.kind)),!Ta[l.key]&&g.some(p=>!de(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Wi(p=>({...p,[l.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",g.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,Ta[l.key]&&g.some(p=>!de(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Wi(p=>({...p,[l.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint hint-desc",children:[l.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},l.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(Y,{checked:v.highlight.chipOpen,onChange:l=>xa("chipOpen",l)})]}),i("div",{class:"hint hint-desc",children:[v.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"sec",children:["\u5916\u89C2",i("em",{children:["\u5F53\u524D\uFF1A",Ba(v.ui.theme)?"\u591C\u95F4":"\u6D45\u8272"]})]}),i("div",{class:"seg",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F",children:[["light","\u6D45\u8272"],["dark","\u591C\u95F4"],["auto","\u5B9A\u65F6"]].map(([l,g])=>i("button",{class:v.ui.theme.mode===l?"on":"","aria-pressed":v.ui.theme.mode===l,onClick:()=>e.onPatch(p=>({...p,ui:{...p.ui,theme:{...p.ui.theme,mode:l}}})),children:g},l))}),v.ui.theme.mode==="auto"?i(se,{children:[i("div",{class:"row between",children:[i("label",{class:"lbl",for:"he-night-start",children:"\u591C\u95F4\u5F00\u59CB"}),i("input",{id:"he-night-start",class:"time-field",type:"time",step:"60",value:v.ui.theme.start,onChange:l=>{let g=l.currentTarget;if(!vn(g.value)){g.value=v.ui.theme.start;return}let p=g.value;e.onPatch(x=>({...x,ui:{...x.ui,theme:{...x.ui.theme,start:p}}}))}})]}),i("div",{class:"row between",children:[i("label",{class:"lbl",for:"he-night-end",children:"\u591C\u95F4\u7ED3\u675F"}),i("input",{id:"he-night-end",class:"time-field",type:"time",step:"60",value:v.ui.theme.end,onChange:l=>{let g=l.currentTarget;if(!vn(g.value)){g.value=v.ui.theme.end;return}let p=g.value;e.onPatch(x=>({...x,ui:{...x.ui,theme:{...x.ui.theme,end:p}}}))}})]}),i("div",{class:"hint",children:"\u6309\u672C\u673A\u65F6\u95F4\u81EA\u52A8\u5207\u6362\uFF0C\u652F\u6301\u8DE8\u5348\u591C\uFF1B\u5F00\u59CB\u4E0E\u7ED3\u675F\u76F8\u540C\u65F6\u4FDD\u6301\u6D45\u8272\u3002"})]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(Y,{checked:v.enhance.expandTags,onChange:l=>ct("expandTags",l)})]}),i("div",{class:"hint hint-desc",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(Y,{checked:v.enhance.showPages,onChange:l=>ct("showPages",l)})]}),i("div",{class:"hint hint-desc",children:"\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u8BF7\u6C42\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u4EE5\u5F39\u7A97\u6253\u5F00"}),i(Y,{checked:v.enhance.openGalleryInNewTab,onChange:l=>ct("openGalleryInNewTab",l)})]}),i("div",{class:"hint hint-desc",children:"\u5C01\u9762\u4E0E\u6807\u9898\u90FD\u53EF\u6253\u5F00\u8BE6\u60C5\u5F39\u7A97\uFF1B\u5F39\u7A97\u5DE6\u4E0A\u89D2\u53EF\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\uFF0C\u76F8\u5173\u753B\u5ECA\u5728\u65B0\u7A97\u53E3\u6253\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(Y,{checked:v.enhance.pageJump,onChange:l=>ct("pageJump",l)})]}),i("div",{class:"hint hint-desc",children:"\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(Y,{checked:v.enhance.seamless,onChange:l=>ct("seamless",l)})]}),i("div",{class:"hint hint-desc",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(ze,{value:v.enhance.seamlessPages,min:1,max:50,onChange:l=>ct("seamlessPages",l)})]}),i("div",{class:"hint hint-desc",children:"\u6EDA\u5230\u5E95\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C N \u9875\uFF08\u542B\u5F53\u524D\u9875\uFF09\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(Y,{checked:v.enhance.readerOverlay,onChange:l=>ct("readerOverlay",l)})]}),i("div",{class:"hint hint-desc",children:"\u7528\u6269\u5C55\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u9605\u8BFB\u9875\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(Y,{checked:v.adblock.enabled,onChange:l=>zi("enabled",l)})]}),i("div",{class:"hint hint-desc",children:"\u62E6\u6389\u7B2C\u4E09\u65B9\u811A\u672C\u4E0E\u5E7F\u544A\u4F4D\uFF0C\u7AD9\u5185\u8D44\u6E90\u4E0D\u53D7\u5F71\u54CD\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(Y,{checked:v.adblock.useSubscriptions,onChange:l=>zi("useSubscriptions",l)})]}),i("div",{class:"hint hint-desc",children:"\u590D\u7528 EasyList / AdGuard \u7B49\u8BA2\u9605\u7684\u57DF\u540D\u89C4\u5219\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:Ve})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:Le,onClick:Cd,children:Le?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),G?i("div",{class:"hint",children:G}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:v.reader.mode==="paged"?"on":"",onClick:()=>Je("mode","paged"),children:"\u5206\u9875"}),i("button",{class:v.reader.mode==="scroll"?"on":"",onClick:()=>Je("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:v.reader.fit==="page"?"on":"",onClick:()=>Je("fit","page"),children:"\u6574\u9875"}),i("button",{class:v.reader.fit==="width"?"on":"",onClick:()=>Je("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:v.reader.fit==="height"?"on":"",onClick:()=>Je("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:v.reader.fit==="original"?"on":"",onClick:()=>Je("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint hint-desc",children:"\u6574\u9875 = \u4E00\u5C4F\u4E00\u9875\uFF1B\u5BBD\u5EA6 = \u6309\u680F\u5BBD\u94FA\u6EE1\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(ze,{value:v.reader.preload,min:1,max:50,onChange:l=>Je("preload",l),suffix:"\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u524D\u540E\u5404\u9884\u52A0\u8F7D N \u9875\uFF0C\u8D8A\u5927\u8D8A\u6D41\u7545\u4E5F\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(Y,{checked:v.reader.shortcuts,onChange:l=>Je("shortcuts",l)})]}),i("div",{class:"hint hint-desc",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(Y,{checked:v.translate.ui,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,ui:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u5185\u7F6E\u5B57\u5178\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(Y,{checked:v.translate.tags,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,tags:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u7F13\u5B58\uFF0C\u60AC\u505C\u770B\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(Y,{checked:v.translate.titles,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,titles:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u663E\u793A\u5728\u539F\u6807\u9898\u4E0B\u65B9\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:v.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:v.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:v.translate.target==="en"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:v.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:v.translate.provider==="index"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"index"}})),children:"Index"}),i("button",{class:v.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:v.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8 = Index \u2192 Bing \u2192 Google\uFF1BIndex \u514D Key\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(Y,{checked:v.translate.offlineDict,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u547D\u4E2D\u8BCD\u5E93\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u672A\u547D\u4E2D\u624D\u8D70\u673A\u7FFB\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:w})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:f,onClick:Ld,children:f?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),h?i("div",{class:"hint",children:h}):null,i("div",{class:"sec",children:["\u6F2B\u753B\u7FFB\u8BD1",i("em",{children:"vivo"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7FFB\u8BD1\u6F2B\u753B\u5185\u6587\u5B57"}),i(Y,{checked:v.translate.image,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,image:l}}))})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4E0A\u4F20\u957F\u8FB9\u4E0A\u9650"}),i("span",{class:"meta",children:[v.translate.imageMaxEdge,"px"]})]}),i("div",{class:"row",children:i("input",{type:"range",min:"512",max:"2048",step:"64",value:v.translate.imageMaxEdge,onInput:l=>e.onPatch(g=>({...g,translate:{...g.translate,imageMaxEdge:Number(l.target.value)}}))})}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u53D6\u9875\u6570"}),i("span",{class:"meta",children:v.translate.imagePrefetch===0?"\u53EA\u7FFB\u5F53\u524D\u9875":`\u524D\u540E\u5404 ${v.translate.imagePrefetch} \u9875`})]}),i("div",{class:"row",children:i("input",{type:"range",min:"0",max:"20",step:"1",value:v.translate.imagePrefetch,onInput:l=>e.onPatch(g=>({...g,translate:{...g.translate,imagePrefetch:Number(l.target.value)}}))})}),i("div",{class:"hint",children:"\u6E90\u8BED\u8A00\u6309\u4F5C\u54C1\u7684\u300C\u8BED\u8A00\u300D\u6807\u7B7E\u81EA\u52A8\u51B3\u5B9A\uFF1A\u4E2D\u6587\u6216\u65E0\u6587\u5B57\u4F5C\u54C1\u76F4\u63A5\u8DF3\u8FC7\uFF08\u4E0D\u4E0A\u4F20\uFF09\uFF0C\u6CA1\u6709\u6807\u6CE8\u8BED\u8A00\u65F6\u4EA4\u7ED9 vivo \u81EA\u52A8\u8BC6\u522B\uFF0C\u6807\u7B7E\u8BED\u8A00 vivo \u4E0D\u652F\u6301\u65F6\u4E5F\u8DF3\u8FC7\u3002\u76EE\u6807\u8BED\u8A00\u6CBF\u7528\u4E0A\u9762\u7684\u300C\u8BD1\u6587\u8BED\u8A00\u300D\u3002"})]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:Re?`\u7AD9\u70B9\u6807\u6CE8 ${Re.fileCount} \u9875`:e.isDetail?"\u8BE6\u60C5\u52A0\u8F7D\u4E2D\u6216\u4E0D\u53EF\u7528":"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:v.download.format==="webp"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"webp"}})),children:"webp"}),i("button",{class:v.download.format==="avif"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(Y,{checked:v.download.archive==="zip",onChange:l=>e.onPatch(g=>({...g,download:{...g.download,archive:l?"zip":"none"}}))})]}),i("div",{class:"hint hint-desc",children:["\u6253\u5305\u6210 ",i("code",{children:"[\u4F5C\u8005]\u6807\u9898[\u8BED\u8A00][\u9875\u6570].zip"}),"\uFF1B\u591A\u4EBA\u7528 ",i("code",{children:"[\u7B2C\u4E00\u4F5C\u8005+]"}),"\uFF0C\u6CA1\u6709\u753B\u5E08\u65F6\u6309\u793E\u56E2\u540D\u53D6\u9996\u4F4D\uFF0C\u7F3A\u5931\u9879\u7528 ",i("code",{children:"NA"}),"\u3002"]}),i("div",{class:"hint hint-desc",children:["\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u6F2B\u753B\u6807\u9898> [<\u4F5C\u54C1ID>]/"}),"\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(ze,{value:v.download.concurrency,min:1,max:512,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,concurrency:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u76F4\u63A5\u6309\u8BBE\u5B9A\u5E76\u53D1\u542F\u52A8\uFF1B\u9047 503/\u7F51\u7EDC\u8D85\u65F6\u4F1A\u964D\u5E76\u53D1\u3001\u9519\u5CF0\u91CD\u8BD5\uFF0C\u6062\u590D\u540E\u9010\u6B65\u52A0\u56DE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(ze,{value:v.download.volumeMB,min:0,max:4096,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:l}}))})]}),i("div",{class:"hint hint-desc",children:["0 = \u4E0D\u5206\u5377\uFF1B\u6309\u4F53\u79EF\u5207 ",i("code",{children:".part1.zip"}),"\u2026"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:C?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!Re||Re.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),C&&Re&&C.galleryid===Re.galleryid&&C.total!==Re.fileCount?i("div",{class:"hint",children:["\u672C\u6B21\u5165\u961F ",C.total," \u9875\uFF08\u4EC5\u8BA1\u6709\u6548\u3001\u53BB\u91CD\u540E\u7684\u56FE\u7247\u94FE\u63A5\uFF09\u3002"]}):null,C?.active&&Re&&C.galleryid&&C.galleryid!==Re.galleryid?i("div",{class:"hint",children:["\u4EE5\u4E0B\u8FDB\u5EA6\u5C5E\u4E8E\u53E6\u4E00\u90E8\u6B63\u5728\u4E0B\u8F7D\u7684\u4F5C\u54C1\uFF08ID\uFF1A",C.galleryid,"\uFF09\u3002"]}):null,C&&(C.active||C.done+C.failed>0)?i(se,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${Ni}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[C.phase==="awaiting-save"?"\u7B49\u5F85\u6D4F\u89C8\u5668\u4FDD\u5B58 ZIP\u2026":C.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":C.archiveSaveFailed?"ZIP \u672A\u4FDD\u5B58":`\u5B8C\u6210 ${C.done} \xB7 \u5931\u8D25 ${C.failed} \xB7 \u5171 ${C.total}`,C.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[Ni,"%"]})]}),i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",C.effectiveConcurrency??0," \xB7 \u5DF2\u6536 ",lu(C.bytesFetched??0)," \xB7 \u5E73\u5747 ",Pd.toFixed(2)," MB/s \xB7 \u8BF7\u6C42 ",C.attemptsTotal??0," \u6B21"]}),C.phase==="awaiting-save"?i("div",{class:"hint",children:"\u8BF7\u5728\u6D4F\u89C8\u5668\u4E0B\u8F7D\u9762\u677F\u786E\u8BA4\u4FDD\u5B58\uFF0C\u6216\u5728\u6B64\u53D6\u6D88\u3002"}):null,C.lastError?i("div",{class:"hint err",children:C.lastError}):null,i("div",{class:"row",style:{paddingTop:"4px"},children:i("button",{class:"btn",onClick:()=>void Td(),children:"\u5BFC\u51FA\u4E0B\u8F7D\u8BCA\u65AD\u65E5\u5FD7"})}),W?i("div",{class:"hint",children:W}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(Y,{checked:v.download.resume,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,resume:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u91CD\u8DD1\u65F6\u8DF3\u8FC7\u5DF2\u6210\u529F\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u9875\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(E?.failedNames?.length??0)>0&&!C?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Ed,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",E?.failedNames?.length,"\uFF09"]})}):null,V?i("div",{class:"hint",children:V}):null,M.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:M.map(l=>i("li",{children:[i("span",{class:"t",title:l.title,children:l.title}),i("span",{class:"m",children:[l.done,"/",l.total,l.failed>0?` \xB7 \u5931\u8D25 ${l.failed}`:""," \xB7 ",iu[l.status]]})]},`${l.galleryid}-${l.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(ze,{value:v.download.historyLimit,min:0,max:100,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:l}}))})]}),M.length>0?i("button",{class:"btn",onClick:Sd,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Md,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Ad}),i("div",{class:"hint hint-desc",children:"\u5BFC\u51FA\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void Hd(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:["\u754C\u9762",i("em",{children:"\u770B\u677F"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u663E\u793A\u529F\u80FD\u8BF4\u660E"}),i(Y,{checked:v.ui.showHints,onChange:l=>e.onPatch(g=>({...g,ui:{...g.ui,showHints:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u5173\u95ED\u540E\u53EA\u7559\u5F00\u5173\uFF1B\u9519\u8BEF\u4E0E\u8FDB\u5EA6\u4ECD\u663E\u793A\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),Rd?i(se,{children:[i("div",{class:"resetwarn",children:[i("b",{children:"\u786E\u8BA4\u6062\u590D\u9ED8\u8BA4\uFF1F"}),"\u8FD9\u4E00\u6B65\u4E0D\u53EF\u64A4\u9500\u3002",i("br",{}),i("b",{children:"\u9AD8\u4EAE / \u559C\u6B22 / \u5C4F\u853D\u7684\u6807\u7B7E\u6E05\u5355\u4F1A\u88AB\u6E05\u7A7A"}),"\uFF0C\u7B5B\u9009\u9879\u3001\u9605\u8BFB\u5668\u504F\u597D\u3001\u754C\u9762\u5F00\u5173\u4E5F\u4E00\u5E76\u56DE\u5230\u51FA\u5382\u503C\u3002 \u7FFB\u8BD1\u7F13\u5B58\u3001\u4E0B\u8F7D\u8BB0\u5F55\u3001\u4E91\u540C\u6B65\u51ED\u636E\u4E0D\u53D7\u5F71\u54CD\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>{ka(!1),e.onReplace(structuredClone(te))},children:"\u786E\u8BA4\u6062\u590D"}),i("button",{class:"btn",onClick:()=>ka(!1),children:"\u53D6\u6D88"})]})]}):i("button",{class:"btn danger",onClick:()=>ka(!0),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint hint-desc",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7FFB\u8BD1\u7F13\u5B58\u3002"}),d?i("div",{class:"hint",children:d}):null]}):null,_a?i("div",{class:"addmask",onClick:l=>{l.target===l.currentTarget&&cn(null)},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u628A\u300C",_a.label,"\u300D\u653E\u5230"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>cn(null),children:"\xD7"})]}),i("div",{class:"pickcats",children:Qa.map(l=>i("button",{class:`btn ${l.cls}`,onClick:()=>{nr(l.key,_a.slug,!0),cn(null)},children:[l.title,i("em",{children:l.note})]},l.key))}),i("div",{class:"hint hint-desc",children:"\u540C\u4E00\u4E2A\u6807\u7B7E\u53EA\u5B58\u4E00\u680F\uFF1B\u60F3\u6362\u680F\u5C31\u518D\u9009\u4E00\u6B21\u3002"})]})}):null,dt?i("div",{class:"addmask",onClick:l=>{l.target===l.currentTarget&&(sn(null),Qn(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",jd,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{sn(null),Qn("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:Fi,onInput:l=>Qn(l.target.value)}),tr.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):el.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"addchips",children:Od.map(l=>{let p=!!qd[l.kind]?l.tags:l.tags.slice(0,24);return i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:[La[l.kind]??l.kind,i("em",{children:l.tags.length})]}),i("div",{class:"chips",children:[p.map(x=>i("button",{class:"chip",title:x.slug,onClick:()=>nr(dt,x.slug,!0),children:x.label},`${x.kind}:${x.slug}`)),l.tags.length>p.length?i("button",{class:"more",onClick:()=>zd(x=>({...x,[l.kind]:!0})),children:["\u5C55\u5F00\u5176\u4F59 ",l.tags.length-p.length," \u4E2A"]}):null]})]},l.kind)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:hn===dt?"btn":"mini",onClick:()=>{tl(dt),sn(null)},children:hn===dt?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint hint-desc",children:"\u70B9\u4E00\u4E0B\u52A0\u5165\u3001\u518D\u70B9\u79FB\u9664\uFF1B\u540C\u4E00\u6807\u7B7E\u53EA\u5B58\u4E00\u680F\u3002"})]})}):null]})}var ou,iu,Qa,we,Nl=N(()=>{"use strict";Ml();kn();wn();Za();Qe();Qe();_n();ou=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],iu={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},Qa=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],we=null});var ql,Ol=N(()=>{ql=`:host {
  all: initial;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* \u8DDF\u968F hitomi \u7AD9\u70B9\u98CE\u683C\uFF1AArial / #30425f \u4E3B\u8272 / #bbb \u8FB9\u6846 / \u5C0F\u5706\u89D2 */
.panel {
  display: flex;
  flex-direction: column;
  /* \u300C\uFF0B\u300D\u6D6E\u5C42\u7528 position:absolute \u76D6\u4F4F\u6574\u4E2A\u9762\u677F\uFF0C\u9700\u8981\u8FD9\u91CC\u5F53\u5B9A\u4F4D\u4E0A\u4E0B\u6587 */
  position: relative;
  background: #fff;
  color: #333;
  font: 13px/1.5 var(--he-font, Arial, Helvetica, "Microsoft YaHei", sans-serif);
  overflow: hidden;
  height: 100%;
}

.panel.embedded {
  border-left: 1px solid #bbb;
  box-shadow: 0 0 10px #ddd;
}

.panel.drawer {
  position: fixed;
  width: 360px;
  max-height: 76vh;
  border: 1px solid #bbb;
  border-radius: 3px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
}

.hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border-bottom: 1px solid #ddd;
  background: #f7f7f7;
  flex: none;
}

.hd h2 {
  font-size: 13px;
  font-weight: 700;
  color: #30425f;
  letter-spacing: 0.3px;
}

.hd-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* \u7AD9\u5185\u5BFC\u822A\u533A\uFF08\u9876\u680F\u5BFC\u822A\u5E76\u5165\u9762\u677F\uFF0Cui.navMerge\uFF09\u3002
   \u53EA\u5728\u6536\u62E2\u6001\u51FA\u73B0\uFF0C\u4F4D\u7F6E\u56FA\u5B9A\u5728\u9875\u7B7E\u4E0A\u65B9\uFF1A\u5B83\u662F\u300C\u5BFC\u822A\u300D\uFF0C\u7528\u6237\u627E tags/artists \u7684\u76F4\u89C9\u662F\u770B\u9762\u677F\u9876\u90E8\uFF0C\u800C\u4E0D\u662F\u7FFB\u5230\u67D0\u4E2A\u9875\u7B7E\u91CC\u3002 */
.sitenav {
  flex: none;
  padding: 0 12px 8px;
  border-bottom: 1px solid #ddd;
}

.sitenav .sec {
  margin: 8px 0 4px;
}

.sitenav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sitenav-link {
  padding: 3px 9px;
  border: 1px solid #cfd6e2;
  border-radius: 999px;
  background: #fff;
  color: #30425f;
  font-size: 11.5px;
  line-height: 1.5;
  text-decoration: none;
  white-space: nowrap;
}

.sitenav-link:hover {
  border-color: #53617b;
  background: #f7f8fa;
}

/* \u6CA1\u6709 href \u7684\u6761\u76EE\uFF08\u7AD9\u70B9\u7684\u8BED\u8A00\u4E0B\u62C9\uFF09\u53EA\u4F5C\u63D0\u793A\uFF0C\u4E0D\u505A\u6210\u53EF\u70B9\u7684\u6837\u5B50 */
.sitenav-link.static {
  border-style: dashed;
  color: #8a94a6;
  cursor: default;
}

.master {
  border: 1px solid #cfd6e2;
  background: #fff;
  color: #30425f;
  font-size: 11px;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
}

.master.on {
  border-color: #50d08a;
  background: #eafaf1;
  color: #1f7a4d;
}

.master.off {
  border-color: #e0b4b4;
  background: #fdf1f1;
  color: #a13a3a;
}

.x {
  width: 22px;
  height: 22px;
  border: 0;
  background: transparent;
  color: #696969;
  font-size: 16px;
  line-height: 1;
  border-radius: 2px;
  cursor: pointer;
}

.x:hover {
  background: #e8e8e8;
  color: #30425f;
}

.tabs {
  display: flex;
  gap: 1px;
  padding: 8px 8px 0;
  flex: none;
  background: #fff;
}

.tab {
  flex: 1;
  padding: 6px 0;
  border: 1px solid #ddd;
  border-bottom: 0;
  border-radius: 3px 3px 0 0;
  background: #f2f2f2;
  color: #696969;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
}

.tab:hover {
  background: #e8e8e8;
}

.tab.on {
  background: #30425f;
  border-color: #30425f;
  color: #fff;
  font-weight: 700;
}

.bd {
  padding: 10px 12px 16px;
  overflow: auto;
  flex: 1;
}

.row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 0;
}

.row.between {
  justify-content: space-between;
}

/* \u6309\u7C7B\u578B\u8986\u76D6\u9875\u6570\uFF1A\u7C7B\u578B\u540D\u5B9A\u5BBD\uFF0C\u4E24\u4E2A\u6570\u5B57\u6846\u9760\u53F3\u5BF9\u9F50\uFF0C\u516D\u884C\u770B\u8D77\u6765\u662F\u4E00\u5F20\u8868 */
.row.pages-by-type {
  padding: 3px 0;
}

.row.pages-by-type .lbl {
  flex: 1 1 auto;
  min-width: 0;
}

.lbl {
  font-size: 12px;
  color: #444;
}

.meta {
  font-size: 11px;
  color: #999;
}

.stat {
  margin: 2px 0 6px;
  padding: 5px 8px;
  border: 1px solid #e5e5e5;
  background: #f7f7f7;
  font-size: 12px;
  color: #333;
}

.sec {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 12px 0 6px;
  font-size: 12px;
  font-weight: 700;
  color: #30425f;
  border-bottom: 1px solid #eee;
  padding-bottom: 3px;
}

.sec em {
  font-style: normal;
  font-weight: 400;
  font-size: 11px;
  color: #999;
}

.sw {
  position: relative;
  width: 34px;
  height: 18px;
  flex: none;
}

.sw input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.sw i {
  display: block;
  width: 100%;
  height: 100%;
  background: #ccc;
  border-radius: 9px;
  transition: background 0.15s;
}

.sw i::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.15s;
}

.sw input:checked + i {
  background: #30425f;
}

.sw input:checked + i::after {
  transform: translateX(16px);
}

textarea {
  width: 100%;
  min-height: 52px;
  padding: 6px 8px;
  resize: vertical;
  border: 1px solid #bbb;
  border-radius: 2px;
  background: #fff;
  color: #333;
  font: 12px/1.5 ui-monospace, Consolas, monospace;
}

textarea:focus,
input:focus {
  outline: 1px solid #30425f;
  border-color: #30425f;
}

.search,
.num input {
  padding: 4px 7px;
  border: 1px solid #bbb;
  border-radius: 2px;
  background: #fff;
  color: #333;
  font-size: 12px;
  font-family: inherit;
}

.search {
  width: 100%;
  margin-bottom: 6px;
}

.num {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.num input {
  width: 64px;
}

.num em {
  font-style: normal;
  font-size: 11px;
  color: #999;
}

.dash {
  color: #999;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 8px;
  border: 1px solid #bbb;
  border-radius: 2px;
  background: #fff;
  color: #444;
  font-size: 11px;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
}

.chip:hover {
  border-color: #30425f;
  background: #f2f2f2;
}

.chip.on {
  border-color: #30425f;
  background: #30425f;
  color: #fff;
  font-weight: 700;
}

.chip em {
  font-style: normal;
  font-size: 10px;
  color: #999;
}

.chip.on em {
  color: #d6dde8;
}

/* \u4E09\u680F\u5185\u90E8\u7684\u5206\u7EC4\u5757\uFF1A\u4E0E\u300C\u9875\u9762\u6807\u7B7E\u680F\u300D\u7684 .taggroups \u89C6\u89C9\u4E00\u81F4 */
.chipgroup {
  width: 100%;
  margin-bottom: 6px;
}

.chipgroup > .taggroup-hd {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0 0 3px;
  color: #6b7a90;
  font-size: 11px;
  font-weight: 600;
}

.chipgroup > .taggroup-hd > em {
  font-style: normal;
  font-weight: 400;
  opacity: 0.7;
}

/* chip \u53CC\u70ED\u533A\uFF08highlight.chipOpen \u6253\u5F00\u65F6\u624D\u6709\u8FD9\u4E24\u5757\uFF09\uFF1A
   \u4E3B\u4F53\u662F <a>\uFF08\u6253\u5F00\u8BE5\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\uFF09\uFF0C\u5C3E\u90E8 \xD7 \u662F <button>\uFF08\u4ECE\u672C\u680F\u79FB\u9664\uFF09\u3002
   \u628A\u4E0D\u53EF\u64A4\u9500\u7684\u79FB\u9664\u6536\u8FDB\u5C0F\u76EE\u6807\uFF0C\u672C\u8EAB\u5C31\u662F\u9632\u8BEF\u89E6\u7684\u505A\u6CD5\u3002 */
.chip > .chip-main {
  color: inherit;
  text-decoration: none;
  font: inherit;
}

.chip > .chip-main:hover {
  text-decoration: underline;
}

.chip > .chip-x {
  margin: 0;
  padding: 0 0 0 4px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  line-height: 1;
  opacity: 0.7;
  cursor: pointer;
}

.chip > .chip-x:hover {
  opacity: 1;
  background: transparent;
}

.more {
  margin-top: 5px;
  border: 0;
  background: transparent;
  color: #30425f;
  font-size: 11px;
  font-family: inherit;
  text-decoration: underline;
  cursor: pointer;
  padding: 2px 0;
}

/* \u300C\u663E\u793A\u529F\u80FD\u8BF4\u660E\u300D\u5173\u95ED\u65F6\u53EA\u85CF\u9759\u6001\u8BF4\u660E\uFF0C\u52A8\u6001\u6587\u6848\uFF08\u9519\u8BEF/\u7A7A\u72B6\u6001/\u8FDB\u5EA6\uFF09\u4E0D\u5E26 .hint-desc\uFF0C\u7167\u5E38\u663E\u793A */
.no-hints .hint-desc{display:none}

.hint {
  margin-top: 5px;
  font-size: 11px;
  line-height: 1.5;
  color: #999;
}

.hint code {
  padding: 0 3px;
  border: 1px solid #e5e5e5;
  background: #f7f7f7;
  color: #444;
  font-size: 11px;
}

.hint.err {
  color: #a03030;
}

.btn {
  width: 100%;
  padding: 8px;
  border: 1px solid #30425f;
  border-radius: 2px;
  background: #30425f;
  color: #fff;
  font-size: 13px;
  font-family: inherit;
  font-weight: 700;
  cursor: pointer;
}

.btn:hover {
  background: #3c5070;
}

.btn:disabled {
  background: #b6c0cf;
  border-color: #b6c0cf;
  cursor: default;
}

.btn.danger {
  background: #a03030;
  border-color: #a03030;
}

/* \u6062\u590D\u9ED8\u8BA4\u7684\u4E8C\u6B21\u786E\u8BA4\u3002\u4E3A\u4EC0\u4E48\u8981\u505A\u6210\u300C\u5148\u51FA\u7EA2\u6846\u518D\u70B9\u786E\u8BA4\u300D\u800C\u4E0D\u662F window.confirm()\uFF1A
   \u9762\u677F\u8DD1\u5728\u9875\u9762\u7684 Shadow DOM \u91CC\uFF0Cconfirm() \u4F1A\u963B\u585E\u6574\u4E2A\u6807\u7B7E\u9875\uFF08\u8FDE\u540C\u9875\u9762\u6EDA\u52A8\uFF09\uFF0C
   \u800C\u4E14 Chrome \u7684 confirm \u6837\u5F0F\u4E0E\u9762\u677F\u5B8C\u5168\u4E24\u5957\uFF1B\u5C31\u5730\u5C55\u5F00\u65E2\u4E0D\u52A8\u7126\u70B9\u4E5F\u4E0D\u5F39\u7A97\u3002 */
.resetwarn {
  margin: 4px 0 6px;
  padding: 8px 10px;
  border: 1px solid #e3b4b4;
  border-radius: 3px;
  background: #fdf3f3;
  color: #8a2b2b;
  font-size: 12px;
  line-height: 1.65;
}

.resetwarn b {
  color: #a01818;
}

.confirm-actions {
  display: flex;
  gap: 8px;
  padding: 2px 0 4px;
}

.confirm-actions .btn {
  flex: 1 1 0;
}

/* \u884C\u5185\u5C0F\u6309\u94AE\uFF1A\u4E0D\u5360\u6EE1\u6574\u884C\uFF0C\u7528\u4E8E\u300C\u6E05\u7A7A\u300D\u8FD9\u7C7B\u6B21\u8981\u52A8\u4F5C */
.mini {
  flex: none;
  padding: 3px 9px;
  border: 1px solid #bbb;
  border-radius: 2px;
  background: #fff;
  color: #444;
  font-size: 11px;
  font-family: inherit;
  cursor: pointer;
}

.mini:hover:not(:disabled) {
  border-color: #30425f;
  background: #f2f2f2;
}

.mini:disabled {
  color: #b6c0cf;
  border-color: #e2e6ec;
  cursor: default;
}

.mini.danger {
  border-color: #d8b0b0;
  color: #a03030;
}

.mini.danger:hover:not(:disabled) {
  border-color: #a03030;
  background: #fdf1f1;
}

.seg {
  display: flex;
  gap: 0;
}

.seg button {
  padding: 4px 12px;
  border: 1px solid #bbb;
  background: #fff;
  color: #444;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
}

.seg button:first-child {
  border-radius: 2px 0 0 2px;
}

.seg button:last-child {
  border-radius: 0 2px 2px 0;
  border-left: 0;
}

/* \u4E09\u6BB5\u4EE5\u4E0A\u7684 seg\uFF1A\u4E2D\u95F4\u6309\u94AE\u53BB\u6389\u5DE6\u8FB9\u6846\uFF0C\u907F\u514D\u53CC\u7EBF */
.seg button + button {
  border-left: 0;
}

.seg button.on {
  border-color: #30425f;
  background: #30425f;
  color: #fff;
  font-weight: 700;
}

.bar {
  height: 6px;
  margin-top: 8px;
  background: #e8e8e8;
  border: 1px solid #ddd;
  overflow: hidden;
}

.bar > i {
  display: block;
  height: 100%;
  background: #30425f;
  transition: width 0.2s;
}

.hist {
  list-style: none;
  margin: 0 0 8px;
  padding: 0;
  border: 1px solid #e2e6ec;
  border-radius: 2px;
  max-height: 180px;
  overflow: auto;
}

.hist li {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  font-size: 12px;
  border-top: 1px solid #eef1f5;
}

.hist li:first-child {
  border-top: 0;
}

.hist .t {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #222;
}

.hist .m {
  flex: none;
  color: #7a8698;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 768px) {
  .panel.drawer {
    left: 8px !important;
    right: 8px;
    top: 48px !important;
    width: auto;
    max-height: calc(100vh - 60px);
  }
}

/* ---------- \u9AD8\u4EAE\u9875\uFF1A\u9875\u9762\u6807\u7B7E\u680F + \u4E09\u680F\u6807\u7B7E\uFF08v0.5.0\uFF09 ---------- */

/* \u6BCF\u4E00\u680F\u90FD\u662F\u4E00\u4E2A\u653E\u7F6E\u533A\uFF1A\u62D6\u62FD\u65F6\u6574\u5757\u9AD8\u4EAE\u8FB9\u6846\uFF0C\u7ED9\u62D6\u62FD\u4E00\u4E2A\u660E\u786E\u7684\u89C6\u89C9\u843D\u70B9 */
.tagzone {
  margin-bottom: 10px;
  padding: 6px 7px;
  border: 1px dashed #d8dee8;
  border-radius: 3px;
  background: #fcfcfd;
}

.tagzone.drop {
  border-color: #30425f;
  background: #eef1f6;
}

.tagzone .lbl em {
  font-style: normal;
  font-weight: 400;
  margin-left: 5px;
  padding: 0 5px;
  border-radius: 999px;
  background: #e8ebf1;
  color: #55627a;
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}

.row-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

/* \u9875\u9762\u6807\u7B7E\u680F\u6309\u7C7B\u522B\u5206\u7EC4\uFF1A\u7C7B\u522B\u4E4B\u95F4\u7559\u4E00\u70B9\u8DDD\u79BB\uFF0C\u5C0F\u6807\u9898\u7528\u7AD9\u70B9\u6B21\u8981\u6587\u5B57\u8272 */
.taggroups + .taggroups {
  margin-top: 6px;
}

.taggroup-hd {
  margin: 0 0 3px;
  color: #7a8698;
  font-size: 10px;
  letter-spacing: .02em;
}

/* \u300C\u62FE\u53D6\u300D\u5904\u4E8E\u5F00\u542F\u72B6\u6001 \u2014\u2014 \u548C\u5206\u6BB5\u63A7\u4EF6\u540C\u4E00\u79CD\u6309\u4E0B\u611F */
.mini.on {
  border-color: #30425f;
  background: #30425f;
  color: #fff;
}

/* \u9875\u9762\u6807\u7B7E\u680F\u7684 chip\uFF1A\u4E2D\u7A7A\u6837\u5F0F\uFF0C\u8868\u793A\u300C\u8FD8\u6CA1\u5F52\u7C7B\u300D */
.chip.page {
  border-style: dashed;
  color: #4a5563;
}

.chip.page:hover {
  border-style: solid;
}

/* \u5DF2\u4FDD\u5B58\u7684 chip\uFF1A\u5B9E\u5FC3 + \u914D\u8272\u533A\u5206\uFF0C\u672B\u5C3E \xD7 \u8868\u793A\u53EF\u79FB\u9664 */
.chip.on em {
  color: rgba(255, 255, 255, 0.75);
  margin-left: 2px;
}

.chip.on.fav {
  border-color: #3d6849;
  background: #4a7c59;
}

.chip.on.dis {
  border-color: #7a2f2f;
  background: #8f3a3a;
}

.chip.on.blk {
  border-color: #454c58;
  background: #5b6472;
  text-decoration: line-through;
}

.chip[draggable='true'] {
  cursor: grab;
}

.chip[draggable='true']:active {
  cursor: grabbing;
}

/* \u4E09\u680F\u5E95\u8272\u8DDF\u7740\u914D\u8272\u8D70\uFF0C\u626B\u4E00\u773C\u5C31\u80FD\u5206\u8FA8\u81EA\u5DF1\u5728\u54EA\u4E00\u680F */
.tagzone.drop.fav {
  border-color: #4a7c59;
  background: #f0f6f2;
}

.tagzone.drop.dis {
  border-color: #8f3a3a;
  background: #fbf1f1;
}

.tagzone.drop.blk {
  border-color: #5b6472;
  background: #f1f3f5;
}

/* ---------- \u300C\uFF0B\u300D\u6DFB\u52A0\u6807\u7B7E\u6D6E\u5C42 ---------- */

.addmask {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 24px 10px;
  background: rgba(32, 42, 58, 0.32);
  overflow: auto;
}

.addbox {
  width: 100%;
  max-width: 320px;
  padding: 10px;
  border: 1px solid #cfd6e2;
  border-radius: 3px;
  background: #fff;
  box-shadow: 0 6px 20px rgba(32, 42, 58, 0.25);
}

.addchips {
  max-height: 46vh;
  overflow: auto;
  padding-top: 2px;
}

/* \u300C\u9875\u9762\u6807\u7B7E\u300D\u70B9\u51FB\u540E\u7684\u5F52\u7C7B\u9009\u62E9\u5668\u3002\u4E09\u680F\u5404\u7528\u81EA\u5DF1\u7684\u914D\u8272\uFF08\u4E0E .chip.on.fav/dis/blk \u540C\u4E00\u5957\u8272\uFF09\uFF0C
   \u8BA9\u300C\u9009\u54EA\u4E00\u680F\u300D\u548C\u300C\u9009\u5B8C\u957F\u4EC0\u4E48\u6837\u300D\u662F\u540C\u4E00\u4E2A\u989C\u8272\uFF0C\u4E0D\u7528\u518D\u56DE\u5934\u786E\u8BA4\u3002 */
.pickcats {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 4px 0 2px;
}

.pickcats .btn {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
}

.pickcats .btn em {
  font-style: normal;
  font-size: 11px;
  opacity: 0.72;
}

.pickcats .btn.fav {
  border-color: #3d6849;
  background: #4a7c59;
}

.pickcats .btn.dis {
  border-color: #7a2f2f;
  background: #8f3a3a;
}

.pickcats .btn.blk {
  border-color: #454c58;
  background: #5b6472;
}

/* Schedule inputs and dark palette; scoped to the extension's Shadow DOM host. */
.time-field{width:112px;max-width:48%;padding:4px 7px;border:1px solid #bbb;border-radius:2px;background:#fff;color:#333;font:12px Arial,Helvetica,sans-serif}
:host([data-he-theme="dark"]) .panel { background:#151c27; color:#e3eaf3; color-scheme:dark; }
:host([data-he-theme="dark"]) .panel.embedded { border-color:#3b495d; box-shadow:0 0 14px #080b10; }
:host([data-he-theme="dark"]) .panel.drawer { border-color:#3b495d; box-shadow:0 6px 22px rgba(0,0,0,.5); }
:host([data-he-theme="dark"]) :is(.hd,.tabs) { background:#1c2634; border-color:#3b495d; }
:host([data-he-theme="dark"]) :is(.hd h2,.lbl,.sec,.hist .t) { color:#e3eaf3; border-color:#39485b; }
:host([data-he-theme="dark"]) :is(.meta,.sec em,.hint,.dash,.num em,.taggroup-hd,.chipgroup > .taggroup-hd,.hist .m) { color:#aab8ca; }
:host([data-he-theme="dark"]) :is(.stat,.tagzone,.addbox) { background:#202b39; color:#e3eaf3; border-color:#46566b; }
:host([data-he-theme="dark"]) :is(.search,.num input,.time-field,textarea) { background:#253243; color:#eef4fa; border-color:#52647a; }
:host([data-he-theme="dark"]) :is(.search,.num input,.time-field,textarea):focus { outline-color:#91b5dc; border-color:#91b5dc; }
:host([data-he-theme="dark"]) :is(.tab:not(.on),.mini:not(.on),.seg button:not(.on),.chip:not(.on),.sitenav-link,.master:not(.on):not(.off)) { background:#253243; color:#d7e1ef; border-color:#52647a; }
:host([data-he-theme="dark"]) :is(.tab:not(.on),.mini:not(.on),.seg button:not(.on),.chip:not(.on),.sitenav-link):hover { background:#334358; }
:host([data-he-theme="dark"]) :is(.tab.on,.seg button.on,.mini.on) { background:#58769b; border-color:#7797bd; color:#fff; }
:host([data-he-theme="dark"]) .sw i { background:#586779; }
:host([data-he-theme="dark"]) .sw input:checked + i { background:#719bc7; }
:host([data-he-theme="dark"]) :is(.more,.x) { color:#bcd1e9; }
:host([data-he-theme="dark"]) .x:hover { background:#334358; color:#fff; }
:host([data-he-theme="dark"]) .hint code { background:#273446; color:#d7e1ef; border-color:#52647a; }
:host([data-he-theme="dark"]) :is(.hint.err,.mini.danger) { color:#ffa9a9; }
:host([data-he-theme="dark"]) .resetwarn { background:#4c292e; color:#ffd4d4; border-color:#94535a; }
:host([data-he-theme="dark"]) .resetwarn b { color:#ffd4d4; }
:host([data-he-theme="dark"]) .bar { background:#3d4a5b; }
:host([data-he-theme="dark"]) .bar > i { background:#82a7d1; }
:host([data-he-theme="dark"]) .tagzone.drop { background:#334358; }
:host([data-he-theme="dark"]) .tagzone.drop.fav { background:#264639; }
:host([data-he-theme="dark"]) .tagzone.drop.dis { background:#4b3034; }
:host([data-he-theme="dark"]) .tagzone.drop.blk { background:#383f4c; }
:host([data-he-theme="dark"]) .tagzone .lbl em { background:#39485b; color:#e0e8f2; }
:host([data-he-theme="dark"]) .addmask { background:rgba(0,0,0,.62); }
:host([data-he-theme="dark"]) .hist li { border-color:#39485b; }
`});var jl,zl=N(()=>{jl=`/* Page-only night palette. Avoid global inversion: covers and comic images stay unchanged. */
html.he-dark {
  color-scheme: dark;
  --he-night-page: #222426;
  --he-night-surface: #181a1b;
  --he-night-card: #1b1d1e;
  --he-night-border: #4d5356;
  --he-night-text: #e8e6e3;
  --he-night-muted: #a8a095;
  --he-night-link: #d8dee8;
}
html.he-dark body { background: var(--he-night-page) !important; color: var(--he-night-text); }
html.he-dark :is(.container, .content, .top-content, .bottom-content, .gallery-content, #loader-content) {
  background-color: var(--he-night-surface) !important;
  border-color: var(--he-night-border) !important;
  box-shadow: none !important;
}
/* Dark Reader default colors sampled from the site's CSS; retain background images. */
html.he-dark :is(.navbar, .donate) { background-color: #26354c !important; }
html.he-dark .list-title { background-color: #53536d !important; border-color: #52606e !important; }
html.he-dark .list-title :is(h3, h3 a) { color: #e8e6e3 !important; text-shadow: none; }
/* Values are computed from the site's six type colors by Dark Reader 4.9.135
   (Dynamic, default brightness/contrast). Per-type hues and borders remain distinct. */
html.he-dark :is(.gallery-content > .dj, .gallery.dj-gallery) { --he-dr-title: #5f3030; --he-dr-artist: #520000; --he-dr-fg: #ca9696; --he-dr-border: #633131; }
html.he-dark :is(.gallery-content > .cg, .gallery.cg-gallery) { --he-dr-title: #30305f; --he-dr-artist: #262a2b; --he-dr-fg: #a0b1cf; --he-dr-border: #313163; }
html.he-dark :is(.gallery-content > .acg, .gallery.acg-gallery) { --he-dr-title: #305f5f; --he-dr-artist: #005252; --he-dr-fg: #96caca; --he-dr-border: #316363; }
html.he-dark :is(.gallery-content > .manga, .gallery.manga-gallery) { --he-dr-title: #5f305f; --he-dr-artist: #520052; --he-dr-fg: #ca96ca; --he-dr-border: #633163; }
html.he-dark :is(.gallery-content > .anime, .gallery.anime-gallery) { --he-dr-title: #3c5f30; --he-dr-artist: #145200; --he-dr-fg: #96ca96; --he-dr-border: #316331; }
html.he-dark :is(.gallery-content > .imageset, .gallery.imageset-gallery) { --he-dr-title: #52585c; --he-dr-artist: #35393b; --he-dr-fg: #a69e92; --he-dr-border: #4d5356; }
/* Improve image-set author contrast without changing other gallery text. */
html.he-dark :is(.gallery-content > .imageset .artist-list, .gallery.imageset-gallery > #artists) { --he-dr-fg: #aaa296; }
html.he-dark .gallery-content > :is(.dj, .cg, .acg, .manga, .anime, .imageset) {
  background-color: var(--he-night-card) !important;
  color: var(--he-dr-fg, var(--he-night-text)) !important;
  border-color: var(--he-dr-border, var(--he-night-border)) !important;
}
html.he-dark :is(.gallery, .gallery-info, .dj-content) { color: var(--he-dr-fg, var(--he-night-text)); }
html.he-dark :is(.gallery h1, .gallery-content h1.lillie) {
  background-color: var(--he-dr-title, #39414c) !important;
  color: #e8e6e3 !important;
  text-shadow: none !important;
}
/* Unknown types use a readable fallback until the site's asynchronous type arrives. */
html.he-dark :is(.gallery h2, .artist-list) {
  background-color: var(--he-dr-artist, #34383f) !important;
  color: var(--he-dr-fg, #e4e5e8) !important;
}
html.he-dark :is(.gallery td:first-child, .dj-content td:first-child) { color: var(--he-night-muted) !important; }
html.he-dark :is(.gallery-info, .dj-content, .artist-list, #artists) a:not(.he-fav):not(.he-dis):not(.he-blk) { color: var(--he-dr-fg, var(--he-night-link)); }
html.he-dark :is(.gallery-info, .dj-content, .artist-list, #artists) a:not(.he-fav):not(.he-dis):not(.he-blk):hover { color: #e8e6e3; }
html.he-dark :is(.dj-date, .cg-date, .acg-date, .manga-date, .anime-date, .imageset-date, span.date) { color: var(--he-night-muted); }
/* Only unclassified tags get neutral colors; favorite/disliked/blocked keep their meaning. */
html.he-dark :is(.tags, .relatedtags) a:not(.he-fav):not(.he-dis):not(.he-blk) { background-color: #52585c !important; color: #e8e6e3 !important; }
html.he-dark :is(.tags, .relatedtags) a:not(.he-fav):not(.he-dis):not(.he-blk):hover { background-color: #596579 !important; }
html.he-dark .he-tr-row { background: #303238 !important; color: #d5e1ec !important; }
html.he-dark :is(.thumbnail-list, .thumbnail-container, .video_backdrop, ul.simplePagerNav, .page-container, #nozomi-link, .he-more) {
  background-color: #292c31 !important;
  border-color: var(--he-night-border) !important;
  color: var(--he-night-text) !important;
}
html.he-dark :is(.page-container li, .search-message, .he-more-meta) { color: var(--he-night-muted) !important; }
html.he-dark :is(.page-container a, ul.simplePagerNav li a, #nozomi-link a) { color: #d8e1ed !important; }
html.he-dark :is(.page-container a, ul.simplePagerNav li a, #nozomi-link a):hover { background-color: #414a59; color: #fff !important; }
html.he-dark :is(#orderbydropdown, #query-input, #search-button, .he-jump) {
  background: #303840 !important;
  border-color: #687789 !important;
  color: #edf2f8 !important;
}
/* Compact navigation keeps one continuous search capsule, rather than separate blocks. */
html.he-dark.he-compact-nav .navbar .header-table { background: #29313d; }
html.he-dark.he-compact-nav .navbar .header-table :is(#query-input, #search-button) { background: transparent !important; color: #eef3f9 !important; }
html.he-dark .navbar .drop-button { background-color: #29313d; }
html.he-dark .navbar .drop-button .icon-bar { background-color: #f5f5f5 !important; }
html.he-dark #query-input::placeholder { color: #b9c4d2; }
html.he-dark #search-suggestions li, html.he-dark #search-suggestions li a { background-color: #303840 !important; color: #e8e6e3 !important; }
html.he-dark #search-suggestions li.selected, html.he-dark #search-suggestions li.selected > a,
html.he-dark #search-suggestions li a:hover { background-color: #334458 !important; color: #f7f9fc !important; }
html.he-dark #search-suggestions :is(.search-ns, .search-suggestion_total) { color: #c1cedc !important; }
html.he-dark #search-suggestions strong { color: #e8f0fc !important; }
html.he-dark :is(a, button, input, select, textarea):focus-visible { outline: 2px solid #a8c8ef; outline-offset: 2px; }
html.he-dark #hitomi-enhancer-sidebar { background: #151c27 !important; }
/* Animate only an explicit theme change, never initial load, page images or motion-reduced mode. */
@media (prefers-reduced-motion: no-preference) {
  html.he-theme-transition :is(body, .container, .content, .top-content, .bottom-content, .gallery-content, #loader-content,
    .navbar, .donate, .list-title, .gallery, .gallery-info, .dj-content, .artist-list, #artists, .he-tr-row,
    .gallery h1, .gallery h2, .gallery-content h1.lillie, .gallery-content > .dj, .gallery-content > .cg,
    .gallery-content > .acg, .gallery-content > .manga, .gallery-content > .anime, .gallery-content > .imageset,
    .artist-list a, #artists a, .gallery-info a, .dj-content a, .tags a, .relatedtags a) {
    transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
  }
}
`});var Bl,Fl=N(()=>{Bl=`/* Preserve the original site's navbar, card geometry, borders and colors.
   Only provide an independent, solid-color surface for translated titles. */
/* One flat intermediate color per work type; no gradient or change to site geometry. */
:is(.gallery-content > .dj, .gallery.dj-gallery) { --he-title-bridge: #e6b3b3; }
:is(.gallery-content > .cg, .gallery.cg-gallery) { --he-title-bridge: #b3b3e6; }
:is(.gallery-content > .acg, .gallery.acg-gallery) { --he-title-bridge: #b3e6e6; }
:is(.gallery-content > .manga, .gallery.manga-gallery) { --he-title-bridge: #e6b3e6; }
:is(.gallery-content > .anime, .gallery.anime-gallery) { --he-title-bridge: #b3e6b3; }
:is(.gallery-content > .imageset, .gallery.imageset-gallery) { --he-title-bridge: #b3b3b3; }
html.he-dark :is(.gallery-content > .dj, .gallery.dj-gallery) { --he-title-bridge: #591818; }
html.he-dark :is(.gallery-content > .cg, .gallery.cg-gallery) { --he-title-bridge: #2b2d45; }
html.he-dark :is(.gallery-content > .acg, .gallery.acg-gallery) { --he-title-bridge: #185959; }
html.he-dark :is(.gallery-content > .manga, .gallery.manga-gallery) { --he-title-bridge: #591859; }
html.he-dark :is(.gallery-content > .anime, .gallery.anime-gallery) { --he-title-bridge: #285918; }
html.he-dark :is(.gallery-content > .imageset, .gallery.imageset-gallery) { --he-title-bridge: #44494c; }
.content > .gallery > #gallery-brand + .he-tr-row,
.gallery-content > :is(.dj, .cg, .acg, .manga, .anime, .imageset) > h1.lillie + .he-tr-row {
  margin: 0;
  padding: 4px 10px;
  border-radius: 0;
  background: var(--he-title-bridge, #d0d7de) !important;
  color: #333 !important;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.5;
  text-transform: none;
  letter-spacing: 0;
}

html.he-dark .content > .gallery > #gallery-brand + .he-tr-row,
html.he-dark .gallery-content > :is(.dj, .cg, .acg, .manga, .anime, .imageset) > h1.lillie + .he-tr-row {
  background: var(--he-title-bridge, #35393b) !important;
  color: #e8e6e3 !important;
}
@media (min-width: 769px) {
  .gallery-content > :is(.dj, .cg, .acg, .manga, .anime, .imageset) > h1.lillie + .he-tr-row { padding-left: 300px; }
}
@media (max-width: 768px) {
  .gallery-content > :is(.dj, .cg, .acg, .manga, .anime, .imageset) > h1.lillie + .he-tr-row { padding: 4px 10px !important; }

  /* Keep the native detail table inside the viewport; do not clip its tag links. */
  .gallery .gallery-info { box-sizing: border-box; min-width: 0; max-width: 100%; }
  .gallery .gallery-info > table, .gallery table.tags { width: 100%; max-width: 100%; table-layout: fixed; }
  .gallery .gallery-info > table tr > :first-child:not(:last-child) { width: 7em; max-width: 35%; }
  .gallery .gallery-info > table :is(td, th), .gallery table.tags :is(td, th) { overflow-wrap: anywhere; }
  .gallery :is(.gallery-info .tags, table.tags) { max-width: 100%; box-sizing: border-box; }
  .gallery :is(.gallery-info .tags, table.tags) :is(li, a) {
    max-width: 100%; box-sizing: border-box; white-space: normal; overflow-wrap: anywhere;
  }
}
`});function gu(e){if(!e.hasAttribute("href")||e.hasAttribute("download"))return null;try{let t=new URL(e.href,location.href);return t.origin!==location.origin||!/^https?:$/.test(t.protocol)||!/\/(?:[^/]+-)?\d+\.html$/i.test(t.pathname)?null:t.href}catch{return null}}function fu(){if(document.getElementById(eo))return;let e=document.createElement("style");e.id=eo,e.textContent=`
#${K}[open]{position:fixed;inset:auto;top:var(--he-preview-top,0px);left:var(--he-preview-left,0px);
  width:var(--he-preview-width,100vw);height:calc(100dvh - var(--he-preview-top,0px));
  max-width:none;max-height:none;margin:0;padding:0;box-sizing:border-box;overflow:hidden;
  border:1px solid #53617b;background:#fff;color:#333;box-shadow:0 4px 16px rgba(0,0,0,.25);
  z-index:901;display:flex;flex-direction:column;animation:he-preview-enter 300ms ease-out both}
#${K}[open].he-preview-closing{animation:he-preview-exit 260ms ease-in both}
#${K}[open].he-preview-closing>*{pointer-events:none}
@keyframes he-preview-enter{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes he-preview-exit{from{transform:var(--he-preview-exit-from,translateY(0))}to{transform:translateY(100%)}}
@media (prefers-reduced-motion:reduce){#${K}[open],#${K}[open].he-preview-closing{animation:none}}
/* Let an explicitly expanded site menu rise over the preview, but not overflowing inactive navigation. */
body.he-sticky:has(> #${K}[open]) .navbar:has(nav.active),
body.he-sticky:has(> #${K}[open]) .navbar:has(#lang-drop.active),
body.he-sticky:has(> #${K}[open]) .navbar:has(.search-input.active #search-suggestions:not(:empty)){z-index:902!important}
html.he-compact-nav body.he-sticky:has(> #${K}[open]) .navbar .header-table:has(.search-input.active #search-suggestions:not(:empty)){overflow:visible!important}
#${K} .he-gallery-preview-actions{flex:0 0 32px;display:flex;align-items:center;justify-content:space-between;
  box-sizing:border-box;min-height:32px;padding:0 6px;background:#53617b;color:#fff;font:14px/1.4 Arial,sans-serif}
#${K} .he-gallery-preview-actions a,#${K} .he-gallery-preview-actions button{color:inherit;font:inherit}
#${K} .he-gallery-preview-actions a{padding:4px;text-decoration:underline}
#${K} .he-gallery-preview-actions button{border:0;background:transparent;cursor:pointer;padding:3px 8px}
#${K} .he-gallery-preview-actions :focus-visible{outline:2px solid currentColor;outline-offset:1px}
#${K} .he-gallery-preview-body{position:relative;flex:1 1 auto;min-height:0}
#${Ne}{display:block;width:100%;height:100%;border:0;background:#fff}
#${K} .he-gallery-preview-status{position:absolute;top:8px;left:8px;right:8px;display:block;
  padding:8px;text-align:center;background:#fff;color:#333;font:14px/1.5 Arial,sans-serif;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.2)}
#${K} .he-gallery-preview-status[hidden]{display:none}
html.he-dark #${K},html.he-dark #${Ne},
html.he-dark #${K} .he-gallery-preview-status{background:#181a1b;color:#e8e6e3}
`,(document.head??document.documentElement).appendChild(e)}function Gl(){Rt?.()}function mu(e,t){Rt?.(!0),fu();let n=document.createElement("dialog");n.id=K,n.setAttribute("aria-label","\u753B\u5ECA\u8BE6\u60C5");let r=document.createElement("div");r.className="he-gallery-preview-actions";let a=document.createElement("a");a.href=e,a.target="_blank",a.rel="noopener",a.textContent="\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00";let o=document.createElement("button");o.type="button",o.textContent="\u5173\u95ED",o.setAttribute("aria-label","\u5173\u95ED\u753B\u5ECA\u8BE6\u60C5"),o.addEventListener("click",Gl),r.append(a,o);let s=document.createElement("div");s.className="he-gallery-preview-body";let c=document.createElement("iframe");c.id=Ne,c.title="\u753B\u5ECA\u8BE6\u60C5",c.allowFullscreen=!0,c.dataset.heWorkerId=Wl;let d=document.createElement("div");d.className="he-gallery-preview-status",d.setAttribute("role","status"),d.hidden=!0,s.append(c,d),n.append(r,s);let u=!1,f=!1,b=!1,h=0,m=0,w=null,_=null,M=typeof ResizeObserver=="function"?new ResizeObserver(k):null;function k(){if(u)return;let O=document.querySelector(".navbar");O!==w&&(w&&M?.unobserve(w),_?.disconnect(),w=O,O&&(M?.observe(O),_=new MutationObserver(E),_.observe(O,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]})));let G=O?.getBoundingClientRect(),ae=Math.max(0,Math.min(window.innerHeight-48,Math.ceil(G?.bottom??0))),Ve=Math.max(0,Math.min(window.innerWidth-1,Math.floor(G?.left??0))),ln=Math.max(Ve+1,Math.min(window.innerWidth,Math.ceil(G?.right??window.innerWidth)));n.style.setProperty("--he-preview-top",`${ae}px`),n.style.setProperty("--he-preview-left",`${Ve}px`),n.style.setProperty("--he-preview-width",`${ln-Ve}px`)}function E(){m||(m=requestAnimationFrame(()=>{m=0,k()}))}function I(O){O.key!=="Escape"||O.defaultPrevented||O.currentTarget.documentElement.classList.contains("he-reading")||(O.preventDefault(),Gl())}let W=null;function ee(){if(!(u||f)){En?.(c,!0);try{let O=c.contentDocument;if(!O){window.clearTimeout(V),d.textContent="\u753B\u5ECA\u65E0\u6CD5\u5D4C\u5165\uFF0C\u8BF7\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002",d.hidden=!1;return}if(W?.removeEventListener("keydown",I,!0),W=O,W.addEventListener("keydown",I,!0),O.URL==="about:blank")return;if(window.clearTimeout(V),new URL(O.URL).origin!==location.origin||!O.querySelector(".gallery, #gallery-brand")){d.textContent="\u753B\u5ECA\u65E0\u6CD5\u5D4C\u5165\uFF0C\u8BF7\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002",d.hidden=!1;return}d.hidden=!0}catch{window.clearTimeout(V),d.textContent="\u753B\u5ECA\u65E0\u6CD5\u5D4C\u5165\uFF0C\u8BF7\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002",d.hidden=!1}}}let V=window.setTimeout(()=>{!u&&!f&&(d.textContent="\u753B\u5ECA\u52A0\u8F7D\u8F83\u6162\u6216\u65E0\u6CD5\u5D4C\u5165\uFF0C\u53EF\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002",d.hidden=!1)},12e3),be=()=>{u||(u=!0,window.clearTimeout(V),window.clearTimeout(h),m&&cancelAnimationFrame(m),M?.disconnect(),_?.disconnect(),c.removeEventListener("load",ee),window.removeEventListener("resize",E),window.removeEventListener("scroll",E,!0),document.removeEventListener("keydown",I,!0),W?.removeEventListener("keydown",I,!0),n.remove(),Rt===Le&&(Rt=null,b||En?.(null)),t.isConnected&&t.focus({preventScroll:!0}))},Le=(O=!1)=>{if(u)return;if(O||!n.open||window.matchMedia("(prefers-reduced-motion: reduce)").matches){n.open&&n.close(),be();return}if(f)return;n.style.setProperty("--he-preview-exit-from",getComputedStyle(n).transform),f=!0,b=!0,En?.(null),n.classList.add("he-preview-closing");let G=Ve=>{Ve.target===n&&Ve.animationName==="he-preview-exit"&&ae()},ae=()=>{n.removeEventListener("animationend",G),n.open&&n.close(),be()};n.addEventListener("animationend",G),h=window.setTimeout(ae,340)};Rt=Le,c.addEventListener("load",ee),n.addEventListener("close",be,{once:!0}),c.src=e,document.body.appendChild(n),k(),window.addEventListener("resize",E,{passive:!0}),window.addEventListener("scroll",E,{passive:!0,capture:!0}),document.addEventListener("keydown",I,!0);try{return n.show(),En?.(c),!0}catch{return be(),!1}}function Ul(e){if(!Kl||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let t=e.target?.closest?.(hu);if(!t)return;let n=gu(t);if(n){if(ht()){try{let r=window.open("","_blank","popup");if(r){r.opener=null,r.location.replace(n),e.preventDefault(),e.stopImmediatePropagation();return}}catch{}t.target="_blank",t.rel=[...new Set(`${t.rel} noopener`.trim().split(/\s+/))].join(" ");return}mu(n,t)&&(e.preventDefault(),e.stopImmediatePropagation())}}function to(e,t="",n){if(n&&(En=n),Kl=e,t&&(Wl=t),e){yr||(document.addEventListener("click",Ul,!0),yr=!0);return}Rt?.(!0),yr&&(document.removeEventListener("click",Ul,!0),yr=!1),document.getElementById(eo)?.remove()}var hu,K,eo,Kl,Wl,Rt,yr,En,Yl=N(()=>{"use strict";gn();hu=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a",K="hitomi-enhancer-gallery-preview",eo="hitomi-enhancer-gallery-preview-host-style",Kl=!1,Wl="",Rt=null,yr=!1});function pt(e){return e instanceof HTMLInputElement&&e.id==="query-input"&&e.closest(".navbar .search-input")?e:null}function ke(e){let t=e.value,n=e.selectionStart??t.length;if(e.selectionEnd!==n)return null;let r=n,a=n;for(;r>0&&!/\s/u.test(t[r-1]);)r--;for(;a<t.length&&!/\s/u.test(t[a]);)a++;let o=t.slice(r,a);if(!o||!no.test(o))return null;let s=/^(-)?(?:([a-z]+):)?(.+)$/iu.exec(o);return!s||!no.test(s[3])||s[3].length>128?null:{start:r,end:a,query:s[3],namespace:(s[2]??"").toLowerCase(),negative:!!s[1]}}function Tr(e){return e.closest(".search-input")?.querySelector("#search-suggestions")??null}function Er(){document.querySelectorAll(Sn).forEach(n=>n.remove()),et=-1;let e=$t;$t=null;let t=e?Tr(e):null;t&&t.children.length===0&&e?.closest(".search-input")?.classList.remove("active")}function Jl(){oo++,window.clearTimeout(xr),xr=0}function Fe(){window.clearTimeout(kr),kr=0}function mt(e){let t=e.value,n=e.selectionStart??t.length,r=e.selectionEnd??n;for(;n>0&&!/\s/u.test(t[n-1]);)n--;for(;r<t.length&&!/\s/u.test(t[r]);)r++;return no.test(t.slice(n,r))}function Xl(e){let t=e.selectionStart??e.value.length;return t>0&&/\s/u.test(e.value[t-1])}function wr(e){return Dt?.input===e&&Dt.value===e.value?Dt.insertedWhitespace:Xl(e)}function Zl(e){switch(e.keyCode){case 13:return"Enter";case 38:return"ArrowUp";case 40:return"ArrowDown";case 9:return"Tab";case 16:return"Shift";case 27:return"Escape";case 32:return" ";default:return e.key}}function io(e,t){Fe();let n=e.value,r=t??wr(e);mt(e)||ie?.input===e&&ie.value===n||(kr=window.setTimeout(()=>{if(kr=0,!(!ro||!e.isConnected||document.activeElement!==e||e.value!==n||mt(e))){ie={input:e,value:n,fromFallback:!0,at:performance.now()},_r=!0;try{let a=r?32:229;e.dispatchEvent(new KeyboardEvent("keyup",{key:r?" ":"Unidentified",keyCode:a,which:a,bubbles:!0}))}finally{_r=!1}}},160))}function Nt(e){if(Fe(),ie=null,je!==e){je=e,ao=!0;try{e.dispatchEvent(new KeyboardEvent("keyup",{key:" ",code:"Space",keyCode:32,which:32,bubbles:!0}))}finally{ao=!1}}}function Be(){Jl(),Er(),ge=null}function Ln(e,t){return!!e&&!!t&&e.start===t.start&&e.end===t.end&&e.query===t.query&&e.namespace===t.namespace&&e.negative===t.negative}function Ql(e,t){let n=ke(e);if(!n||!t)return;let r=e.value.slice(n.end),a=(n.negative?"-":"")+t+(r&&/^\s/u.test(r)?"":" ");Be(),Tn=!0;try{e.focus(),e.setRangeText(a,n.start,n.end,"end"),e.dispatchEvent(new Event("input",{bubbles:!0}))}finally{Tn=!1}}function pu(e,t){let n=Tr(e);if(!n)return;let r=t.filter(c=>c&&typeof c.value=="string"&&c.value&&typeof c.label=="string"),a=[...n.querySelectorAll(Sn)];if(a.length===r.length&&a.every((c,d)=>c.dataset.heTagSuggestion===r[d].value&&c.querySelector(".search-result")?.textContent===r[d].label)){if(a.length){let c=e.closest(".search-input");c&&!c.classList.contains("active")&&c.classList.add("active"),$t=e}return}Er();let s=document.createDocumentFragment();for(let c of r){let d=document.createElement("li");d.className="search-suggestion",d.dataset.heTagSuggestion=c.value;let u=document.createElement("a");u.href="#",u.className="search-suggestion_string";let f=document.createElement("span");f.className="search-result",f.textContent=c.label;let b=document.createElement("span");b.className="search-ns",b.textContent=` (${c.value})`,u.append(f,b),d.appendChild(u),s.appendChild(d)}n.appendChild(s),r.length&&(e.closest(".search-input")?.classList.add("active"),$t=e)}function Cn(e){let t=ke(e),n=!!t&&ge?.input===e&&Ln(ge,t);if(Jl(),!t||Se||document.activeElement!==e){Er(),ge=null;return}n||Er(),ge={...t,input:e};let r=oo,a=e.value;xr=window.setTimeout(()=>{xr=0,chrome.runtime.sendMessage({type:"hitomi-enhancer:tag-suggestions",keyword:t.query,namespace:t.namespace}).then(o=>{r!==oo||Se||document.activeElement!==e||!e.isConnected||e.value!==a||!Ln(t,ke(e))||pu(e,Array.isArray(o?.suggestions)?o.suggestions:[])}).catch(()=>{})},80)}function bu(e){let t=pt(e.target);if(!t||Tn)return;me="";let n=e,r=typeof n.inputType=="string"&&n.inputType.startsWith("delete")?!1:typeof n.data=="string"?/\s$/u.test(n.data):Xl(t);Dt={input:t,value:t.value,insertedWhitespace:r},he=t,window.clearTimeout(xe),xe=0;let a=ke(t);if(Se){Be(),mt(t)?Nt(t):(je=null,Fe());return}a?((ge?.input!==t||!Ln(ge,a))&&Nt(t),Cn(t)):(Be(),mt(t)?Fe():(je=null,io(t)))}function vu(e){let t=pt(e.target);t&&(he=t,Se=!0,window.clearTimeout(xe),xe=0,Fe(),Be(),mt(t)&&Nt(t))}function yu(e){let t=pt(e.target);if(!t)return;Se=!1;let n=ke(t);n?((ge?.input!==t||!Ln(ge,n))&&Nt(t),Cn(t)):mt(t)||(je=null,io(t))}function wu(e){let t=pt(e.target);if(!t)return;let n=Zl(e);if(me&&n===me&&!e.repeat&&(me=""),Se||e.isComposing){e.stopImmediatePropagation();return}if(!ke(t))return;let a=[...Tr(t)?.querySelectorAll(Sn)??[]];n==="Escape"?(e.preventDefault(),e.stopImmediatePropagation(),me=n,Be(),t.closest(".search-input")?.classList.remove("active")):a.length&&(n==="ArrowDown"||n==="ArrowUp")?(e.preventDefault(),e.stopImmediatePropagation(),me=n,et=n==="ArrowDown"?Math.min(a.length-1,et+1):Math.max(0,et-1),a.forEach((o,s)=>o.classList.toggle("selected",s===et))):n==="Enter"&&et>=0&&a[et]&&(e.preventDefault(),e.stopImmediatePropagation(),me=n,Ql(t,a[et].dataset.heTagSuggestion??""))}function xu(e){let t=pt(e.target);if(!t||ao||_r)return;let n=Zl(e);if(me&&n===me){me="",e.preventDefault(),e.stopImmediatePropagation();return}if(Se||e.isComposing){let r=n==="Enter"||n==="ArrowUp"||n==="ArrowDown";mt(t)||r?e.stopImmediatePropagation():n!=="Shift"&&(Fe(),je=null,ie=n===" "&&!wr(t)?null:{input:t,value:t.value});return}if(ke(t))n!=="Enter"&&n!=="Shift"&&e.stopImmediatePropagation();else if(n!=="Shift"&&n!=="ArrowUp"&&n!=="ArrowDown"){if((ge||$t)&&Be(),Fe(),je=null,n===" "&&!wr(t)){ie=null,io(t,!1);return}if((n.length===1&&(n!==" "||wr(t))||n==="Unidentified"||n==="Process"||n==="Backspace"||n==="Delete")&&ie?.fromFallback&&ie.input===t&&ie.value===t.value&&ie.at!==void 0&&performance.now()-ie.at<1e3){ie={input:t,value:t.value},e.stopImmediatePropagation();return}ie={input:t,value:t.value}}}function ku(e){(e.target instanceof Element?e.target.closest(Sn):null)&&e.preventDefault()}function _u(e){let t=e.target instanceof Element?e.target.closest(Sn):null;!t||!he||!Tr(he)?.contains(t)||(e.preventDefault(),e.stopImmediatePropagation(),Ql(he,t.dataset.heTagSuggestion??""))}function Eu(e){let t=pt(e.target);t&&!Tn&&(he=t,ke(t)&&(Nt(t),Cn(t)))}function Tu(e){pt(e.target)&&(window.clearTimeout(xe),xe=0,Fe(),ie=null,Dt=null,je=null,Se=!1,me="",Be())}function Lu(){let e=he;if(!e||Tn||Se||document.activeElement!==e)return;let t=ke(e);if(!t){(ge||$t)&&Be();return}ge?.input===e&&Ln(ge,t)||(Nt(e),Cn(e))}function Vl(e,t){t!=="local"||!e[ue]&&!e[ye]&&!e.translateCache||!he||!ke(he)||(window.clearTimeout(xe),xe=window.setTimeout(()=>{xe=0,he&&ke(he)&&Cn(he)},200))}function lo(e){if(e===ro)return;ro=e;let t=(n,r)=>{e?document.addEventListener(n,r,!0):document.removeEventListener(n,r,!0)};t("input",bu),t("compositionstart",vu),t("compositionend",yu),t("keydown",wu),t("keyup",xu),t("mousedown",ku),t("click",_u),t("focusin",Eu),t("focusout",Tu),t("selectionchange",Lu),e?chrome.storage.onChanged.addListener(Vl):(chrome.storage.onChanged.removeListener(Vl),window.clearTimeout(xe),xe=0,Fe(),ie=null,Dt=null,je=null,_r=!1,Be(),he=null,Se=!1,me="")}var no,Sn,ro,Se,ao,Tn,oo,xr,xe,kr,_r,ie,Dt,je,he,$t,ge,et,me,es=N(()=>{"use strict";Qe();no=/[\u3400-\u9fff\uf900-\ufaff\u{20000}-\u{2fa1f}]/u,Sn="li[data-he-tag-suggestion]";ro=!1,Se=!1,ao=!1,Tn=!1,oo=0,xr=0,xe=0,kr=0,_r=!1,ie=null,Dt=null,je=null,he=null,$t=null,ge=null,et=-1,me=""});function Ce(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function ts(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let a=r[1].toLowerCase();if(a==="series")return"parody";if(Su.has(a))return a}}function ns(e){let t=e;for(let n=0;n<2;n++)t=t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," "),t=t.replace(/<[^>]*>/g,"");return t.replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function Lr(e){return e?e.includes("<")||e.includes("&lt;")?ns(e):e:""}function Mn(e,t,n){let r=Ce(e),a=t?.toLowerCase(),o=Ce(n),s=r==="male:bbm"||r==="bbm"&&(!a||a==="male"),c=r==="female:bbw"||r==="bbw"&&(!a||a==="female");return s&&o==="\u5927\u7801\u7F8E\u7537"?"\u80D6\u7537\u4EBA":c&&o==="\u5927\u7801\u7F8E\u5973"?"\u80D6\u5973\u4EBA":n}function An(e,t,n){if(!e?.map)return;let r=Ce(t);if(!r)return;let a=o=>{if(o===void 0)return;let s=o.includes("<")||o.includes("&lt;")?ns(o):o,c=Mn(r,n,s);return Ce(c)===r?void 0:c};if(n){let o=`${n.toLowerCase()}:${r}`;if(o in e.map)return a(e.map[o])}return a(e.map[r])}var Su,rs=N(()=>{"use strict";Su=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"])});function as(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function so(e,t){let n=(e??"").trim();if(!n)return"tag";let r=is(n);if(r)return as(r.ns);if(t){for(let a of os)if(t[`${a}:${n.toLowerCase()}`]!==void 0)return as(a)}return"tag"}function is(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function co(e,t){let n=(e??"").trim();if(!n)return"";let r=is(n),a,o;if(r)a=r.ns,o=r.name;else{o=n;let u="";if(t){for(let f of os)if(t[`${f}:${o.toLowerCase()}`]!==void 0){u=f;break}}a=u||"tag"}let s=Cu[a]??"tag",d=s==="tag"&&(a==="female"||a==="male")?`${a}:${o}`:o;return`/${s}/${encodeURIComponent(d)}-all.html`}var Cu,os,ls=N(()=>{"use strict";Cu={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},os=["female","male","mixed","other","language","type","parody","character","artist","group"]});function Hn(e,t){let n=Object.create(null);if(e&&typeof e=="object"&&!Array.isArray(e))for(let[r,a]of Object.entries(e))typeof a=="string"&&(n[r]=a);for(let[r,a]of t)a===null?delete n[r]:n[r]=a;return n}function ms(e,t){let r=(cs.get(e)??Promise.resolve()).then(async()=>{if(!t.size)return;let a=new Map(t);try{let o=await chrome.storage.local.get(e);await chrome.storage.local.set({[e]:Hn(o[e],a)});for(let[s,c]of a)t.has(s)&&t.get(s)===c&&t.delete(s)}catch(o){document.documentElement.dataset.heCacheError=e,console.warn("[hitomi-enhancer] \u7FFB\u8BD1\u7F13\u5B58\u5199\u5165\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u66F4\u6539\u65F6\u91CD\u8BD5",o)}});cs.set(e,r)}async function ps(){if(fo)return;let e=Ar;try{let t=await chrome.storage.local.get(tt);e===Ar&&(Ae=Hn(t[tt],Pr),fo=!0,document.documentElement.dataset.heCacheError===tt&&delete document.documentElement.dataset.heCacheError)}catch(t){document.documentElement.dataset.heCacheError=tt,console.warn("[hitomi-enhancer] \u8BFB\u53D6\u7FFB\u8BD1\u7F13\u5B58\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u91CD\u8BD5",t)}}function Mu(){window.clearTimeout(ss),ss=window.setTimeout(()=>ms(tt,Pr),1500)}async function Au(){if(mo)return;let e=zt;try{let t=await chrome.storage.local.get(ye);e===zt&&(_e=Hn(t[ye],jt),mo=!0,document.documentElement.dataset.heCacheError===ye&&delete document.documentElement.dataset.heCacheError)}catch(t){document.documentElement.dataset.heCacheError=ye,console.warn("[hitomi-enhancer] \u8BFB\u53D6\u6807\u7B7E\u7F13\u5B58\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u91CD\u8BD5",t)}}function po(){window.clearTimeout(ds),ds=window.setTimeout(()=>ms(ye,jt),1200)}function Pu(e){if(!e?.map)return;let t=0;for(let n of Object.keys(_e)){let r=n.indexOf("|"),a=r<0?"":n.slice(0,r),o=r<0?n:n.slice(r+1);o&&a==="zh-Hans"&&An(e,o)&&(delete _e[n],jt.set(n,null),zt++,t+=1)}t>0&&(po(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}function Ot(e){if(typeof e!="string")return"";let t=Lr(e).trim();return!t||Array.from(t).length>36||/[\r\n。！？!?；;]/u.test(t)||Hu.test(t)?"":t}function Cr(e,t){let n=/\/(tag|artist|series|character|group|circle)\/([^/?#]+?)-all\.html(?:[?#]|$)/i.exec(e),r=ts(e);if(!n)return{text:t,ns:r};try{let a=decodeURIComponent(n[2]),o=n[1].toLowerCase()==="tag"&&r?a.slice(r.length+1):a;return{text:Ce(o)||t,ns:r==="circle"?"group":r}}catch{return{text:t,ns:r}}}function bs(){if(!Pn){let e=Sr;Pn=(async()=>{try{let t=await chrome.storage.local.get(ue);e===Sr&&(vt=t[ue]??null,document.documentElement.dataset.heCacheError===ue&&delete document.documentElement.dataset.heCacheError)}catch(t){e===Sr&&(Pn=null),document.documentElement.dataset.heCacheError=ue,console.warn("[hitomi-enhancer] \u8BFB\u53D6\u8BCD\u5E93\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u91CD\u8BD5",t)}})()}return Pn}function vs(e){return e.offlineDict&&e.target==="zh-Hans"?vt:null}function Hr(e,t,n){let r=Ce(e),a=t==="tag"?/^(male|female|mixed|other):(.+)$/.exec(r):null,o=a?.[2]??r,s=a?.[1]??(t==="series"?"parody":t==="tag"?void 0:t),c=vs(n),d=An(c,o,s);if(d)return d;if(n.offlineDict&&n.target==="zh-Hans"){let f=qt(o,s),b=Ft.get(f);if(b)return Mn(o,s,b);if(!Ft.has(f))return e}let u=Ot(_e[vo(o,n.target)])||Ot(Ae[Ge(o,n.target)]);return u?n.target==="zh-Hans"?Mn(o,s,u):u:e}function Ir(e,t){return t.offlineDict?co(e,vt?.map??null):co(e,null)}function ys(e,t){return t.offlineDict?so(e,vt?.map??null):so(e,null)}function Iu(e){if(uo&&us===e)return uo;let t=new Map;for(let[n,r]of Object.entries(e.map??{})){let a=Lr(r).trim().toLowerCase();if(!a)continue;let o=(n.includes(":")?n.slice(n.indexOf(":")+1):n).trim().toLowerCase();if(!o||o===a)continue;let s=t.get(a);s||(s=new Set,t.set(a,s)),s.size<24&&s.add(o)}return us=e,uo=t,t}function ws(e){let t=Ce(e??"");if(!t)return[];let n=new Set([t]),r=vt;if(r?.map){let a=s=>{if(!s)return;let c=Ce(Lr(s));c&&n.size<24&&n.add(c)};if(a(r.map[t]),!t.includes(":"))for(let s of Ru)a(r.map[`${s}:${t}`]);let o=Iu(r).get(t);if(o)for(let s of o)n.size<24&&n.add(s)}return[...n].filter(Boolean)}async function Du(e,t){let n=[...new Set(e)].filter(a=>!Ae[Ge(a,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${a?a.ok?"ok":"fail:"+(a.error??""):"undef"}`,a?.ok&&a.map){let o=Object.entries(a.map).filter(([,s])=>s);for(let[s,c]of o){let d=Ge(s,t.target);Ae[d]=c,Pr.set(d,c),Ar++}o.length&&Mu(),o.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(a){r.dataset.heTrLog+=`|err:${a instanceof Error?a.message:String(a)}`}}function $u(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){let o=a.parentElement;if(!o)return NodeFilter.FILTER_REJECT;let s=o.tagName;if(s==="SCRIPT"||s==="STYLE"||s==="TEXTAREA"||s==="INPUT"||o.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(a.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:go[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let a of n){let o=a.nodeValue??"",s=o.trim(),c=go[s];if(!c)continue;let d=/^\s*/.exec(o)?.[0]??"",u=/\s*$/.exec(o)?.[0]??"";a.nodeValue=d+c+u}}function xs(e){Mr=e}function hs(e,t){return new Set([...new Set([...Object.keys(e),...Object.keys(t)])].filter(n=>e[n]!==t[n]))}function Nu(e,t){e.dataset.heOrig||(e.dataset.heOrig=t)}function ks(e=document){Me++,bt=null,e.querySelectorAll("a[data-he-orig]").forEach(o=>{let s=o.dataset.heOrig??"";s&&(o.textContent=s),delete o.dataset.heOrig,delete o.dataset.heTr,delete o.dataset.hePending,o.title&&o.removeAttribute("title")}),e.querySelectorAll(".he-tr-title, .he-tr-row").forEach(o=>o.remove()),e.querySelectorAll("[data-he-tr], [data-he-pending]").forEach(o=>{delete o.dataset.heTr,delete o.dataset.hePending});let t={};for(let[o,s]of Object.entries(go))s in t||(t[s]=o);let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let s=o.parentElement;if(!s)return NodeFilter.FILTER_REJECT;let c=s.tagName;return c==="SCRIPT"||c==="STYLE"||c==="TEXTAREA"||c==="INPUT"||s.closest("#hitomi-enhancer-sidebar, .he-reader")?NodeFilter.FILTER_REJECT:t[(o.nodeValue??"").trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),r=[],a;for(;a=n.nextNode();)r.push(a);for(let o of r){let s=o.nodeValue??"",c=t[s.trim()];if(!c)continue;let d=/^\s*/.exec(s)?.[0]??"",u=/\s*$/.exec(s)?.[0]??"";o.nodeValue=d+c+u}}function Ou(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}function qu(e,t){let n=e.trim(),r=t.trim();return r&&r!==n?"\u539F\u6587\uFF1A"+n+`
\u8BD1\u540D\uFF1A`+r:n}async function zu(e){let t=[...new Map(e.map(n=>[qt(n.text,n.ns),n])).values()].filter(n=>!Ft.has(qt(n.text,n.ns)));for(let n=0;n<t.length;n+=256){let r=t.slice(n,n+256);try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-bundled-tags",queries:r});if(a?.ready&&a.labels?.length===r.length){let o=a.labels;r.forEach((s,c)=>Ft.set(qt(s.text,s.ns),o[c]))}}catch{}}}async function _s(e,t){let n=bt;if(n&&(n.tags!==t.tags||n.target!==t.target||n.offlineDict!==t.offlineDict)){Me++;for(let h of e.querySelectorAll(bo))h.dataset.heOrig&&(h.textContent=h.dataset.heOrig,h.title=h.dataset.heOrig),delete h.dataset.heTr,delete h.dataset.hePending}if(bt=t,!t.tags)return;let a=Me;if(await bs(),a!==Me||(await Promise.all([ps(),Au()]),a!==Me))return;let o=vs(t),s=[...e.querySelectorAll(bo)],c=t.offlineDict&&t.target==="zh-Hans";if(c){let h=s.filter(m=>!m.dataset.heTr&&!m.dataset.hePending).map(m=>Cr(m.getAttribute("href")??"",Ce(m.dataset.heOrig??m.textContent??""))).filter(({text:m,ns:w})=>m&&!An(o,m,w));if(await zu(h),a!==Me)return}let d=[],u=!1,f=(h,m,w,_)=>{let{text:M,ns:k}=Cr(h.getAttribute("href")??"",m.replace(/[♂♀]/g,"").trim()),E=t.target==="zh-Hans"?Mn(M,k,w):w;Nu(h,m),h.textContent=E+Ou(m),h.title=qu(m,E),h.dataset.heTr=_};for(let h of s){if(h.dataset.heTr||h.dataset.hePending)continue;let m=h.dataset.heOrig??(h.textContent??"").trim(),w=m.replace(/[♂♀]/g,"").trim(),{text:_,ns:M}=Cr(h.getAttribute("href")??"",w);if(!_)continue;let k=An(o,_,M)||(c?Ft.get(qt(_,M)):null);if(k){f(h,m,k,"dict");continue}if(h.dataset.heOrig&&h.textContent!==m&&(h.textContent=m,h.title=m),!/[a-zA-Z぀-ヿ㐀-鿿가-힯]/u.test(_)||c&&!Ft.has(qt(_,M)))continue;let E=vo(_,t.target),I=Ot(_e[E]);!I&&Object.hasOwn(_e,E)&&(delete _e[E],jt.set(E,null),zt++,u=!0);let W=I||Ot(Ae[Ge(_,t.target)])||Ot(Ae[Ge(w,t.target)]);W?f(h,m,W,"auto"):gs.has(E)||(h.dataset.hePending="1",d.push({el:h,raw:m,text:_,key:E}))}u&&po();let b=()=>{document.documentElement.dataset.heDict=c?"hit:"+s.filter(h=>h.dataset.heTr==="dict").length:"off",document.documentElement.dataset.heAutoTags="hit:"+s.filter(h=>h.dataset.heTr==="auto").length};if(b(),d.length!==0){t.offlineDict&&t.target==="zh-Hans"&&chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{});try{let h=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",purpose:"tag",texts:[...new Set(d.map(w=>w.text))],to:t.target,provider:t.provider});if(a!==Me)return;let m=!1;for(let{el:w,raw:_,text:M,key:k}of d){if(!w.isConnected)continue;let E=h?.ok&&h.map&&Object.hasOwn(h.map,M)?h.map[M]:void 0,I=Ot(E);I?(f(w,_,I,"auto"),_e[k]!==I&&(_e[k]=I,jt.set(k,I),zt++,m=!0)):E!==void 0&&gs.add(k)}m&&po(),b()}catch{}finally{a===Me&&d.forEach(({el:h})=>{delete h.dataset.hePending})}}}function fs(e){if(e.dataset.heTr==="1")return!0;let t=e.nextElementSibling;return!!t&&t.classList.contains("he-tr-row")}function Fu(e){let t=document.createElement("div");return t.className="he-tr-row",t.textContent=e,t}function ho(e,t){!e.isConnected||e.nextElementSibling?.classList.contains("he-tr-row")||e.insertAdjacentElement("afterend",Fu(t))}async function Bu(e,t){if(t.titles){await ps();for(let n=0;n<6;n++)if(!await Gu(e,t))return}}async function Gu(e,t){let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null,a=d=>{let u=d.querySelectorAll(".he-tr-title");if(!u.length)return;let f=u[0].textContent?.trim();u.forEach(b=>b.remove()),f?(ho(d,f),d.dataset.heTr="1"):d.nextElementSibling?.classList.contains("he-tr-row")||delete d.dataset.heTr};if(r&&a(r),r&&!fs(r)&&!r.dataset.hePending){let d=r.cloneNode(!0);d.querySelector(".he-detail-pages")?.remove();let u=(d.textContent??"").trim();u.length>2&&(r.dataset.hePending="1",n.push({host:r,text:u}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].filter(d=>(a(d),!fs(d)&&!d.dataset.hePending)),s=o.slice(0,ju);for(let d of s){let u=d.cloneNode(!0);u.querySelector(".he-pages")?.remove();let f=(u.textContent??"").trim();f.length<2||(d.dataset.hePending="1",n.push({host:d,text:f}))}if(n.length===0)return!1;let c=[];for(let d of n){let u=Ae[Ge(d.text,t.target)];u?(ho(d.host,u),d.host.dataset.heTr="1",delete d.host.dataset.hePending):c.push(d)}if(c.length===0)return o.length>s.length;await Du(c.map(d=>d.text),t);for(let d of c){let u=Ae[Ge(d.text,t.target)];u&&d.host.isConnected&&(ho(d.host,u),d.host.dataset.heTr="1"),delete d.host.dataset.hePending}return o.length>s.length}async function yo(e,t){$u(t.ui),await Promise.all([_s(e,t),Bu(e,t)])}var go,Ge,tt,Ae,fo,Ar,ss,Pr,cs,_e,mo,zt,ds,jt,vo,vt,Pn,Sr,bt,Me,Hu,us,uo,Ru,bo,Mr,gs,Ft,qt,ju,wo=N(()=>{"use strict";Qe();rs();ls();go={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ge=(e,t)=>`${t}|${e}`,tt="translateCache",Ae={},fo=!1,Ar=0,ss=0,Pr=new Map,cs=new Map;_e={},mo=!1,zt=0,ds=0,jt=new Map,vo=(e,t)=>`${t}|${e.toLowerCase()}`;vt=null,Pn=null,Sr=0,bt=null,Me=0,Hu=/(?:无法|不能|不便)(?:为你|为您|继续)?(?:提供|协助|翻译|回答|处理)|(?:抱歉|对不起)[，,！!。 ]|敏感(?:内容|主题)|请遵守|\b(?:i (?:can(?:not|'t)|am unable to)|sorry[,!]|as an ai)\b/iu;bs();us=null,uo=null;Ru=["female","male","mixed","other","language","type","parody","character","artist","group","cosplayer","location"];bo='.relatedtags a, .artist-list a, .series-list a, #tags a, #artists a[href*="/artist/"], .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a',Mr=null;chrome.storage.onChanged.addListener((e,t)=>{if(t!=="local"||!e[ye]&&!e[tt]&&!e[ue])return;let n=new Set,r=new Set;if(e[ye]){let s=Hn(e[ye].newValue,jt);n=hs(_e,s),_e=s,zt++,mo=!0}if(e[tt]){let s=Hn(e[tt].newValue,Pr);r=hs(Ae,s),Ae=s,Ar++,fo=!0}let a=[...document.querySelectorAll(bo)],o=!!e[ue];if(o){Me++,Sr++,vt=e[ue].newValue??null,Pn=Promise.resolve(),Pu(vt);for(let s of a)delete s.dataset.heTr,delete s.dataset.hePending}else if(bt?.tags&&(n.size||r.size)){let s=bt.target,c=a.filter(d=>{let f=(d.dataset.heOrig??(d.textContent??"").trim()).replace(/[♂♀]/g,"").trim(),{text:b}=Cr(d.getAttribute("href")??"",f);return d.dataset.heTr!=="dict"&&(n.has(vo(b,s))||r.has(Ge(b,s))||r.has(Ge(f,s)))});if(c.length)Me++,a.forEach(d=>{delete d.dataset.hePending}),c.forEach(d=>{d.dataset.heTr==="auto"&&delete d.dataset.heTr});else{Mr?.();return}}else if(!o)return;bt?.tags?_s(document,bt).then(()=>Mr?.()):Mr?.()});gs=new Set,Ft=new Map,qt=(e,t)=>(t??"")+":"+e;ju=15});function Bt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Ku(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=In.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=Bt(r[2]);t.add(o),t.add(`${a}:${o}`),a==="tag"&&o.includes(":")&&t.add(o.slice(o.indexOf(":")+1))}),[...t]}function Cs(e){let t=Uu.find(o=>e.classList.contains(o))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",a=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Ku(e),pages:a}}function Ms(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function nt(e,t){return e.split("|").map(r=>r.split("&").map(a=>a.trim())).filter(r=>r.length>0&&r.every(Boolean)).map(r=>r.map(a=>a.toLowerCase())).some(r=>r.every(a=>t.some(o=>o===a||o.endsWith(":"+a))))}function As(){let e=/^\/tag\/(.+?)-all\.html$/i.exec(location.pathname);return e?Bt(e[1]):null}function Po(e,t){return!de(e)&&!/[&|]/.test(e)&&nt(e,[t,"tag:"+t])}function Wu(e,t,n){if(t.length===0)return!1;let r=n?t.filter(a=>!Po(a,n)):t;return Yu(e.slugs,r)||r.some(a=>nt(a,e.slugs))}function Yu(e,t){return e.some(n=>Ms(n,t))}function Vu(e,t){let n=t?e.pagesByType?.[t]:void 0;return n&&(n.min>0||n.max>0)?n:{min:e.minPages,max:e.maxPages}}function Ju(e,t){if(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language))return!1;if(e.pages>0){let{min:n,max:r}=Vu(t,e.type);if(n>0&&e.pages<n||r>0&&e.pages>r)return!1}return!(t.blacklist.length>0&&e.slugs.some(n=>Ms(n,t.blacklist)))}function Ho(e,t){let n=[...e.querySelectorAll(Ao)],r=t.filter,a=t.highlight?.blocked??[],o=As();So=t;let s={total:n.length,visible:0,types:{},languages:{}},c=0;return n.forEach(d=>{let u=Cs(d);u.type&&(s.types[u.type]=(s.types[u.type]??0)+1),u.language&&(s.languages[u.language]=(s.languages[u.language]??0)+1);let f=!Wu(u,a,o)&&!dh(d,a)&&(!r.enabled||Ju(u,r));f?d.classList.remove(Es):d.classList.add(Es);let b=f?"":"none";d.style.display!==b&&(d.style.display=b),f?s.visible++:c++}),{stats:s,hidden:c,allHidden:n.length>0&&s.visible===0}}function Hs(e){Ps=e}function Is(){let e=So?.filter;if(!e)return;let t=Object.values(e.pagesByType??{}).some(n=>n&&(n.min>0||n.max>0));e.minPages<=0&&e.maxPages<=0&&!t||xo||(xo=window.setTimeout(()=>{xo=0;let n=So;if(!n)return;let r=Ho(document,n);try{Ps?.(r),document.documentElement.dataset.heRefilter=String(Date.now())}catch{}},Xu))}function Zu(e){let t=In.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=Bt(t[2]);return{slug:r,kind:n,name:r}}function Qu(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function eh(e){let t=Dr?.picking??"off";if(t==="off"||ko)return;let n=e.target,r=n?.closest?.(Rs),a=r?null:n?.closest?.(Io);if(!r&&!a)return;let o=null;if(r){let c=Zu(r);c&&(o=c.slug)}else if(a){let c=a.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(u=>u.remove());let d=Xa(c.textContent??"");d&&(o=d)}if(!o)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let s=o;ko=!0;try{let c=await It(),d=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",u=[...c.highlight[d]],f=u.indexOf(s);f>=0?u.splice(f,1):u.push(s);let b={...c,highlight:{...c.highlight,[d]:u}};await ft(b),Dr=b.highlight,$r(document,b.highlight),Qu(r??a)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{ko=!1}}function Ro(){Ts||(Ts=!0,document.addEventListener("click",e=>void eh(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(Io);if(!r)return;let a=Xa(Os(r));if(a)try{t.setData(th,a),t.setData("text/plain",a)}catch{}},!0))}function nh(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(Rs).forEach(n),document.querySelectorAll(Io).forEach(n)}function Ss(e){return e.filter(t=>!de(t)&&rh.test(t))}function _o(e,t){return t?[...Ss(e),...e.filter(n=>Po(n,t))]:Ss(e)}function Eo(e){return e.toLowerCase().split(/[&|]/).map(t=>t.trim()).filter(Boolean)}function oh(e){let t=In.exec(e.getAttribute("href")??"");if(!t)return[];let n=t[1].toLowerCase(),r=Bt(t[2]);return[r,n==="tag"&&r.includes(":")?r.slice(r.indexOf(":")+1):r]}function To(e,t){return t.some(n=>n===e||n.endsWith(":"+e))}function $o(e){e.querySelectorAll(Ls.map(t=>"."+t).join(", ")).forEach(t=>{t.classList.remove(...Ls)}),e.querySelectorAll("."+Mo).forEach(t=>t.classList.remove(Mo))}function ih(e,t){$o(e);let n=As(),r=_o(t.favorite??[],n),a=_o(t.disliked??[],n),o=_o(t.blocked??[],n);r.length===0&&a.length===0&&o.length===0||e.querySelectorAll(Ao).forEach(s=>{let c=Cs(s),d=o.filter(k=>nt(k,c.slugs)),u=d.length>0,f=u?[]:a.filter(k=>nt(k,c.slugs)),b=f.length>0,h=!u&&!b?r.filter(k=>nt(k,c.slugs)):[],m=h.length>0;if(!u&&!b&&!m)return;s.classList.toggle("he-card-blk",u),s.classList.toggle("he-card-dis",b),s.classList.toggle("he-card-fav",m),n&&[...d,...f,...h].some(k=>Po(k,n))&&s.querySelectorAll(ah).forEach(k=>k.classList.add(Mo));let w=d.flatMap(Eo),_=f.flatMap(Eo),M=h.flatMap(Eo);s.querySelectorAll($s).forEach(k=>{let E=oh(k);if(E.length===0)return;let I=w.some(V=>To(V,E)),W=!I&&_.some(V=>To(V,E)),ee=!I&&!W&&M.some(V=>To(V,E));I?(k.classList.add("he-blk"),k.classList.remove("he-dis","he-fav")):W?k.classList.contains("he-blk")||(k.classList.add("he-dis"),k.classList.remove("he-fav")):ee&&!k.classList.contains("he-blk")&&!k.classList.contains("he-dis")&&k.classList.add("he-fav"),(I||W||ee)&&!k.title&&(k.title=k.textContent?.trim()||"")})})}function $r(e,t){Dr=t;let n=e.querySelectorAll($s);nh(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...Co)),e.querySelectorAll(Do).forEach(c=>c.classList.remove(...Co)),$o(e);return}let a=Lo(r),o=Lo(t.disliked??[]),s=Lo(t.favorite??[]);n.forEach(c=>{let d=In.exec(c.getAttribute("href")??"");if(!d)return;let u=d[1].toLowerCase(),f=Bt(d[2]),b=[f,u==="tag"&&f.includes(":")?f.slice(f.indexOf(":")+1):f],h=a.some(_=>nt(_,b)),m=o.some(_=>nt(_,b)),w=s.some(_=>nt(_,b));c.classList.toggle("he-blk",h),c.classList.toggle("he-dis",!h&&m),c.classList.toggle("he-fav",!h&&!m&&w),(h||m||w)&&(c.title=c.title||c.textContent?.trim()||"")}),ch(e,t),ih(e,t)}function Lo(e){return e.filter(t=>!de(t))}function Ns(e){let t=Os(e),n="",r=e.closest("h1.lillie, #gallery-brand");if(r){let a=r.nextElementSibling;a?.classList.contains("he-tr-row")?n=a.textContent??"":n=r.querySelector(".he-tr-title")?.textContent??""}return`${t}
${n}`.toLowerCase()}function lh(e){return e.filter(de).map(vr).map(t=>t.trim().toLowerCase()).filter(Boolean)}function sh(e){return e.filter(t=>!de(t)&&!/[&|]/.test(t)).map(t=>t.trim().toLowerCase()).filter(Boolean)}function Rr(e,t){if(!e.length||!t)return!1;for(let n of lh(e)){if(t.includes(n))return!0;for(let r of ws(n))if(r&&t.includes(r))return!0}return sh(e).some(n=>t.includes(n))}function ch(e,t){let n=e.querySelectorAll(Do);if(n.length===0)return;let r=t.favorite??[],a=t.disliked??[],o=t.blocked??[];n.forEach(s=>{let c=Ns(s);if(!c.trim())return;let d=Rr(o,c),u=!d&&Rr(a,c),f=!d&&!u&&Rr(r,c);s.classList.toggle("he-blk",d),s.classList.toggle("he-dis",u),s.classList.toggle("he-fav",f)})}function Os(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function dh(e,t){if(t.length===0)return!1;let n=e.querySelector(Do);if(!n)return!1;let r=Ns(n);return r.trim()?Rr(t,r):!1}function qs(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=In.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=Bt(r[2]);if(!o||!n.closest(Ds))return;let s=!!n.closest("#artists, .gallery-info #groups")&&["artist","group","circle"].includes(a),c=t.get(o);c?(c.count+=1,s&&(c.currentCredit=!0,c.kind=a)):t.set(o,{slug:o,kind:a,count:1,...s?{currentCredit:!0}:{}})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}function Nr(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=uh,document.head.appendChild(e)}function zs(){document.getElementById("hitomi-enhancer-css")?.remove()}function js(e=document){e.querySelectorAll(".he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash").forEach(t=>{t.classList.remove(...Co,...hh)}),$o(e),Dr=null,delete document.documentElement.dataset.hePicking}function Fs(){try{let e=document.documentElement,t=[...document.querySelectorAll(Ao)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,a)=>{let o=r.querySelector("h1.lillie");if(!o)return;let s=r.getBoundingClientRect(),c=o.getBoundingClientRect(),d=Math.round(c.left-s.left);d>gh&&n.push(`#${a} h1\u504F\u79FB${d}px`);let u=r.querySelectorAll(".dj-img-cont").length;u>1&&n.push(`#${a} \u5C01\u9762\u5BB9\u5668${u}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var Ao,Uu,Es,In,Xu,So,xo,Ps,Rs,Io,Dr,Ts,ko,th,Co,Ds,$s,Do,rh,Ls,Mo,ah,uh,hh,gh,No=N(()=>{"use strict";kn();Za();wo();Ao=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Uu=["dj","manga","acg","cg","imageset","anime"],Es="he-filtered",In=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;Xu=250,So=null,xo=0,Ps=null;Rs=".relatedtags a, .artist-list a, .series-list a, #related-content a, #artists a, .gallery-info ul.tags a, .gallery-info ul.comma-list a, .gallery-info #groups a",Io=".gallery-content > div > h1.lillie > a, #gallery-brand > a",Dr=null,Ts=!1,ko=!1;th="application/x-he-title";Co=["he-fav","he-dis","he-blk"],Ds=".relatedtags, .artist-list, .series-list, #related-content, #artists, .gallery-info ul.tags, .gallery-info ul.comma-list, .gallery-info #groups, .dj-desc .he-chars",$s=Ds.split(", ").map(e=>`${e} a`).join(", "),Do=".gallery-content > div > h1.lillie > a, #gallery-brand > a",rh=/[&|]/,Ls=["he-card-fav","he-card-dis","he-card-blk"],Mo="he-search-related",ah='h1.lillie > a, a[href*="/artist/"]';uh=`
/* \u9AD8\u4EAE/\u5C4F\u853D\u914D\u8272\u4E0E\u7AD9\u70B9\u4FDD\u6301\u540C\u4E00\u57FA\u8C03\uFF1A\u7AD9\u70B9\u7684\u6309\u94AE\u662F #53617b / #29313e \u8FD9\u7C7B\u4F4E\u9971\u548C\u6DF1\u8272\uFF0C
   \u6240\u4EE5\u8FD9\u91CC\u4E0D\u7528 GitHub \u90A3\u79CD\u4EAE\u7EFF\u4EAE\u7EA2\uFF08#3fb950 / #f85149 \u592A\u523A\u773C\uFF09\uFF0C\u6539\u6210\u540C\u660E\u5EA6\u7684\u58A8\u7EFF\u4E0E\u6697\u7EA2\u3002 */
/* \u7EC4\u5408\u6807\u7B7E\u89C4\u5219\u547D\u4E2D\u6574\u5F20\u5361\u7247\u65F6\uFF0C\u7528\u5DE6\u4FA7\u8272\u6761\u63D0\u793A\uFF0C\u4E0D\u6539\u53D8\u7AD9\u70B9\u5361\u7247\u5E03\u5C40\u3002 */
.gallery-content > .he-card-fav{box-shadow:inset 3px 0 #4a7c59}
.gallery-content > .he-card-dis{box-shadow:inset 3px 0 #8f3a3a}
.gallery-content > .he-card-blk{box-shadow:inset 3px 0 #5b6472}
/* \u5173\u8054\u6807\u9898/\u4F5C\u8005\u53EA\u52A0\u5185\u5D4C\u4E2D\u6027\u8272\u8FB9\u6846\uFF1B\u76F4\u63A5\u547D\u4E2D\u7684\u94FE\u63A5\u4FDD\u7559\u81EA\u8EAB\u914D\u8272\u3002 */
.he-search-related:not(.he-fav,.he-dis,.he-blk){outline:1px dashed #9aa4b2;outline-offset:-1px}
.he-fav{background-color:#4a7c59 !important;color:#fff !important}
.he-fav:hover{background-color:#3d6849 !important}
.he-dis{background-color:#8f3a3a !important;color:#fff !important}
.he-dis:hover{background-color:#7a2f2f !important}
/* \u5C4F\u853D\uFF1A\u6BD4\u538C\u6076\u66F4\u6C89\uFF0C\u6DF1\u7070\u5E95 + \u5220\u9664\u7EBF\uFF0C\u4E00\u773C\u80FD\u533A\u5206\u300C\u53EA\u662F\u4E0D\u559C\u6B22\u300D\u548C\u300C\u76F4\u63A5\u4E0D\u770B\u300D */
.he-blk{background-color:#5b6472 !important;color:#dfe4ea !important;text-decoration:line-through !important}
.he-blk:hover{background-color:#4a5260 !important}
/* \u6807\u9898\u94FE\u63A5\u53EF\u80FD\u8DE8\u884C\uFF1A\u5185\u5D4C\u9634\u5F71\u4F1A\u9732\u51FA\u7EFF\u6761\uFF0C\u80CC\u666F\u8272\u4E5F\u4F1A\u5728\u6BCF\u884C\u5F62\u6210\u4E0D\u8FDE\u7EED\u8272\u5757\u3002
   \u4FDD\u7559\u4F5C\u54C1\u7C7B\u578B\u8272\u5E26\u4E0E\u539F\u6587\u5B57\u8272\uFF1B\u4EC5\u7528\u6587\u5B57\u7EBF\u578B\u533A\u5206\u72B6\u6001\uFF0C\u4E0D\u5F71\u54CD\u6807\u7B7E\u548C\u4F5C\u8005\u7684\u4E0A\u8272\u3002 */
.gallery-content h1.lillie > a:is(.he-fav,.he-dis,.he-blk,.he-search-related),
#gallery-brand > a:is(.he-fav,.he-dis,.he-blk,.he-search-related){background-color:transparent !important;box-shadow:none !important;color:inherit !important;text-underline-offset:.12em;text-decoration-thickness:1px !important}
.gallery-content h1.lillie > a.he-fav,
#gallery-brand > a.he-fav{text-decoration:underline solid currentColor !important}
.gallery-content h1.lillie > a.he-dis,
#gallery-brand > a.he-dis{text-decoration:underline dashed currentColor !important}
.gallery-content h1.lillie > a.he-blk,
#gallery-brand > a.he-blk{text-decoration:line-through solid currentColor !important}
/* \u641C\u7D22\u5173\u8054\u6807\u9898\u6539\u7528\u70B9\u72B6\u4E0B\u5212\u7EBF\uFF0C\u7126\u70B9\u72B6\u6001\u4ECD\u4FDD\u7559\u6D4F\u89C8\u5668/\u591C\u95F4\u6A21\u5F0F\u7684\u53EF\u89C1\u8F6E\u5ED3\u3002 */
.gallery-content h1.lillie > a.he-search-related:not(.he-fav,.he-dis,.he-blk),
#gallery-brand > a.he-search-related:not(.he-fav,.he-dis,.he-blk){text-decoration:underline dotted currentColor !important}
.gallery-content h1.lillie > a.he-search-related:not(.he-fav,.he-dis,.he-blk):not(:focus-visible),
#gallery-brand > a.he-search-related:not(.he-fav,.he-dis,.he-blk):not(:focus-visible){outline:none}
/* \u6807\u7B7E\u62FE\u53D6\u6A21\u5F0F\uFF1A\u6807\u7B7E\u53D8\u6210\u53EF\u70B9\u72B6\u6001\uFF0C\u58A8\u7EFF=\u6536\u85CF\u3001\u6697\u7EA2=\u538C\u6076\u3001\u6DF1\u7070=\u5C4F\u853D */
.he-pick{cursor:crosshair;outline:1px dashed #9aa4b2;outline-offset:2px;border-radius:3px}
.he-pick-fav{outline-color:#4a7c59}
.he-pick-dis{outline-color:#8f3a3a}
.he-pick-blk{outline-color:#5b6472}
.he-pick:hover{outline-width:2px}
.he-pick-flash{animation:he-pick-flash .32s ease-out}
@keyframes he-pick-flash{from{transform:scale(1.12)}to{transform:scale(1)}}
/* \u9875\u6570\u5FBD\u7AE0\uFF1A\u5217\u8868\u9875\u4E0E\u8BE6\u60C5\u9875\u7EDF\u4E00\u6210\u300C(N)\u300D\u524D\u7F00\u3001\u7EDF\u4E00\u653E\u5728\u6807\u9898\u6587\u5B57\u4E4B\u524D\uFF0C
   \u89C6\u89C9\u4E0A\u5E76\u5165\u6807\u9898\uFF0C\u4E0D\u518D\u7528\u84DD\u8272\u80F6\u56CA\uFF08\u84DD\u8272\u5757\u4F1A\u8BA9\u6807\u9898\u884C\u663E\u5F97\u7A81\u5140\uFF09 */
.he-pages,.he-detail-pages{display:inline;margin-right:6px;font-style:normal;font-weight:400;opacity:.72;font-variant-numeric:tabular-nums;vertical-align:baseline}
/* \u6807\u9898\u680F\u5FC5\u987B\u7EB5\u5411\u6392\uFF1A\u9875\u6570\u5FBD\u7AE0 \u2192 \u539F\u6587 \u2192 \u8BD1\u6587\u3002
   \u7AD9\u70B9\u67D0\u4E2A\u5206\u652F\uFF08\u6216\u624B\u673A\u6D4F\u89C8\u5668\uFF09\u4F1A\u628A #gallery-brand \u53D8\u6210 flex row\uFF0C\u5B50\u9879\u88AB\u538B\u5230\u300C\u6700\u5C0F\u5185\u5BB9\u5BBD\u5EA6\u300D\uFF0C
   \u5B9E\u6D4B\u624B\u673A\u4E0A\u6574\u5757\u6807\u9898\u7AD6\u6210\u4E00\u6761\u4E00\u6761\u7684\u7A84\u5217\u3001\u8BD1\u6587\u5E76\u6392\u5728\u539F\u6587\u53F3\u4FA7\uFF08v0.8.2 \u7528\u6237\u622A\u56FE\uFF09\u3002
   \u8FD9\u91CC\u76F4\u63A5\u628A\u663E\u793A\u7C7B\u578B\u9489\u6210 block\uFF0C\u4E0D\u4F9D\u8D56\u7AD9\u70B9 h1 \u7684 display\u3002 */
#gallery-brand{display:block !important}
#gallery-brand > a,#gallery-brand > .he-detail-pages{display:inline}
/* \u5217\u8868\u5361\u7684\u8BD1\u6587\u6539\u6210**\u72EC\u7ACB\u884C**\uFF0C\u4E0D\u518D\u585E\u8FDB h1.lillie \u5185\u90E8\uFF08v0.9.0\uFF09\u3002
   \u4E3A\u4EC0\u4E48\uFF1Ah1 \u662F\u7AD9\u70B9\u7684\u300C\u8272\u5E26\u300D\uFF08padding-left:300px\uFF0C\u684C\u9762 300 / \u624B\u673A 10\uFF09\uFF0C\u8BD1\u6587\u6302\u8FDB\u53BB\u4F1A\u628A
   \u8272\u5E26\u6491\u9AD8 \u2014\u2014 \u5B9E\u6D4B\u624B\u673A\u7AEF h1 \u4ECE 32px \u6DA8\u5230 73~143px\uFF0C\u800C\u5C01\u9762 .dj-img-cont \u662F\u7EDD\u5BF9\u5B9A\u4F4D\u5728
   top:60px \u7684\uFF0C\u8272\u5E26\u4E00\u6DA8\u5C31\u538B\u4F4F\u5C01\u9762\u3002\u8BD1\u6587\u642C\u51FA\u6765\u540E h1 \u56DE\u5230\u53EA\u627F\u8F7D\u539F\u6587\uFF0C\u9AD8\u5EA6\u7531\u539F\u6587\u81EA\u5DF1\u51B3\u5B9A\u3002 */
.he-tr-row{margin:2px 0 0;padding:3px 8px;background:rgba(48,66,95,.10);border-radius:3px;color:#30425f;word-break:break-word}
#gallery-brand + .he-tr-row{display:block;max-width:100%}
.gallery-content > div > .he-tr-row{padding:3px 4px 3px 300px;font-size:13px;line-height:1.5;font-weight:400;color:#30425f;text-transform:none;letter-spacing:0}
/* \u5217\u8868\u5361\u6807\u9898\u540C\u7406\uFF1Ah1.lillie \u91CC\u53EA\u6709\u9875\u6570\u5FBD\u7AE0\u4E0E\u539F\u6587\uFF0C\u4E00\u65E6\u88AB flex \u5316\u4E5F\u4F1A\u7AD6\u6392 */
.gallery-content h1.lillie{display:block !important}
.he-jump{width:62px;margin-left:8px;padding:2px 6px;border:1px solid #d0d7de;border-radius:5px;font-size:12px}
/* \u5217\u8868\u6807\u9898\u81EA\u52A8\u6362\u884C\uFF08\u5BF9\u9F50 430203 \u7684\u884C\u4E3A\uFF09 */
.gallery-content > div > h1.lillie{white-space:normal}
#gallery-brand{white-space:normal;word-break:break-word}
/* ---------- \u624B\u673A\u7AEF\u5217\u8868\u5361\uFF1A\u5C01\u9762\u6539\u6D41\u5F0F\uFF0C\u4E0D\u518D\u538B\u6807\u9898\uFF08v0.7.6\uFF09 ----------
   \u4E3A\u4EC0\u4E48\u52A0\uFF1A\u7AD9\u70B9\u5728 \u2264768px \u628A\u5C01\u9762 .dj-img-cont \u7EDD\u5BF9\u5B9A\u4F4D\u5230\u5361\u7247\u9876\u90E8 60px\uFF0C\u518D\u7528
   .dj-content{padding-top:240px} \u7ED9\u5B83\u8BA9\u4F4D \u2014\u2014 \u8FD9\u5957\u51E0\u4F55\u53EA\u5BF9\u300C\u6807\u9898\u4E00\u884C\u300D\u6210\u7ACB
   \uFF08h1 32px + \u4F5C\u8005\u884C 25px \u2248 60px\uFF09\u3002\u6269\u5C55\u628A\u6807\u9898\u6539\u6210\u6362\u884C\u3001\u53C8\u8FFD\u52A0\u4E00\u884C\u8BD1\u6587\u540E\uFF0C
   h1 \u6DA8\u5230 79~143px\uFF0C\u5C01\u9762\u7167\u65E7\u505C\u5728 60px\uFF0C\u4E8E\u662F\u538B\u4F4F\u6807\u9898\u4E0E\u4F5C\u8005\u884C
   \uFF08\u5B9E\u6D4B 390px \u524D\u516D\u5F20\u5361\u5206\u522B\u538B 49/53/58/113/49/58px\uFF09\u3002
   \u6539\u6210\u7EB5\u5411\u6D41\u5F0F\u540E\u5361\u7247\u9AD8\u5EA6\u7531\u5185\u5BB9\u51B3\u5B9A\uFF0C1~3 \u884C\u6807\u9898\u90FD\u4E0D\u91CD\u53E0\uFF08\u5B9E\u6D4B bad=0\uFF09\u3002

   \u4E3A\u4EC0\u4E48\u7528 order \u800C\u4E0D\u662F\u76F4\u63A5\u6D41\u5F0F\uFF1A\u539F\u7AD9 DOM \u91CC\u5C01\u9762\u662F a.lillie \u7684\u7B2C\u4E00\u4E2A\u5B50\u8282\u70B9\uFF0C
   \u76F4\u63A5\u6D41\u5F0F\u5B83\u4F1A\u8DD1\u5230\u6807\u9898\u4E0A\u9762\uFF1B\u800C\u7AD9\u70B9\u81EA\u5DF1\u7684\u624B\u673A\u7248\u987A\u5E8F\u662F
   \u6807\u9898 \u2192 \u4F5C\u8005\u884C \u2192 \u5C01\u9762 \u2192 \u4FE1\u606F\u8868\uFF0C\u7528 order 1/2/3/4 \u624D\u5BF9\u9F50\u8FD9\u4E2A\u987A\u5E8F\u3002 */
@media (max-width:768px){
  .gallery-content > div{display:flex !important;flex-direction:column !important}
  .gallery-content > div > h1.lillie{order:1 !important}
  .gallery-content > div > .he-tr-row{order:2 !important;padding:3px 10px !important}
  .gallery-content > div > .artist-list{order:3 !important}
  .gallery-content > div > a.lillie{order:4 !important;display:block !important;width:auto !important;height:auto !important}
  .gallery-content > div > .dj-content{order:5 !important;padding-top:0 !important}
  .gallery-content > div > a.lillie > .dj-img-cont{position:relative !important;top:auto !important;left:-15px !important;margin:2px 0 4px !important;float:none !important;display:block !important;width:300px !important;height:220px !important}
}
/* \u6807\u7B7E\u6298\u53E0\u5207\u6362\u5668 */
.he-tag-toggle a{cursor:pointer;font-weight:600;color:#30425f}
.he-tag-toggle a:hover{text-decoration:underline}
/* #progressbar \u7684\u5916\u89C2\u5B8C\u5168\u7531 content/index.tsx \u7684 injectPageStyle() \u8D1F\u8D23\uFF08jQuery-UI \u540C\u6784 + \u539F\u7AD9\u914D\u8272\uFF09\uFF0C
   \u8FD9\u91CC\u4E0D\u8981\u518D\u5199\u4EFB\u4F55 #progressbar / .he-track / .he-fill / .he-text \u89C4\u5219\uFF0C\u907F\u514D\u4E24\u5904 CSS \u4E92\u76F8\u8986\u76D6\u3002 */
/* \u6CE8\u610F\uFF1A\u8FD9\u91CC\u66FE\u7ECF\u6709\u4E00\u6761 .gallery-content .dj-img1{display:flex} \u60F3\u7ED9\u5C01\u9762\u505A\u5782\u76F4\u5C45\u4E2D\uFF0C
   \u4F46\u7AD9\u70B9\u7684 .dj-img1 \u662F position:absolute \u7684\u5C42\u53E0\u5C01\u9762\uFF08.dj-img2 \u505A\u4E66\u9875\u9519\u4F4D\u6548\u679C\uFF09\uFF0C
   \u6539\u6210 flex \u4F1A\u91CD\u65B0\u5E03\u5C40\u5176\u7EDD\u5BF9\u5B9A\u4F4D\u5B50\u5143\u7D20\uFF0C\u5BFC\u81F4\u5C01\u9762\u88AB\u9876\u8D77\u3001\u8DE8\u5361\u7247\u6EA2\u51FA\u3002
   \u5C01\u9762\u6E32\u67D3\u4E00\u5F8B\u4EA4\u56DE\u7AD9\u70B9\u81EA\u5DF1\u8D1F\u8D23\uFF0C\u6269\u5C55\u4E0D\u518D\u5E72\u9884\u3002 */
/* ---------- \u5217\u8868\u5361\u5C01\u9762\u51E0\u4F55\u52A0\u56FA\uFF08v0.6.3\uFF09 ----------
   \u4E3A\u4EC0\u4E48\u52A0\u8FD9\u4E00\u6BB5\uFF1A\u7528\u6237\u73AF\u5883\u91CC\u51FA\u73B0\u8FC7\u300C\u5C01\u9762\u94FA\u5F00\u7EA6 694px\u3001\u8DE8 3 \u5F20\u5361\u3001\u540E\u9762\u5361\u7247\u7684\u6807\u9898\u8272\u5E26
   \u6574\u4F53\u53F3\u79FB 460px\u300D\u7684\u9519\u4F4D\uFF08\u622A\u56FE\u53D6\u8BC1\u89C1 \u9700\u6C42-\u4E09\u7F3A\u9677\u4FEE\u590D-v0.6.3.md\uFF09\u3002\u6269\u5C55\u81EA\u8EAB\u5728\u5E72\u51C0
   profile \u4E0B 22 \u4E2A\u5BBD\u5EA6 + \u65E0\u7F1D\u52A0\u8F7D 200 \u5F20\u5361\u90FD\u590D\u73B0\u4E0D\u51FA\u6765\uFF0C\u5224\u8BFB\u662F\u5916\u90E8\u6837\u5F0F\u628A\u5C01\u9762\u7684\u5B9A\u4F4D
   \u4E0A\u4E0B\u6587\u6253\u6389\u4E86 \u2014\u2014 \u7AD9\u70B9\u7684\u5C01\u9762\u96C6\u7FA4\u5168\u9760\u300C.dj-img-cont \u662F 300\xD7220 \u7684\u7EDD\u5BF9\u5B9A\u4F4D\u76D2\u3001
   .dj-img1/2/back \u7EDD\u5BF9\u5B9A\u4F4D\u951A\u5728\u5B83\u4E0A\u9762\u300D\u8FD9\u4E00\u6761\u94FE\u6761\uFF0C\u4EFB\u4F55\u4E00\u73AF\u88AB\u6539\u6210 static/auto\uFF0C
   \u5C01\u9762\u5C31\u4F1A\u6309\u56FE\u7247\u539F\u59CB\u5C3A\u5BF8\u94FA\u5F00\u5E76\u538B\u4F4F h1 \u4E0E\u4FE1\u606F\u8868\u3002

   \u6240\u4EE5\u8FD9\u91CC\u53EA\u9489\u300C\u5B9A\u4F4D\u65B9\u5F0F + \u5BB9\u5668\u5BBD\u9AD8 + \u53D6\u6D88\u6D6E\u52A8\u300D\u4E09\u4EF6\u4E8B\uFF1A
   - \u4E0D\u9489 left/right/top \u7684\u5177\u4F53\u503C \u2014\u2014 \u7AD9\u70B9\u7528\u5B83\u4EEC\u505A\u5C42\u53E0\u9519\u4F4D\uFF0C\u5199\u6B7B\u4F1A\u7834\u574F\u89C6\u89C9\u6548\u679C\uFF1B
   - \u7EDD\u4E0D\u52A0 overflow:hidden \u2014\u2014 \u7AD9\u70B9\u6709 .dj-img-cont:has(.dj-img2:hover) > .dj-img1{right:-100px}
     \u7684\u60AC\u505C\u6ED1\u51FA\u6548\u679C\uFF0C\u88C1\u6389\u5C31\u4E0D\u662F\u539F\u7AD9\u884C\u4E3A\u4E86\u3002
   \u5B9E\u6D4B\uFF08\u5E72\u51C0\u73AF\u5883\uFF09\uFF1A\u52A0\u8FD9\u4E09\u6761\u524D\u540E\uFF0C\u524D 3 \u5F20\u5361\u7684 h1 \u4F4D\u7F6E/\u5361\u7247\u9AD8\u5EA6/\u5C01\u9762\u5305\u56F4\u76D2\u9010\u5B57\u6BB5\u4E00\u81F4\uFF0C
   \u5373\u4E0D\u6539\u53D8\u6B63\u5E38\u6E32\u67D3\uFF1B\u4EBA\u4E3A\u628A\u5C01\u9762\u6539\u6210 static / \u628A\u5BB9\u5668\u6539\u6210 auto \u7684\u56DB\u79CD\u7834\u574F\u90FD\u80FD\u88AB\u8FD8\u539F\u3002 */
.gallery-content > div{position:relative !important}
.gallery-content .dj-img-cont{position:absolute !important;width:300px !important;height:220px !important;float:none !important;display:block !important}
.gallery-content .dj-img1,.gallery-content .cg-img1,.gallery-content .anime-img1,.gallery-content .imageset-img1,.gallery-content .dj-img2,.gallery-content .cg-img2,.gallery-content .imageset-img2,.gallery-content .anime-img2,.gallery-content .dj-img-back{position:absolute !important;display:block !important;float:none !important}
/* \u9605\u8BFB\u9875\uFF1A\u56FE\u7247\u5BBD\u5EA6\u81EA\u9002\u5E94\u5E76\u5C45\u4E2D\uFF0C\u4FEE\u6389\u7AD9\u70B9 calc(100% - 41px) \u9020\u6210\u7684\u6A2A\u5411\u88C1\u5207 */
#comicImages img{max-width:100%;height:auto;display:block;margin:0 auto}
/* ---------- \u5728\u7EBF\u9605\u8BFB\u6D6E\u5C42 ---------- */
.he-reader{position:fixed;inset:0;z-index:2147483646;background:#111;display:none;flex-direction:column}
.he-reader.on{display:flex}
.he-reading{overflow:hidden !important}
.he-reader-bar{display:flex;align-items:center;gap:12px;padding:8px 14px;background:rgba(20,26,36,.96);color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif;flex:0 0 auto}
.he-reader-title{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.he-reader-count{opacity:.75;font-variant-numeric:tabular-nums}
.he-reader-x{background:none;border:0;color:#e6ebf2;font-size:22px;line-height:1;cursor:pointer;padding:0 4px}
.he-reader-stage{flex:1;display:flex;align-items:center;justify-content:center;overflow:auto;cursor:pointer}
.he-reader-img{max-width:100%;max-height:100%;object-fit:contain;user-select:none}
.he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s}
.he-reader:hover .he-reader-nav{opacity:1}
.he-reader-nav:hover{background:rgba(0,0,0,.6)}
.he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.he-reader-nav:disabled{opacity:0 !important;pointer-events:none}
@media (max-width:768px){
  .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.5}
}
/* \u7AD9\u70B9\u7684\u6807\u7B7E\u6298\u53E0\u7701\u7565\u53F7\uFF08li \u91CC\u7684 ...\uFF09\u9760 JS \u5199\u5185\u8054 display \u85CF\u8D77\u6765\u3002
   \u6211\u4EEC\u7528 class \u85CF\u3001class \u4E00\u5220\u5C31\u8FD8\u539F \u2014\u2014 \u603B\u5F00\u5173\u5173\u95ED\u65F6\u4E0D\u5FC5\u8BB0\u4F4F\u539F\u503C\u518D\u5199\u56DE\u53BB\u3002 */
.he-dots-hidden{display:none !important}
/* ---------- \u88AB\u7B5B\u9009\u9690\u85CF\u7684\u5361\u7247\uFF08v0.8.9\uFF09 ----------
   \u4E3A\u4EC0\u4E48\u4E0D\u80FD\u53EA\u5199\u5185\u8054 display:none\uFF1A\u672C\u6587\u4EF6\u4E0A\u9762\u90A3\u6BB5\u624B\u673A\u7AEF\u5361\u7247\u6837\u5F0F\u91CC\u6709
   \u300C.gallery-content > div{display:flex !important}\u300D\uFF08v0.7.6 \u4FEE\u5C01\u9762\u538B\u6807\u9898\uFF09\uFF0C
   \u800C**\u4F5C\u8005\u6837\u5F0F\u8868\u91CC\u7684 !important \u4F18\u5148\u4E8E\u5185\u8054\u58F0\u660E**\uFF0C\u4E8E\u662F\u624B\u673A\u4E0A\u7B5B\u9009\u5199\u8FDB\u53BB\u7684
   display:none \u88AB\u5B83\u6574\u6761\u76D6\u6389 \u2014\u2014 \u8868\u73B0\u5C31\u662F\u300C\u7EDF\u8BA1\u8BF4\u7B5B\u6389\u4E86\u3001\u9875\u9762\u4E0A\u7167\u6837\u663E\u793A\u300D\uFF0C
   \u684C\u9762\u6CA1\u6709\u90A3\u6761 media query \u6240\u4EE5\u4E00\u76F4\u6B63\u5E38\u3002
   \u8FD9\u91CC\u7528\u66F4\u9AD8\u7684\u9009\u62E9\u5668\u4F18\u5148\u7EA7\uFF08.gallery-content > .he-filtered \u6BD4 .gallery-content > div \u591A\u4E00\u4E2A\u7C7B\uFF09
   \u628A\u300C\u9690\u85CF\u300D\u91CD\u65B0\u538B\u56DE\u6700\u9AD8\uFF0C\u4E24\u6761\u89C4\u5219\u540C\u4E3A !important \u65F6\u4F18\u5148\u5339\u914D\u66F4\u5177\u4F53\u7684\u90A3\u6761\u3002 */
.gallery-content > .he-filtered{display:none !important}
`;hh=["he-pick","he-pick-fav","he-pick-dis","he-pick-blk","he-pick-flash"];gh=40});function Oo(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function Fo(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function ph(e,t){e.querySelectorAll(mh).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(Fo(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){Oo(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],a=r.find(f=>(f.textContent??"").trim().replace(/\./g,"")===""&&(f.textContent??"").includes(".")),o=r.filter(f=>f.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",a&&a.classList.add("he-dots-hidden"),Oo(n);return}if(n.dataset.heFold==="1"||o.length===0)return;n.dataset.heFold="1";let s=o.length;a&&a.classList.add("he-dots-hidden");let c=document.createElement("li");c.className="he-tag-toggle";let d=document.createElement("a");d.setAttribute("role","button"),d.tabIndex=0,d.textContent=`\u5C55\u5F00 +${s}`;let u=f=>{f?Oo(n):Fo(n),d.textContent=f?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${s}`};d.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation();let b=n.dataset.heOpen!=="1";n.dataset.heOpen=b?"1":"0",u(b)}),c.appendChild(d),n.appendChild(c)})}function bh(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let a=document.createElement("input");a.className="he-jump",a.type="number",a.min="1",a.placeholder="\u8DF3\u9875",a.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",a.addEventListener("keydown",o=>{if(o.key!=="Enter")return;let s=Number(a.value);if(!s||s<1)return;let c=new URL(location.href);c.searchParams.set("page",String(s)),location.href=c.toString()}),r.appendChild(a)}function vh(e){let t=e.querySelector('a[href$=".html"]'),n=t?fh.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function Gs(e,t){if(e.dataset.hePages=String(t),Is(),!Bo||e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}function Bs(e,t){Or.delete(e);let n=Go.get(e)??0;n>=2||(Go.set(e,n+1),window.setTimeout(()=>{t.isConnected&&!Rn.has(e)&&Wo(t)},900*(n+1)))}function wh(e,t){if(t.length===0||Ko.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;Ko.add(e);let a=document.createElement("tr");a.className="he-chars-row";let o=document.createElement("td");o.textContent="\u89D2\u8272";let s=document.createElement("td");s.className="he-chars";let c=document.createElement("ul");for(let d of t){let u=document.createElement("li"),f=document.createElement("a");f.href=d.url,f.textContent=d.name,u.appendChild(f),c.appendChild(u)}s.appendChild(c),a.appendChild(o),a.appendChild(s),r.appendChild(a),qr=!0}function xh(){let e=qr;return qr=!1,e}async function Us(){if(qo||Gt.length===0)return;qo=!0;let e=Gt.splice(0,yh),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:Uo}),r=n?.pages??{},a=n?.chars??{};for(let{id:o,card:s}of e){let c=r[String(o)];c&&c>0?(Rn.set(o,c),Go.delete(o),Gs(s,c),zr>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-zr)))):Bs(o,s);let d=a[String(o)];d&&d.length>0&&wh(s,d)}}catch{for(let{id:n,card:r}of e)Bs(n,r)}finally{qo=!1,Gt.length>0&&Us()}}function Wo(e){let t=vh(e);if(!(!t||Or.has(t))){if(Rn.has(t)){Gs(e,Rn.get(t));return}Or.add(t),Gt.push({id:t,card:e}),Us()}}function Yo(){rt?.disconnect(),rt=null;for(let{id:e}of Gt)Rn.has(e)||Or.delete(e);Gt=[]}function Ks(){Yo(),kh(),document.querySelectorAll(".he-pages, .he-detail-pages, .he-tag-toggle, .he-jump").forEach(e=>e.remove()),document.querySelectorAll(".he-chars-row").forEach(e=>e.remove()),document.querySelectorAll(".relatedtags ul, .artist-list ul, .series-list ul").forEach(e=>{Fo(e),delete e.dataset.heFold,delete e.dataset.heOpen}),document.querySelectorAll(".he-dots-hidden").forEach(e=>e.classList.remove("he-dots-hidden"))}function kh(){Ko=new WeakSet,qr=!1}function _h(e,t,n=!1){let r=Bo!==t;if(Bo=t,Uo=t,r&&!t&&e.querySelectorAll(".he-pages").forEach(s=>s.remove()),r&&t&&e.querySelectorAll("[data-he-pages]").forEach(s=>{let c=Number(s.dataset.hePages)||0;if(c>0&&!s.querySelector(".he-pages")){let d=s.querySelector("h1.lillie");if(!d)return;let u=document.createElement("em");u.className="he-pages",u.textContent=`(${c})`,d.insertBefore(u,d.firstChild)}}),!t&&!n){rt?.disconnect(),rt=null;return}rt||(rt=new IntersectionObserver(s=>{for(let c of s)c.isIntersecting&&(Wo(c.target),rt?.unobserve(c.target))},{rootMargin:"1200px"}));let a=[...e.querySelectorAll(".gallery-content > *")].filter(s=>s.querySelector('a[href$=".html"]'));a.forEach(s=>rt.observe(s)),!!document.querySelector("#gallery-brand")||(a.length>0&&zr===0&&(zr=performance.now()),a.forEach(s=>Wo(s)),Uo&&Eh())}function Eh(){zo||(zo=new MutationObserver(()=>{jo||(jo=window.setTimeout(()=>{jo=0,xh()&&Ws?.()},120))}),zo.observe(document.body,{childList:!0,subtree:!0}))}function Ys(e){Ws=e}function Vs(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function Js(e,t,n=!1){ph(e,t.expandTags),bh(e,t.pageJump),_h(e,t.showPages,n)}var fh,mh,Bo,Rn,Or,Go,yh,Uo,rt,Gt,qo,Ko,qr,zr,zo,jo,Ws,Xs=N(()=>{"use strict";No();fh=/-(\d+)\.html$/,mh=".relatedtags ul, .artist-list ul, .series-list ul";Bo=!0;Rn=new Map,Or=new Set,Go=new Map,yh=6,Uo=!1,rt=null,Gt=[],qo=!1;Ko=new WeakSet;qr=!1;zr=0;zo=null,jo=0;Ws=null});function ei(){for(let r of document.querySelectorAll("script[src]")){let a=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(a&&/gold-usergeneratedcontent\.net$/.test(a[1])&&!/^tn\./.test(a[1]))return a[1]}let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);return n?n[1]:"ltn.hitomi.la"}function Sh(e){return e.replace(/\/\/tn\.hitomi\.la\//g,"//tn.gold-usergeneratedcontent.net/")}function Xo(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",popular:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",popular:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let a=t.replace(/\.html$/i,"").split("-");if(a.length<2)return null;for(;a.length>2;)a[1]=`${a[0]}-${a[1]}`,a.shift();let o=a[0],s="",c="";if(o.includes("/")){let u=o.split("/");if(u[1]==="popular"&&(u.splice(1,1),c="popular"),u.length!==2||(s=u[0],!s||/[^A-Za-z0-9_]/.test(s)))return null;o=u[1]}let d=a[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:o,language:d,area:s,popular:c,page:n}}function Ch(e,t){let n=ei(),r=[e.tag,e.language].join("-");if(!e.area)return`//${n}/${r}${Zs}`;let a=[n,e.area];return e.popular&&a.push(e.popular),a.push(r),`//${a.join("/")}${Zs}`}function Mh(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let a=t.getInt32(r,!1);a>0&&n.push(String(a))}return n}async function Ah(e,t){let n=(t-1)*25*4,r=n+25*4-1,a=await fetch(Ch(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(a.status===416)return[];if(a.status!==200&&a.status!==206)throw new Error(`nozomi HTTP ${a.status}`);let o=await a.arrayBuffer(),s=Mh(o);return a.status===200&&s.length>25?s.slice((t-1)*25,t*25):s}async function rc(e,t){let n=tc.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${Th}/${t}${Lh}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let a=Sh(await r.text());return tc.set(t,a),a}function Ph(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&Br.add(t[1])}}function Vr(){return document.querySelector(".gallery-content")}function Gr(){let e=Zo;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let a=n.querySelector('a[href*="page="]'),o=a&&/[?&]page=(\d+)/.exec(a.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return Zo=e,e}function Hh(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function ac(){return document.querySelector(".page-container:not(.page-top) ul")}function Ih(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function Qo(e,t){let n=ac();if(!n)return;Ut===null&&n.innerHTML!==Kr&&Ih(n)&&(Ut=n.innerHTML);let r=s=>`<li><a href="${Hh(s)}">${s}</a></li>`,a=[];e>1&&a.push(r(1)),e>4&&a.push("<li>...</li>"),e>3&&a.push(r(e-2)),e>2&&a.push(r(e-1)),a.push(`<li>${e}</li>`),t>0?(e+1<=t&&a.push(r(e+1)),e+2<=t&&a.push(r(e+2)),e+3<=t&&(e+4<=t&&a.push("<li>...</li>"),a.push(r(t)))):(a.push(r(e+1)),a.push(r(e+2)));let o=a.join("");o!==Ur&&(n.innerHTML=o,Ur=o,Kr=o),document.documentElement.dataset.heSeamlessPager=String(e)}function Rh(){let e=ac();e&&Ut!==null&&(e.innerHTML=Ut),Ut=null,Ur="",Kr="",delete document.documentElement.dataset.heSeamlessPager}function Wr(){document.querySelector(".he-more")?.remove()}function Dh(){if(Fr.length===0){Z=0;return}for(let e of Fr.splice(0)){e.remove();let t=e.querySelector("a[href]"),n=t&&/-(\d+)\.html$/.exec(t.getAttribute("href")??"");n&&Br.delete(n[1])}Z=0,jr=0,Ue=!1,delete document.documentElement.dataset.heSeamlessAdded,delete document.documentElement.dataset.heSeamlessImg,delete document.documentElement.dataset.heSeamless}function yt(e){let t=Vr();if(!t)return;let n=Gr(),r=e+Z,a=n>0&&r>=n,o=Z>=Ee;if(!a&&!o){Wr();return}let s=document.querySelector(".he-more");s||(s=document.createElement("div"),s.className="he-more",t.insertAdjacentElement("afterend",s));let c=t.children.length,d=a?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,u=Ue?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":a?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,f=`${u}|${d}`;s.dataset.heSig!==f&&(s.dataset.heSig=f,s.innerHTML=`<button type="button" class="he-more-btn"${a?" disabled":""}>${u}</button><span class="he-more-meta">${d}</span>`)}function $h(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),Ee=Z+1,document.documentElement.dataset.heSeamlessCap=String(Ee+1),Ue=!1,Wt?lc():ti(!0))}function oc(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++),n.loading!=="eager"&&(n.loading="eager")}),t}function ic(e){Kt&&(Wt=!0,xt=e,wt=Math.min(e.length,document.querySelectorAll(".gallery-content > *").length),document.documentElement.dataset.heSeamlessTotal=String(e.length))}function Yr(){return Wt&&wt<xt.length}async function lc(){if(!Kt||at||!Yr())return;let e=Vr();if(e){at=!0;try{let t=xt.slice(wt,wt+25),n=ei(),r=await Promise.all(t.map(c=>rc(n,c).catch(()=>""))),a=document.createElement("div");a.innerHTML=r.join("");let o=[...a.children];for(let c of o)e.appendChild(c),c instanceof HTMLElement&&Fr.push(c);let s=o.reduce((c,d)=>c+oc(d),0);wt+=t.length,Z++,Ue=!1,document.documentElement.dataset.heSeamless=Yr()?"search:"+Z:"end",document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+o.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+s),sc()}catch(t){Ue=!0,document.documentElement.dataset.heSeamless="error",console.warn("[hitomi-enhancer] \u641C\u7D22\u9875\u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",t)}finally{at=!1}}}function sc(){let e=Vr();if(!e)return;let t=!Yr(),n=Z>=Ee;if(!t&&!n){Wr();return}let r=document.querySelector(".he-more");r||(r=document.createElement("div"),r.className="he-more",e.insertAdjacentElement("afterend",r));let a=t?`\u5DF2\u52A0\u8F7D ${wt} / ${xt.length} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${wt} / ${xt.length} \u4E2A\u4F5C\u54C1`,o=Ue?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":t?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":"\u52A0\u8F7D\u66F4\u591A",s=o+"|"+a;r.dataset.heSig!==s&&(r.dataset.heSig=s,r.innerHTML=`<button type="button" class="he-more-btn"${t?" disabled":""}>${o}</button><span class="he-more-meta">${a}</span>`)}async function ti(e=!1){if(!Kt||at)return;let t=Vr();if(!t)return;let n=Xo(location.href);if(!n)return;let r=Gr();if(r>0&&n.page+Z>=r){document.documentElement.dataset.heSeamless="end",yt(n.page);return}if(!e&&Z>=Ee){document.documentElement.dataset.heSeamless="cap",yt(n.page);return}at=!0,nc=Date.now();try{let o=n.page+Z+1,s=await Ah(n,o);if(s.length===0){document.documentElement.dataset.heSeamless="end",jr=o;return}let c=ei(),d=s.filter(m=>!Br.has(m));if(d.length===0){Z++,document.documentElement.dataset.heSeamless=Z>=Ee?"cap":"dup",yt(n.page);return}let u=await Promise.all(d.map(m=>rc(c,m).catch(()=>""))),f=document.createElement("div");f.innerHTML=u.join("");let b=[...f.children];for(let m of b){t.appendChild(m),m instanceof HTMLElement&&Fr.push(m);let w=m.querySelector("a[href]"),_=w&&/-(\d+)\.html$/.exec(w.getAttribute("href")??"");_&&Br.add(_[1])}let h=b.reduce((m,w)=>m+oc(w),0);Z++,jr=o,Ue=!1,document.documentElement.dataset.heSeamless=Z>=Ee?"cap":`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+b.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+h),Qo(o,r),yt(n.page)}catch(o){Ue=!0,document.documentElement.dataset.heSeamless="error",yt(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{at=!1}}function cc(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Nh(){!Kt||at||Date.now()-nc<700||cc()&&(window.clearTimeout(ec),ec=window.setTimeout(()=>{Wt?lc():ti()},120))}function Oh(){Jo||(Jo=!0,window.addEventListener("scroll",Nh,{passive:!0}),document.addEventListener("click",$h,!0))}function ni(e,t=10){if(Kt=e,!e){document.documentElement.dataset.heSeamless="off",Wr(),Rh(),Dh();return}if(Jo||Oh(),Ph(),/^\/search(\.html)?$/i.test(location.pathname)){Wt=Array.isArray(xt)&&xt.length>0,Wt&&(document.documentElement.dataset.heSeamless=Yr()?"search:"+Z:"end",sc());return}let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=a=>Math.max(0,a-1);if(n!==Vo&&(Vo=n,Ee=r(n)),document.documentElement.dataset.heSeamlessCap=String(Ee+1),Qs!==location.href){Qs=location.href;let a=Xo(location.href);Z=0,Ue=!1,Ee=r(n),Vo=n,jr=a?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(Ee+1),Ut=null,Ur="",Kr="",Zo=0,Wr(),a&&(Qo(a.page,Gr()),yt(a.page));for(let o of[600,1600,3200])window.setTimeout(()=>{Kt&&!at&&cc()&&document.documentElement.dataset.heSeamless!=="cap"&&ti()},o)}else{let a=document.documentElement.dataset.heSeamless;(!a||a==="off")&&(document.documentElement.dataset.heSeamless="on");let o=Xo(location.href);o&&(Qo(o.page+Z,Gr()),yt(o.page))}}var Zs,Th,Lh,Kt,Jo,at,nc,Z,jr,Qs,ec,Ee,Vo,Ue,Fr,Ut,Br,tc,Zo,Ur,Kr,xt,wt,Wt,dc=N(()=>{"use strict";Zs=".nozomi",Th="galleryblock",Lh=".html",Kt=!1,Jo=!1,at=!1,nc=0,Z=0,jr=0,Qs="",ec=0,Ee=10,Vo=-1,Ue=!1,Fr=[],Ut=null,Br=new Set,tc=new Map;Zo=0;Ur="",Kr="";xt=[],wt=0,Wt=!1});function ri(e){return e.closest(".simplePagerNav, .pagination, .pager")?!0:(e.getAttribute("href")??"").startsWith("#")&&e.querySelector("img")===null}function hc(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var uc,gc=N(()=>{"use strict";uc=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ")});function qh(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function zh(e){for(let t of e){if(Dn.has(t))continue;let n=new Image;n.decoding="async",n.src=t,Dn.set(t,n),ai.push(t)}for(;ai.length>12;){let t=ai.shift();t&&Dn.delete(t)}try{document.documentElement.dataset.heWarm=String(Dn.size)}catch{}}function mc(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=qh(e);if(r===fc)return;fc=r;let a=Math.max(1,Math.min(12,Math.floor(t)||6)),o=[];for(let c=0;c<a&&c<n.length;c++){let d=n[c]?.url;d&&o.push(d)}if(o.length===0)return;let s=()=>zh(o);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(s,{timeout:2e3}):window.setTimeout(s,200)}function pc(e){return Dn.has(e)}var Dn,ai,fc,oi=N(()=>{"use strict";Dn=new Map,ai=[],fc=""});function yc(e){let t=String(e??"").trim().toLowerCase();if(bc[t])return{from:"",skip:bc[t],label:"\u8DF3\u8FC7"};if(Fh.has(t))return{from:"auto",skip:null,label:"\u81EA\u52A8\u8BC6\u522B"};let n=jh[t];return n?{from:n,skip:null,label:vc(t)}:{from:"",skip:"vivo \u4E0D\u652F\u6301\u300C"+vc(t)+"\u300D\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1",label:"\u8DF3\u8FC7"}}function vc(e){return Bh[String(e??"").toLowerCase()]||e||"\u672A\u77E5"}var jh,bc,Fh,Bh,wc=N(()=>{"use strict";jh={japanese:"ja",korean:"ko",english:"en",french:"fr",german:"de",spanish:"es",italian:"it",portuguese:"pt",russian:"ru",thai:"th",vietnamese:"vi",indonesian:"id",dutch:"nl",polish:"pl",hungarian:"hu",czech:"cs",slovak:"sk",turkish:"tr",swedish:"sv",danish:"da",finnish:"fi",norwegian:"no",tagalog:"tl",catalan:"ca",esperanto:"eo",latin:"la",icelandic:"is",albanian:"sq",estonian:"et",romanian:"ro",bulgarian:"bg",greek:"el",hebrew:"he",arabic:"ar",persian:"fa",hindi:"hi",ukrainian:"uk",mongolian:"mn",khmer:"km",burmese:"my",cebuano:"ceb",javanese:"jw",serbian:"sr-Latn"},bc={chinese:"\u8FD9\u672C\u6807\u6CE8\u4E3A\u4E2D\u6587\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1","textless narrative":"\u8FD9\u672C\u6807\u6CE8\u4E3A\u65E0\u6587\u5B57\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1"},Fh=new Set(["","not-applicable","unspecified","unknown","n/a"]);Bh={japanese:"\u65E5\u6587",korean:"\u97E9\u6587",english:"\u82F1\u6587",chinese:"\u4E2D\u6587",french:"\u6CD5\u6587",german:"\u5FB7\u6587",spanish:"\u897F\u73ED\u7259\u6587",italian:"\u610F\u5927\u5229\u6587",portuguese:"\u8461\u8404\u7259\u6587",russian:"\u4FC4\u6587",thai:"\u6CF0\u6587",vietnamese:"\u8D8A\u5357\u6587",indonesian:"\u5370\u5C3C\u6587",dutch:"\u8377\u5170\u6587",polish:"\u6CE2\u5170\u6587",hungarian:"\u5308\u7259\u5229\u6587",czech:"\u6377\u514B\u6587",slovak:"\u65AF\u6D1B\u4F10\u514B\u6587",turkish:"\u571F\u8033\u5176\u6587",swedish:"\u745E\u5178\u6587",danish:"\u4E39\u9EA6\u6587",finnish:"\u82AC\u5170\u6587",norwegian:"\u632A\u5A01\u6587",tagalog:"\u4ED6\u52A0\u7984\u6587",catalan:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u6587",esperanto:"\u4E16\u754C\u6587",latin:"\u62C9\u4E01\u6587",icelandic:"\u51B0\u5C9B\u6587",albanian:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u6587",estonian:"\u7231\u6C99\u5C3C\u4E9A\u6587",romanian:"\u7F57\u9A6C\u5C3C\u4E9A\u6587",bulgarian:"\u4FDD\u52A0\u5229\u4E9A\u6587",greek:"\u5E0C\u814A\u6587",hebrew:"\u5E0C\u4F2F\u6765\u6587",arabic:"\u963F\u62C9\u4F2F\u6587",persian:"\u6CE2\u65AF\u6587",hindi:"\u5370\u5730\u6587",ukrainian:"\u4E4C\u514B\u5170\u6587",mongolian:"\u8499\u53E4\u6587",khmer:"\u9AD8\u68C9\u6587",burmese:"\u7F05\u7538\u6587",cebuano:"\u5BBF\u52A1\u6587",javanese:"\u722A\u54C7\u6587",serbian:"\u585E\u5C14\u7EF4\u4E9A\u6587","textless narrative":"\u65E0\u6587\u5B57","not-applicable":"\u65E0\u8BED\u8A00",unspecified:"\u672A\u6307\u5B9A",auto:"\u81EA\u52A8\u8BC6\u522B"}});function ea(){return yc(Q.galleryLang)}function ot(){return ea().from}function Xr(e){return ot()+"|"+Q.to+"|"+e}function Tc(e){let t=Q.enabled,n=ot(),r=Q.to;Q={...e,galleryLang:e.galleryLang??Q.galleryLang};let a=Q.to!==r||ot()!==n;return(t&&!e.enabled||t&&a)&&ta(),a}function Lc(e){let t=String(e??"").trim().toLowerCase();if(t===Q.galleryLang)return;let n=ot();Q.galleryLang=t,Q.enabled&&ot()!==n&&ta()}function si(){return Q.enabled}function Sc(){for(;Zr<Yt&&Qr.length>0;){let e=Qr.shift();e&&(Zr+=1,e())}}function kc(e){Zr-=1,e?Yt<xc&&(Yt=Math.min(xc,Yt*2)):Yt=1,Sc()}function Gh(e){return new Promise((t,n)=>{Qr.push(()=>{e().then(r=>{kc(!0),t(r)},r=>{kc(!1),n(r)})}),Sc()})}function Mc(e){return e.closest(".he-reader-plate")??e.parentElement}function Uh(e){if(e.dataset.trbadge==="1")return;let t=Mc(e);if(!t)return;let n=document.createElement("span");n.className=Cc,n.textContent="\u7FFB\u8BD1\u4E2D",t.appendChild(n),e.dataset.trbadge="1"}function li(e){if(e.dataset.trbadge!=="1")return;delete e.dataset.trbadge,Mc(e)?.querySelector(":scope > ."+Cc)?.remove()}function ta(){kt.clear(),Qr.length=0,Yt=1,Zr=0;for(let e of ii){let t=e.dataset.orig;t&&(e.src=t),delete e.dataset.orig,delete e.dataset.trans}for(let e of document.querySelectorAll('[data-trbadge="1"]'))li(e);ii.clear();for(let e of Pe.values())URL.revokeObjectURL(e);Pe.clear(),Jr.clear(),chrome.runtime.sendMessage({type:Ec+":translate-image-clear"}).catch(()=>{})}function Kh(e,t){let n=Pe.get(e);if(n)return n;let r=URL.createObjectURL(t);for(Pe.set(e,r);Pe.size>200;){let a=Pe.keys().next();if(a.done)break;let o=Pe.get(a.value);Pe.delete(a.value),Jr.delete(o??""),o&&URL.revokeObjectURL(o)}return r}function Wh(e){return Jr.has(e)?Promise.resolve(!0):new Promise(t=>{let n=new Image;n.decoding="sync",n.onload=()=>{Jr.add(e),t(!0)},n.onerror=()=>t(!1),n.src=e})}async function Ac(e){let t;try{t=await Gh(()=>chrome.runtime.sendMessage({type:Ec+":translate-image",url:e,maxEdge:Q.maxEdge,from:ot(),to:Q.to}))}catch{return null}if(!t||!t.ok||!t.data)return null;let n=atob(t.data),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return Kh(Xr(e),new Blob([r],{type:"image/jpeg"}))}async function Vt(e,t){if(!Q.enabled||!e||!t||!ot()||e.dataset.trans==="1")return;let n=Pe.get(Xr(t));if(n){await _c(e,t,n);return}Uh(e);let r=Xr(t),a=kt.get(r);a||(a=Ac(t).finally(()=>kt.delete(r)),kt.set(r,a));let o=await a;if(!o||!e.isConnected){li(e);return}Q.enabled&&(await _c(e,t,o),li(e))}async function _c(e,t,n){e.dataset.trans!=="1"&&(await Wh(n),!(!e.isConnected||!Q.enabled)&&Yh(e,t,n))}function Yh(e,t,n){e.dataset.orig||(e.dataset.orig=t),e.dataset.trans="1",e.src=n,ii.add(e)}function na(e,t){if(!Q.enabled||!ot())return;let n=Math.max(0,Q.prefetch);for(let r=0;r<=n;r++)for(let a of[t+r,t-r]){if(a<0||a>=e.length)continue;let o=e[a],s=o?Xr(o):"";if(!o||Pe.has(s)||kt.has(s))continue;let c=Ac(o).finally(()=>kt.delete(s));kt.set(s,c),c.catch(()=>{})}}var Ec,Pe,kt,ii,Jr,Q,xc,Yt,Zr,Qr,Cc,Pc=N(()=>{"use strict";wc();Ec="hitomi-enhancer",Pe=new Map,kt=new Map,ii=new Set,Jr=new Set,Q={enabled:!1,maxEdge:1568,prefetch:6,galleryLang:"",to:"zh-CHS"};xc=4,Yt=1,Zr=0,Qr=[];Cc="he-reader-trbadge"});function fi(e){let t=lt.get(e);t&&window.clearTimeout(t),lt.delete(e)}function qc(){for(let e of lt.values())window.clearTimeout(e);lt.clear(),Lt.clear()}function zc(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}function Zh(){if(document.getElementById(Hc))return;let e=document.createElement("style");e.id=Hc,e.textContent=Xh,(document.head||document.documentElement).appendChild(e)}function Qh(){if(Zh(),H)return H;let e=document.createElement("div");return e.className=T,e.dataset.mode=R.mode,e.dataset.fit=R.fit,e.style.setProperty("--he-zoom",String(pe)),e.innerHTML=`
    <div class="he-reader-bar">
      <span class="he-reader-badge"></span>
      <span class="he-reader-title"></span>
      <span class="he-reader-count"></span>
      <button class="he-reader-btn zoom-out" type="button" title="\u7F29\u5C0F (-)">\u2212</button>
      <button class="he-reader-btn zoom-in" type="button" title="\u653E\u5927 (+)">+</button>
      <button class="he-reader-btn fs" type="button" title="\u5168\u5C4F (F)">\u26F6</button>
      <button class="he-reader-x" type="button" title="\u5173\u95ED (Esc)">\xD7</button>
    </div>
    <div class="he-reader-stage">
      <div class="he-reader-plate"><img class="he-reader-img" alt="" decoding="async" /></div>
      <div class="he-reader-state"></div>
    </div>
    <div class="he-reader-stream"></div>
    <button class="he-reader-nav prev" type="button" title="\u4E0A\u4E00\u9875 (\u2190)">\u2039</button>
    <button class="he-reader-nav next" type="button" title="\u4E0B\u4E00\u9875 (\u2192)">\u203A</button>
    <div class="he-reader-hint" role="status" aria-live="polite"></div>
  `,document.body.appendChild(e),H=e,He=e.querySelector(".he-reader-stage"),S=e.querySelector(".he-reader-stream"),X=e.querySelector(".he-reader-img"),Te=e.querySelector(".he-reader-state"),Xt=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),pi()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),it(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),it(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),la(pe+aa)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),la(pe-aa)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),Kc()}),X&&eg(X),He&&tg(He),S&&ng(S),e}function eg(e){e.addEventListener("load",()=>{!H||e.dataset.want!==String(P)||(e.style.visibility="",en("none"),e.dataset.trans!=="1"&&Bc(),Vt(e,q[P]??""),na(q,P))}),e.addEventListener("error",()=>{if(!H||e.dataset.want!==String(P))return;e.style.visibility="hidden";let t=q[P]??"";if(!t){en("error");return}let n=Lt.get(t)??0;Lt.set(t,n+1);let r=oa[Math.min(n,oa.length-1)]??Oc;en("loading"),Te&&n>0&&(Te.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${P+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),fi(t),lt.set(t,window.setTimeout(()=>{lt.delete(t),!(!H||t!==q[P])&&(e.dataset.want="",e.dataset.want=String(P),e.src=zc(t,n+1))},r))})}function tg(e){let t=0,n=0,r=0,a=!1,o=!1,s=0,c=0,d=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",u=>{_t=!1,!(u.pointerType==="mouse"&&u.button!==0)&&(u.target?.closest?.("button")||(o=!0,a=!1,t=u.clientX,n=u.clientY,r=Date.now(),s=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",u=>{if(!o||u.pointerType!=="mouse"||!d())return;let f=u.clientX-t,b=u.clientY-n;!a&&Math.abs(f)+Math.abs(b)>6&&(a=!0),a&&(e.scrollLeft=s-f,e.scrollTop=c-b)}),e.addEventListener("pointercancel",()=>{o=!1,a=!1}),e.addEventListener("pointerup",u=>{let f=o;if(o=!1,!f)return;let b=u.clientX-t,h=u.clientY-n,m=Date.now()-r<600;if(u.pointerType==="mouse"){a&&(_t=!0);return}if(R.mode==="paged"){if(Math.abs(b)>Math.abs(h)*1.2&&Math.abs(b)>40&&m){_t=!0,it(b<0?1:-1);return}if(!a&&m){_t=!0;let w=e.getBoundingClientRect();it(u.clientX-w.left<w.width/2?-1:1)}}}),e.addEventListener("click",u=>{if(_t){_t=!1;return}if(u.target?.closest?.("button"))return;if(Te?.classList.contains("err")){sg();return}if(R.mode!=="paged")return;let f=e.getBoundingClientRect();it(u.clientX-f.left<f.width/2?-1:1)}),e.addEventListener("wheel",u=>{if(R.mode!=="paged")return;let f=Math.abs(u.deltaY)>=Math.abs(u.deltaX)?u.deltaY:u.deltaX;if(!f)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,w=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(f>0&&!w||f<0&&!m)return}u.preventDefault();let h=Date.now();h-ui<Vh||(ui=h,it(f>0?1:-1))},{passive:!1})}function ng(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),da(n)}),e.addEventListener("scroll",()=>{Qt||(Qt=window.requestAnimationFrame(()=>{Qt=0,lg()}))})}function Dc(){if(!S)return;St?.disconnect();let e=Math.round(600*J(R.preload,1,50));St=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&da(n.target)},{root:S,rootMargin:`${e}px 0px`,threshold:0});for(let t of S.querySelectorAll(".he-reader-page"))St.observe(t)}function da(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=q[n];if(!r)return;e.dataset.state="loading";let a=e.querySelector(".he-reader-ph");a&&!pc(r)&&(a.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`),e.querySelectorAll(".he-reader-plate").forEach(d=>d.remove());let o=document.createElement("div");o.className="he-reader-plate",mi(o,n);let s=document.createElement("img");s.alt=`${jn} ${n+1}`,s.decoding="async",o.appendChild(s),s.addEventListener("load",()=>{if(e.dataset.state="loaded",ag(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),s.dataset.trans!=="1"){if(e.dataset.ar)delete e.dataset.ar,e.style.removeProperty("aspect-ratio");else if(R.fit!=="original"){let d=s.naturalWidth||0,u=s.naturalHeight||0;d>0&&u>0&&(tn[n]={w:d,h:u})}if(R.fit==="original"){let d=s.naturalWidth||0;d>0&&o.style.setProperty("--he-nat-w",`${d}px`)}}}),s.addEventListener("error",()=>{s.dataset.trbadge="0",o.querySelector(":scope > .he-reader-trbadge")?.remove(),s.remove();let d=Lt.get(r)??0;Lt.set(r,d+1);let u=oa[Math.min(d,oa.length-1)]??Oc;e.dataset.state="loading",e.classList.remove("err");let f=e.querySelector(".he-reader-ph");f||(f=document.createElement("span"),f.className="he-reader-ph",e.appendChild(f)),f.textContent=d===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(u/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${d} \u6B21\uFF0C${Math.round(u/100)/10}s \u540E\u518D\u8BD5\u2026`,fi(r),lt.set(r,window.setTimeout(()=>{lt.delete(r),e.dataset.state="",da(e)},u))});let c=Lt.get(r)??0;s.src=zc(r,c),e.insertBefore(o,e.firstChild),Vt(s,r),na(q,n)}function ag(e){let t=Ke.indexOf(e);if(t>=0&&Ke.splice(t,1),Ke.push(e),Ke.length<=rg)return;let n=Math.max(4,R.preload*3),r=-1,a=-1;for(let s=0;s<Ke.length;s++){let c=Math.abs(Ke[s]-P);c<=n||c>a&&(a=c,r=s)}if(r<0)return;let o=Ke.splice(r,1)[0];og(o)}function og(e){let t=S?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(qn(t,e),t.querySelector(".he-reader-plate")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function hi(e){if(!S)return;let t=Math.max(1,Math.round(J(R.preload,1,50)));for(let n=-t;n<=t;n++){let r=S.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&da(r)}}function ig(){if(!S)return;let e=P;if(St?.disconnect(),St=null,q.length>0&&S.children.length===q.length){for(let r of S.querySelectorAll(".he-reader-page"))qn(r,Number(r.dataset.index));Dc();let n=S.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(S.scrollTop=Math.max(0,n.offsetTop-8)),hi(e);return}S.innerHTML="",Ke.length=0;let t=document.createDocumentFragment();for(let n=0;n<q.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n),qn(r,n);let a=document.createElement("span");a.className="he-reader-ph",a.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(a),t.appendChild(r)}S.appendChild(t),Dc(),window.requestAnimationFrame(()=>{if(!S)return;let n=S.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(S.scrollTop=Math.max(0,n.offsetTop-8)),hi(e)})}function lg(){if(!S||R.mode!=="scroll"||Date.now()<jc)return;let e=S.children,t=e.length;if(t===0)return;let n=S.scrollTop+S.clientHeight/2,r=0,a=t-1,o=0;for(;r<=a;){let s=r+a>>1;e[s].offsetTop<=n?(o=s,r=s+1):a=s-1}o!==P&&(P=o,Fn())}function Fc(e=0){if(!S)return;let t=S.querySelector(`.he-reader-page[data-index="${P}"]`);if(!t)return;jc=Date.now()+160;let n=e>0?t.offsetTop+e*t.offsetHeight:Math.max(0,t.offsetTop-8);Math.abs(S.scrollTop-n)>4&&(S.scrollTop=n)}function en(e){Te&&(Te.classList.toggle("on",e!=="none"),Te.classList.toggle("err",e==="error"),e==="loading"?Te.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?Te.innerHTML=`<div>\u7B2C ${P+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:Te.innerHTML="")}function Bc(){if(!H||!X||R.fit!=="original")return;let e=X.naturalWidth||0;e>0&&H.style.setProperty("--he-nat-w",`${e}px`)}function Gc(){if(!H)return;let e=S?.clientHeight||He?.clientHeight||window.innerHeight;e>0&&H.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function $c(){return Math.round(window.visualViewport?.width||window.innerWidth||0)}function mi(e,t){let n=tn[t];n&&n.w>0&&n.h>0?e.style.setProperty("--he-ar",String(n.w/n.h)):e.style.removeProperty("--he-ar")}function qn(e,t){let n=tn[t];if(R.fit!=="width"||!n||n.w<=0||n.h<=0){e.dataset.ar&&(delete e.dataset.ar,e.style.removeProperty("aspect-ratio"));return}e.dataset.ar="1",e.style.aspectRatio=`${n.w} / ${n.h*pe}`;let r=e.querySelector(".he-reader-plate");r&&mi(r,t)}function Uc(){if(!H||!X||P<0||P>=q.length)return;let e=q[P];X.dataset.want=String(P),X.alt=`${jn} ${P+1}`,H.style.setProperty("--he-nat-w","100%");let t=X.getAttribute("src")===e&&X.complete&&X.naturalWidth>0;t?(en("none"),Bc()):(en("loading"),X.src=e);let n=He?.querySelector(".he-reader-plate");n&&(mi(n,P),t&&Vt(X,e)),He&&(He.scrollTop=0,He.scrollLeft=0),Fn(),cg(P)}function sg(){if(!X)return;let e=q[P]??"";Lt.delete(e),fi(e),X.removeAttribute("src"),X.dataset.want="",en("loading"),X.dataset.want=String(P),X.src=e}function cg(e){if(!H)return;let t=J(R.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=q.length)continue;let a=q[r];if(!a||Jt.has(a))continue;let o=new Image;o.decoding="async",o.src=a,Jt.set(a,o)}for(;Jt.size>Jh;){let n=Jt.keys().next();if(n.done)break;Jt.delete(n.value)}}function Fn(){if(!H)return;let e=H.querySelector(".he-reader-count");e&&(e.textContent=`${P+1} / ${q.length}`);let t=H.querySelector(".he-reader-title");t&&(t.textContent=jn);let n=H.querySelector(".he-reader-badge");if(n){let o=R.fit==="page"?"\u6574\u9875":R.fit==="width"?"\u5BBD\u5EA6":R.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB",s=`${R.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${o} \xB7 ${Math.round(pe*100)}%`;if(si()){let c=ea();s+=" \xB7 \u6F2B\u753B "+(c.skip?"\u8DF3\u8FC7":c.label)}n.textContent=s}let r=H.querySelector(".he-reader-nav.prev"),a=H.querySelector(".he-reader-nav.next");r&&(r.disabled=P<=0),a&&(a.disabled=P>=q.length-1)}function zn(e){Xt&&(Xt.textContent=e,Xt.classList.add("on"),window.clearTimeout(ia),ia=window.setTimeout(()=>Xt?.classList.remove("on"),1200))}function gi(e,t=!1){if(q.length===0)return!1;let n=J(e,0,q.length-1);return n===P?(t||zn(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(P=n,R.mode==="scroll"?(Fc(),Fn(),hi(P)):Uc(),!0)}function it(e){gi(P+e)}function la(e){let t=J(Math.round(e*10)/10,Ic,Rc);if(t===pe){e>Rc?zn("\u6700\u5927 4 \u500D"):e<Ic&&zn("\u6700\u5C0F 0.5 \u500D");return}if(pe=t,H?.style.setProperty("--he-zoom",String(pe)),R.mode==="scroll"&&R.fit==="width"&&S)for(let n of S.querySelectorAll(".he-reader-page"))qn(n,Number(n.dataset.index));if(R.mode==="scroll"&&R.fit==="original"&&S)for(let n of S.querySelectorAll(".he-reader-page")){let r=n.querySelector(".he-reader-plate");if(!r)continue;let a=tn[Number(n.dataset.index)]?.w??0;a>0&&r.style.setProperty("--he-nat-w",`${Math.round(a*pe)}px`)}Fn()}async function Kc(){let e=H;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{zn("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function Wc(){if(H){if(H.dataset.mode=R.mode,H.dataset.fit=R.fit,H.style.setProperty("--he-zoom",String(pe)),R.mode==="scroll"?ig():Uc(),Gc(),R.mode==="scroll"&&S)for(let e of S.querySelectorAll(".he-reader-page"))qn(e,Number(e.dataset.index));Fn()}}async function sa(){try{let e=await It();R={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:J(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts};let t=si(),n=e.translate.target==="zh-Hant"?"zh-CHT":e.translate.target==="en"?"en":"zh-CHS",r=Tc({enabled:e.translate.image===!0,maxEdge:J(Number(e.translate.imageMaxEdge)||1568,512,4096),prefetch:J(Number(e.translate.imagePrefetch)||6,0,20),to:n});if((!t&&e.translate.image===!0||t&&r)&&dg(),e.translate.image===!0){let a=ea();a.skip&&ci!==a.skip&&(ci=a.skip,zn(a.skip)),a.skip||(ci="")}}catch{}H&&Wc()}function dg(){if(!H)return;for(let t of H.querySelectorAll(".he-reader-page")){let n=Number(t.dataset.index),r=t.querySelector(".he-reader-plate img");r&&q[n]&&Vt(r,q[n])}let e=He?.querySelector(".he-reader-plate img");e&&q[P]&&Vt(e,q[P]),na(q,P)}function pi(){if(Zt&&(window.removeEventListener("keydown",Zt,!0),Zt=null),Et){try{chrome.storage.onChanged.removeListener(Et)}catch{}Et=null}St?.disconnect(),St=null,window.clearTimeout(ia),ia=0,Qt&&(window.cancelAnimationFrame(Qt),Qt=0),Tt&&(window.removeEventListener("resize",Tt),Tt=null),Nn&&(window.visualViewport?.removeEventListener("resize",Nn),Nn=null),window.clearTimeout(On),On=0,Jt.clear(),Ke.length=0,qc(),ta(),H?.remove(),H=null,He=null,S=null,X=null,Te=null,Xt=null,q=[],tn=[],P=0,jn="",ra=0,_t=!1,ui=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function ug(e,t=0){let n=e.files.filter(o=>o.url),r=n.map(o=>o.url);if(r.length===0)return;if(q=r,tn=n.map(o=>o.width&&o.height&&o.width>0&&o.height>0?{w:o.width,h:o.height}:void 0),jn=e.title,Lc(e.language),P=J(t,0,r.length-1),qc(),Qh().classList.add("on"),document.documentElement.classList.add("he-reading"),ra=$c(),Wc(),sa(),Zt||(Zt=o=>{if(!H)return;let s=o.target;if(!(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),pi();return}if(R.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),R.mode==="scroll"?S?.scrollBy({top:window.innerHeight*.9}):it(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),R.mode==="scroll"?S?.scrollBy({top:-window.innerHeight*.9}):it(-1);break;case"Home":o.preventDefault(),gi(0);break;case"End":o.preventDefault(),gi(q.length-1);break;case"+":case"=":o.preventDefault(),la(pe+aa);break;case"-":case"_":o.preventDefault(),la(pe-aa);break;case"f":case"F":o.preventDefault(),Kc();break;default:break}}},window.addEventListener("keydown",Zt,!0)),!Et){Et=(o,s)=>{s!=="local"||!o.settings||!H||sa()};try{chrome.storage.onChanged.addListener(Et)}catch{Et=null}}Tt||(Tt=()=>{H&&(window.clearTimeout(On),On=window.setTimeout(()=>{if(On=0,!H)return;let o=$c(),s=Math.abs(o-ra)>1;if(ra=o,!s)return;let c=S?.querySelector(`.he-reader-page[data-index="${P}"]`),d=c&&c.offsetHeight>0?J((S.scrollTop-c.offsetTop)/c.offsetHeight,0,1):0;Gc(),R.mode==="scroll"&&Fc(d)},150))},window.addEventListener("resize",Tt),window.visualViewport&&(Nn=Tt,window.visualViewport.addEventListener("resize",Nn)))}function Vc(e){$n=e}async function Jc(e){if(!di){di=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&($n?t=await $n():t=await new Promise(r=>{let a=Date.now(),o=window.setInterval(()=>{let s=window.__heGallery;s&&s.files.length>0?(window.clearInterval(o),r(s)):$n?(window.clearInterval(o),r(null),$n().then(r)):Date.now()-a>1500&&(window.clearInterval(o),r(null))},50)})),t&&t.files.length>0){ug(t,hc(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{di=!1}}}function Nc(e){try{document.documentElement.dataset.heReaderLast=e}catch{}try{sessionStorage.setItem("heReaderLast",e)}catch{}}function Xc(e){if(!bi||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(Yc);if(n){if(ri(n)){Nc("pager:"+(n.closest(".simplePagerNav")?"nav":"other"));return}Nc("hit:"+(n.getAttribute("href")??"")),e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Jc(n)}}function hg(){let e=window.__heGallery;return!!e&&e.files.length>0}function Zc(){bi=te.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&Jc(t.el)}ca||(document.addEventListener("click",Xc,!0),ca=!0,sa())}function Bn(e){bi=e,ca||(document.addEventListener("click",Xc,!0),ca=!0,sa()),!e&&H&&pi();let t=e&&hg();for(let n of document.querySelectorAll(Yc))ri(n)||(t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending)}var T,Hc,Ic,Rc,aa,Vh,Jh,oa,Oc,Lt,lt,H,He,S,X,Te,Xt,q,tn,jn,P,pe,R,Zt,Et,Tt,Nn,On,ra,St,ia,ui,_t,Qt,jc,Jt,Xh,rg,Ke,ci,Yc,ca,$n,di,bi,Qc=N(()=>{"use strict";Qe();kn();gc();oi();Pc();T="he-reader",Hc="hitomi-enhancer-reader-css",Ic=.5,Rc=4,aa=.1,Vh=380,Jh=40,oa=[300,600,1200,2400,5e3],Oc=5e3,Lt=new Map,lt=new Map;H=null,He=null,S=null,X=null,Te=null,Xt=null,q=[],tn=[],jn="",P=0,pe=1,R={...te.reader},Zt=null,Et=null,Tt=null,Nn=null,On=0,ra=0,St=null,ia=0,ui=0,_t=!1,Qt=0,jc=0,Jt=new Map,Xh=`
.${T}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${T}.on{display:flex}
.he-reading{overflow:hidden !important}
.${T} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${T} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${T} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${T} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${T} .he-reader-btn,.${T} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${T} .he-reader-btn:hover,.${T} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${T} .he-reader-x{font-size:22px;line-height:1}

/* \u821E\u53F0\uFF1A\u5206\u9875\u6A21\u5F0F\u4E0B\u662F\u552F\u4E00\u53EF\u89C1\u533A\u57DF\uFF0C\u56FE\u7247\u8D85\u5C3A\u5BF8\u65F6\u5185\u90E8\u6EDA\u52A8 + \u62D6\u62FD\u5E73\u79FB */
.${T} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y;container-type:size}
/* \u56FE\u7247\u663E\u793A\u76D2\uFF1A\u8BD1\u6587\u5C42\u7684\u5B9A\u4F4D\u57FA\u51C6\u3002
   \u5C3A\u5BF8\u89C4\u5219\u4ECE img \u4E0A\u79FB\u5230\u8FD9\u4E00\u5C42\uFF0Cimg \u53EA\u8D1F\u8D23\u300C\u586B\u6EE1\u5E76\u4FDD\u6301\u6BD4\u4F8B\u300D\uFF08object-fit:contain\uFF09\u3002
   \u4E3A\u4EC0\u4E48\u5FC5\u987B\u5206\u4E24\u5C42\uFF1A\u8BD1\u6587\u8981\u6309 plate \u7684\u5BBD\u9AD8\u767E\u5206\u6BD4\u5B9A\u4F4D\uFF0Cplate \u7684\u76D2\u5B50\u5C31\u662F\u300C\u56FE\u7247\u5B9E\u9645\u663E\u793A\u533A\u57DF\u300D\uFF1B
   \u53EA\u6709 plate \u7684\u5C3A\u5BF8\u786E\u5B9A\uFF0C\u767E\u5206\u6BD4\u624D\u6709\u610F\u4E49 \u2014\u2014 \u6302\u5728 img \u4E0A\u7684\u8BDD\uFF0Cimg \u7684 max-width/max-height \u662F\u767E\u5206\u6BD4\uFF0C
   \u4F1A\u548C\u6D6E\u52A8\u5C42\u4E92\u76F8\u7275\u5236\u3002
   \u5BB9\u5668\u5355\u4F4D cqh \u7528\u4E8E fit=page / fit=height\uFF1A1cqh = \u821E\u53F0\u9AD8\u5EA6\u7684 1%\uFF0C\u4E0E plate \u81EA\u8EAB\u5C3A\u5BF8\u65E0\u5173\uFF0C
   \u6240\u4EE5\u4E0D\u4F1A\u56E0\u4E3A\u300Cplate \u5BBD\u53D6\u51B3\u4E8E\u56FE\u3001\u56FE\u5BBD\u53D6\u51B3\u4E8E plate\u300D\u800C\u5FAA\u73AF\u3002 */
.${T} .he-reader-plate{position:relative;display:block;margin:auto;container-type:size;line-height:0}
.${T} .he-reader-plate > img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;margin:0;user-select:none;-webkit-user-drag:none}
.${T}[data-fit="width"] .he-reader-plate{width:calc(100% * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
.${T}[data-fit="height"] .he-reader-plate{width:calc(100cqh * var(--he-zoom) * var(--he-ar,1));height:calc(100% * var(--he-zoom))}
.${T}[data-fit="original"] .he-reader-plate{width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u6574\u9875\u9002\u914D\uFF1A\u5BBD\u4E0E\uFF08\u9AD8 \xD7 \u6BD4\u4F8B\uFF09\u53D6\u5C0F\u8005\uFF0C\u56FE\u7247\u6C38\u8FDC\u5B8C\u6574\u53EF\u89C1 */
.${T}[data-fit="page"] .he-reader-plate{width:min(calc(100% * var(--he-zoom)),calc(100cqh * var(--he-zoom) * var(--he-ar,1)));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u2500\u2500 \u8BD1\u6587\u56FE \u2500\u2500
   **\u8FD9\u91CC\u6CA1\u6709\u6587\u672C\u5C42\u4E86**\uFF08v0.8.0 \u8D77\uFF09\u3002\u6392\u7248\u4EA4\u7ED9 vivo \u670D\u52A1\u7AEF\uFF1A\u5B83\u56DE\u4F20\u7684\u662F\u4E00\u5F20\u5DF2\u7ECF\u753B\u597D\u4E2D\u6587\u7684\u6574\u56FE\uFF0C
   \u6211\u4EEC\u53EA\u628A <img> \u7684 src \u6362\u6389\uFF08\u89C1 content/transimage.ts \u7684 swap\uFF09\u3002

   \u56E0\u6B64\u8BFB\u56FE\u76F8\u5173\u7684\u80FD\u529B\u7531 <img> \u4E0E\u73B0\u6709 CSS \u5929\u7136\u627F\u62C5\uFF0C\u4E0D\u9700\u8981\u4E13\u95E8\u7684\u89C4\u5219\uFF1A
     - \u7F29\u653E\uFF1Aplate \u7684 width/height \u89C4\u5219\u7167\u65E7\uFF0C\u8BD1\u6587\u56FE\u8DDF\u7740\u4E00\u8D77\u653E\u5927\u7F29\u5C0F\uFF0C\u5B57\u5F62\u7531\u4F4D\u56FE\u91CD\u91C7\u6837
     - \u6697\u8272\uFF1A\u4E0D\u518D\u6709"\u8BD1\u6587\u6846\u5E95\u8272"\u8FD9\u56DE\u4E8B\uFF0C\u670D\u52A1\u7AEF\u753B\u7684\u5C31\u662F\u6210\u54C1
     - \u957F\u6309/\u62D6\u52A8/\u61D2\u52A0\u8F7D\uFF1A\u4ECD\u662F\u540C\u4E00\u4E2A <img> \u5143\u7D20\uFF0C\u884C\u4E3A\u4E0D\u53D8
   \u6362\u56FE\u65F6\u7528 object-fit:contain\uFF0C\u4E0E\u539F\u59CB\u56FE\u4E00\u81F4\uFF0C\u4E0D\u4F1A\u53D8\u5F62\u3002 */

/* \u52A0\u8F7D\u4E2D / \u5931\u8D25\u5360\u4F4D\uFF1A\u4EFB\u4F55\u60C5\u51B5\u4E0B\u90FD\u4E0D\u4F1A\u767D\u5C4F */
.${T} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${T} .he-reader-state.on{display:flex}
.${T} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${T} .he-reader-tip{font-size:12px;opacity:.8}
.${T} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* \u6EDA\u52A8\u6A21\u5F0F\u7684\u957F\u56FE\u6D41 */
.${T} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${T}[data-mode="scroll"] .he-reader-stream{display:block}
.${T}[data-mode="scroll"] .he-reader-stage{display:none}
.${T}[data-mode="scroll"] .he-reader-nav{display:none}
/* \u6BCF\u4E00\u9875\u73B0\u5728\u662F\u300C\u56FE\u7247\u663E\u793A\u76D2\u300D\uFF1Afigure \u53EA\u505A\u6D41\u6C34\u7EBF\u5BB9\u5668\uFF0C\u5C3A\u5BF8\u89C4\u5219\u5168\u90E8\u843D\u5728 .he-reader-plate \u4E0A\u3002
   \u8BD1\u6587\u5C42\u6302\u5728 plate \u91CC\uFF0C\u6240\u4EE5 plate \u7684\u5C3A\u5BF8\u5FC5\u987B**\u6B63\u597D\u7B49\u4E8E\u56FE\u7247\u663E\u793A\u533A\u57DF** \u2014\u2014 \u8FD9\u5C31\u662F\u628A\u5B83\u4ECE img \u62C6\u51FA\u6765\u7684\u539F\u56E0\u3002 */
.${T} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
/* \u6709\u539F\u59CB\u5BBD\u9AD8\u65F6\u7531 JS \u5199 aspect-ratio + data-ar \u9501\u4F4F\u9AD8\u5EA6\uFF0C\u56FE\u7247\u6CA1\u5230\u4E5F\u4E0D\u4F1A\u4ECE 200px \u8DF3\u5230\u771F\u5B9E\u9AD8\u5EA6\uFF08\u65AD\u5C42\u7684\u6839\u56E0\uFF09 */
.${T} .he-reader-page[data-ar]{min-height:0}
.${T} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${T} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${T} .he-reader-plate{position:relative;display:block;margin:auto;container-type:size;line-height:0}
.${T} .he-reader-plate > img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;user-select:none;-webkit-user-drag:none}
/* \u300C\u7FFB\u8BD1\u4E2D\u300D\u89D2\u6807\uFF1A\u539F\u56FE\u7167\u5E38\u663E\u793A\uFF0C\u53EA\u5728\u89D2\u843D\u63D0\u793A\u4E00\u53E5\u3002\u7EDD\u4E0D\u80FD\u906E\u6321\u753B\u9762\u4E2D\u5FC3\uFF0C
   \u4E5F\u4E0D\u80FD\u53C2\u4E0E\u5E03\u5C40\uFF08position:absolute + pointer-events:none\uFF09\uFF0C\u5426\u5219\u6362\u56FE\u65F6\u4F1A\u6296\u4E00\u4E0B\u3002 */
.${T} .he-reader-trbadge{position:absolute;top:8px;right:8px;z-index:2;pointer-events:none;
  background:rgba(20,26,36,.82);color:#e6ebf2;font-size:12px;line-height:1;
  padding:5px 9px;border-radius:999px;letter-spacing:.04em;
  box-shadow:0 2px 8px rgba(0,0,0,.28);animation:he-trbadge-in .16s ease-out}
/* \u7F29\u5230\u5F88\u5C0F\u7684\u9875\uFF08fit=height \u7684\u957F\u6761\u56FE\uFF09\u4E0A\u89D2\u6807\u4F1A\u6324\u5360\u753B\u9762\uFF0C\u76F4\u63A5\u85CF\u6389\uFF1A\u72B6\u6001\u63D0\u793A\u4E0D\u503C\u5F97\u7834\u574F\u89C2\u611F */
@media (max-width:520px){.${T} .he-reader-trbadge{font-size:11px;padding:4px 7px}}
@keyframes he-trbadge-in{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
.${T}[data-mode="scroll"][data-fit="width"] .he-reader-plate{width:calc(100% * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u9AD8\u5EA6\u57FA\u51C6\u7528 --he-page-h\uFF08\u5DF2\u6263\u6389\u9876\u90E8\u5DE5\u5177\u6761\uFF09\u800C\u4E0D\u662F 100vh\uFF1A\u5426\u5219\u56FE\u9AD8\u6BD4\u53EF\u89C6\u533A\u9AD8\u4E00\u622A\u3001\u88AB\u88C1\u6389\uFF1B
   \u5BB9\u5668\u5141\u8BB8\u6A2A\u5411\u6EDA\u52A8\uFF0C\u8DE8\u9875\u5BBD\u56FE\u4E0D\u518D\u88AB overflow:hidden \u5207\u6389\u3002 */
.${T}[data-mode="scroll"][data-fit="height"] .he-reader-page{overflow-x:auto;overflow-y:hidden;min-height:0}
.${T}[data-mode="scroll"][data-fit="height"] .he-reader-plate{height:calc(var(--he-page-h,100vh) * var(--he-zoom));width:calc(var(--he-page-h,100vh) * var(--he-zoom) * var(--he-ar,1))}
.${T}[data-mode="scroll"][data-fit="original"] .he-reader-plate{width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u6574\u9875\u9002\u914D\uFF08\u6EDA\u52A8\u6A21\u5F0F\uFF09\uFF1A\u6BCF\u9875\u5360\u6EE1\u4E00\u5C4F\uFF08--he-page-h \u7531 JS \u6309\u6D41\u5BB9\u5668\u5B9E\u6D4B\u9AD8\u5EA6\u5199\u5165\uFF09\uFF0C
   \u56FE\u7247\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u4E00\u5C4F\u6B63\u597D\u770B\u5B8C\u6574\u4E00\u9875\uFF1B\u653E\u5927\u540E\u5355\u9875\u9AD8\u5EA6\u8DDF\u7740\u957F\uFF0C\u4E0D\u4F1A\u88C1\u5207\u3002 */
.${T}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh);content-visibility:auto;contain-intrinsic-size:auto var(--he-page-h,100vh)}
.${T}[data-mode="scroll"][data-fit="page"] .he-reader-plate{width:min(calc(100% * var(--he-zoom)),calc(var(--he-page-h,100vh) * var(--he-zoom) * var(--he-ar,1)));height:auto;aspect-ratio:var(--he-ar,1)}

/* \u7FFB\u9875\u6309\u94AE */
.${T} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${T}:hover .he-reader-nav{opacity:1}
.${T} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${T} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${T} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${T} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* \u8FB9\u754C\u63D0\u793A */
.${T} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${T} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

/* \u88AB\u63A5\u7BA1\u7684\u7AD9\u70B9\u5165\u53E3\uFF08\u5C01\u9762 <a> \u539F\u672C\u6CA1\u6709 href\uFF0C\u9ED8\u8BA4\u4E0D\u53EF\u70B9\uFF0C\u8FD9\u91CC\u8865\u4E0A\u6307\u9488\u6837\u5F0F\uFF09 */
a[data-he-reader-hooked="1"]{cursor:pointer}

@media (max-width:768px){
  .${T} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${T} .he-reader-badge{display:none}
}
`;rg=120,Ke=[];ci="";Yc=uc,ca=!1,$n=null;di=!1;bi=!1});function ed(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!gg.test(t.hostname)}catch{return!1}}function ua(e){return e.id&&mg.has(e.id)?!0:!!e.closest(`#hitomi-enhancer-sidebar, #hitomi-enhancer-worker, #${Ne}`)}function pg(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?fg.test(r)?!0:ed(r):!1}if(t==="IFRAME"){let r=e;if(ua(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let a=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(a&&ed(a))return!0;let o=r.getBoundingClientRect();return!a&&(o.width<=1||o.height<=1)||!a&&o.width===0&&o.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(vi.test(n)||vi.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function bg(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||ua(t))return;let r=t.parentElement;t.remove(),t=r}}function td(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{ua(r)||pg(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(ua(r))return;let a=typeof r.className=="string"?r.className:"";a&&vi.test(a)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let a=r.parentElement;r.remove(),n+=1,a&&bg(a)}return{removed:n}}function yi(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var gg,fg,vi,mg,nd=N(()=>{"use strict";gn();gg=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,fg=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,vi=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,mg=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar",Ne])});var Og={};function dd(){!ne||wi||(wi=!0,queueMicrotask(()=>{wi=!1,ht()&&window.parent.postMessage({channel:ce,type:"hitomi-enhancer:preview-context",context:{gallery:z,stats:Vn,pageTags:on}},location.origin)}))}function Mi(e){oe?.contentWindow?.postMessage({channel:ce,type:e},location.origin)}function yg(e,t=!1){(e!==oe||t)&&(oe=e,Ct=null,cd++,re()),e&&t&&Mi("hitomi-enhancer:preview-query")}function hd(){y.enabled&&(on=on.map(e=>({...e,label:Hr(e.slug,e.kind,y.translate)})),(ne||(Ie()?y.ui.sidebarOpen:fe))&&re())}function fa(){let e=y.enabled?y.ui.theme:{...y.ui.theme,mode:"light"};xi?xi.update(e):xi=Al(e,n=>{let r=Ei!==n,a=document.documentElement,o=r&&rd&&y.enabled&&!!document.getElementById(ha)&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches;r&&(window.clearTimeout(Ti),a.classList.toggle("he-theme-transition",o),o&&a.offsetWidth),Ei=n,a.classList.toggle("he-dark",n),o&&(Ti=window.setTimeout(()=>a.classList.remove("he-theme-transition"),220)),rd=!0,le&&(le.dataset.heTheme=n?"dark":"light"),r&&re()})}function ba(e=1500){return z&&z.fileCount>0?Promise.resolve(z):(window.postMessage({channel:ce,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(z),e);ud.push(r=>{window.clearTimeout(n),t(r)})}))}function Li(){if(document.getElementById(ha))return;let e=document.createElement("style");e.id=ha,e.textContent=`
#${Un}{position:fixed;z-index:1000;display:none;background:#fff}
#${Un}.he-embedded{display:block;top:0;right:0;width:${ga}px;height:100vh}
#${Un}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${ga}px}
@media (max-width:${ld-1}px){body.he-sidebar-on{padding-right:0}}
body.he-sticky .container{overflow:visible !important}
body.he-sticky .navbar{position:sticky;top:0;z-index:900}
/* \u753B\u5ECA\u5BBD\u5EA6\u81EA\u9002\u5E94\uFF1A\u7AD9\u70B9\u628A .navbar/.container \u90FD\u5199\u6B7B max-width:1060px\uFF0C\u4E14
   \u300C@media (min-width:768px){.container{width:1060px}}\u300D\u628A\u5BBD\u5EA6\u9501\u6B7B\uFF0C\u5BBD\u5C4F\u4E24\u4FA7\u6C38\u8FDC\u7559\u767D\u3002
   \u8FD9\u91CC\u653E\u5F00\u4E0A\u9650\u3001\u8BA9\u5B83\u4EEC\u8DDF\u7740\u53EF\u7528\u5BBD\u5EA6\u8D70 \u2014\u2014 body.he-sidebar-on \u5DF2\u7ECF\u7528 padding-right \u8BA9\u51FA\u4FA7\u680F\uFF0C
   \u6240\u4EE5 width:auto \u5929\u7136\u5C31\u662F\u300C\u89C6\u53E3 - \u4FA7\u680F\u300D\uFF0C\u7A84\u5C4F\uFF08\u65E0\u4FA7\u680F\uFF09\u5C31\u662F\u6574\u6761\u89C6\u53E3\u3002 */
html.he-fluid .navbar,html.he-fluid .container{max-width:none;width:auto}
/* \u9876\u680F\u6536\u62E2\uFF1A\u7AD9\u70B9\u53EA\u5728 768px \u4EE5\u4E0B\u6536\u62E2\uFF0C769\u20131060 \u662F\u6B7B\u533A\uFF08nav \u4E0E\u641C\u7D22\u533A\u4E92\u76F8\u6324\u538B + \u51FA\u6A2A\u5411\u6EDA\u52A8\u6761\uFF09\u3002
   \u8FD9\u91CC\u8865\u4E00\u4E2A 960px \u65AD\u70B9\uFF0C\u884C\u4E3A\u5BF9\u9F50\u7AD9\u70B9\u81EA\u5DF1\u7684\u7A84\u5C4F\u65B9\u6848\uFF1Anav \u85CF\u8D77\u6765\u3001.drop-button \u9732\u51FA\u6765\u3001
   \u641C\u7D22\u533A\u6362\u5230\u7B2C\u4E8C\u884C\u3002

   \u26A0\uFE0F \u5173\u952E\uFF1A**\u4E0D\u80FD**\u628A .navbar \u6539\u6210 flex \u5BB9\u5668\u53BB\u6392\u7B2C\u4E8C\u884C\u3002\u539F\u7AD9\u91CC .navbar \u662F\u5199\u6B7B height:40px
   \u7684\u8272\u5757\uFF08\u80CC\u666F #30425f + \u4E00\u5F20 repeat-x \u56FE\u5757\uFF09\uFF0C\u800C\u641C\u7D22\u533A .header-table \u867D\u7136 DOM \u4E0A\u662F\u5B83\u7684\u5B50\u8282\u70B9\uFF0C
   \u5374\u56E0\u4E3A float:right + 40px \u7684\u81EA\u8EAB\u9AD8\u5EA6**\u6EA2\u51FA\u5230\u8272\u5757\u5916\u9762**\uFF08\u5B9E\u6D4B .navbar rect \u9AD8 40\u3001
   scrollHeight 80\uFF0C.header-table \u7684 y=40\uFF09\u3002\u4E5F\u5C31\u662F\u8BF4\u300C\u539F\u7248\u9876\u680F\u672C\u6765\u5C31\u6CA1\u6709\u5305\u88F9\u641C\u7D22\u6846\u300D\u3002
   v0.7.0 \u7528 flex \u628A\u5B83\u62C9\u4E86\u8FDB\u6765\uFF0C\u8272\u5757\u968F\u4E4B\u88AB\u6491\u5230 82px\uFF0C\u624B\u673A\u4E0A\u4E00\u6574\u5757\u6DF1\u84DD\u538B\u4F4F\u641C\u7D22\u6846 \u2014\u2014 \u8FD9\u662F\u9519\u7684\u3002
   \u6240\u4EE5\u8FD9\u91CC\u4FDD\u6301 .navbar \u7684 block/40px \u4E0D\u52A8\uFF0C\u53EA\u628A .header-table \u663E\u5F0F float \u5230\u4E0B\u4E00\u884C\u3002 */
/* Only change layout here; the site's navbar image, size and repeat remain intact. */
html.he-compact-nav .navbar{max-width:none;width:auto}
/* \u6536\u62E2\u6001\u8FD8\u5FC5\u987B\u89E3\u6389\u7AD9\u70B9\u300C@media (min-width:768px){.container{width:1060px}}\u300D\u90A3\u628A\u9501\uFF0C
   \u5426\u5219 769\u20131060 \u4E4B\u95F4\u5BB9\u5668\u4ECD\u662F 1060\uFF0C\u9875\u9762\u7EE7\u7EED\u51FA\u6A2A\u5411\u6EDA\u52A8\u6761\u3002 */
html.he-compact-nav .container{width:auto;max-width:none;margin:0}
html.he-compact-nav body.he-sticky .navbar{position:sticky;top:0}
html.he-compact-nav .navbar nav{display:none}
html.he-compact-nav .navbar nav.active{display:block;position:absolute;top:100%;left:0;right:0;margin:0;padding:6px 12px;z-index:99999;background:#29313d;border-radius:0 0 3px 3px}
html.he-compact-nav .navbar nav.active ul li{display:block}
/* \u2630 \u5728 769\u2013960 \u4E4B\u95F4\u7AD9\u70B9\u81EA\u5DF1\u662F\u85CF\u8D77\u6765\u7684\uFF08\u5B83\u53EA\u5728 768 \u4EE5\u4E0B\u663E\u793A\uFF09\uFF0C\u8FD9\u91CC\u8865\u4E0A\u3002
   \u5E03\u5C40\u4F4D\u7F6E\u7531\u4E0B\u9762 flex \u6BB5\u7684 order:3 \u51B3\u5B9A\uFF08\u6700\u53F3\uFF09\uFF0C\u4E0E\u7AD9\u70B9\u539F\u7248\u4E00\u81F4\u3002 */
html.he-compact-nav .navbar .drop-button{display:block;float:right}
/* \u641C\u7D22\u533A**\u5D4C\u5165\u9876\u680F\u7B2C\u4E00\u884C**\uFF08v0.9.0\uFF0C\u7528\u6237\u8981\u6C42\uFF09\uFF1Alogo \u2014 \u2630 \u2014 \u8F93\u5165\u6846 \u2014 \u6309\u94AE \u6392\u6210\u4E00\u884C\uFF0C
   \u641C\u7D22\u884C\u4E0D\u518D\u6389\u5230\u8272\u5757\u5916\u9762\u3002

   \u4E3A\u4EC0\u4E48\u4EE5\u524D\u662F\u300C\u6389\u5230\u7B2C\u4E8C\u884C\u300D\uFF1Av0.7.0 \u66FE\u628A .navbar \u6539\u6210 flex\uFF0C\u8272\u5757\u88AB\u6491\u6210\u4E24\u884C\u9AD8\u3001\u6574\u5757\u6DF1\u84DD\u538B\u4F4F
   \u641C\u7D22\u6846\uFF0C\u4E8E\u662F v0.7.6 \u9000\u56DE\u300Cfloat \u5230\u4E0B\u4E00\u884C\u300D\u3002\u73B0\u5728\u6539\u56DE\u6765\u662F\u5B89\u5168\u7684\uFF0C\u56E0\u4E3A\u5F53\u65F6\u90A3\u534A\u4E2A\u539F\u56E0\u5DF2\u7ECF\u4E0D\u6210\u7ACB\uFF1A
   \u90A3\u65F6 #query-input \u5B8C\u5168\u6CA1\u6709 background\uFF08\u7AD9\u70B9 search.css \u53EA\u7ED9\u4E86\u5C3A\u5BF8\uFF09\uFF0C\u767D\u5B57\u6D6E\u5728\u6DF1\u84DD\u4E0A\u50CF\u6CA1\u6709\u8FB9\u6846\uFF1B
   \u73B0\u5728\u4E0B\u9762\u90A3\u6761\u89C4\u5219\u7ED9\u4E86\u767D\u5E95 + 1px \u8FB9\u6846\uFF0C\u538B\u5728\u8272\u5757\u4E0A\u4E5F\u662F\u6E05\u695A\u7684\u8F93\u5165\u6846\u3002

   \u5C3A\u5BF8\u7EA6\u675F\uFF08\u5B9E\u6D4B 390px\uFF09\uFF1Alogo 80 + \u2630 38 + \u8F93\u5165\u6846 + \u6309\u94AE 65 + \u95F4\u8DDD\uFF0C\u8F93\u5165\u6846\u843D\u5728 125px \u65F6\u5C31\u521A\u597D
   \u8D34\u6EE1 390\uFF1B\u4E0D\u8BBE min-width:0 \u65F6 flex \u5B50\u9879\u4F1A\u88AB\u5185\u5BB9\u6491\u5F00\uFF0C\u5B9E\u6D4B\u4F1A\u6324\u51FA 439px \u7684\u6A2A\u5411\u6EDA\u52A8\u6761\u3002
   \u6240\u4EE5\u4E09\u4E2A\u5B50\u9879\u90FD\u5FC5\u987B\u5141\u8BB8\u6536\u7F29\uFF0C\u5BB9\u5668\u518D\u52A0 overflow:hidden \u515C\u5E95\u3002 */
/* \u6536\u62E2\u6001\u9876\u680F\u5E03\u5C40 = **\u7AD9\u70B9\u539F\u7248\u987A\u5E8F**\uFF08v0.9.2 \u4FEE\u6B63\uFF09\uFF1A
      [logo \u5DE6] \u2500 [\u641C\u7D22\u8F93\u5165\u6846] [\u641C\u7D22\u6309\u94AE \u53F3] \u2500 [\u2630 \u6700\u53F3]
   \u4E0E\u7528\u6237\u63D0\u4F9B\u7684\u539F\u7248\u622A\u56FE\u4E00\u81F4\uFF1Alogo \u5C45\u5DE6\u3001\u2630 \u5C45\u53F3\uFF0C**\u552F\u4E00\u6539\u52A8\u662F\u628A\u641C\u7D22\u533A\u4ECE\u7B2C\u4E8C\u884C\u5E76\u8FDB\u7B2C\u4E00\u884C**\u3002
   \uFF08v0.9.0/v0.9.1 \u66FE\u628A \u2630 \u632A\u5230\u6700\u5DE6\u5E76\u9690\u85CF logo\uFF0C\u90A3\u662F\u9519\u7684\uFF0C\u5DF2\u64A4\u9500\u3002\uFF09

   \u5B9E\u73B0\u8981\u70B9\uFF1A.navbar \u4FDD\u6301\u7AD9\u70B9\u539F height:40px\uFF0C\u53EA\u628A\u5B83\u53D8\u6210 flex \u884C\uFF1B
   \u8272\u5757\u4E0D\u4F1A\u88AB\u6491\u9AD8\uFF0C\u56E0\u4E3A\u4E09\u4E2A\u5B50\u9879\u90FD\u56FA\u5B9A\u5728 28px \u5185\u3001\u4E14 flex-wrap:nowrap\u3002 */
/* \u7EDF\u4E00\u95F4\u8DDD\uFF1Av0.9.4 \u8D77\u9876\u680F\u6240\u6709\u6A2A\u5411\u95F4\u9699\u56FA\u5B9A\u4E3A 8px\uFF08--he-gap\uFF09\u3002
   \u6539\u524D\u5B9E\u6D4B\uFF1Alogo\u2192\u641C\u7D22\u533A 10\u3001\u8F93\u5165\u6846\u2192\u6309\u94AE 6\u3001\u6309\u94AE\u2192\u2630 6\u3001\u2630\u2192\u53F3\u8FB9\u6846 13\uFF0C\u56DB\u4E2A\u503C\u4E92\u4E0D\u76F8\u540C\u3002
   \u6539\u540E\uFF1A\u5DE6\u8FB9\u6846\u2192logo 8\u3001logo\u2192\u641C\u7D22\u533A 8\u3001\u8F93\u5165\u6846\u2192\u6309\u94AE 8\u3001\u6309\u94AE\u2192\u2630 8\u3001\u2630\u2192\u53F3\u8FB9\u6846 8\u3002 */
html.he-compact-nav .navbar{--he-gap:10px;display:flex !important;flex-wrap:nowrap;align-items:center;height:40px !important;padding:0 var(--he-gap);box-sizing:border-box;gap:var(--he-gap)}
/* logo \u5C45\u5DE6\uFF1A\u7AD9\u70B9\u81EA\u5E26 margin:6px 17px\uFF0C\u6536\u62E2\u6001\u6E05\u6389\u5DE6\u53F3 margin \u8BA9\u95F4\u8DDD\u5B8C\u5168\u7531 flex gap \u51B3\u5B9A\u3002 */
html.he-compact-nav .navbar #logo{flex:0 0 auto;float:none !important;display:flex !important;align-items:center;order:1;margin:0 !important}
/* \u641C\u7D22\u533A\u6392\u7B2C\u4E8C\uFF1A\u5403\u6389 logo \u4E0E \u2630 \u4E4B\u95F4\u7684\u5168\u90E8\u5269\u4F59\u5BBD\u5EA6\u3002
   v0.9.4\uFF1A\u5B83\u73B0\u5728\u4E0D\u53EA\u662F\u5E03\u5C40\u5BB9\u5668\uFF0C\u800C\u662F\u641C\u7D22\u6846\u4E0E\u6309\u94AE**\u5171\u7528\u7684\u90A3\u4E2A\u6DF1\u8272\u80F6\u56CA** \u2014\u2014
   \u8F93\u5165\u6846\u548C\u6309\u94AE\u90FD\u53BB\u6389\u81EA\u5DF1\u7684\u80CC\u666F/\u8FB9\u6846\uFF0C\u7531\u5B83\u7EDF\u4E00\u63D0\u4F9B\u6DF1\u5E95\u4E0E\u5706\u89D2\uFF0C\u4E24\u8005\u4E4B\u95F4 0 \u95F4\u9699\uFF0C
   \u89C6\u89C9\u4E0A\u5C31\u662F\u4E00\u4E2A\u6574\u4F53\uFF08\u7528\u6237\u8981\u6C42\u300C\u878D\u5165\u5230\u4E00\u4E2A\u5BB9\u5668\u300D\uFF09\u3002 */
/* \u80F6\u56CA\u5BB9\u5668\uFF1A\u6DF1\u5E95 + \u5706\u89D2\uFF0C\u8F93\u5165\u6846\u4E0E\u6309\u94AE\u90FD\u900F\u660E\u5730\u5F85\u5728\u91CC\u9762\u3002
   \u7528 outline \u800C\u4E0D\u662F border \u63CF\u8FB9 \u2014\u2014 border \u4F1A\u8BA9\u76D2\u5B50\u6BD4 \u2630 \u5BBD 2px\uFF0C
   \u5B9E\u6D4B\u80F6\u56CA\u2192\u2630 \u7684\u95F4\u9699\u53D8\u6210 17 \u800C\u4E0D\u662F 16\uFF08\u591A\u51FA\u6765\u7684\u6B63\u662F\u8FD9 1px \u8FB9\u6846\uFF09\u3002
   \u8FD9\u91CC\u6539 box-shadow \u5185\u63CF\u8FB9\uFF0C\u76D2\u6A21\u578B\u5BBD\u5EA6\u4E0E \u2630 \u5B8C\u5168\u4E00\u81F4\uFF0Cgap \u624D\u662F\u7CBE\u786E\u7684 16\u3002 */
html.he-compact-nav .navbar .header-table{flex:1 1 auto;order:2;float:none !important;clear:none !important;display:flex !important;align-items:stretch;gap:0;width:auto;min-width:0;height:28px;margin:0;padding:0;box-sizing:border-box;background:#29313d;border:0;border-radius:3px;overflow:hidden;box-shadow:inset 0 0 0 1px #29313d}
/* \u641C\u7D22\u533A\u5360\u6EE1 logo \u4E0E \u2630 \u4E4B\u95F4\u7684**\u5168\u90E8**\u5BBD\u5EA6\uFF08\u7528\u6237\u8981\u6C42\uFF1A\u7ED9\u8F93\u5165\u6846\u5C3D\u53EF\u80FD\u5927\u7684\u663E\u793A\u533A\uFF09\u3002
   \u5B9E\u73B0\uFF1A.header-table \u5DF2\u7ECF\u662F flex:1 \u5403\u6389\u5269\u4F59\u7A7A\u95F4\uFF0C\u8F93\u5165\u6846\u5728\u5B83\u5185\u90E8\u518D flex:1\uFF0C
   \u6309\u94AE flex:none \u6309\u81EA\u8EAB\u6700\u5C0F\u5BBD\u5EA6\u8D34\u53F3 \u2014\u2014 \u8FD9\u6837\u6309\u94AE\u8D8A\u7D27\u51D1\uFF0C\u8F93\u5165\u6846\u81EA\u52A8\u8D8A\u5BBD\uFF0C
   \u4E0D\u9700\u8981\u518D\u7B97 vw \u6216\u767E\u5206\u6BD4\uFF08\u4E4B\u524D\u7528 60vw \u56FA\u5B9A\u5BBD\u5EA6\uFF0C\u7F29\u6309\u94AE\u4E0D\u4F1A\u8BA9\u8F93\u5165\u6846\u53D8\u5BBD\uFF09\u3002 */
html.he-compact-nav .navbar .header-table .search-input{display:block;flex:1 1 auto;min-width:0;width:auto;box-sizing:border-box}
/* The native suggestions extend below the 28px capsule; only unclamp when a list is actually open. */
html.he-compact-nav .navbar .header-table:has(.search-input.active #search-suggestions:not(:empty)){overflow:visible!important}
/* \u8F93\u5165\u6846\u4E0E\u6309\u94AE\u7684\u9AD8\u5EA6\u90FD\u9489\u6210 28px\uFF0C\u4E0E \u2630 \u7684\u76D2\u5B50\u540C\u9AD8\uFF08\u7528\u6237\u8981\u6C42\u4E09\u8005\u9AD8\u5EA6\u4E00\u81F4\uFF09\u3002
   line-height \u540C\u6B65\u6210 26px\uFF0828 \u2212 \u4E0A\u4E0B\u8FB9\u6846\u5404 1px\uFF09\uFF0C\u5426\u5219\u7AD9\u70B9\u539F line-height \u4F1A\u8BA9\u6587\u5B57\u504F\u4E0A\u3002 */
/* \u8F93\u5165\u6846\u5728\u5BB9\u5668\u5185\uFF1A\u53BB\u6389\u81EA\u5DF1\u7684\u80CC\u666F\u4E0E\u8FB9\u6846\uFF0C\u53EA\u7559\u6587\u5B57\uFF0C\u878D\u8FDB\u5916\u5C42\u6DF1\u8272\u80F6\u56CA\u3002 */
/* \u7AD9\u70B9\u7684 search.css \u7ED9 #query-input \u9489\u4E86\u56FA\u5B9A height \u4E0E line-height\uFF0C\u666E\u901A\u58F0\u660E\u538B\u4E0D\u4F4F\uFF0C
   \u8FD9\u91CC\u5FC5\u987B !important\uFF1Balign-self:stretch + height:auto \u8BA9\u5B83\u586B\u6EE1\u80F6\u56CA\u5185\u90E8\u3002 */
html.he-compact-nav .navbar .header-table #query-input{display:block !important;flex:1 1 auto;min-width:0;width:100% !important;height:auto !important;min-height:0 !important;max-height:none !important;align-self:stretch;line-height:26px !important;box-sizing:border-box;background:transparent !important;border:0 !important;border-radius:0;padding:0 0 0 10px !important;margin:0 !important;box-shadow:none !important}
/* \u2630 \u5B9A\u4F4D\u5230\u6700\u53F3\uFF08order:3\uFF09\uFF0C**\u5B8C\u5168\u4E0D\u6539\u5B83\u7684\u5C3A\u5BF8\u4E0E\u5185\u90E8\u753B\u6CD5**\u3002
   \u5B9E\u6D4B\u6559\u8BAD\uFF08v0.9.0/v0.9.1 \u4E24\u6B21\u8E29\u5751\uFF09\uFF1A
   1) \u7ED9 .icon-bar \u8BBE height \u2192 \u4E09\u6761\u7EBF\u5404\u81EA\u6491\u6210\u5B9E\u5FC3\u65B9\u5757\uFF0C\u6574\u4E2A\u6309\u94AE\u53D8\u6210\u767D\u5757\uFF1B
   2) \u7ED9 .icon-bar \u8BBE margin:0 \u2192 \u4E09\u6761\u7EBF\u53E0\u6210\u4E00\u6761\uFF1B
   3) \u7ED9\u5BB9\u5668\u8BBE display:flex + column + gap \u2192 \u5BB9\u5668\u5BBD\u5EA6\u4ECE\u539F\u7248 38px \u584C\u6210 18px\u3002
   \u6240\u4EE5\u8FD9\u91CC\u53EA\u52A8 flex/order/margin-left:auto\uFF0C\u5176\u4F59\u4EA4\u7ED9\u7AD9\u70B9\u539F\u7248 CSS\u3002 */
/* \u2630 \u5B9A\u4F4D\u5230\u6700\u53F3\uFF08order:3\uFF09\u3002\u53EA\u6539\u5B9A\u4F4D\uFF0C\u5C3A\u5BF8\u4E0E\u753B\u6CD5\u5168\u4EA4\u56DE\u7AD9\u70B9\u3002
   \u26A0\uFE0F \u4F46\u5B83\u81EA\u5E26 margin:5px 5px 0 0\uFF08\u4E0A 5\u3001\u53F3 5\u3001\u4E0B 0\u3001\u5DE6 0\uFF09\u2014\u2014 \u5E95\u90E8\u6CA1\u6709 margin \u5E73\u8861\uFF0C
   \u653E\u8FDB flex \u5C45\u4E2D\u7684\u9876\u680F\u540E\uFF0C\u76D2\u5B50\u5728 40px \u8272\u5757\u91CC\u5C31\u662F\u300C\u4E0A 9 / \u4E0B 4\u300D\uFF0C\u89C6\u89C9\u4E0A\u660E\u663E\u504F\u4E0B
   \uFF08\u5B9E\u6D4B dropTop=9\u3001dropBot=4\uFF0C\u76F8\u5DEE 5px\uFF0C\u6B63\u662F\u8FD9\u4E2A margin-bottom:0\uFF09\u3002
   \u7AD9\u70B9\u539F\u672C\u662F float \u5E03\u5C40\u4E0D\u9700\u8981\u8BA9\u5B83\u5782\u76F4\u5C45\u4E2D\uFF0C\u6240\u4EE5\u8FD9\u6761 margin \u5728\u90A3\u8FB9\u4E0D\u51FA\u95EE\u9898\u3002
   \u8FD9\u91CC\u628A bottom \u8865\u6210 5px\uFF0C\u4E0E margin-top \u5BF9\u79F0\uFF0C\u76D2\u5B50\u624D\u5728\u8272\u5757\u91CC\u771F\u6B63\u5C45\u4E2D\u3002 */
/* margin-right \u5F52\u96F6\uFF1A\u5426\u5219\u5B83\u81EA\u5E26\u7684 margin-right:5px \u4F1A\u548C navbar \u7684 padding-right \u53E0\u52A0\uFF0C
   \u5B9E\u6D4B \u2630\u2192\u53F3\u8FB9\u6846\u53D8\u6210 13px\uFF0C\u800C\u8F93\u5165\u6846\u2192\u6309\u94AE\u53EA\u6709 6px\uFF0C\u56DB\u4E2A\u95F4\u9699\u4E92\u4E0D\u76F8\u540C\u3002
   margin-bottom \u4ECD\u8865 5px \u4E0E margin-top \u5BF9\u79F0\uFF0C\u4FDD\u8BC1\u5782\u76F4\u5C45\u4E2D\u3002 */
html.he-compact-nav .navbar .drop-button{flex:0 0 auto;float:none !important;order:3;margin:5px 0 5px auto}
/* \u4FDD\u7559\u539F\u7AD9\u6309\u94AE\u53CA\u5176 click/Enter \u641C\u7D22\uFF1A\u4EC5\u9690\u85CF\u7AD9\u70B9\u5199\u56DE\u7684 Search \u6587\u672C\u3002
   \u539F\u7AD9\u641C\u7D22\u65F6\u4F1A\u4E34\u65F6\u5199\u5165 <em> \u52A0\u8F7D\u52A8\u753B\uFF0C\u7A7A\u95F2\u65F6\u518D\u5199\u56DE\u6587\u5B57\uFF1B\u4E0D\u8981\u518D\u7528 JS \u8986\u76D6\u6309\u94AE\u5185\u5BB9\uFF0C
   \u5426\u5219 MutationObserver \u4F1A\u628A\u52A0\u8F7D\u52A8\u753B\u62A2\u6362\u6210\u56FE\u6807\uFF0C\u6216\u7559\u4E0B\u88AB\u622A\u65AD\u7684\u6587\u5B57\u3002 */
html.he-compact-nav .navbar .header-table #search-button{position:relative;flex:0 0 auto;display:flex;align-items:center;justify-content:center;align-self:stretch;margin:0;height:auto;width:32px;min-width:32px;padding:0;box-sizing:border-box;border:0 !important;background:transparent !important;border-radius:0;letter-spacing:0;border-left:1px solid rgba(255,255,255,.16) !important;font-size:0 !important;color:#fff !important}
/* \u4EC5\u5728\u539F\u7AD9\u6CA1\u6709\u663E\u793A\u52A0\u8F7D\u52A8\u753B\u65F6\u7ED8\u5236\u653E\u5927\u955C\uFF1B\u52A8\u753B\u671F\u95F4\u7531\u539F\u7AD9 <em> \u63A5\u7BA1\u3002 */
html.he-compact-nav .navbar .header-table #search-button:not(:has(em))::before{content:'';display:block;width:12px;height:12px;box-sizing:border-box;border:2px solid currentColor;border-radius:50%;transform:translate(-1px,-1px)}
html.he-compact-nav .navbar .header-table #search-button:not(:has(em))::after{content:'';position:absolute;left:calc(50% + 3px);top:calc(50% + 3px);width:6px;height:2px;background:currentColor;transform:rotate(45deg);transform-origin:left center}
html.he-compact-nav .navbar .header-table #search-button>em{flex:0 0 auto;filter:brightness(0) invert(1)}
/* \u6536\u62E2\u6001 nav \u4ECD\u8981\u80FD\u4E0B\u62C9\uFF08\u70B9 \u2630 \u5C55\u5F00\uFF09\uFF0C\u4F46\u4E0D\u80FD\u628A\u9876\u680F\u6324\u6210\u4E24\u884C \u2014\u2014 \u5B9A\u4F4D\u5230\u8272\u5757\u4E0B\u65B9\u6D6E\u52A8\u3002 */
html.he-compact-nav .navbar nav.active{position:absolute !important;top:100% !important;left:0 !important;right:0 !important}
/* \u5BFC\u822A\u5E76\u5165\u9762\u677F\uFF08ui.navMerge\uFF09\uFF1A\u6536\u62E2\u6001 nav \u6574\u5757\u9690\u6389 \u2014\u2014 \u56DB\u4E2A\u5BFC\u822A\u94FE\u63A5\u5DF2\u7ECF\u642C\u5230\u4FA7\u680F\uFF0C
   \u9876\u680F\u53EA\u7559 logo + \u2630 + \u641C\u7D22\u6846\uFF0C\u7A84\u5C4F\u4E0D\u518D\u6709\u300C\u70B9 \u2630 \u624D\u770B\u5230 tags/artists\u300D\u8FD9\u4E00\u5C42\u3002
   \u2630 \u672C\u8EAB**\u4E0D\u80FD**\u538B\u6389\uFF1A\u5B83\u88AB\u63A5\u7BA1\u6210\u9762\u677F\u5165\u53E3\uFF08\u89C1 hijackDropButton\uFF09\uFF0C
   \u662F\u6536\u62E2\u6001\u552F\u4E00\u591F\u5927\u7684\u70B9\u51FB\u76EE\u6807\uFF0C\u4E5F\u662F\u7528\u6237\u660E\u786E\u8981\u6C42\u7684\u300C\u539F\u7248\u4E09\u6761\u6A2A\u6760\u300D\u3002 */
html.he-nav-merged .navbar nav{display:none !important}
html.he-nav-merged .navbar .drop-button{cursor:pointer}
/* \u641C\u7D22\u6846\u80CC\u666F\uFF1A\u7AD9\u70B9\u7684 search.css \u91CC #query-input \u53EA\u6709 line-height/padding/width/height/box-sizing\uFF0C
   **\u5B8C\u5168\u6CA1\u6709 background / color / border \u58F0\u660E**\u3002\u684C\u9762\u4E0B\u5B83\u7EE7\u627F\u7AD9\u70B9 body \u7684\u6D45\u8272\u5E95\u770B\u4E0D\u51FA\u95EE\u9898\uFF0C
   \u800C\u6536\u62E2\u6001\u5B83\u6B63\u597D\u538B\u5728 .navbar \u7684 #30425f \u8272\u5757\u8FB9\u7F18\u4E0A\uFF0C\u767D\u5B57\u6D6E\u5728\u6DF1\u84DD\u4E0A\u5C31\u50CF\u300C\u6CA1\u6709\u80CC\u666F\u300D\u3002
   \u8FD9\u91CC\u8865\u6700\u5C0F\u7684\u4E00\u5957\uFF1A\u767D\u5E95 + \u6DF1\u8272\u5B57 + 1px \u8FB9\u6846 + \u5706\u89D2\u3002 */
.navbar .header-table #query-input,.navbar .header-table #search-button{background:#fff;border:1px solid #cfd6e2;border-radius:2px;color:#30425f}
.navbar .header-table #query-input::placeholder{color:#8a94a6}
.navbar .header-table #query-input:focus{outline:none;border-color:#53617b}
/* \u6536\u62E2\u6001\uFF08\u624B\u673A\uFF09\u6539\u6210**\u6DF1\u8272\u5757**\uFF08v0.9.4\uFF0C\u7528\u6237\u9009\u5B9A\uFF09\uFF1A\u8F93\u5165\u6846\u4E0E\u641C\u7D22\u6309\u94AE\u8DDF \u2630 \u7528\u540C\u4E00\u4E2A\u6DF1\u5E95\uFF0C
   \u4E09\u8005\u90FD\u662F 28px \u9AD8\u3001\u540C\u8272\u5B9E\u5FC3\uFF0C\u89C6\u89C9\u9AD8\u5EA6\u624D\u771F\u6B63\u4E00\u81F4\u3002
   \u4E4B\u524D\u662F\u767D\u5E95\u7EC6\u8FB9\u6846\uFF0C\u867D\u7136\u9AD8\u5EA6\u540C\u4E3A 28px\uFF0C\u4F46\u6DF1\u8272\u5B9E\u5FC3\u5757\u5728\u767D\u6846\u65C1\u8FB9\u4F1A\u663E\u5F97\u66F4\u77EE\u3002 */
/* \u6DF1\u8272\u80F6\u56CA\u91CC\u53EA\u8C03\u6587\u5B57\u8272\u4E0E placeholder\uFF1B\u80CC\u666F\u7531 .header-table \u7EDF\u4E00\u63D0\u4F9B\uFF0C
   \u8F93\u5165\u6846/\u6309\u94AE\u81EA\u8EAB\u4FDD\u6301 transparent\uFF08\u4E0A\u9762\u5DF2\u8BBE\uFF09\uFF0C\u5426\u5219\u4F1A\u5728\u80F6\u56CA\u91CC\u53E0\u51FA\u4E24\u5757\u8272\u5DEE\u3002 */
html.he-compact-nav .navbar .header-table #query-input{color:#eef2f7}
html.he-compact-nav .navbar .header-table #query-input::placeholder{color:#9aa7b8}
/* \u805A\u7126\u65F6\u4E0D\u6362\u80CC\u666F\uFF0C\u53EA\u628A\u80F6\u56CA\u63CF\u8FB9\u63D0\u4EAE \u2014\u2014 \u8F93\u5165\u6846\u81EA\u8EAB\u6CA1\u6709\u8FB9\u6846\u53EF\u6539\u3002 */
html.he-compact-nav .navbar .header-table:focus-within{box-shadow:inset 0 0 0 1px #7b8aa0}
/* \u4E0B\u8F7D\u6309\u94AE\uFF1A\u539F\u7AD9\u662F <a id="dl-button"><h1>Download</h1></a>\uFF0C\u53EA\u6539\u6587\u6848\u4E0D\u52A8\u7ED3\u6784 */
#dl-button{cursor:pointer;-webkit-user-select:none;user-select:none}
/* \u8FDB\u5EA6\u6761\uFF1A\u590D\u523B\u539F\u7AD9 jQuery UI progressbar\uFF08#progressbar.progressbar({value:N})\uFF09\u7684\u5916\u89C2\u3002
   \u539F\u7AD9 gallery.css \u7684\u8986\u76D6\u503C\uFF1A#progressbar{margin-top:5px;height:21px;background:#fff}\u3001
   #progressbar>div{background:#50d08a;border:#40c070} \u2014\u2014 \u767D\u5E95 + 21px + \u7EFF\u8272\u586B\u5145\u3002 */
#progressbar{position:relative;margin-top:5px;height:21px;line-height:21px;font-size:12px;background:#fff;text-align:center;overflow:hidden}
/* \u5173\u952E\uFF1A\u7AD9\u70B9 gallery.css \u6709\u4E00\u6761\u300C#progressbar > div\u300D\u89C4\u5219\uFF08\u80CC\u666F #50d08a\u3001\u8FB9\u6846 #40c070\uFF09\uFF0C
   \u5B83\u4F1A\u547D\u4E2D #progressbar \u7684\u300C\u4EFB\u4F55\u300D\u76F4\u63A5\u5B50 div \u2014\u2014 \u5305\u62EC\u4E0B\u9762\u8FD9\u4E2A\u8FDB\u5EA6\u6761\u5BB9\u5668\u672C\u8EAB\uFF0C
   \u7ED3\u679C\u6574\u6761\u5E95\u5B50\u90FD\u88AB\u67D3\u7EFF\uFF0C\u770B\u8D77\u6765\u300C\u5168\u7EFF\u300D\u3002\u8FD9\u91CC\u663E\u5F0F\u628A\u5BB9\u5668\u5237\u56DE\u767D\u5E95\u3001\u53BB\u6389\u8FB9\u6846\uFF0C
   \u8BA9\u7EFF\u8272\u53EA\u7559\u5728 .ui-progressbar-value\uFF08\u5BBD\u5EA6\u8DDF\u968F done/total\uFF09\u3002 */
#progressbar .ui-progressbar,#progressbar.ui-progressbar{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden;background:#fff;border:0}
#progressbar .ui-progressbar-value{position:relative;height:100%;width:0;background:#50d08a;border:1px solid #40c070;box-sizing:border-box;transition:width .18s linear}
/* indeterminate\uFF08\u539F\u7AD9\u8D77\u624B progressbar({value:false})\uFF09\uFF1AjQuery UI \u5728 value div \u5185\u585E .ui-progressbar-overlay \u505A\u659C\u6761\u7EB9\u6D41\u52A8\u3002
   \u539F\u7248\u7528 base64 \u7684 animated GIF\uFF0C\u8FD9\u91CC\u7528\u7B49\u4EF7\u7684\u659C\u6761\u7EB9 CSS + \u5E73\u79FB keyframes \u4EE3\u66FF\uFF08\u4E0D\u52A0 GIF\uFF0C\u7701\u4F53\u79EF\uFF09\u3002
   background-size \u4E0E keyframes \u7684\u5E73\u79FB\u91CF\u90FD\u53D6 32px\uFF0C\u6B63\u597D\u4E00\u4E2A\u56FE\u5757\uFF0C\u5FAA\u73AF\u5904\u770B\u4E0D\u51FA\u63A5\u7F1D\u3002 */
#progressbar .ui-progressbar-overlay{position:absolute;top:0;right:0;bottom:0;left:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.35) 0 8px,transparent 8px 16px);background-size:32px 32px;animation:he-dlt-stripes 1s linear infinite}
#progressbar .ui-progressbar-indeterminate .ui-progressbar-value,#progressbar.ui-progressbar-indeterminate .ui-progressbar-value{background-image:none;transition:none}
#progressbar .he-dlt{position:absolute;top:0;right:0;left:0;height:21px;line-height:21px;color:#333;pointer-events:none}
@keyframes he-dlt-stripes{from{background-position:0 0}to{background-position:32px 0}}
@media (prefers-reduced-motion:reduce){#progressbar .ui-progressbar-overlay{animation:none}}
/* \u8FD0\u884C\u4E2D\u8BA9\u4E0B\u8F7D\u6309\u94AE\u8BA9\u4F4D\u7ED9\u8FDB\u5EA6\u6761\uFF08\u7528\u6237\u8981\u7684\u300C\u70B9\u51FB\u540E\u6309\u94AE\u53D8\u6210\u8FDB\u5EA6\u6761\u300D\uFF09\u3002
   \u7528 class \u800C\u4E0D\u662F\u5185\u8054 display\uFF0C\u7ED3\u675F\u540E\u5220\u6389 class \u5373\u53EF\u8FD8\u539F\u7AD9\u70B9\u539F\u672C\u7684 display\u3002 */
#dl-button.he-dl-hidden{display:none !important}
/* \u8FDB\u5EA6\u6761\u4E0A\u7684\u53D6\u6D88\u5165\u53E3\uFF1A\u6574\u6761\u8986\u76D6\u6389\u8FDB\u5EA6\u6761\u672C\u4F53\uFF08\u4E0D\u662F\u53F3\u4FA7\u5C0F\u89D2\uFF09\uFF0C\u684C\u9762 hover \u624D\u6D6E\u51FA\uFF0C\u89E6\u5C4F\u76F4\u63A5\u70B9\u6761\uFF08\u89C1 hookProgressBar\uFF09\u3002
   \u914D\u8272\u6CBF\u7528\u7AD9\u70B9\u81EA\u5DF1\u7684\u6DF1\u8272\u6309\u94AE\u57FA\u8C03\uFF08.cover-column h1 \u7684 #53617b / #29313e\uFF09\u4E0E\u9762\u677F danger \u8272 #a03030 \u4E4B\u95F4\u7684\u6697\u7EA2\uFF0C
   \u4E0D\u7528\u4EAE\u7EA2 #f85149 \u2014\u2014 \u7528\u6237\u53CD\u9988\u300C\u989C\u8272\u4E0D\u8981\u592A\u9C9C\u8273\u300D\u3002
   .he-dl-active \u53EA\u5728 progress.active \u65F6\u7531 JS \u6302\u4E0A\uFF0C\u975E active \u65F6\u6309\u94AE\u8282\u70B9\u6839\u672C\u4E0D\u5B58\u5728\u3002 */
#progressbar .he-dl-cancel{position:absolute;top:0;right:0;bottom:0;left:0;z-index:3;display:none;width:100%;height:100%;margin:0;padding:0;border:0;background:#8f3a3a;color:#f2e9e9;font:12px/21px Arial,Helvetica,"Microsoft YaHei",sans-serif;text-align:center;cursor:pointer;-webkit-appearance:none;appearance:none}
#progressbar.he-dl-active:hover .he-dl-cancel{display:block}
#progressbar .he-dl-cancel:hover{background:#7a2f2f;color:#fff}
/* \u8FDB\u5EA6\u5360\u6BD4\u5C45\u4E2D\uFF1A\u6761\u5185\u6587\u5B57\u4E0D\u968F\u586B\u5145\u5BBD\u5EA6\u79FB\u52A8\uFF0C\u4E5F\u4E0D\u7ED9\u53D6\u6D88\u6309\u94AE\u7559\u8FB9\uFF08\u6309\u94AE\u6574\u6761\u8986\u76D6\uFF09 */
#progressbar.he-dl-active .he-dlt{color:#4a5563}
@media (hover:none){#progressbar.he-dl-active{cursor:pointer}}
/* \u65E0\u7F1D\u52A0\u8F7D\u672B\u9875\u7684\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u5757\uFF1A\u63D2\u5728 .gallery-content \u4E4B\u540E\u3001\u5E95\u90E8\u9875\u7801\u6761\u4E4B\u524D\u3002
   \u5916\u89C2\u8DDF\u7740\u7AD9\u70B9\u8D70 \u2014\u2014 \u767D\u5E95\u30011px #cfd6e2 \u8FB9\u6846\uFF08\u4E0E .page-container \u540C\u8272\u7CFB\uFF09\u3001
   \u6587\u5B57 #30425f\uFF08\u9876\u680F\u5BFC\u822A\u8272\uFF09\uFF0Chover \u53CD\u8FC7\u6765\u7528 #29313e \u767D\u5B57\uFF08\u4E0E .cover-column h1:hover \u540C\u6B3E\uFF09\u3002 */
.he-more{margin:0 auto 16px;padding:14px 10px;border:1px solid #cfd6e2;border-radius:3px;background:#fff;text-align:center;clear:both}
.he-more-btn{display:inline-block;margin:0;padding:7px 22px;border:1px solid #29313e;background:#53617b;color:#fff;font:14px Arial,Helvetica,"Microsoft YaHei",sans-serif;border-radius:2px;cursor:pointer;-webkit-appearance:none;appearance:none}
.he-more-btn:hover:not(:disabled){background:#29313e}
.he-more-btn:disabled{background:#e8e8e8;border-color:#cfd6e2;color:#8a8a8a;cursor:default}
.he-more-meta{display:block;margin-top:6px;color:#696969;font-size:12px;font-variant-numeric:tabular-nums}
${jl}
${Bl}
`,document.head.appendChild(e)}function xg(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function kg(){for(let e of document.querySelectorAll(`#${Un}`))if(e!==le)return e;return null}function Pi(){if(ne||le?.isConnected&&st)return;if(kg()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}le=document.createElement("aside"),le.id=Un,le.dataset.heTheme=Ei?"dark":"light",document.body.appendChild(le);let t=le.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(ql),t.adoptedStyleSheets=[n],xg(t),st=document.createElement("div"),st.style.height="100%",t.appendChild(st)}function Ye(){if(!le)return;let e=Ie(),t=e?y.ui.sidebarOpen:fe;le.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!wg())}function _g(){let e=[];for(let t of document.querySelectorAll(".navbar nav > ul > li")){let n=t.querySelector(":scope > a");if(!n)continue;let r=(n.textContent??"").trim();r&&e.push({label:r,href:n.getAttribute("href")??""})}return e}function Kn(){let e=document.documentElement,t=window.innerWidth<Yn,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-nav-merged",t&&y.ui.navMerge),Ai=t&&y.ui.navMerge?_g():[],e.classList.toggle("he-fluid",window.innerWidth>=Yn),n}function re(){if(ne){dd();return}if(!st)return;let e=Ie();if(!(e?y.ui.sidebarOpen:fe)){qa(null,st);return}qa(i($l,{settings:y,stats:oe?Ct?.stats??{total:0,visible:0,types:{},languages:{}}:Vn,gallery:oe?Ct?.gallery??null:z,pageTags:oe?Ct?.pageTags??[]:on,isDetail:!!oe||pa(),pageContextRevision:cd,siteNav:Ai,labelTag:n=>Hr(n,"tag",y.translate),tagPath:n=>Ir(n,y.translate),kindOf:n=>ys(n,y.translate),progress:L,mode:e?"embedded":"drawer",position:sd,onPatch:n=>{y=n(y),fa(),ft(y),Ye(),Xn(),re()},onReplace:n=>{y=n,fa(),ft(y),Ye(),Xn(),re()},onDownload:()=>{oe?Mi("hitomi-enhancer:preview-download"):$i()},onCancel:ya,downloadWorkerId:va,onClose:()=>{e?(y={...y,ui:{...y.ui,sidebarOpen:!1}},ft(y)):fe=!1,Ye(),re()}}),st)}function ma(e){if(Pi(),Ie())y={...y,ui:{...y.ui,sidebarOpen:!y.ui.sidebarOpen}},ft(y);else{let t=e.getBoundingClientRect();sd={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-ga),window.innerWidth-ga-8))},fe=!fe}Ye(),re(),oe?Mi("hitomi-enhancer:preview-query"):!z&&pa()&&ba().then(()=>re())}function gd(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function pa(){return/-\d+\.html$/.test(location.pathname)}function rn(){if(ne)return;let e=window.innerWidth<Yn,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(an);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let a=document.createElement("li");a.id=an,a.dataset.heMine="1";let o=document.createElement("a");if(o.textContent=gd()?"\u589E\u5F3A":"enhance",o.setAttribute("role","button"),o.tabIndex=0,o.style.cursor="pointer",o.addEventListener("click",s=>{s.preventDefault(),ma(o)}),a.appendChild(o),e){Eg(n);return}Hi(),t.appendChild(a),a.style.cssText="display:inline-block;",o.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;"}function Hi(){We&&Wn&&(We.removeEventListener("click",Wn,!0),We.style.cursor="",delete We.dataset.hePanel),We=null,Wn=null}function Eg(e){We!==e&&(Hi(),We=e,Wn=t=>{t.preventDefault(),t.stopPropagation(),ma(e)},e.dataset.hePanel="1",e.style.cursor="pointer",e.addEventListener("click",Wn,!0))}function fd(){if(ne||document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html")+"#"+va,e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Tg(){return gd()?"\u4E0B\u8F7D":"Download"}function md(e,t){e.textContent!==t&&(e.textContent=t)}function Si(e){let t=document.querySelector("#dl-button");t&&md(t.querySelector("h1")??t,e)}function Ii(){return L?`${L.active?1:0}|${L.cancelled?1:0}|${L.total}|${L.done}|${L.failed}|${L.phase??""}`:""}function Lg(e){window.clearTimeout(ad),Jn=!0,Si(e),ad=window.setTimeout(()=>{Jn=!1,nn=Ii(),Ri(),Di()},3e3)}function Ri(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Ii();if(L?.active){nn=t,Si("\u53D6\u6D88\u4E0B\u8F7D");return}if(!Jn){if(L&&L.total>0&&t!==nn){nn=t,Lg(L.cancelled?"\u5DF2\u53D6\u6D88":L.archiveSaveFailed?"ZIP \u672A\u4FDD\u5B58":L.failed>0?`\u5931\u8D25 ${L.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}nn=t,Si(Tg())}}function Sg(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(o=>o.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let a=e.querySelector(":scope > .he-dlt");return a||(a=document.createElement("span"),a.className="he-dlt",e.appendChild(a)),{wrap:n,fill:r,text:a}}function pd(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let a=document.createElement("div");a.className="ui-progressbar-overlay",t.appendChild(a)}}else r&&r.remove()}function Cg(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function ya(){L?.active&&chrome.runtime.sendMessage({type:`${ce}:cancel-download`}).catch(()=>{})}function bd(){return!!L?.active||Jn}function vd(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function od(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),ya()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Mg(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Ag(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{L?.active&&(t.target?.closest?.(".he-dl-cancel")||Mg(t)&&(t.preventDefault(),ya()))},!0))}function Di(){let e=document.querySelector("#progressbar");if(!e)return;Ag();let t=!!L?.active;if(vd(bd()),!(!!L&&(t||Jn))){e.style.display!=="none"&&(e.style.display="none"),od(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=Sg(e);if(!r||!L)return;let a=L.total?Math.round(L.done/L.total*100):0,o=Cg(L),s=o||!L.active&&!L.cancelled?"100%":`${a}%`,c=`${L.done}/${L.total}`,d=L.active?L.phase==="awaiting-save"?"\u7B49\u5F85\u6D4F\u89C8\u5668\u4FDD\u5B58 ZIP\u2026":L.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:L.cancelled?"\u5DF2\u53D6\u6D88":L.archiveSaveFailed?"ZIP \u672A\u4FDD\u5B58":L.failed>0?`\u5931\u8D25 ${L.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==s&&(r.fill.style.width=s),pd(r.wrap,r.fill,o),od(e,t),md(r.text,d),L.lastError?e.title!==L.lastError&&(e.title=L.lastError):e.title&&e.removeAttribute("title")}function Pg(e){if(!(!y.enabled||!document.querySelector("#dl-button")?.dataset.heHooked)){if(e.preventDefault(),e.stopImmediatePropagation(),L?.active){ya();return}$i()}}function Ci(){let e=document.querySelector("#dl-button");if(!(!e||!y.enabled)){if(e.dataset.heHooked!=="1"){e.dataset.heHooked="1";let t=e.getAttribute("href");t&&(e.dataset.heHref=t),e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",Pg,!0)}Ri(),vd(bd())}}function yd(){if(!y.adblock.enabled){yi(!1,0);return}try{let t=td(document);yi(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function Hg(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&pd(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function wd(){lo(!1),to(!1);let e=document.documentElement;try{zs(),document.getElementById(ha)?.remove()}catch{}document.getElementById(an)?.remove(),le?.remove(),le=null,st=null,document.getElementById("hitomi-enhancer-worker")?.remove();try{Bn(!1)}catch{}try{ni(!1)}catch{}try{Ks()}catch{}try{js(document)}catch{}try{ks(document)}catch{}try{Hg()}catch{}let t=document.querySelector("#dl-button");t&&(t.dataset.heHref&&(t.setAttribute("href",t.dataset.heHref),delete t.dataset.heHref),delete t.dataset.heHooked,t.style.cursor="",t.style.userSelect=""),document.querySelectorAll(".gallery-content > div").forEach(n=>{n.style.display&&(n.style.display=""),n.classList.remove("he-filtered")}),Hi(),window.clearTimeout(Ti),e.classList.remove("he-reading","he-compact-nav","he-fluid","he-nav-merged","he-dark","he-theme-transition"),document.body.classList.remove("he-sidebar-on","he-sticky"),on=[],Ai=[],fe=!1,["heOff","heDup","heLayoutWarn","hePicking","heTr","heTrLog","heMt","heReaderHooked","heReaderPending","heSeamlessAdded","heSeamlessImg","heError"].forEach(n=>delete e.dataset[n]),e.dataset.heOff="1"}function Xn(){try{if(!y.enabled){Gn&&(Gn=!1,wd());return}Gn||(Gn=!0,delete document.documentElement.dataset.heOff,Nr(),Li(),Ro(),fd(),Pi(),Kn(),rn(),Ci(),Ye()),Nr(),Li(),to(y.enhance.openGalleryInNewTab,va,yg),lo(!ne),Kn()&&rn(),yd();let e=Ho(document,y);Vn=e.stats,_i=e.allHidden,Hs(n=>{Vn=n.stats,_i=n.allHidden,(ne||(Ie()?y.ui.sidebarOpen:fe))&&re(),id()}),$r(document,y.highlight);let t=Object.values(y.filter.pagesByType??{}).some(n=>n&&(n.min>0||n.max>0));Js(document,y.enhance,y.filter.minPages>0||y.filter.maxPages>0||t),on=qs(document).map(n=>({...n,label:Hr(n.slug,n.kind,y.translate)})),ni(!ne&&y.enhance.seamless,y.enhance.seamlessPages),Bn(y.enhance.readerOverlay),yo(document,y.translate).then(()=>{hd()}),Fs(),(ne||(Ie()?y.ui.sidebarOpen:fe))&&re(),id()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Ig(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function id(){if(ne||!y.filter.enabled||!y.filter.autoNext||!_i||!Ig())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}function Rg(e){let t=/-(\d+)\.html$/i.exec(location.pathname)?.[1],n=Number(t)===e.galleryid?document.querySelector("#gallery-brand"):null,r=n?.querySelector(":scope > a")??n;if(r){let a=r.cloneNode(!0);a.querySelectorAll(".he-detail-pages, .he-pages, .he-tr-title, .he-tr-row, [hidden], script, style").forEach(s=>s.remove());let o=a.textContent?.trim();if(o)return o}return e.originalTitle?.trim()||e.title}function Dg(e){let t=/-(\d+)\.html$/i.exec(location.pathname)?.[1],n=Number(t)===e.galleryid?document.querySelector(".gallery-info"):null,r=w=>Array.from(n?.querySelectorAll(w)??[],_=>_.textContent?.trim()??"").filter(Boolean),a=Number(t)===e.galleryid?Array.from(document.querySelectorAll('#artists a[href*="/artist/"]'),w=>w.textContent?.trim()??"").filter(Boolean):[],o=a.length?a:r('a[href*="/artist/"]'),s=r('a[href*="/group/"], a[href*="/circle/"]'),c=w=>[...new Set(w.map(_=>_.trim()).filter(Boolean))],d=c(o),u=c(e.artists??[]),f=d[0]??u[0];if(f)return{name:f,multiple:Math.max(d.length,u.length)>1};let b=c(s),h=c(e.groups??[]),m=b.length?b:h;return m.sort((w,_)=>w.localeCompare(_,"zh-Hans",{numeric:!0})),{name:m[0]??"",multiple:Math.max(b.length,h.length)>1}}async function $i(){if(z||(z=await ba(2e3)),!z)return;let e=y.download.format==="avif"&&z.filesAvif.some(r=>r.url),t=(e?z.filesAvif:z.files).filter(r=>r.url);if(t.length===0)return;let n=Dg(z);await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",workerId:va,title:Rg(z),author:n.name,multipleAuthors:n.multiple,language:z.language,pageCount:z.fileCount,files:t,concurrency:y.download.concurrency,archive:y.download.archive,volumeMB:y.download.volumeMB,galleryid:z.galleryid,format:e?"avif":"webp"}).catch(()=>{})}function $g(e){let t=o=>{let s=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(o);if(!s)return null;try{return decodeURIComponent(s[2])}catch{return s[2]}},n=e?t(e):null;if(n)return Ir(n,y.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),a=r?t(r.getAttribute("href")??""):null;return a?Ir(a,y.translate):null}async function Ng(){y=await It(),fa();let e=ki,t=await chrome.storage.local.get("downloadProgress");e===ki&&(L=t.downloadProgress??null),nn=Ii(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(f=>{vg=f?.windowId??null}).catch(()=>{});let n=y.enabled;Bn(n&&y.enhance.readerOverlay),n?(Nr(),Li(),Ro(),fd(),Pi(),Kn(),rn(),Ci(),Di(),Ye(),re()):(Gn=!1,wd()),Xn();let r=0,a=-1,o=!1;new MutationObserver(f=>{if(y.enabled){for(let b of f){let h=b.target instanceof Element?b.target:b.target.parentElement;if(b.type==="attributes"&&h?.matches("a")&&h.closest("#artists, .gallery-info"))o=!0;else if(b.type==="childList"){let m=!!h?.closest("#artists, .gallery-info");[...b.addedNodes,...b.removedNodes].some(_=>_ instanceof Element&&(m?_.matches("a[href]")||!!_.querySelector("a[href]"):_.matches("#artists, .gallery-info")||!!_.querySelector("#artists a[href], .gallery-info a[href]")))&&(o=!0)}}r||(r=window.setTimeout(()=>{if(r=0,!y.enabled)return;rn(),Ci(),yd();let h=document.querySelector(".gallery-content")?.children.length??-1,m=h!==a,w=o;o=!1,!(!m&&!w)&&(m&&(a=h,Yo()),Xn())},250))}}).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["href"]});let c=0,d=Ie(),u=window.innerWidth<Yn;window.addEventListener("resize",()=>{window.clearTimeout(c),c=window.setTimeout(()=>{if(!y.enabled)return;let f=Ie(),b=window.innerWidth<Yn;f!==d&&(d=f,fe=!1),(b!==u||f!==u)&&(u=b,Kn(),rn()),Kn(),Ye(),re()},200)}),document.addEventListener("click",f=>{if(Ie()||!fe)return;let b=f.composedPath();if(le&&b.includes(le))return;let h=document.getElementById(an);h&&b.includes(h)||We&&b.includes(We)||(fe=!1,Ye(),re())},!0)}var ne,Un,an,ha,ld,ga,Yn,y,z,L,ki,Vn,_i,le,st,fe,sd,vg,on,oe,Ct,cd,wi,Ai,ud,Ie,wg,xi,Ei,rd,Ti,We,Wn,va,ad,Jn,nn,Gn,xd=N(()=>{"use strict";mn();Nl();Ol();zl();Fl();Yl();es();gn();wn();No();Xs();wo();dc();Qc();oi();nd();kn();Qe();_n();ne=ht(),Un="hitomi-enhancer-sidebar",an="hitomi-enh-btn",ha="hitomi-enhancer-page-css",ld=1460,ga=360,Yn=960,y=structuredClone(te),z=null,L=null,ki=0,Vn={total:0,visible:0,types:{},languages:{}},_i=!1,le=null,st=null,fe=!1,sd={top:0,left:0},vg=null,on=[],oe=null,Ct=null,cd=0,wi=!1;Ai=[],ud=[];xs(hd);Ie=()=>window.innerWidth>=ld,wg=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages"),xi=null,Ei=!1,rd=!1,Ti=0;window.addEventListener("message",e=>{let t=e.data;if(ne&&e.source===window.parent&&e.origin===location.origin&&t?.channel===ce&&ht()){t.type==="hitomi-enhancer:preview-query"&&dd(),t.type==="hitomi-enhancer:preview-download"&&$i();return}if(!ne&&oe&&e.source===oe.contentWindow&&e.origin===location.origin&&t?.channel===ce&&t.type==="hitomi-enhancer:preview-context"){let n=t.context;if(!n||!n.stats||!Array.isArray(n.pageTags))return;try{let r=/-(\d+)\.html$/i.exec(oe.contentWindow?.location.pathname??"")?.[1];if(n.gallery&&Number(r)!==n.gallery.galleryid)return}catch{return}Ct=n,re();return}if(e.source===window){if(t?.channel===ce&&t?.type==="hitomi-enhancer:searchids"){ic(Array.isArray(t.ids)?t.ids:[]);return}t?.channel!==ce||t?.type!=="hitomi-enhancer:gallery"||(z=t,window.__heGallery=z,ud.splice(0).forEach(n=>n(z)),Vs(document,z),Bn(y.enhance.readerOverlay),y.enabled&&mc(z,Math.min(12,y.reader.preload+3)),re())}});We=null,Wn=null;va=ne??Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");ad=0,Jn=!1,nn="";Gn=!0;chrome.runtime.onMessage.addListener((e,t,n)=>{if(ne)return!1;if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(!oe&&pa()&&!z&&(z=await ba(2e3)),n({gallery:oe?Ct?.gallery??null:z,stats:oe?Ct?.stats??{total:0,visible:0,types:{},languages:{}}:Vn,isDetail:!!oe||pa()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),a=$g(r);return a&&window.open(a,"_blank","noopener"),n({ok:!!a,url:a}),!1}return!1});chrome.storage.onChanged.addListener((e,t)=>{if(t==="local"&&(e.settings&&(y=xn(e.settings.newValue),fa(),Xn(),Ye()),e.downloadProgress&&(ki++,L=e.downloadProgress.newValue??null,Ri(),Di(),re()),!ne&&e["ui:openPanelAt"])){let n=document.getElementById(an);if(n)ma(n);else if(y.enabled){rn();let r=document.getElementById(an);r&&ma(r)}}});Vc(()=>ba(1500));Zc();Ys(()=>{try{$r(document,y.highlight),yo(document,y.translate).then(()=>{(ne||(Ie()?y.ui.sidebarOpen:fe))&&re()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});Ng()});gn();nl()&&Promise.resolve().then(()=>(xd(),Og));})();
