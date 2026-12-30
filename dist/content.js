"use strict";(()=>{var O=(e,t)=>()=>(e&&(t=e(e=0)),t);function Qe(){if(window===window.top)return null;try{let e=window.frameElement;if(!e||e.id!==Me||e.ownerDocument!==window.parent.document||e.ownerDocument.getElementById(Me)!==e||window.parent.location.origin!==location.origin)return null;let t=e.getAttribute("data-he-worker-id")??"";return/^\d{1,10}(?:-\d{1,10}){3}$/.test(t)?t:null}catch{return null}}function Ei(){return window===window.top||Qe()!==null}var Me,Yt=O(()=>{"use strict";Me="hitomi-enhancer-gallery-preview-frame"});function Ae(e,t){for(var n in t)e[n]=t[n];return e}function da(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function cd(e,t,n){var r,a,o,s={};for(o in t)o=="key"?r=t[o]:o=="ref"?a=t[o]:s[o]=t[o];if(arguments.length>2&&(s.children=arguments.length>3?jn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)s[o]===void 0&&(s[o]=e.defaultProps[o]);return $n(e,s,r,a,null)}function $n(e,t,n,r,a){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Mi,__i:-1,__u:0};return a==null&&N.vnode!=null&&N.vnode(o),o}function oe(e){return e.children}function Nn(e,t){this.props=e,this.context=t}function et(e,t){if(t==null)return e.__?et(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?et(e):null}function dd(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],a=[],o=Ae({},t);o.__v=t.__v+1,N.vnode&&N.vnode(o),ua(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??et(t),!!(32&t.__u),a),o.__v=t.__v,o.__.__k[o.__i]=o,Ni(r,o,a),t.__e=t.__=null,o.__e!=n&&Ri(o)}}function Ri(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ri(e)}function Li(e){(!e.__d&&(e.__d=!0)&&je.push(e)&&!zn.__r++||Ti!=N.debounceRendering)&&((Ti=N.debounceRendering)||Ai)(zn)}function zn(){try{for(var e,t=1;je.length;)je.length>t&&je.sort(Pi),e=je.shift(),t=je.length,dd(e)}finally{je.length=zn.__r=0}}function Di(e,t,n,r,a,o,s,c,d,u,f){var b,h,m,x,_,C,k=r&&r.__k||qn,E=t.length;for(d=ud(n,t,k,d,E),b=0;b<E;b++)(m=n.__k[b])!=null&&(h=m.__i!=-1&&k[m.__i]||On,m.__i=b,C=ua(e,m,h,a,o,s,c,d,u,f),x=m.__e,m.ref&&h.ref!=m.ref&&(h.ref&&ha(h.ref,null,m),f.push(m.ref,m.__c||x,m)),_==null&&x!=null&&(_=x),4&m.__u?(d=Ii(m,d,e),h.__e&&(h.__e=null)):typeof m.type=="function"&&C!==void 0?d=C:x&&(d=x.nextSibling),m.__u&=-7);return n.__e=_,d}function ud(e,t,n,r,a){var o,s,c,d,u,f=n.length,b=f,h=0;for(e.__k=new Array(a),o=0;o<a;o++)(s=t[o])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[o]=$n(null,s,null,null,null):Bn(s)?s=e.__k[o]=$n(oe,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[o]=$n(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[o]=s,d=o+h,s.__=e,s.__b=e.__b+1,c=null,(u=s.__i=hd(s,n,d,b))!=-1&&(b--,(c=n[u])&&(c.__u|=2)),c==null||c.__v==null?(u==-1&&(a>f?h--:a<f&&h++),typeof s.type!="function"&&(s.__u|=4)):u!=d&&(u==d-1?h--:u==d+1?h++:(u>d?h--:h++,s.__u|=4))):e.__k[o]=null;if(b)for(o=0;o<f;o++)(c=n[o])!=null&&!(2&c.__u)&&(c.__e==r&&(r=et(c)),qi(c,c));return r}function Ii(e,t,n){var r,a;if(typeof e.type=="function"){for(r=e.__k,a=0;r&&a<r.length;a++)r[a]&&(r[a].__=e,t=Ii(r[a],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=et(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function hd(e,t,n,r){var a,o,s,c=e.key,d=e.type,u=t[n],f=u!=null&&(2&u.__u)==0;if(u===null&&c==null||f&&c==u.key&&d==u.type)return n;if(r>(f?1:0)){for(a=n-1,o=n+1;a>=0||o<t.length;)if((u=t[s=a>=0?a--:o++])!=null&&!(2&u.__u)&&c==u.key&&d==u.type)return s}return-1}function Si(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||sd.test(t)?n:n+"px"}function Dn(e,t,n,r,a){var o,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Si(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Si(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Hi,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[Vt]=r[Vt]:(n[Vt]=ca,e.addEventListener(t,o?sa:la,o)):e.removeEventListener(t,o?sa:la,o);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Ci(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[In]==null)t[In]=ca++;else if(t[In]<n[Vt])return;return n(N.event?N.event(t):t)}}}function ua(e,t,n,r,a,o,s,c,d,u){var f,b,h,m,x,_,C,k,E,I,W,X,R,de,Te,ve,re=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),o=[c=t.__e=n.__e]),(f=N.__b)&&f(t);e:if(typeof re=="function"){b=s.length;try{if(E=t.props,I=re.prototype&&re.prototype.render,W=(f=re.contextType)&&r[f.__c],X=f?W?W.props.value:f.__:r,n.__c?k=(h=t.__c=n.__c).__=h.__E:(I?t.__c=h=new re(E,X):(t.__c=h=new Nn(E,X),h.constructor=re,h.render=fd),W&&W.sub(h),h.state||(h.state={}),h.__n=r,m=h.__d=!0,h.__h=[],h._sb=[]),I&&h.__s==null&&(h.__s=h.state),I&&re.getDerivedStateFromProps!=null&&(h.__s==h.state&&(h.__s=Ae({},h.__s)),Ae(h.__s,re.getDerivedStateFromProps(E,h.__s))),x=h.props,_=h.state,h.__v=t,m)I&&re.getDerivedStateFromProps==null&&h.componentWillMount!=null&&h.componentWillMount(),I&&h.componentDidMount!=null&&h.__h.push(h.componentDidMount);else{if(I&&re.getDerivedStateFromProps==null&&E!==x&&h.componentWillReceiveProps!=null&&h.componentWillReceiveProps(E,X),t.__v==n.__v||!h.__e&&h.shouldComponentUpdate!=null&&h.shouldComponentUpdate(E,h.__s,X)===!1){t.__v!=n.__v&&(h.props=E,h.state=h.__s,h.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(ue){ue&&(ue.__=t)}),qn.push.apply(h.__h,h._sb),h._sb=[],h.__h.length&&s.push(h),c=et(n);break e}h.componentWillUpdate!=null&&h.componentWillUpdate(E,h.__s,X),I&&h.componentDidUpdate!=null&&h.__h.push(function(){h.componentDidUpdate(x,_,C)})}if(h.context=X,h.props=E,h.__P=e,h.__e=!1,R=N.__r,de=0,I)h.state=h.__s,h.__d=!1,R&&R(t),f=h.render(h.props,h.state,h.context),qn.push.apply(h.__h,h._sb),h._sb=[];else do h.__d=!1,R&&R(t),f=h.render(h.props,h.state,h.context),h.state=h.__s;while(h.__d&&++de<25);h.state=h.__s,h.getChildContext!=null&&(r=Ae(Ae({},r),h.getChildContext())),I&&!m&&h.getSnapshotBeforeUpdate!=null&&(C=h.getSnapshotBeforeUpdate(x,_)),Te=f!=null&&f.type===oe&&f.key==null?Oi(f.props.children):f,c=Di(e,Bn(Te)?Te:[Te],t,n,r,a,o,s,c,d,u),h.base=t.__e,t.__u&=-161,h.__h.length&&s.push(h),k&&(h.__E=h.__=null)}catch(ue){if(s.length=b,t.__v=null,d||o!=null){if(ue.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),t.__e=c}else if(o!=null)for(ve=o.length;ve--;)da(o[ve])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),ue.then||$i(t),N.__e(ue,t,n)}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=gd(n.__e,t,n,r,a,o,s,d,u);return(f=N.diffed)&&f(t),128&t.__u?void 0:c}function $i(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some($i))}function Ni(e,t,n){for(var r=0;r<n.length;r++)ha(n[r],n[++r],n[++r]);N.__c&&N.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){N.__e(o,a.__v)}})}function Oi(e){return typeof e!="object"||e==null||e.__b>0?e:Bn(e)?e.map(Oi):e.constructor!==void 0?null:Ae({},e)}function gd(e,t,n,r,a,o,s,c,d){var u,f,b,h,m,x,_,C=n.props||On,k=t.props,E=t.type;if(E=="svg"?a="http://www.w3.org/2000/svg":E=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!E&&(E?m.localName==E:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(E==null)return document.createTextNode(k);e=document.createElementNS(a,E,k.is&&k),c&&(N.__m&&N.__m(t,o),c=!1),o=null}if(E==null)C===k||c&&e.data==k||(e.data=k);else{if(o=E=="textarea"&&k.defaultValue!=null?null:o&&jn.call(e.childNodes),!c&&o!=null)for(C={},u=0;u<e.attributes.length;u++)C[(m=e.attributes[u]).name]=m.value;for(u in C)m=C[u],u=="dangerouslySetInnerHTML"?b=m:u=="children"||u in k||u=="value"&&"defaultValue"in k||u=="checked"&&"defaultChecked"in k||Dn(e,u,null,m,a);for(u in k)m=k[u],u=="children"?h=m:u=="dangerouslySetInnerHTML"?f=m:u=="value"?x=m:u=="checked"?_=m:c&&typeof m!="function"||C[u]===m||Dn(e,u,m,C[u],a);if(f)c||b&&(f.__html==b.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(b&&(e.innerHTML=""),Di(t.type=="template"?e.content:e,Bn(h)?h:[h],t,n,r,E=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,s,o?o[0]:n.__k&&et(n,0),c,d),o!=null)for(u=o.length;u--;)da(o[u]);c&&E!="textarea"||(u="value",E=="progress"&&x==null?e.removeAttribute("value"):x!=null&&(x!==e[u]||E=="progress"&&!x||E=="option"&&x!=C[u])&&Dn(e,u,x,C[u],a),u="checked",_!=null&&_!=e[u]&&Dn(e,u,_,C[u],a))}return e}function ha(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(a){N.__e(a,n)}}function qi(e,t,n){var r,a;if(N.unmount&&N.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||ha(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){N.__e(o,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(a=0;a<r.length;a++)r[a]&&qi(r[a],t,n||typeof e.type!="function");n||da(e.__e),e.__c=e.__=e.__e=void 0}function fd(e,t,n){return this.constructor(e,n)}function ga(e,t,n){var r,a,o,s;t==document&&(t=document.documentElement),N.__&&N.__(e,t),a=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],s=[],ua(t,e=(!r&&n||t).__k=cd(oe,null,[e]),a||On,On,t.namespaceURI,!r&&n?[n]:a?null:t.firstChild?jn.call(t.childNodes):null,o,!r&&n?n:a?a.__e:t.firstChild,r,s),Ni(o,e,s),e.props.children=null}var jn,N,Mi,id,je,Ti,Ai,Pi,ia,In,Vt,Hi,ca,la,sa,ld,On,qn,sd,Bn,Jt=O(()=>{On={},qn=[],sd=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Bn=Array.isArray;jn=qn.slice,N={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,r||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},Mi=0,id=function(e){return e!=null&&e.constructor===void 0},Nn.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ae({},this.state),typeof e=="function"&&(e=e(Ae({},n),this.props)),e&&Ae(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Li(this))},Nn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Li(this))},Nn.prototype.render=oe,je=[],Ai=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Pi=function(e,t){return e.__v.__b-t.__v.__b},zn.__r=0,ia=Math.random().toString(8),In="__d"+ia,Vt="__a"+ia,Hi=/(PointerCapture)$|Capture$/i,ca=0,la=Ci(!1),sa=Ci(!0),ld=0});function Un(e,t){G.__h&&G.__h(F,e,Gn||t),Gn=0;var n=F.__H||(F.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function j(e){return Gn=1,md(Ji,e)}function md(e,t,n){var r=Un(bt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Ji(void 0,t),function(c){var d=r.__N?r.__N[0]:r.__[0],u=r.t(d,c);d!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}))}],r.__c=F,!F.__f)){var a=function(c,d,u){if(!r.__c.__H)return!0;var f=!1,b=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){f=!0;var x=m.__[0];m.__=m.__N,m.__N=void 0,x!==m.__[0]&&(b=!0)}}),o){var h=o.call(this,c,d,u);return f?h||b:h}return!f||b};F.__f=!0;var o=F.shouldComponentUpdate,s=F.componentWillUpdate;F.componentWillUpdate=function(c,d,u){if(this.__e){var f=o;o=void 0,a(c,d,u),o=f}s&&s.call(this,c,d,u)},F.shouldComponentUpdate=a}return r.__N||r.__}function Xt(e,t){var n=Un(bt++,3);!G.__s&&pa(n.__H,t)&&(n.__=e,n.u=t,F.__H.__h.push(n))}function Vi(e,t){var n=Un(bt++,4);!G.__s&&pa(n.__H,t)&&(n.__=e,n.u=t,F.__h.push(n))}function Zt(e){return Gn=5,pd(function(){return{current:e}},[])}function pd(e,t){var n=Un(bt++,7);return pa(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function bd(){for(var e;e=Yi.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Fn),t.__h.some(ma),t.__h=[]}catch(n){t.__h=[],G.__e(n,e.__v)}}}function vd(e){var t,n=function(){clearTimeout(r),Ki&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Ki&&(t=requestAnimationFrame(n))}function Fn(e){var t=F,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),F=t}function ma(e){var t=F;e.__c=e.__(),F=t}function pa(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Ji(e,t){return typeof t=="function"?t(e):t}var bt,F,fa,zi,Gn,Yi,G,ji,Bi,Fi,Gi,Ui,Wi,Ki,Xi=O(()=>{Jt();Gn=0,Yi=[],G=N,ji=G.__b,Bi=G.__r,Fi=G.diffed,Gi=G.__c,Ui=G.unmount,Wi=G.__;G.__b=function(e){F=null,ji&&ji(e)},G.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Wi&&Wi(e,t)},G.__r=function(e){Bi&&Bi(e),bt=0;var t=(F=e.__c).__H;t&&(fa===F?(t.__h=[],F.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Fn),t.__h.some(ma),t.__h=[],bt=0)),fa=F},G.diffed=function(e){Fi&&Fi(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Yi.push(t)!==1&&zi===G.requestAnimationFrame||((zi=G.requestAnimationFrame)||vd)(bd)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),fa=F=null},G.__c=function(e,t){t.some(function(n){try{n.__h.some(Fn),n.__h=n.__h.filter(function(r){return!r.__||ma(r)})}catch(r){t.some(function(a){a.__h&&(a.__h=[])}),t=[],G.__e(r,n.__v)}}),Gi&&Gi(e,t)},G.unmount=function(e){Ui&&Ui(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Fn(r)}catch(a){t=a}}),n.__H=void 0,t&&G.__e(t,n.__v))};Ki=typeof requestAnimationFrame=="function"});function Qt(e){return typeof e=="string"&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(e)}function en(e){let t=e&&typeof e=="object"&&!Array.isArray(e)?e:{};return{mode:t.mode==="dark"||t.mode==="auto"?t.mode:"light",start:Qt(t.start)?t.start:Wn.start,end:Qt(t.end)?t.end:Wn.end}}function ba(e,t=new Date){if(e.mode==="dark")return!0;if(e.mode!=="auto")return!1;let n=en(e),r=c=>Number(c.slice(0,2))*60+Number(c.slice(3,5)),a=r(n.start),o=r(n.end),s=t.getHours()*60+t.getMinutes();return a===o?!1:a<o?s>=a&&s<o:s>=a||s<o}function Zi(e,t){let n=en(e),r=0,a=!1,o=()=>{if(a)return;window.clearTimeout(r);let s=new Date;if(t(ba(n,s)),n.mode==="auto"){let c=6e4-(s.getSeconds()*1e3+s.getMilliseconds())+25;r=window.setTimeout(o,c)}};return window.addEventListener("focus",o),document.addEventListener("visibilitychange",o),o(),{update(s){n=en(s),o()},dispose(){a=!0,window.clearTimeout(r),window.removeEventListener("focus",o),document.removeEventListener("visibilitychange",o)}}}var Wn,tn=O(()=>{"use strict";Wn={mode:"light",start:"20:00",end:"07:00"}});var ie,vt,Qi,va,Z,Kn,Pe,ya,ge,xa,He,tt=O(()=>{"use strict";tn();ie="hitomi-enhancer",vt=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Qi=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],va=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],Z={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,pagesByType:{},blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0,image:!1,imageMaxEdge:1568,imagePrefetch:6},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...va],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0,navMerge:!0,showHints:!0,theme:{...Wn}},toolbar:{quick:["adblock","translateUi","translateTags","seamless","readerOverlay"]},bridge:{enabled:!0,inject:"detail",autoJump:!1,language:"chinese"}},Kn="dl:job:",Pe="dl:history",ya="dl:debug:last",ge="ehtag:dict",xa="adblock:subs",He="tagAuto"});function K(e,t,n){return Math.min(Math.max(e,t),n)}function el(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,a]of Object.entries(t)){let o=e[r];Array.isArray(o)?n[r]=Array.isArray(a)?a:o:o&&typeof o=="object"?n[r]=el(o,a):a!==void 0&&(n[r]=a)}return n}function yd(e){let t=e.filter??{};return{...structuredClone(Z),filter:{...Z.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...Z.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...Z.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:K(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function nn(e){if(!e||typeof e!="object")return structuredClone(Z);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return yd(t);let n=el(structuredClone(Z),t);n.enabled=n.enabled!==!1,n.download.concurrency=K(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=K(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=K(Number(n.download.historyLimit)||0,0,100),n.reader.preload=K(Number(n.reader.preload)||10,1,50),n.translate.imageMaxEdge=K(Number(n.translate.imageMaxEdge)||1568,512,4096),n.translate.image=n.translate.image===!0,n.translate.imagePrefetch=K(Number(n.translate.imagePrefetch)||6,0,20),["auto","index","google","bing"].includes(n.translate.provider)||(n.translate.provider="auto"),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=K(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let a=n.highlight[r];n.highlight[r]=(Array.isArray(a)?a:[]).filter(o=>typeof o=="string"&&o.trim().length>0).map(o=>o.trim())}n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0);{let r=n.filter.pagesByType??{},a={};for(let o of vt){let s=r[o.key];if(!s||typeof s!="object")continue;let c=Math.min(9999,Math.max(0,Number(s.min)||0)),d=Math.min(9999,Math.max(0,Number(s.max)||0));(c>0||d>0)&&(a[o.key]={min:c,max:d})}n.filter.pagesByType=a}return n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...va]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n.ui.theme=en(n.ui.theme),n.ui.navMerge=n.ui.navMerge!==!1,n.ui.showHints=n.ui.showHints!==!1,n.bridge.inject!=="detailList"&&(n.bridge.inject="detail"),n.bridge.autoJump=n.bridge.autoJump===!0,n.bridge.language!=="all"&&(n.bridge.language="chinese"),n.bridge.enabled=n.bridge.enabled!==!1,n.toolbar.quick=[...new Set((Array.isArray(n.toolbar.quick)?n.toolbar.quick:[]).filter(r=>typeof r=="string"&&r.trim().length>0))].slice(0,20),n.toolbar.quick.length===0&&(n.toolbar.quick=[...Z.toolbar.quick]),n}async function yt(){try{let e=await chrome.storage.local.get(["settings",wa,ka,_a]),t=nn(e.settings),n=!1;if(e[wa]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[ka]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[_a]){let r=t.filter.blacklist??[],a=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:a}},n=!0}return n&&await chrome.storage.local.set({settings:t,[wa]:!0,[ka]:!0,[_a]:!0}),t}catch{return structuredClone(Z)}}async function nt(e){try{await chrome.storage.local.set({settings:e})}catch{}}var wa,ka,_a,rn=O(()=>{"use strict";tt();tn();wa="readerScrollMigrated",ka="readerFitMigrated",_a="highlightBlockedMigrated"});function le(e){return typeof e=="string"&&e.startsWith(Ea)}function Yn(e){return le(e)?e.slice(Ea.length):e}function Ta(e){let t=(e??"").replace(/\s+/g," ").trim();return t?Ea+t:""}var Ea,La=O(()=>{"use strict";Ea="title:"});function i(e,t,n,r,a,o){t||(t={});var s,c,d=t;if("ref"in d)for(c in d={},t)c=="ref"?s=t[c]:d[c]=t[c];var u={type:e,props:d,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--xd,__i:-1,__u:0,__source:a,__self:o};if(typeof e=="function"&&(s=e.defaultProps))for(c in s)d[c]===void 0&&(d[c]=s[c]);return N.vnode&&N.vnode(u),u}var xd,og,an=O(()=>{Jt();Jt();xd=0,og=Array.isArray});function tl(e){let t=(r,a)=>{if(Array.isArray(r))return Array.isArray(a)?a:r;if(r&&typeof r=="object"){let o=a&&typeof a=="object"&&!Array.isArray(a)?a:{};return Object.fromEntries(Object.entries(r).map(([s,c])=>[s,t(c,o[s])]))}return a===void 0?r:a},n=t(Z,e);return n.filter.pagesByType=Object.fromEntries(vt.flatMap(({key:r})=>{let a=e.filter.pagesByType[r];return a?[[r,{min:a.min,max:a.max}]]:[]})),n}function _d(e){return e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function U({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function Ed(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function nl(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Re(e){let[t,n]=j(String(e.value)),r=Zt(!1),a=Zt(!1),o=Zt(!1);Xt(()=>{r.current||n(String(e.value))},[e.value]);let s=c=>{let d=c.trim(),u=d===""?NaN:Number(d);if(!Number.isFinite(u)){n(String(e.value));return}let f=Ed(u,e.min,e.max);n(String(f)),f!==e.value&&e.onChange(f)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let d=c.target;if(c.isComposing)return;let u=nl(d.value);/^-?\d*$/.test(u)?(u!==d.value&&(d.value=u),a.current=!0,n(u)):d.value=t},onCompositionEnd:c=>{let d=c.target,u=nl(d.value).replace(/\D/g,"");d.value=u,a.current=!0,n(u)},onBlur:c=>{r.current=!1;let d=c.target,u=a.current;if(a.current=!1,o.current){o.current=!1,n(String(e.value));return}if(!u){n(String(e.value));return}s(d.value)},onKeyDown:c=>{let d=c.target;c.key==="Enter"?d.blur():c.key==="Escape"&&(o.current=!0,d.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function rl(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function al(e){let[t,n]=j("filter"),[r,a]=j(""),[o,s]=j(!1),c=Zt(null),[d,u]=j(""),[f,b]=j(!1),[h,m]=j(""),[x,_]=j("\u8BFB\u53D6\u4E2D\u2026"),[C,k]=j([]),[E,I]=j(null),[W,X]=j(""),[R,de]=j(""),[Te,ve]=j(!1),[re,ue]=j(""),[Nc,Kr]=j("\u8BFB\u53D6\u4E2D\u2026"),Oc=l=>l?`${l.count} \u6761 \xB7 ${new Date(l.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",qc=l=>l&&l.count?`${l.count} \u6761\u57DF\u540D \xB7 ${new Date(l.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";Xt(()=>{(async()=>{try{let l=await chrome.storage.local.get(ge);_(Oc(l[ge]))}catch{_("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Xt(()=>{(async()=>{try{let l=await chrome.storage.local.get(xa);Kr(qc(l[xa]))}catch{Kr("\u8BFB\u53D6\u5931\u8D25")}})()},[]);let Yr=e.gallery?.galleryid;Xt(()=>{let l=Yr?Kn+Yr:null,g=!0,p=!1,w=!1;I(null);let A=($,B)=>{if(B==="local"){if($[Pe]){p=!0;let Se=$[Pe].newValue;k(Array.isArray(Se)?Se:[])}l&&$[l]&&(w=!0,I($[l].newValue??null))}};return chrome.storage.onChanged.addListener(A),chrome.storage.local.get(l?[Pe,l]:[Pe]).then($=>{if(!g)return;let B=$[Pe];p||k(Array.isArray(B)?B:[]),!w&&l&&I($[l]??null)}).catch(()=>{}),()=>{g=!1,chrome.storage.onChanged.removeListener(A)}},[Yr]);async function zc(){if(e.gallery){de("");try{let l=await chrome.runtime.sendMessage({type:`${ie}:retry-failed`,workerId:e.downloadWorkerId,galleryid:e.gallery.galleryid});de(l?.ok?"\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002":l?.error??"\u4E0B\u8F7D\u5668\u672A\u54CD\u5E94\u3002")}catch(l){de(`\u91CD\u8BD5\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}}async function jc(){X("");try{let l=[ya,Pe];e.gallery&&l.push(`${Kn}${e.gallery.galleryid}`),await chrome.runtime.sendMessage({type:`${ie}:download-debug-flush`,workerId:e.downloadWorkerId}).catch(()=>{});let g=await chrome.storage.local.get(l),p={exportedAt:new Date().toISOString(),note:"\u4E0D\u5305\u542B\u56FE\u7247\u5185\u5BB9\u548C\u539F\u59CB\u56FE\u7247 URL\uFF1B\u7528\u4E8E\u6392\u67E5\u957F\u4EFB\u52A1\u8FDB\u5EA6\u3001\u91CD\u8BD5\u548C\u5E76\u53D1\u53D8\u5316\u3002",currentProgress:e.progress,debug:g[ya]??null,currentJob:e.gallery?g[`${Kn}${e.gallery.galleryid}`]??null:null,recentHistory:g[Pe]??[]},w=new Blob([JSON.stringify(p,null,2)],{type:"application/json"}),A=URL.createObjectURL(w),$=document.createElement("a");$.href=A,$.download=`hitomi-download-debug-${Date.now()}.json`,$.click(),window.setTimeout(()=>URL.revokeObjectURL(A),1e3),X("\u5DF2\u5BFC\u51FA\u8BCA\u65AD JSON\u3002")}catch(l){X(`\u5BFC\u51FA\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}async function Bc(){b(!0),m("");try{let l=await chrome.runtime.sendMessage({type:`${ie}:dict-update`});l?.ok?(m(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u8BCD\u6761`),_(`${l.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{b(!1)}}async function Fc(){try{await chrome.storage.local.set({[Pe]:[]}),k([])}catch{}}async function Gc(){ve(!0),ue("");try{let l=await chrome.runtime.sendMessage({type:`${ie}:subs-update`});l?.ok?(ue(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u62E6\u622A\u57DF\u540D`),Kr(`${l.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):ue(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){ue(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{ve(!1)}}function Uc(){let l={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:tl(e.settings)},g=new Blob([JSON.stringify(l,null,2)],{type:"application/json"}),p=URL.createObjectURL(g),w=document.createElement("a");w.href=p,w.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,w.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),u("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Wc(l){let g=l.target,p=g.files?.[0];if(g.value="",!!p)try{let w=JSON.parse(await p.text());if(!w||typeof w!="object"||Array.isArray(w))throw new Error("\u914D\u7F6E\u5FC5\u987B\u662F\u5BF9\u8C61");let A=w;if(Object.hasOwn(A,"app")&&A.app!=="hitomi-enhancer")throw new Error("\u4E0D\u662F\u672C\u6269\u5C55\u7684\u914D\u7F6E");let $=Object.hasOwn(A,"app")||Object.hasOwn(A,"settings")?A.settings:w;if(!$||typeof $!="object"||Array.isArray($))throw new Error("\u7F3A\u5C11\u8BBE\u7F6E\u5185\u5BB9");let B=$,Se=["filter","highlight","enhance","download","translate","adblock","reader","ui","toolbar","bridge"],Ce=[...Se,"enabled","preferFormat","concurrency"].filter(he=>Object.hasOwn(B,he));if(!Ce.length||Object.hasOwn(B,"enabled")&&typeof B.enabled!="boolean")throw new Error("\u6CA1\u6709\u6709\u6548\u8BBE\u7F6E");if(Se.some(he=>Object.hasOwn(B,he)&&(!B[he]||typeof B[he]!="object"||Array.isArray(B[he]))))throw new Error("\u8BBE\u7F6E\u683C\u5F0F\u65E0\u6548");let Rn=Object.fromEntries(Ce.map(he=>[he,B[he]])),aa=tl(nn(Rn));e.onReplace(aa),u("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{u("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u65E0\u6709\u6548\u8BBE\u7F6E\uFF0C\u5F53\u524D\u914D\u7F6E\u672A\u66F4\u6539\u3002")}}let v=e.settings,{stats:Cn,gallery:Le,progress:M}=e,oi=M&&M.total>0?Math.round(Math.min(M.total,M.settled??M.done+M.failed)/M.total*100):0,ii=M?.startedAt?Math.max(1,(Date.now()-M.startedAt)/1e3):0,Kc=M&&ii?(M.bytesFetched??0)/ii/(1024*1024):0,mt=(l,g)=>e.onPatch(p=>({...p,filter:{...p.filter,[l]:g}})),li=(l,g)=>{e.onPatch(p=>{let w={...p.filter.pagesByType??{}};return g.min<=0&&g.max<=0?delete w[l]:w[l]=g,{...p,filter:{...p.filter,pagesByType:w}}})},Je=(l,g)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[l]:g}})),qe=(l,g)=>e.onPatch(p=>({...p,reader:{...p.reader,[l]:g}})),si=(l,g)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[l]:g}})),Vr=(l,g)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[l]:g}})),ci=(l,g)=>l.includes(g)?l.filter(p=>p!==g):[...l,g],Yc=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(g=>({ok:!1,error:String(g)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[Xe,Ft]=j(null),[di,Mn]=j(""),[An,Vc]=j(!1),[Jc,Jr]=j(!1),[Xr,Gt]=j(null),[ui,Zr]=j(null),[hi,ze]=j(null);Vi(()=>{Gt(null),Ft(null),Mn(""),ze(null),fe?.from==="page"&&(fe=null)},[e.pageContextRevision]);let Pn=e.pageTags,gi=l=>le(l)?Yn(l):e.labelTag(l),Ut=l=>le(l)?"":e.tagPath(l),fi=l=>{let g=new Map;for(let p of l){let w=le(p)?"title":e.kindOf(p)||"tag",A=g.get(w);A?A.push(p):g.set(w,[p])}return[...g.entries()].sort((p,w)=>pt(p[0])-pt(w[0])||w[1].length-p[1].length).map(([p,w])=>({kind:p,slugs:w}))},[Qr,mi]=j({}),Xc=new Set([...v.highlight.favorite,...v.highlight.disliked,...v.highlight.blocked]),Wt=Pn.filter(l=>!Xc.has(l.slug)),pi=["tag","title","artist","series","character","type","language","group","circle"],ea={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},pt=l=>{let g=pi.indexOf(l);return g<0?pi.length:g},ta=[...Wt].sort((l,g)=>pt(l.kind)-pt(g.kind)||g.count-l.count||l.slug.localeCompare(g.slug)).reduce((l,g)=>{let p=l[l.length-1];return p&&p.kind===g.kind?p.tags.push(g):l.push({kind:g.kind,tags:[g]}),l},[]),bi=ta.map(l=>({...l,tags:l.kind==="tag"?l.tags:l.tags.filter(g=>g.currentCredit)})).filter(l=>l.tags.length>0),Zc=ta.some(l=>l.kind!=="tag"&&l.tags.some(g=>!g.currentCredit)),vi=l=>!fe&&!!l.dataTransfer&&[...l.dataTransfer.types].some(g=>g==="text/uri-list"||g==="application/x-he-title"||g==="text/plain"),Qc=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,yi=l=>{let g=l.dataTransfer;if(!g)return null;let p=g.getData("application/x-he-title");if(p)return p.trim()||null;for(let $ of["text/plain","text/uri-list"]){let B=g.getData($);if(B&&le(B.trim()))return B.trim()}let w=g.getData("text/uri-list")||g.getData("text/plain");if(!w)return null;let A=Qc.exec(w.trim());if(!A)return null;try{return decodeURIComponent(A[1])}catch{return A[1]}},Hn=(l,g,p)=>{e.onPatch(w=>{let A={...w.highlight};for(let $ of["favorite","disliked","blocked"]){let B=A[$].filter(Se=>Se!==g);A[$]=$===l&&p?[...B,g]:B}return{...w,highlight:A}})},xi=(l,g)=>Hn(l,g,!1),wi=(l,g)=>{let p=g||fe?.slug||null;if(fe=null,ze(null),!!p){if(l==="page"){e.onPatch(w=>{let A={...w.highlight};for(let $ of["favorite","disliked","blocked"])A[$]=A[$].filter(B=>B!==p);return{...w,highlight:A}});return}Hn(l,p,!0)}},Kt=v.highlight.picking,ki=Wt.filter(l=>{let g=di.trim().toLowerCase();return g?l.slug.toLowerCase().includes(g)||l.label.toLowerCase().includes(g):!0}),ed=[...ki].sort((l,g)=>pt(l.kind)-pt(g.kind)||l.slug.localeCompare(g.slug)).reduce((l,g)=>{let p=l[l.length-1];return p&&p.kind===g.kind?p.tags.push(g):l.push({kind:g.kind,tags:[g]}),l},[]),[td,nd]=j({}),rd=Xe?Sa.find(l=>l.key===Xe).title:"",_i=l=>Vr("picking",Kt===l?"off":l),ad=l=>{v.highlight[l].length!==0&&(Vr(l,[]),Zr(null))},na=r.trim().toLowerCase(),ra=Qi.filter(l=>!na||l.label.toLowerCase().includes(na)||l.key.includes(na)),od=o||r?ra:ra.slice(0,8);return i("div",{class:`${e.mode==="embedded"?"panel embedded":"panel drawer"}${v.ui.showHints?"":" no-hints"}`,style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:v.enabled?"master on":"master off",onClick:()=>e.onPatch(l=>({...l,enabled:!l.enabled})),title:"\u5DE5\u5177\u680F\u9762\u677F\uFF08\u70B9\u6269\u5C55\u56FE\u6807\uFF09\u91CC\u4E5F\u6709\u540C\u4E00\u4E2A\u603B\u5F00\u5173",children:v.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:wd.map(l=>i("button",{class:t===l.id?"tab on":"tab",onClick:()=>n(l.id),children:l.label},l.id))}),e.siteNav.length>0?i("div",{class:"sitenav",children:[i("div",{class:"sec",children:["\u7AD9\u5185\u5BFC\u822A",i("em",{children:"\u9876\u680F\u5DF2\u6536\u8FDB\u8FD9\u91CC"})]}),i("div",{class:"sitenav-links",children:e.siteNav.map(l=>l.href?i("a",{class:"sitenav-link",href:l.href,title:l.href,children:l.label},l.label):i("span",{class:"sitenav-link static",title:"\u7AD9\u70B9\u7528\u4E0B\u62C9\u83DC\u5355\u5C55\u793A\uFF0C\u8BF7\u5728\u5BBD\u5C4F\u4E0B\u4F7F\u7528",children:l.label},l.label))})]}):null,t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(U,{checked:v.filter.enabled,onChange:l=>mt("enabled",l)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Cn.visible," / ",Cn.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(rl,{options:vt.map(l=>({key:l.key,label:l.label,title:`${l.key} \xB7 ${l.en}`})),selected:v.filter.types,counts:Cn.types,onToggle:l=>mt("types",ci(v.filter.types,l))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:l=>a(l.target.value)}),i(rl,{options:od.map(l=>({key:l.key,label:l.label,title:l.key})),selected:v.filter.languages,counts:Cn.languages,onToggle:l=>mt("languages",ci(v.filter.languages,l))}),!o&&!r?i("button",{class:"more",onClick:()=>s(!0),children:["\u5C55\u5F00\u5168\u90E8 ",ra.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Re,{value:v.filter.minPages,min:0,max:9999,onChange:l=>mt("minPages",l)}),i("span",{class:"dash",children:"\u2014"}),i(Re,{value:v.filter.maxPages,min:0,max:9999,onChange:l=>mt("maxPages",l)})]}),i("div",{class:"sec",children:["\u6309\u7C7B\u578B\u8986\u76D6",i("em",{children:"\u7559\u7A7A\u6CBF\u7528\u4E0A\u9762"})]}),vt.map(l=>{let g=v.filter.pagesByType?.[l.key];return i("div",{class:"row pages-by-type",children:[i("span",{class:"lbl",children:l.label}),i(Re,{value:g?.min??0,min:0,max:9999,onChange:p=>li(l.key,{min:p,max:g?.max??0})}),i("span",{class:"dash",children:"\u2014"}),i(Re,{value:g?.max??0,min:0,max:9999,onChange:p=>li(l.key,{min:g?.min??0,max:p})})]},l.key)}),i("div",{class:"hint hint-desc",children:"\u4F8B\uFF1A\u540C\u4EBA\u5FD7 0\u201410\u3001\u753B\u5E08CG 0\u2014100\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(U,{checked:v.filter.autoNext,onChange:l=>mt("autoNext",l)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:hi==="page"?"tagzone drop":"tagzone",onDragOver:l=>{!fe&&!vi(l)||(l.preventDefault(),ze("page"))},onDragLeave:()=>ze(l=>l==="page"?null:l),onDrop:l=>{l.preventDefault(),wi("page",yi(l))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:Wt.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),Wt.length===0?i("div",{class:"hint",children:Pn.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${Pn.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(oe,{children:[(An?ta:bi).map(l=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:ea[l.kind]??l.kind}),i("div",{class:"chips",children:(An?l.tags:l.tags.slice(0,40)).map(g=>i("button",{class:"chip page",title:`${g.slug}${g.kind?` \xB7 ${g.kind}`:""}${g.count>1?` \xB7 \u51FA\u73B0 ${g.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{fe={from:"page",slug:g.slug}},onDragEnd:()=>{fe=null,ze(null)},onClick:()=>Gt({slug:g.slug,label:g.label,kind:g.kind}),children:[g.label,g.count>1?i("em",{children:g.count}):null]},`${g.kind}:${g.slug}`))})]},l.kind)),An||Zc||bi.some(l=>l.tags.length>40)?i("button",{class:"more",onClick:()=>Vc(l=>!l),children:An?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${Wt.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),Sa.map(l=>{let g=v.highlight[l.key];return i("div",{class:hi===l.key?`tagzone drop ${l.cls}`:"tagzone",onDragOver:p=>{!fe&&!vi(p)||(p.preventDefault(),ze(l.key))},onDragLeave:()=>ze(p=>p===l.key?null:p),onDrop:p=>{p.preventDefault(),wi(l.key,yi(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[l.title,i("em",{children:g.length})]}),i("span",{class:"row-actions",children:[i("button",{class:Kt===l.key?"mini on":"mini",onClick:()=>_i(l.key),title:Kt===l.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>Ft(l.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:g.length===0,onClick:()=>Zr(ui===l.key?null:l.key),children:"\u6E05\u7A7A"})]})]}),ui===l.key?i(oe,{children:[i("div",{class:"resetwarn",children:[i("b",{children:["\u786E\u8BA4\u6E05\u7A7A",l.title,"\uFF1F"]}),"\u5171 ",g.length," \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>ad(l.key),children:"\u786E\u8BA4\u6E05\u7A7A"}),i("button",{class:"btn",onClick:()=>Zr(null),children:"\u53D6\u6D88"})]})]}):null,g.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(Qr[l.key]?fi(g):fi(g).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[ea[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(w=>i("div",{class:`chip on ${l.cls}`,title:v.highlight.chipOpen?`${w} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${w} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{fe={from:l.key,slug:w}},onDragEnd:()=>{fe=null,ze(null)},onClick:()=>{v.highlight.chipOpen||xi(l.key,w)},onContextMenu:A=>{Ut(w)&&(A.preventDefault(),A.stopPropagation(),window.open(Ut(w),"_blank","noopener"))},onTouchStart:A=>{if(!Ut(w))return;let $=A.touches[0];if(!$)return;let B=$.clientX,Se=$.clientY,Ze=A.currentTarget,Ce=()=>{window.clearTimeout(aa),Ze.removeEventListener("touchmove",Rn),Ze.removeEventListener("touchend",Ce),Ze.removeEventListener("touchcancel",Ce)},Rn=he=>{let oa=he.touches[0];(!oa||Math.abs(oa.clientX-B)>10||Math.abs(oa.clientY-Se)>10)&&Ce()},aa=window.setTimeout(()=>{Ce(),window.open(Ut(w),"_blank","noopener")},500);Ze.addEventListener("touchmove",Rn,{passive:!0}),Ze.addEventListener("touchend",Ce),Ze.addEventListener("touchcancel",Ce)},children:v.highlight.chipOpen?i(oe,{children:[i("a",{class:"chip-main",href:Ut(w)||void 0,target:"_blank",rel:"noopener",onClick:A=>A.stopPropagation(),children:gi(w)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:A=>{A.stopPropagation(),xi(l.key,w)},children:"\xD7"})]}):i(oe,{children:[gi(w),i("em",{children:"\xD7"})]})},w))})]},p.kind)),!Qr[l.key]&&g.some(p=>!le(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>mi(p=>({...p,[l.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",g.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,Qr[l.key]&&g.some(p=>!le(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>mi(p=>({...p,[l.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint hint-desc",children:[l.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},l.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(U,{checked:v.highlight.chipOpen,onChange:l=>Vr("chipOpen",l)})]}),i("div",{class:"hint hint-desc",children:[v.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"sec",children:["\u5916\u89C2",i("em",{children:["\u5F53\u524D\uFF1A",ba(v.ui.theme)?"\u591C\u95F4":"\u6D45\u8272"]})]}),i("div",{class:"seg",role:"group","aria-label":"\u5916\u89C2\u6A21\u5F0F",children:[["light","\u6D45\u8272"],["dark","\u591C\u95F4"],["auto","\u5B9A\u65F6"]].map(([l,g])=>i("button",{class:v.ui.theme.mode===l?"on":"","aria-pressed":v.ui.theme.mode===l,onClick:()=>e.onPatch(p=>({...p,ui:{...p.ui,theme:{...p.ui.theme,mode:l}}})),children:g},l))}),v.ui.theme.mode==="auto"?i(oe,{children:[i("div",{class:"row between",children:[i("label",{class:"lbl",for:"he-night-start",children:"\u591C\u95F4\u5F00\u59CB"}),i("input",{id:"he-night-start",class:"time-field",type:"time",step:"60",value:v.ui.theme.start,onChange:l=>{let g=l.currentTarget;if(!Qt(g.value)){g.value=v.ui.theme.start;return}let p=g.value;e.onPatch(w=>({...w,ui:{...w.ui,theme:{...w.ui.theme,start:p}}}))}})]}),i("div",{class:"row between",children:[i("label",{class:"lbl",for:"he-night-end",children:"\u591C\u95F4\u7ED3\u675F"}),i("input",{id:"he-night-end",class:"time-field",type:"time",step:"60",value:v.ui.theme.end,onChange:l=>{let g=l.currentTarget;if(!Qt(g.value)){g.value=v.ui.theme.end;return}let p=g.value;e.onPatch(w=>({...w,ui:{...w.ui,theme:{...w.ui.theme,end:p}}}))}})]}),i("div",{class:"hint",children:"\u6309\u672C\u673A\u65F6\u95F4\u81EA\u52A8\u5207\u6362\uFF0C\u652F\u6301\u8DE8\u5348\u591C\uFF1B\u5F00\u59CB\u4E0E\u7ED3\u675F\u76F8\u540C\u65F6\u4FDD\u6301\u6D45\u8272\u3002"})]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(U,{checked:v.enhance.expandTags,onChange:l=>Je("expandTags",l)})]}),i("div",{class:"hint hint-desc",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(U,{checked:v.enhance.showPages,onChange:l=>Je("showPages",l)})]}),i("div",{class:"hint hint-desc",children:"\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u8BF7\u6C42\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u4EE5\u5F39\u7A97\u6253\u5F00"}),i(U,{checked:v.enhance.openGalleryInNewTab,onChange:l=>Je("openGalleryInNewTab",l)})]}),i("div",{class:"hint hint-desc",children:"\u5C01\u9762\u4E0E\u6807\u9898\u90FD\u53EF\u6253\u5F00\u8BE6\u60C5\u5F39\u7A97\uFF1B\u5F39\u7A97\u5DE6\u4E0A\u89D2\u53EF\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\uFF0C\u76F8\u5173\u753B\u5ECA\u5728\u65B0\u7A97\u53E3\u6253\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(U,{checked:v.enhance.pageJump,onChange:l=>Je("pageJump",l)})]}),i("div",{class:"hint hint-desc",children:"\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(U,{checked:v.enhance.seamless,onChange:l=>Je("seamless",l)})]}),i("div",{class:"hint hint-desc",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Re,{value:v.enhance.seamlessPages,min:1,max:50,onChange:l=>Je("seamlessPages",l)})]}),i("div",{class:"hint hint-desc",children:"\u6EDA\u5230\u5E95\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C N \u9875\uFF08\u542B\u5F53\u524D\u9875\uFF09\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(U,{checked:v.enhance.readerOverlay,onChange:l=>Je("readerOverlay",l)})]}),i("div",{class:"hint hint-desc",children:"\u7528\u6269\u5C55\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u9605\u8BFB\u9875\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(U,{checked:v.adblock.enabled,onChange:l=>si("enabled",l)})]}),i("div",{class:"hint hint-desc",children:"\u62E6\u6389\u7B2C\u4E09\u65B9\u811A\u672C\u4E0E\u5E7F\u544A\u4F4D\uFF0C\u7AD9\u5185\u8D44\u6E90\u4E0D\u53D7\u5F71\u54CD\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(U,{checked:v.adblock.useSubscriptions,onChange:l=>si("useSubscriptions",l)})]}),i("div",{class:"hint hint-desc",children:"\u590D\u7528 EasyList / AdGuard \u7B49\u8BA2\u9605\u7684\u57DF\u540D\u89C4\u5219\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:Nc})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:Te,onClick:Gc,children:Te?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),re?i("div",{class:"hint",children:re}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:v.reader.mode==="paged"?"on":"",onClick:()=>qe("mode","paged"),children:"\u5206\u9875"}),i("button",{class:v.reader.mode==="scroll"?"on":"",onClick:()=>qe("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:v.reader.fit==="page"?"on":"",onClick:()=>qe("fit","page"),children:"\u6574\u9875"}),i("button",{class:v.reader.fit==="width"?"on":"",onClick:()=>qe("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:v.reader.fit==="height"?"on":"",onClick:()=>qe("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:v.reader.fit==="original"?"on":"",onClick:()=>qe("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint hint-desc",children:"\u6574\u9875 = \u4E00\u5C4F\u4E00\u9875\uFF1B\u5BBD\u5EA6 = \u6309\u680F\u5BBD\u94FA\u6EE1\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Re,{value:v.reader.preload,min:1,max:50,onChange:l=>qe("preload",l),suffix:"\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u524D\u540E\u5404\u9884\u52A0\u8F7D N \u9875\uFF0C\u8D8A\u5927\u8D8A\u6D41\u7545\u4E5F\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(U,{checked:v.reader.shortcuts,onChange:l=>qe("shortcuts",l)})]}),i("div",{class:"hint hint-desc",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(U,{checked:v.translate.ui,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,ui:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u5185\u7F6E\u5B57\u5178\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(U,{checked:v.translate.tags,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,tags:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u7F13\u5B58\uFF0C\u60AC\u505C\u770B\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(U,{checked:v.translate.titles,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,titles:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u663E\u793A\u5728\u539F\u6807\u9898\u4E0B\u65B9\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:v.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:v.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:v.translate.target==="en"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:v.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:v.translate.provider==="index"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"index"}})),children:"Index"}),i("button",{class:v.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:v.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8 = Index \u2192 Bing \u2192 Google\uFF1BIndex \u514D Key\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(U,{checked:v.translate.offlineDict,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u547D\u4E2D\u8BCD\u5E93\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u672A\u547D\u4E2D\u624D\u8D70\u673A\u7FFB\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:x})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:f,onClick:Bc,children:f?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),h?i("div",{class:"hint",children:h}):null,i("div",{class:"sec",children:["\u6F2B\u753B\u7FFB\u8BD1",i("em",{children:"vivo"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7FFB\u8BD1\u6F2B\u753B\u5185\u6587\u5B57"}),i(U,{checked:v.translate.image,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,image:l}}))})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4E0A\u4F20\u957F\u8FB9\u4E0A\u9650"}),i("span",{class:"meta",children:[v.translate.imageMaxEdge,"px"]})]}),i("div",{class:"row",children:i("input",{type:"range",min:"512",max:"2048",step:"64",value:v.translate.imageMaxEdge,onInput:l=>e.onPatch(g=>({...g,translate:{...g.translate,imageMaxEdge:Number(l.target.value)}}))})}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u53D6\u9875\u6570"}),i("span",{class:"meta",children:v.translate.imagePrefetch===0?"\u53EA\u7FFB\u5F53\u524D\u9875":`\u524D\u540E\u5404 ${v.translate.imagePrefetch} \u9875`})]}),i("div",{class:"row",children:i("input",{type:"range",min:"0",max:"20",step:"1",value:v.translate.imagePrefetch,onInput:l=>e.onPatch(g=>({...g,translate:{...g.translate,imagePrefetch:Number(l.target.value)}}))})}),i("div",{class:"hint",children:"\u6E90\u8BED\u8A00\u6309\u4F5C\u54C1\u7684\u300C\u8BED\u8A00\u300D\u6807\u7B7E\u81EA\u52A8\u51B3\u5B9A\uFF1A\u4E2D\u6587\u6216\u65E0\u6587\u5B57\u4F5C\u54C1\u76F4\u63A5\u8DF3\u8FC7\uFF08\u4E0D\u4E0A\u4F20\uFF09\uFF0C\u6CA1\u6709\u6807\u6CE8\u8BED\u8A00\u65F6\u4EA4\u7ED9 vivo \u81EA\u52A8\u8BC6\u522B\uFF0C\u6807\u7B7E\u8BED\u8A00 vivo \u4E0D\u652F\u6301\u65F6\u4E5F\u8DF3\u8FC7\u3002\u76EE\u6807\u8BED\u8A00\u6CBF\u7528\u4E0A\u9762\u7684\u300C\u8BD1\u6587\u8BED\u8A00\u300D\u3002"})]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:Le?`\u7AD9\u70B9\u6807\u6CE8 ${Le.fileCount} \u9875`:e.isDetail?"\u8BE6\u60C5\u52A0\u8F7D\u4E2D\u6216\u4E0D\u53EF\u7528":"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:v.download.format==="webp"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"webp"}})),children:"webp"}),i("button",{class:v.download.format==="avif"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(U,{checked:v.download.archive==="zip",onChange:l=>e.onPatch(g=>({...g,download:{...g.download,archive:l?"zip":"none"}}))})]}),i("div",{class:"hint hint-desc",children:["\u6253\u5305\u6210 ",i("code",{children:"[\u4F5C\u8005]\u6807\u9898[\u8BED\u8A00][\u9875\u6570].zip"}),"\uFF1B\u591A\u4EBA\u7528 ",i("code",{children:"[\u7B2C\u4E00\u4F5C\u8005+]"}),"\uFF0C\u6CA1\u6709\u753B\u5E08\u65F6\u6309\u793E\u56E2\u540D\u53D6\u9996\u4F4D\uFF0C\u7F3A\u5931\u9879\u7528 ",i("code",{children:"NA"}),"\u3002"]}),i("div",{class:"hint hint-desc",children:["\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u6F2B\u753B\u6807\u9898> [<\u4F5C\u54C1ID>]/"}),"\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Re,{value:v.download.concurrency,min:1,max:512,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,concurrency:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u76F4\u63A5\u6309\u8BBE\u5B9A\u5E76\u53D1\u542F\u52A8\uFF1B\u9047 503/\u7F51\u7EDC\u8D85\u65F6\u4F1A\u964D\u5E76\u53D1\u3001\u9519\u5CF0\u91CD\u8BD5\uFF0C\u6062\u590D\u540E\u9010\u6B65\u52A0\u56DE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Re,{value:v.download.volumeMB,min:0,max:4096,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:l}}))})]}),i("div",{class:"hint hint-desc",children:["0 = \u4E0D\u5206\u5377\uFF1B\u6309\u4F53\u79EF\u5207 ",i("code",{children:".part1.zip"}),"\u2026"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:M?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!Le||Le.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),M&&Le&&M.galleryid===Le.galleryid&&M.total!==Le.fileCount?i("div",{class:"hint",children:["\u672C\u6B21\u5165\u961F ",M.total," \u9875\uFF08\u4EC5\u8BA1\u6709\u6548\u3001\u53BB\u91CD\u540E\u7684\u56FE\u7247\u94FE\u63A5\uFF09\u3002"]}):null,M?.active&&Le&&M.galleryid&&M.galleryid!==Le.galleryid?i("div",{class:"hint",children:["\u4EE5\u4E0B\u8FDB\u5EA6\u5C5E\u4E8E\u53E6\u4E00\u90E8\u6B63\u5728\u4E0B\u8F7D\u7684\u4F5C\u54C1\uFF08ID\uFF1A",M.galleryid,"\uFF09\u3002"]}):null,M&&(M.active||M.done+M.failed>0)?i(oe,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${oi}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[M.phase==="awaiting-save"?"\u7B49\u5F85\u6D4F\u89C8\u5668\u4FDD\u5B58 ZIP\u2026":M.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":M.archiveSaveFailed?"ZIP \u672A\u4FDD\u5B58":`\u5B8C\u6210 ${M.done} \xB7 \u5931\u8D25 ${M.failed} \xB7 \u5171 ${M.total}`,M.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[oi,"%"]})]}),i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",M.effectiveConcurrency??0," \xB7 \u5DF2\u6536 ",_d(M.bytesFetched??0)," \xB7 \u5E73\u5747 ",Kc.toFixed(2)," MB/s \xB7 \u8BF7\u6C42 ",M.attemptsTotal??0," \u6B21"]}),M.phase==="awaiting-save"?i("div",{class:"hint",children:"\u8BF7\u5728\u6D4F\u89C8\u5668\u4E0B\u8F7D\u9762\u677F\u786E\u8BA4\u4FDD\u5B58\uFF0C\u6216\u5728\u6B64\u53D6\u6D88\u3002"}):null,M.lastError?i("div",{class:"hint err",children:M.lastError}):null,i("div",{class:"row",style:{paddingTop:"4px"},children:i("button",{class:"btn",onClick:()=>void jc(),children:"\u5BFC\u51FA\u4E0B\u8F7D\u8BCA\u65AD\u65E5\u5FD7"})}),W?i("div",{class:"hint",children:W}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(U,{checked:v.download.resume,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,resume:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u91CD\u8DD1\u65F6\u8DF3\u8FC7\u5DF2\u6210\u529F\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u9875\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(E?.failedNames?.length??0)>0&&!M?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:zc,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",E?.failedNames?.length,"\uFF09"]})}):null,R?i("div",{class:"hint",children:R}):null,C.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:C.map(l=>i("li",{children:[i("span",{class:"t",title:l.title,children:l.title}),i("span",{class:"m",children:[l.done,"/",l.total,l.failed>0?` \xB7 \u5931\u8D25 ${l.failed}`:""," \xB7 ",kd[l.status]]})]},`${l.galleryid}-${l.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Re,{value:v.download.historyLimit,min:0,max:100,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:l}}))})]}),C.length>0?i("button",{class:"btn",onClick:Fc,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Uc,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Wc}),i("div",{class:"hint hint-desc",children:"\u5BFC\u51FA\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void Yc(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:["\u754C\u9762",i("em",{children:"\u770B\u677F"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u663E\u793A\u529F\u80FD\u8BF4\u660E"}),i(U,{checked:v.ui.showHints,onChange:l=>e.onPatch(g=>({...g,ui:{...g.ui,showHints:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u5173\u95ED\u540E\u53EA\u7559\u5F00\u5173\uFF1B\u9519\u8BEF\u4E0E\u8FDB\u5EA6\u4ECD\u663E\u793A\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),Jc?i(oe,{children:[i("div",{class:"resetwarn",children:[i("b",{children:"\u786E\u8BA4\u6062\u590D\u9ED8\u8BA4\uFF1F"}),"\u8FD9\u4E00\u6B65\u4E0D\u53EF\u64A4\u9500\u3002",i("br",{}),i("b",{children:"\u9AD8\u4EAE / \u559C\u6B22 / \u5C4F\u853D\u7684\u6807\u7B7E\u6E05\u5355\u4F1A\u88AB\u6E05\u7A7A"}),"\uFF0C\u7B5B\u9009\u9879\u3001\u9605\u8BFB\u5668\u504F\u597D\u3001\u754C\u9762\u5F00\u5173\u4E5F\u4E00\u5E76\u56DE\u5230\u51FA\u5382\u503C\u3002 \u7FFB\u8BD1\u7F13\u5B58\u3001\u4E0B\u8F7D\u8BB0\u5F55\u3001\u4E91\u540C\u6B65\u51ED\u636E\u4E0D\u53D7\u5F71\u54CD\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>{Jr(!1),e.onReplace(structuredClone(Z))},children:"\u786E\u8BA4\u6062\u590D"}),i("button",{class:"btn",onClick:()=>Jr(!1),children:"\u53D6\u6D88"})]})]}):i("button",{class:"btn danger",onClick:()=>Jr(!0),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint hint-desc",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7FFB\u8BD1\u7F13\u5B58\u3002"}),d?i("div",{class:"hint",children:d}):null]}):null,Xr?i("div",{class:"addmask",onClick:l=>{l.target===l.currentTarget&&Gt(null)},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u628A\u300C",Xr.label,"\u300D\u653E\u5230"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>Gt(null),children:"\xD7"})]}),i("div",{class:"pickcats",children:Sa.map(l=>i("button",{class:`btn ${l.cls}`,onClick:()=>{Hn(l.key,Xr.slug,!0),Gt(null)},children:[l.title,i("em",{children:l.note})]},l.key))}),i("div",{class:"hint hint-desc",children:"\u540C\u4E00\u4E2A\u6807\u7B7E\u53EA\u5B58\u4E00\u680F\uFF1B\u60F3\u6362\u680F\u5C31\u518D\u9009\u4E00\u6B21\u3002"})]})}):null,Xe?i("div",{class:"addmask",onClick:l=>{l.target===l.currentTarget&&(Ft(null),Mn(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",rd,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{Ft(null),Mn("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:di,onInput:l=>Mn(l.target.value)}),Pn.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):ki.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"addchips",children:ed.map(l=>{let p=!!td[l.kind]?l.tags:l.tags.slice(0,24);return i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:[ea[l.kind]??l.kind,i("em",{children:l.tags.length})]}),i("div",{class:"chips",children:[p.map(w=>i("button",{class:"chip",title:w.slug,onClick:()=>Hn(Xe,w.slug,!0),children:w.label},`${w.kind}:${w.slug}`)),l.tags.length>p.length?i("button",{class:"more",onClick:()=>nd(w=>({...w,[l.kind]:!0})),children:["\u5C55\u5F00\u5176\u4F59 ",l.tags.length-p.length," \u4E2A"]}):null]})]},l.kind)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:Kt===Xe?"btn":"mini",onClick:()=>{_i(Xe),Ft(null)},children:Kt===Xe?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint hint-desc",children:"\u70B9\u4E00\u4E0B\u52A0\u5165\u3001\u518D\u70B9\u79FB\u9664\uFF1B\u540C\u4E00\u6807\u7B7E\u53EA\u5B58\u4E00\u680F\u3002"})]})}):null]})}var wd,kd,Sa,fe,ol=O(()=>{"use strict";Xi();rn();tn();La();tt();tt();an();wd=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],kd={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},Sa=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],fe=null});var ll,il=O(()=>{ll=`:host {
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
`});var cl,sl=O(()=>{cl=`/* Page-only night palette. Avoid global inversion: covers and comic images stay unchanged. */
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
`});var ul,dl=O(()=>{ul=`/* Preserve the original site's navbar, card geometry, borders and colors.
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
}
`});function Md(e){if(!e.hasAttribute("href")||e.hasAttribute("download"))return null;try{let t=new URL(e.href,location.href);return t.origin!==location.origin||!/^https?:$/.test(t.protocol)||!/\/(?:[^/]+-)?\d+\.html$/i.test(t.pathname)?null:t.href}catch{return null}}function Ad(){if(document.getElementById(Ca))return;let e=document.createElement("style");e.id=Ca,e.textContent=`
#${Q}[open]{position:fixed;inset:auto;top:var(--he-preview-top,0px);left:var(--he-preview-left,0px);
  width:var(--he-preview-width,100vw);height:calc(100dvh - var(--he-preview-top,0px));
  max-width:none;max-height:none;margin:0;padding:0;box-sizing:border-box;overflow:hidden;
  border:1px solid #53617b;background:#fff;color:#333;box-shadow:0 4px 16px rgba(0,0,0,.25);
  z-index:901;display:flex;flex-direction:column}
/* Let an explicitly expanded site menu rise over the preview, but not overflowing inactive navigation. */
body.he-sticky:has(> #${Q}[open]) .navbar:has(nav.active),
body.he-sticky:has(> #${Q}[open]) .navbar:has(#lang-drop.active),
body.he-sticky:has(> #${Q}[open]) .navbar:has(.search-input.active #search-suggestions:not(:empty)){z-index:902!important}
html.he-compact-nav body.he-sticky:has(> #${Q}[open]) .navbar .header-table:has(.search-input.active #search-suggestions:not(:empty)){overflow:visible!important}
#${Q} .he-gallery-preview-actions{flex:0 0 32px;display:flex;align-items:center;justify-content:space-between;
  box-sizing:border-box;min-height:32px;padding:0 6px;background:#53617b;color:#fff;font:14px/1.4 Arial,sans-serif}
#${Q} .he-gallery-preview-actions a,#${Q} .he-gallery-preview-actions button{color:inherit;font:inherit}
#${Q} .he-gallery-preview-actions a{padding:4px;text-decoration:underline}
#${Q} .he-gallery-preview-actions button{border:0;background:transparent;cursor:pointer;padding:3px 8px}
#${Q} .he-gallery-preview-actions :focus-visible{outline:2px solid currentColor;outline-offset:1px}
#${Q} .he-gallery-preview-body{position:relative;flex:1 1 auto;min-height:0}
#${Me}{display:block;width:100%;height:100%;border:0;background:#fff}
#${Q} .he-gallery-preview-status{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  padding:20px;text-align:center;background:#fff;color:#333;font:14px/1.5 Arial,sans-serif;pointer-events:none}
#${Q} .he-gallery-preview-status[hidden]{display:none}
html.he-dark #${Q},html.he-dark #${Me},
html.he-dark #${Q} .he-gallery-preview-status{background:#181a1b;color:#e8e6e3}
`,(document.head??document.documentElement).appendChild(e)}function Zn(){Jn?.()}function Pd(e,t){Zn(),Ad();let n=document.createElement("dialog");n.id=Q,n.setAttribute("aria-label","\u753B\u5ECA\u8BE6\u60C5");let r=document.createElement("div");r.className="he-gallery-preview-actions";let a=document.createElement("a");a.href=e,a.target="_blank",a.rel="noopener",a.textContent="\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00";let o=document.createElement("button");o.type="button",o.textContent="\u5173\u95ED",o.setAttribute("aria-label","\u5173\u95ED\u753B\u5ECA\u8BE6\u60C5"),o.addEventListener("click",Zn),r.append(a,o);let s=document.createElement("div");s.className="he-gallery-preview-body";let c=document.createElement("iframe");c.id=Me,c.title="\u753B\u5ECA\u8BE6\u60C5",c.allowFullscreen=!0,c.dataset.heWorkerId=fl;let d=document.createElement("div");d.className="he-gallery-preview-status",d.setAttribute("role","status"),d.textContent="\u6B63\u5728\u52A0\u8F7D\u753B\u5ECA\u2026",s.append(c,d),n.append(r,s);let u=!1,f=0,b=null,h=null,m=typeof ResizeObserver=="function"?new ResizeObserver(x):null;function x(){if(u)return;let R=document.querySelector(".navbar");R!==b&&(b&&m?.unobserve(b),h?.disconnect(),b=R,R&&(m?.observe(R),h=new MutationObserver(_),h.observe(R,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","style"]})));let de=R?.getBoundingClientRect(),Te=Math.max(0,Math.min(window.innerHeight-48,Math.ceil(de?.bottom??0))),ve=Math.max(0,Math.min(window.innerWidth-1,Math.floor(de?.left??0))),re=Math.max(ve+1,Math.min(window.innerWidth,Math.ceil(de?.right??window.innerWidth)));n.style.setProperty("--he-preview-top",`${Te}px`),n.style.setProperty("--he-preview-left",`${ve}px`),n.style.setProperty("--he-preview-width",`${re-ve}px`)}function _(){f||(f=requestAnimationFrame(()=>{f=0,x()}))}function C(R){R.key!=="Escape"||R.defaultPrevented||R.currentTarget.documentElement.classList.contains("he-reading")||(R.preventDefault(),Zn())}let k=null;function E(){if(!u){Xn?.(c,!0);try{let R=c.contentDocument;if(!R){d.textContent="\u753B\u5ECA\u65E0\u6CD5\u5D4C\u5165\uFF0C\u8BF7\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002",d.hidden=!1;return}if(R.URL==="about:blank")return;if(new URL(R.URL).origin!==location.origin||!R.querySelector(".gallery, #gallery-brand")){d.textContent="\u753B\u5ECA\u65E0\u6CD5\u5D4C\u5165\uFF0C\u8BF7\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002",d.hidden=!1;return}k?.removeEventListener("keydown",C,!0),k=R,k.addEventListener("keydown",C,!0),d.hidden=!0}catch{d.textContent="\u753B\u5ECA\u65E0\u6CD5\u5D4C\u5165\uFF0C\u8BF7\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002",d.hidden=!1}}}let I=window.setTimeout(()=>{!u&&!d.hidden&&(d.textContent="\u753B\u5ECA\u52A0\u8F7D\u8F83\u6162\u6216\u65E0\u6CD5\u5D4C\u5165\uFF0C\u53EF\u4F7F\u7528\u5DE6\u4E0A\u89D2\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u3002")},12e3),W=()=>{u||(u=!0,window.clearTimeout(I),f&&cancelAnimationFrame(f),m?.disconnect(),h?.disconnect(),c.removeEventListener("load",E),window.removeEventListener("resize",_),window.removeEventListener("scroll",_,!0),document.removeEventListener("keydown",C,!0),k?.removeEventListener("keydown",C,!0),n.remove(),Jn===X&&(Jn=null,Xn?.(null)),t.isConnected&&t.focus({preventScroll:!0}))},X=()=>{n.open&&n.close(),W()};Jn=X,c.addEventListener("load",E),n.addEventListener("close",W,{once:!0}),c.src=e,document.body.appendChild(n),x(),window.addEventListener("resize",_,{passive:!0}),window.addEventListener("scroll",_,{passive:!0,capture:!0}),document.addEventListener("keydown",C,!0);try{return n.show(),Xn?.(c),!0}catch{return W(),!1}}function hl(e){if(!gl||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let t=e.target?.closest?.(Cd);if(!t)return;let n=Md(t);if(n){if(Qe()){try{let r=window.open("","_blank","popup");if(r){r.opener=null,r.location.replace(n),e.preventDefault(),e.stopImmediatePropagation();return}}catch{}t.target="_blank",t.rel=[...new Set(`${t.rel} noopener`.trim().split(/\s+/))].join(" ");return}Pd(n,t)&&(e.preventDefault(),e.stopImmediatePropagation())}}function Ma(e,t="",n){if(n&&(Xn=n),gl=e,t&&(fl=t),e){Vn||(document.addEventListener("click",hl,!0),Vn=!0);return}Zn(),Vn&&(document.removeEventListener("click",hl,!0),Vn=!1),document.getElementById(Ca)?.remove()}var Cd,Q,Ca,gl,fl,Jn,Vn,Xn,ml=O(()=>{"use strict";Yt();Cd=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a",Q="hitomi-enhancer-gallery-preview",Ca="hitomi-enhancer-gallery-preview-host-style",gl=!1,fl="",Jn=null,Vn=!1});function ye(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function pl(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let a=r[1].toLowerCase();if(a==="series")return"parody";if(Hd.has(a))return a}}function bl(e){let t=e;for(let n=0;n<2;n++)t=t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," "),t=t.replace(/<[^>]*>/g,"");return t.replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function Qn(e){return e?e.includes("<")||e.includes("&lt;")?bl(e):e:""}function on(e,t,n){let r=ye(e),a=t?.toLowerCase(),o=ye(n),s=r==="male:bbm"||r==="bbm"&&(!a||a==="male"),c=r==="female:bbw"||r==="bbw"&&(!a||a==="female");return s&&o==="\u5927\u7801\u7F8E\u7537"?"\u80D6\u7537\u4EBA":c&&o==="\u5927\u7801\u7F8E\u5973"?"\u80D6\u5973\u4EBA":n}function ln(e,t,n){if(!e?.map)return;let r=ye(t);if(!r)return;let a=o=>{if(o===void 0)return;let s=o.includes("<")||o.includes("&lt;")?bl(o):o,c=on(r,n,s);return ye(c)===r?void 0:c};if(n){let o=`${n.toLowerCase()}:${r}`;if(o in e.map)return a(e.map[o])}return a(e.map[r])}var Hd,vl=O(()=>{"use strict";Hd=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"])});function yl(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function Aa(e,t){let n=(e??"").trim();if(!n)return"tag";let r=wl(n);if(r)return yl(r.ns);if(t){for(let a of xl)if(t[`${a}:${n.toLowerCase()}`]!==void 0)return yl(a)}return"tag"}function wl(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function Pa(e,t){let n=(e??"").trim();if(!n)return"";let r=wl(n),a,o;if(r)a=r.ns,o=r.name;else{o=n;let u="";if(t){for(let f of xl)if(t[`${f}:${o.toLowerCase()}`]!==void 0){u=f;break}}a=u||"tag"}let s=Rd[a]??"tag",d=s==="tag"&&(a==="female"||a==="male")?`${a}:${o}`:o;return`/${s}/${encodeURIComponent(d)}-all.html`}var Rd,xl,kl=O(()=>{"use strict";Rd={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},xl=["female","male","mixed","other","language","type","parody","character","artist","group"]});function cn(e,t){let n=Object.create(null);if(e&&typeof e=="object"&&!Array.isArray(e))for(let[r,a]of Object.entries(e))typeof a=="string"&&(n[r]=a);for(let[r,a]of t)a===null?delete n[r]:n[r]=a;return n}function Al(e,t){let r=(El.get(e)??Promise.resolve()).then(async()=>{if(!t.size)return;let a=new Map(t);try{let o=await chrome.storage.local.get(e);await chrome.storage.local.set({[e]:cn(o[e],a)});for(let[s,c]of a)t.has(s)&&t.get(s)===c&&t.delete(s)}catch(o){document.documentElement.dataset.heCacheError=e,console.warn("[hitomi-enhancer] \u7FFB\u8BD1\u7F13\u5B58\u5199\u5165\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u66F4\u6539\u65F6\u91CD\u8BD5",o)}});El.set(e,r)}async function Pl(){if(Ia)return;let e=rr;try{let t=await chrome.storage.local.get(Be);e===rr&&(we=cn(t[Be],ar),Ia=!0,document.documentElement.dataset.heCacheError===Be&&delete document.documentElement.dataset.heCacheError)}catch(t){document.documentElement.dataset.heCacheError=Be,console.warn("[hitomi-enhancer] \u8BFB\u53D6\u7FFB\u8BD1\u7F13\u5B58\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u91CD\u8BD5",t)}}function Dd(){window.clearTimeout(_l),_l=window.setTimeout(()=>Al(Be,ar),1500)}async function Id(){if($a)return;let e=kt;try{let t=await chrome.storage.local.get(He);e===kt&&(me=cn(t[He],_t),$a=!0,document.documentElement.dataset.heCacheError===He&&delete document.documentElement.dataset.heCacheError)}catch(t){document.documentElement.dataset.heCacheError=He,console.warn("[hitomi-enhancer] \u8BFB\u53D6\u6807\u7B7E\u7F13\u5B58\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u91CD\u8BD5",t)}}function Na(){window.clearTimeout(Tl),Tl=window.setTimeout(()=>Al(He,_t),1200)}function $d(e){if(!e?.map)return;let t=0;for(let n of Object.keys(me)){let r=n.indexOf("|"),a=r<0?"":n.slice(0,r),o=r<0?n:n.slice(r+1);o&&a==="zh-Hans"&&ln(e,o)&&(delete me[n],_t.set(n,null),kt++,t+=1)}t>0&&(Na(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}function xt(e){if(typeof e!="string")return"";let t=Qn(e).trim();return!t||Array.from(t).length>36||/[\r\n。！？!?；;]/u.test(t)||Nd.test(t)?"":t}function tr(e,t){let n=/\/(tag|artist|series|character|group|circle)\/([^/?#]+?)-all\.html(?:[?#]|$)/i.exec(e),r=pl(e);if(!n)return{text:t,ns:r};try{let a=decodeURIComponent(n[2]),o=n[1].toLowerCase()==="tag"&&r?a.slice(r.length+1):a;return{text:ye(o)||t,ns:r==="circle"?"group":r}}catch{return{text:t,ns:r}}}function Hl(){if(!sn){let e=er;sn=(async()=>{try{let t=await chrome.storage.local.get(ge);e===er&&(at=t[ge]??null,document.documentElement.dataset.heCacheError===ge&&delete document.documentElement.dataset.heCacheError)}catch(t){e===er&&(sn=null),document.documentElement.dataset.heCacheError=ge,console.warn("[hitomi-enhancer] \u8BFB\u53D6\u8BCD\u5E93\u5931\u8D25\uFF0C\u5C06\u5728\u4E0B\u6B21\u91CD\u8BD5",t)}})()}return sn}function Rl(e){return e.offlineDict&&e.target==="zh-Hans"?at:null}function or(e,t,n){let r=ye(e),a=t==="tag"?/^(male|female|mixed|other):(.+)$/.exec(r):null,o=a?.[2]??r,s=a?.[1]??(t==="series"?"parody":t==="tag"?void 0:t),c=Rl(n),d=ln(c,o,s);if(d)return d;if(n.offlineDict&&n.target==="zh-Hans"){let f=wt(o,s),b=Et.get(f);if(b)return on(o,s,b);if(!Et.has(f))return e}let u=xt(me[qa(o,n.target)])||xt(we[De(o,n.target)]);return u?n.target==="zh-Hans"?on(o,s,u):u:e}function ir(e,t){return t.offlineDict?Pa(e,at?.map??null):Pa(e,null)}function Dl(e,t){return t.offlineDict?Aa(e,at?.map??null):Aa(e,null)}function Od(e){if(Ha&&Ll===e)return Ha;let t=new Map;for(let[n,r]of Object.entries(e.map??{})){let a=Qn(r).trim().toLowerCase();if(!a)continue;let o=(n.includes(":")?n.slice(n.indexOf(":")+1):n).trim().toLowerCase();if(!o||o===a)continue;let s=t.get(a);s||(s=new Set,t.set(a,s)),s.size<24&&s.add(o)}return Ll=e,Ha=t,t}function Il(e){let t=ye(e??"");if(!t)return[];let n=new Set([t]),r=at;if(r?.map){let a=s=>{if(!s)return;let c=ye(Qn(s));c&&n.size<24&&n.add(c)};if(a(r.map[t]),!t.includes(":"))for(let s of qd)a(r.map[`${s}:${t}`]);let o=Od(r).get(t);if(o)for(let s of o)n.size<24&&n.add(s)}return[...n].filter(Boolean)}async function zd(e,t){let n=[...new Set(e)].filter(a=>!we[De(a,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${a?a.ok?"ok":"fail:"+(a.error??""):"undef"}`,a?.ok&&a.map){let o=Object.entries(a.map).filter(([,s])=>s);for(let[s,c]of o){let d=De(s,t.target);we[d]=c,ar.set(d,c),rr++}o.length&&Dd(),o.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(a){r.dataset.heTrLog+=`|err:${a instanceof Error?a.message:String(a)}`}}function jd(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){let o=a.parentElement;if(!o)return NodeFilter.FILTER_REJECT;let s=o.tagName;if(s==="SCRIPT"||s==="STYLE"||s==="TEXTAREA"||s==="INPUT"||o.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(a.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Da[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let a of n){let o=a.nodeValue??"",s=o.trim(),c=Da[s];if(!c)continue;let d=/^\s*/.exec(o)?.[0]??"",u=/\s*$/.exec(o)?.[0]??"";a.nodeValue=d+c+u}}function $l(e){nr=e}function Sl(e,t){return new Set([...new Set([...Object.keys(e),...Object.keys(t)])].filter(n=>e[n]!==t[n]))}function Bd(e,t){e.dataset.heOrig||(e.dataset.heOrig=t)}function Nl(e=document){xe++,rt=null,e.querySelectorAll("a[data-he-orig]").forEach(o=>{let s=o.dataset.heOrig??"";s&&(o.textContent=s),delete o.dataset.heOrig,delete o.dataset.heTr,delete o.dataset.hePending,o.title&&o.removeAttribute("title")}),e.querySelectorAll(".he-tr-title, .he-tr-row").forEach(o=>o.remove()),e.querySelectorAll("[data-he-tr], [data-he-pending]").forEach(o=>{delete o.dataset.heTr,delete o.dataset.hePending});let t={};for(let[o,s]of Object.entries(Da))s in t||(t[s]=o);let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let s=o.parentElement;if(!s)return NodeFilter.FILTER_REJECT;let c=s.tagName;return c==="SCRIPT"||c==="STYLE"||c==="TEXTAREA"||c==="INPUT"||s.closest("#hitomi-enhancer-sidebar, .he-reader")?NodeFilter.FILTER_REJECT:t[(o.nodeValue??"").trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),r=[],a;for(;a=n.nextNode();)r.push(a);for(let o of r){let s=o.nodeValue??"",c=t[s.trim()];if(!c)continue;let d=/^\s*/.exec(s)?.[0]??"",u=/\s*$/.exec(s)?.[0]??"";o.nodeValue=d+c+u}}function Fd(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}function Gd(e,t){let n=e.trim(),r=t.trim();return r&&r!==n?"\u539F\u6587\uFF1A"+n+`
\u8BD1\u540D\uFF1A`+r:n}async function Ud(e){let t=[...new Map(e.map(n=>[wt(n.text,n.ns),n])).values()].filter(n=>!Et.has(wt(n.text,n.ns)));for(let n=0;n<t.length;n+=256){let r=t.slice(n,n+256);try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-bundled-tags",queries:r});if(a?.ready&&a.labels?.length===r.length){let o=a.labels;r.forEach((s,c)=>Et.set(wt(s.text,s.ns),o[c]))}}catch{}}}async function Ol(e,t){let n=rt;if(n&&(n.tags!==t.tags||n.target!==t.target||n.offlineDict!==t.offlineDict)){xe++;for(let h of e.querySelectorAll(Oa))h.dataset.heOrig&&(h.textContent=h.dataset.heOrig,h.title=h.dataset.heOrig),delete h.dataset.heTr,delete h.dataset.hePending}if(rt=t,!t.tags)return;let a=xe;if(await Hl(),a!==xe||(await Promise.all([Pl(),Id()]),a!==xe))return;let o=Rl(t),s=[...e.querySelectorAll(Oa)],c=t.offlineDict&&t.target==="zh-Hans";if(c){let h=s.filter(m=>!m.dataset.heTr&&!m.dataset.hePending).map(m=>tr(m.getAttribute("href")??"",ye(m.dataset.heOrig??m.textContent??""))).filter(({text:m,ns:x})=>m&&!ln(o,m,x));if(await Ud(h),a!==xe)return}let d=[],u=!1,f=(h,m,x,_)=>{let{text:C,ns:k}=tr(h.getAttribute("href")??"",m.replace(/[♂♀]/g,"").trim()),E=t.target==="zh-Hans"?on(C,k,x):x;Bd(h,m),h.textContent=E+Fd(m),h.title=Gd(m,E),h.dataset.heTr=_};for(let h of s){if(h.dataset.heTr||h.dataset.hePending)continue;let m=h.dataset.heOrig??(h.textContent??"").trim(),x=m.replace(/[♂♀]/g,"").trim(),{text:_,ns:C}=tr(h.getAttribute("href")??"",x);if(!_)continue;let k=ln(o,_,C)||(c?Et.get(wt(_,C)):null);if(k){f(h,m,k,"dict");continue}if(h.dataset.heOrig&&h.textContent!==m&&(h.textContent=m,h.title=m),!/[a-zA-Z぀-ヿ㐀-鿿가-힯]/u.test(_)||c&&!Et.has(wt(_,C)))continue;let E=qa(_,t.target),I=xt(me[E]);!I&&Object.hasOwn(me,E)&&(delete me[E],_t.set(E,null),kt++,u=!0);let W=I||xt(we[De(_,t.target)])||xt(we[De(x,t.target)]);W?f(h,m,W,"auto"):Cl.has(E)||(h.dataset.hePending="1",d.push({el:h,raw:m,text:_,key:E}))}u&&Na();let b=()=>{document.documentElement.dataset.heDict=c?"hit:"+s.filter(h=>h.dataset.heTr==="dict").length:"off",document.documentElement.dataset.heAutoTags="hit:"+s.filter(h=>h.dataset.heTr==="auto").length};if(b(),d.length!==0){t.offlineDict&&t.target==="zh-Hans"&&chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{});try{let h=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",purpose:"tag",texts:[...new Set(d.map(x=>x.text))],to:t.target,provider:t.provider});if(a!==xe)return;let m=!1;for(let{el:x,raw:_,text:C,key:k}of d){if(!x.isConnected)continue;let E=h?.ok&&h.map&&Object.hasOwn(h.map,C)?h.map[C]:void 0,I=xt(E);I?(f(x,_,I,"auto"),me[k]!==I&&(me[k]=I,_t.set(k,I),kt++,m=!0)):E!==void 0&&Cl.add(k)}m&&Na(),b()}catch{}finally{a===xe&&d.forEach(({el:h})=>{delete h.dataset.hePending})}}}function Ml(e){if(e.dataset.heTr==="1")return!0;let t=e.nextElementSibling;return!!t&&t.classList.contains("he-tr-row")}function Kd(e){let t=document.createElement("div");return t.className="he-tr-row",t.textContent=e,t}function Ra(e,t){!e.isConnected||e.nextElementSibling?.classList.contains("he-tr-row")||e.insertAdjacentElement("afterend",Kd(t))}async function Yd(e,t){if(t.titles){await Pl();for(let n=0;n<6;n++)if(!await Vd(e,t))return}}async function Vd(e,t){let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null,a=d=>{let u=d.querySelectorAll(".he-tr-title");if(!u.length)return;let f=u[0].textContent?.trim();u.forEach(b=>b.remove()),f?(Ra(d,f),d.dataset.heTr="1"):d.nextElementSibling?.classList.contains("he-tr-row")||delete d.dataset.heTr};if(r&&a(r),r&&!Ml(r)&&!r.dataset.hePending){let d=r.cloneNode(!0);d.querySelector(".he-detail-pages")?.remove();let u=(d.textContent??"").trim();u.length>2&&(r.dataset.hePending="1",n.push({host:r,text:u}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].filter(d=>(a(d),!Ml(d)&&!d.dataset.hePending)),s=o.slice(0,Wd);for(let d of s){let u=d.cloneNode(!0);u.querySelector(".he-pages")?.remove();let f=(u.textContent??"").trim();f.length<2||(d.dataset.hePending="1",n.push({host:d,text:f}))}if(n.length===0)return!1;let c=[];for(let d of n){let u=we[De(d.text,t.target)];u?(Ra(d.host,u),d.host.dataset.heTr="1",delete d.host.dataset.hePending):c.push(d)}if(c.length===0)return o.length>s.length;await zd(c.map(d=>d.text),t);for(let d of c){let u=we[De(d.text,t.target)];u&&d.host.isConnected&&(Ra(d.host,u),d.host.dataset.heTr="1"),delete d.host.dataset.hePending}return o.length>s.length}async function za(e,t){jd(t.ui),await Promise.all([Ol(e,t),Yd(e,t)])}var Da,De,Be,we,Ia,rr,_l,ar,El,me,$a,kt,Tl,_t,qa,at,sn,er,rt,xe,Nd,Ll,Ha,qd,Oa,nr,Cl,Et,wt,Wd,ja=O(()=>{"use strict";tt();vl();kl();Da={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},De=(e,t)=>`${t}|${e}`,Be="translateCache",we={},Ia=!1,rr=0,_l=0,ar=new Map,El=new Map;me={},$a=!1,kt=0,Tl=0,_t=new Map,qa=(e,t)=>`${t}|${e.toLowerCase()}`;at=null,sn=null,er=0,rt=null,xe=0,Nd=/(?:无法|不能|不便)(?:为你|为您|继续)?(?:提供|协助|翻译|回答|处理)|(?:抱歉|对不起)[，,！!。 ]|敏感(?:内容|主题)|请遵守|\b(?:i (?:can(?:not|'t)|am unable to)|sorry[,!]|as an ai)\b/iu;Hl();Ll=null,Ha=null;qd=["female","male","mixed","other","language","type","parody","character","artist","group","cosplayer","location"];Oa='.relatedtags a, .artist-list a, .series-list a, #tags a, #artists a[href*="/artist/"], .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a',nr=null;chrome.storage.onChanged.addListener((e,t)=>{if(t!=="local"||!e[He]&&!e[Be]&&!e[ge])return;let n=new Set,r=new Set;if(e[He]){let s=cn(e[He].newValue,_t);n=Sl(me,s),me=s,kt++,$a=!0}if(e[Be]){let s=cn(e[Be].newValue,ar);r=Sl(we,s),we=s,rr++,Ia=!0}let a=[...document.querySelectorAll(Oa)],o=!!e[ge];if(o){xe++,er++,at=e[ge].newValue??null,sn=Promise.resolve(),$d(at);for(let s of a)delete s.dataset.heTr,delete s.dataset.hePending}else if(rt?.tags&&(n.size||r.size)){let s=rt.target,c=a.filter(d=>{let f=(d.dataset.heOrig??(d.textContent??"").trim()).replace(/[♂♀]/g,"").trim(),{text:b}=tr(d.getAttribute("href")??"",f);return d.dataset.heTr!=="dict"&&(n.has(qa(b,s))||r.has(De(b,s))||r.has(De(f,s)))});if(c.length)xe++,a.forEach(d=>{delete d.dataset.hePending}),c.forEach(d=>{d.dataset.heTr==="auto"&&delete d.dataset.heTr});else{nr?.();return}}else if(!o)return;rt?.tags?Ol(document,rt).then(()=>nr?.()):nr?.()});Cl=new Set,Et=new Map,wt=(e,t)=>(t??"")+":"+e;Wd=15});function Tt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Xd(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=dn.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=Tt(r[2]);t.add(o),t.add(`${a}:${o}`),a==="tag"&&o.includes(":")&&t.add(o.slice(o.indexOf(":")+1))}),[...t]}function Fl(e){let t=Jd.find(o=>e.classList.contains(o))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",a=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Xd(e),pages:a}}function Gl(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Fe(e,t){return e.split("|").map(r=>r.split("&").map(a=>a.trim())).filter(r=>r.length>0&&r.every(Boolean)).map(r=>r.map(a=>a.toLowerCase())).some(r=>r.every(a=>t.some(o=>o===a||o.endsWith(":"+a))))}function Ul(){let e=/^\/tag\/(.+?)-all\.html$/i.exec(location.pathname);return e?Tt(e[1]):null}function Za(e,t){return!le(e)&&!/[&|]/.test(e)&&Fe(e,[t,"tag:"+t])}function Zd(e,t,n){if(t.length===0)return!1;let r=n?t.filter(a=>!Za(a,n)):t;return Qd(e.slugs,r)||r.some(a=>Fe(a,e.slugs))}function Qd(e,t){return e.some(n=>Gl(n,t))}function eu(e,t){let n=t?e.pagesByType?.[t]:void 0;return n&&(n.min>0||n.max>0)?n:{min:e.minPages,max:e.maxPages}}function tu(e,t){if(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language))return!1;if(e.pages>0){let{min:n,max:r}=eu(t,e.type);if(n>0&&e.pages<n||r>0&&e.pages>r)return!1}return!(t.blacklist.length>0&&e.slugs.some(n=>Gl(n,t.blacklist)))}function Qa(e,t){let n=[...e.querySelectorAll(Xa)],r=t.filter,a=t.highlight?.blocked??[],o=Ul();Ya=t;let s={total:n.length,visible:0,types:{},languages:{}},c=0;return n.forEach(d=>{let u=Fl(d);u.type&&(s.types[u.type]=(s.types[u.type]??0)+1),u.language&&(s.languages[u.language]=(s.languages[u.language]??0)+1);let f=!Zd(u,a,o)&&!mu(d,a)&&(!r.enabled||tu(u,r));f?d.classList.remove(ql):d.classList.add(ql);let b=f?"":"none";d.style.display!==b&&(d.style.display=b),f?s.visible++:c++}),{stats:s,hidden:c,allHidden:n.length>0&&s.visible===0}}function Kl(e){Wl=e}function Yl(){let e=Ya?.filter;if(!e)return;let t=Object.values(e.pagesByType??{}).some(n=>n&&(n.min>0||n.max>0));e.minPages<=0&&e.maxPages<=0&&!t||Ba||(Ba=window.setTimeout(()=>{Ba=0;let n=Ya;if(!n)return;let r=Qa(document,n);try{Wl?.(r),document.documentElement.dataset.heRefilter=String(Date.now())}catch{}},nu))}function ru(e){let t=dn.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=Tt(t[2]);return{slug:r,kind:n,name:r}}function au(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function ou(e){let t=sr?.picking??"off";if(t==="off"||Fa)return;let n=e.target,r=n?.closest?.(Vl),a=r?null:n?.closest?.(eo);if(!r&&!a)return;let o=null;if(r){let c=ru(r);c&&(o=c.slug)}else if(a){let c=a.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(u=>u.remove());let d=Ta(c.textContent??"");d&&(o=d)}if(!o)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let s=o;Fa=!0;try{let c=await yt(),d=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",u=[...c.highlight[d]],f=u.indexOf(s);f>=0?u.splice(f,1):u.push(s);let b={...c,highlight:{...c.highlight,[d]:u}};await nt(b),sr=b.highlight,cr(document,b.highlight),au(r??a)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{Fa=!1}}function to(){zl||(zl=!0,document.addEventListener("click",e=>void ou(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(eo);if(!r)return;let a=Ta(Ql(r));if(a)try{t.setData(iu,a),t.setData("text/plain",a)}catch{}},!0))}function lu(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(Vl).forEach(n),document.querySelectorAll(eo).forEach(n)}function Bl(e){return e.filter(t=>!le(t)&&su.test(t))}function Ga(e,t){return t?[...Bl(e),...e.filter(n=>Za(n,t))]:Bl(e)}function Ua(e){return e.toLowerCase().split(/[&|]/).map(t=>t.trim()).filter(Boolean)}function du(e){let t=dn.exec(e.getAttribute("href")??"");if(!t)return[];let n=t[1].toLowerCase(),r=Tt(t[2]);return[r,n==="tag"&&r.includes(":")?r.slice(r.indexOf(":")+1):r]}function Wa(e,t){return t.some(n=>n===e||n.endsWith(":"+e))}function ro(e){e.querySelectorAll(jl.map(t=>"."+t).join(", ")).forEach(t=>{t.classList.remove(...jl)}),e.querySelectorAll("."+Ja).forEach(t=>t.classList.remove(Ja))}function uu(e,t){ro(e);let n=Ul(),r=Ga(t.favorite??[],n),a=Ga(t.disliked??[],n),o=Ga(t.blocked??[],n);r.length===0&&a.length===0&&o.length===0||e.querySelectorAll(Xa).forEach(s=>{let c=Fl(s),d=o.filter(k=>Fe(k,c.slugs)),u=d.length>0,f=u?[]:a.filter(k=>Fe(k,c.slugs)),b=f.length>0,h=!u&&!b?r.filter(k=>Fe(k,c.slugs)):[],m=h.length>0;if(!u&&!b&&!m)return;s.classList.toggle("he-card-blk",u),s.classList.toggle("he-card-dis",b),s.classList.toggle("he-card-fav",m),n&&[...d,...f,...h].some(k=>Za(k,n))&&s.querySelectorAll(cu).forEach(k=>k.classList.add(Ja));let x=d.flatMap(Ua),_=f.flatMap(Ua),C=h.flatMap(Ua);s.querySelectorAll(Xl).forEach(k=>{let E=du(k);if(E.length===0)return;let I=x.some(R=>Wa(R,E)),W=!I&&_.some(R=>Wa(R,E)),X=!I&&!W&&C.some(R=>Wa(R,E));I?(k.classList.add("he-blk"),k.classList.remove("he-dis","he-fav")):W?k.classList.contains("he-blk")||(k.classList.add("he-dis"),k.classList.remove("he-fav")):X&&!k.classList.contains("he-blk")&&!k.classList.contains("he-dis")&&k.classList.add("he-fav"),(I||W||X)&&!k.title&&(k.title=k.textContent?.trim()||"")})})}function cr(e,t){sr=t;let n=e.querySelectorAll(Xl);lu(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...Va)),e.querySelectorAll(no).forEach(c=>c.classList.remove(...Va)),ro(e);return}let a=Ka(r),o=Ka(t.disliked??[]),s=Ka(t.favorite??[]);n.forEach(c=>{let d=dn.exec(c.getAttribute("href")??"");if(!d)return;let u=d[1].toLowerCase(),f=Tt(d[2]),b=[f,u==="tag"&&f.includes(":")?f.slice(f.indexOf(":")+1):f],h=a.some(_=>Fe(_,b)),m=o.some(_=>Fe(_,b)),x=s.some(_=>Fe(_,b));c.classList.toggle("he-blk",h),c.classList.toggle("he-dis",!h&&m),c.classList.toggle("he-fav",!h&&!m&&x),(h||m||x)&&(c.title=c.title||c.textContent?.trim()||"")}),fu(e,t),uu(e,t)}function Ka(e){return e.filter(t=>!le(t))}function Zl(e){let t=Ql(e),n="",r=e.closest("h1.lillie, #gallery-brand");if(r){let a=r.nextElementSibling;a?.classList.contains("he-tr-row")?n=a.textContent??"":n=r.querySelector(".he-tr-title")?.textContent??""}return`${t}
${n}`.toLowerCase()}function hu(e){return e.filter(le).map(Yn).map(t=>t.trim().toLowerCase()).filter(Boolean)}function gu(e){return e.filter(t=>!le(t)&&!/[&|]/.test(t)).map(t=>t.trim().toLowerCase()).filter(Boolean)}function lr(e,t){if(!e.length||!t)return!1;for(let n of hu(e)){if(t.includes(n))return!0;for(let r of Il(n))if(r&&t.includes(r))return!0}return gu(e).some(n=>t.includes(n))}function fu(e,t){let n=e.querySelectorAll(no);if(n.length===0)return;let r=t.favorite??[],a=t.disliked??[],o=t.blocked??[];n.forEach(s=>{let c=Zl(s);if(!c.trim())return;let d=lr(o,c),u=!d&&lr(a,c),f=!d&&!u&&lr(r,c);s.classList.toggle("he-blk",d),s.classList.toggle("he-dis",u),s.classList.toggle("he-fav",f)})}function Ql(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function mu(e,t){if(t.length===0)return!1;let n=e.querySelector(no);if(!n)return!1;let r=Zl(n);return r.trim()?lr(t,r):!1}function es(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=dn.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=Tt(r[2]);if(!o||!n.closest(Jl))return;let s=!!n.closest("#artists, .gallery-info #groups")&&["artist","group","circle"].includes(a),c=t.get(o);c?(c.count+=1,s&&(c.currentCredit=!0,c.kind=a)):t.set(o,{slug:o,kind:a,count:1,...s?{currentCredit:!0}:{}})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}function dr(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=pu,document.head.appendChild(e)}function ts(){document.getElementById("hitomi-enhancer-css")?.remove()}function ns(e=document){e.querySelectorAll(".he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash").forEach(t=>{t.classList.remove(...Va,...bu)}),ro(e),sr=null,delete document.documentElement.dataset.hePicking}function rs(){try{let e=document.documentElement,t=[...document.querySelectorAll(Xa)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,a)=>{let o=r.querySelector("h1.lillie");if(!o)return;let s=r.getBoundingClientRect(),c=o.getBoundingClientRect(),d=Math.round(c.left-s.left);d>vu&&n.push(`#${a} h1\u504F\u79FB${d}px`);let u=r.querySelectorAll(".dj-img-cont").length;u>1&&n.push(`#${a} \u5C01\u9762\u5BB9\u5668${u}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var Xa,Jd,ql,dn,nu,Ya,Ba,Wl,Vl,eo,sr,zl,Fa,iu,Va,Jl,Xl,no,su,jl,Ja,cu,pu,bu,vu,ao=O(()=>{"use strict";rn();La();ja();Xa=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Jd=["dj","manga","acg","cg","imageset","anime"],ql="he-filtered",dn=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;nu=250,Ya=null,Ba=0,Wl=null;Vl=".relatedtags a, .artist-list a, .series-list a, #related-content a, #artists a, .gallery-info ul.tags a, .gallery-info ul.comma-list a, .gallery-info #groups a",eo=".gallery-content > div > h1.lillie > a, #gallery-brand > a",sr=null,zl=!1,Fa=!1;iu="application/x-he-title";Va=["he-fav","he-dis","he-blk"],Jl=".relatedtags, .artist-list, .series-list, #related-content, #artists, .gallery-info ul.tags, .gallery-info ul.comma-list, .gallery-info #groups, .dj-desc .he-chars",Xl=Jl.split(", ").map(e=>`${e} a`).join(", "),no=".gallery-content > div > h1.lillie > a, #gallery-brand > a",su=/[&|]/,jl=["he-card-fav","he-card-dis","he-card-blk"],Ja="he-search-related",cu='h1.lillie > a, a[href*="/artist/"]';pu=`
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
`;bu=["he-pick","he-pick-fav","he-pick-dis","he-pick-blk","he-pick-flash"];vu=40});function oo(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function co(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function wu(e,t){e.querySelectorAll(xu).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(co(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){oo(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],a=r.find(f=>(f.textContent??"").trim().replace(/\./g,"")===""&&(f.textContent??"").includes(".")),o=r.filter(f=>f.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",a&&a.classList.add("he-dots-hidden"),oo(n);return}if(n.dataset.heFold==="1"||o.length===0)return;n.dataset.heFold="1";let s=o.length;a&&a.classList.add("he-dots-hidden");let c=document.createElement("li");c.className="he-tag-toggle";let d=document.createElement("a");d.setAttribute("role","button"),d.tabIndex=0,d.textContent=`\u5C55\u5F00 +${s}`;let u=f=>{f?oo(n):co(n),d.textContent=f?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${s}`};d.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation();let b=n.dataset.heOpen!=="1";n.dataset.heOpen=b?"1":"0",u(b)}),c.appendChild(d),n.appendChild(c)})}function ku(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let a=document.createElement("input");a.className="he-jump",a.type="number",a.min="1",a.placeholder="\u8DF3\u9875",a.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",a.addEventListener("keydown",o=>{if(o.key!=="Enter")return;let s=Number(a.value);if(!s||s<1)return;let c=new URL(location.href);c.searchParams.set("page",String(s)),location.href=c.toString()}),r.appendChild(a)}function _u(e){let t=e.querySelector('a[href$=".html"]'),n=t?yu.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function os(e,t){if(e.dataset.hePages=String(t),Yl(),!uo||e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}function as(e,t){ur.delete(e);let n=ho.get(e)??0;n>=2||(ho.set(e,n+1),window.setTimeout(()=>{t.isConnected&&!un.has(e)&&mo(t)},900*(n+1)))}function Tu(e,t){if(t.length===0||fo.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;fo.add(e);let a=document.createElement("tr");a.className="he-chars-row";let o=document.createElement("td");o.textContent="\u89D2\u8272";let s=document.createElement("td");s.className="he-chars";let c=document.createElement("ul");for(let d of t){let u=document.createElement("li"),f=document.createElement("a");f.href=d.url,f.textContent=d.name,u.appendChild(f),c.appendChild(u)}s.appendChild(c),a.appendChild(o),a.appendChild(s),r.appendChild(a),hr=!0}function Lu(){let e=hr;return hr=!1,e}async function is(){if(io||Lt.length===0)return;io=!0;let e=Lt.splice(0,Eu),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:go}),r=n?.pages??{},a=n?.chars??{};for(let{id:o,card:s}of e){let c=r[String(o)];c&&c>0?(un.set(o,c),ho.delete(o),os(s,c),gr>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-gr)))):as(o,s);let d=a[String(o)];d&&d.length>0&&Tu(s,d)}}catch{for(let{id:n,card:r}of e)as(n,r)}finally{io=!1,Lt.length>0&&is()}}function mo(e){let t=_u(e);if(!(!t||ur.has(t))){if(un.has(t)){os(e,un.get(t));return}ur.add(t),Lt.push({id:t,card:e}),is()}}function po(){Ge?.disconnect(),Ge=null;for(let{id:e}of Lt)un.has(e)||ur.delete(e);Lt=[]}function ls(){po(),Su(),document.querySelectorAll(".he-pages, .he-detail-pages, .he-tag-toggle, .he-jump").forEach(e=>e.remove()),document.querySelectorAll(".he-chars-row").forEach(e=>e.remove()),document.querySelectorAll(".relatedtags ul, .artist-list ul, .series-list ul").forEach(e=>{co(e),delete e.dataset.heFold,delete e.dataset.heOpen}),document.querySelectorAll(".he-dots-hidden").forEach(e=>e.classList.remove("he-dots-hidden"))}function Su(){fo=new WeakSet,hr=!1}function Cu(e,t,n=!1){let r=uo!==t;if(uo=t,go=t,r&&!t&&e.querySelectorAll(".he-pages").forEach(s=>s.remove()),r&&t&&e.querySelectorAll("[data-he-pages]").forEach(s=>{let c=Number(s.dataset.hePages)||0;if(c>0&&!s.querySelector(".he-pages")){let d=s.querySelector("h1.lillie");if(!d)return;let u=document.createElement("em");u.className="he-pages",u.textContent=`(${c})`,d.insertBefore(u,d.firstChild)}}),!t&&!n){Ge?.disconnect(),Ge=null;return}Ge||(Ge=new IntersectionObserver(s=>{for(let c of s)c.isIntersecting&&(mo(c.target),Ge?.unobserve(c.target))},{rootMargin:"1200px"}));let a=[...e.querySelectorAll(".gallery-content > *")].filter(s=>s.querySelector('a[href$=".html"]'));a.forEach(s=>Ge.observe(s)),!!document.querySelector("#gallery-brand")||(a.length>0&&gr===0&&(gr=performance.now()),a.forEach(s=>mo(s)),go&&Mu())}function Mu(){lo||(lo=new MutationObserver(()=>{so||(so=window.setTimeout(()=>{so=0,Lu()&&ss?.()},120))}),lo.observe(document.body,{childList:!0,subtree:!0}))}function cs(e){ss=e}function ds(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function us(e,t,n=!1){wu(e,t.expandTags),ku(e,t.pageJump),Cu(e,t.showPages,n)}var yu,xu,uo,un,ur,ho,Eu,go,Ge,Lt,io,fo,hr,gr,lo,so,ss,hs=O(()=>{"use strict";ao();yu=/-(\d+)\.html$/,xu=".relatedtags ul, .artist-list ul, .series-list ul";uo=!0;un=new Map,ur=new Set,ho=new Map,Eu=6,go=!1,Ge=null,Lt=[],io=!1;fo=new WeakSet;hr=!1;gr=0;lo=null,so=0;ss=null});function ko(){for(let r of document.querySelectorAll("script[src]")){let a=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(a&&/gold-usergeneratedcontent\.net$/.test(a[1])&&!/^tn\./.test(a[1]))return a[1]}let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);return n?n[1]:"ltn.hitomi.la"}function Hu(e){return e.replace(/\/\/tn\.hitomi\.la\//g,"//tn.gold-usergeneratedcontent.net/")}function yo(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",popular:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",popular:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let a=t.replace(/\.html$/i,"").split("-");if(a.length<2)return null;for(;a.length>2;)a[1]=`${a[0]}-${a[1]}`,a.shift();let o=a[0],s="",c="";if(o.includes("/")){let u=o.split("/");if(u[1]==="popular"&&(u.splice(1,1),c="popular"),u.length!==2||(s=u[0],!s||/[^A-Za-z0-9_]/.test(s)))return null;o=u[1]}let d=a[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:o,language:d,area:s,popular:c,page:n}}function Ru(e,t){let n=ko(),r=[e.tag,e.language].join("-");if(!e.area)return`//${n}/${r}${gs}`;let a=[n,e.area];return e.popular&&a.push(e.popular),a.push(r),`//${a.join("/")}${gs}`}function Du(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let a=t.getInt32(r,!1);a>0&&n.push(String(a))}return n}async function Iu(e,t){let n=(t-1)*25*4,r=n+25*4-1,a=await fetch(Ru(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(a.status===416)return[];if(a.status!==200&&a.status!==206)throw new Error(`nozomi HTTP ${a.status}`);let o=await a.arrayBuffer(),s=Du(o);return a.status===200&&s.length>25?s.slice((t-1)*25,t*25):s}async function vs(e,t){let n=ps.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${Au}/${t}${Pu}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let a=Hu(await r.text());return ps.set(t,a),a}function $u(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&pr.add(t[1])}}function kr(){return document.querySelector(".gallery-content")}function br(){let e=xo;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let a=n.querySelector('a[href*="page="]'),o=a&&/[?&]page=(\d+)/.exec(a.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return xo=e,e}function Nu(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function ys(){return document.querySelector(".page-container:not(.page-top) ul")}function Ou(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function wo(e,t){let n=ys();if(!n)return;St===null&&n.innerHTML!==yr&&Ou(n)&&(St=n.innerHTML);let r=s=>`<li><a href="${Nu(s)}">${s}</a></li>`,a=[];e>1&&a.push(r(1)),e>4&&a.push("<li>...</li>"),e>3&&a.push(r(e-2)),e>2&&a.push(r(e-1)),a.push(`<li>${e}</li>`),t>0?(e+1<=t&&a.push(r(e+1)),e+2<=t&&a.push(r(e+2)),e+3<=t&&(e+4<=t&&a.push("<li>...</li>"),a.push(r(t)))):(a.push(r(e+1)),a.push(r(e+2)));let o=a.join("");o!==vr&&(n.innerHTML=o,vr=o,yr=o),document.documentElement.dataset.heSeamlessPager=String(e)}function qu(){let e=ys();e&&St!==null&&(e.innerHTML=St),St=null,vr="",yr="",delete document.documentElement.dataset.heSeamlessPager}function xr(){document.querySelector(".he-more")?.remove()}function zu(){if(mr.length===0){V=0;return}for(let e of mr.splice(0)){e.remove();let t=e.querySelector("a[href]"),n=t&&/-(\d+)\.html$/.exec(t.getAttribute("href")??"");n&&pr.delete(n[1])}V=0,fr=0,Ie=!1,delete document.documentElement.dataset.heSeamlessAdded,delete document.documentElement.dataset.heSeamlessImg,delete document.documentElement.dataset.heSeamless}function ot(e){let t=kr();if(!t)return;let n=br(),r=e+V,a=n>0&&r>=n,o=V>=pe;if(!a&&!o){xr();return}let s=document.querySelector(".he-more");s||(s=document.createElement("div"),s.className="he-more",t.insertAdjacentElement("afterend",s));let c=t.children.length,d=a?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,u=Ie?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":a?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,f=`${u}|${d}`;s.dataset.heSig!==f&&(s.dataset.heSig=f,s.innerHTML=`<button type="button" class="he-more-btn"${a?" disabled":""}>${u}</button><span class="he-more-meta">${d}</span>`)}function ju(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),pe=V+1,document.documentElement.dataset.heSeamlessCap=String(pe+1),Ie=!1,Mt?ks():_o(!0))}function xs(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++),n.loading!=="eager"&&(n.loading="eager")}),t}function ws(e){Ct&&(Mt=!0,lt=e,it=Math.min(e.length,document.querySelectorAll(".gallery-content > *").length),document.documentElement.dataset.heSeamlessTotal=String(e.length))}function wr(){return Mt&&it<lt.length}async function ks(){if(!Ct||Ue||!wr())return;let e=kr();if(e){Ue=!0;try{let t=lt.slice(it,it+25),n=ko(),r=await Promise.all(t.map(c=>vs(n,c).catch(()=>""))),a=document.createElement("div");a.innerHTML=r.join("");let o=[...a.children];for(let c of o)e.appendChild(c),c instanceof HTMLElement&&mr.push(c);let s=o.reduce((c,d)=>c+xs(d),0);it+=t.length,V++,Ie=!1,document.documentElement.dataset.heSeamless=wr()?"search:"+V:"end",document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+o.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+s),_s()}catch(t){Ie=!0,document.documentElement.dataset.heSeamless="error",console.warn("[hitomi-enhancer] \u641C\u7D22\u9875\u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",t)}finally{Ue=!1}}}function _s(){let e=kr();if(!e)return;let t=!wr(),n=V>=pe;if(!t&&!n){xr();return}let r=document.querySelector(".he-more");r||(r=document.createElement("div"),r.className="he-more",e.insertAdjacentElement("afterend",r));let a=t?`\u5DF2\u52A0\u8F7D ${it} / ${lt.length} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${it} / ${lt.length} \u4E2A\u4F5C\u54C1`,o=Ie?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":t?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":"\u52A0\u8F7D\u66F4\u591A",s=o+"|"+a;r.dataset.heSig!==s&&(r.dataset.heSig=s,r.innerHTML=`<button type="button" class="he-more-btn"${t?" disabled":""}>${o}</button><span class="he-more-meta">${a}</span>`)}async function _o(e=!1){if(!Ct||Ue)return;let t=kr();if(!t)return;let n=yo(location.href);if(!n)return;let r=br();if(r>0&&n.page+V>=r){document.documentElement.dataset.heSeamless="end",ot(n.page);return}if(!e&&V>=pe){document.documentElement.dataset.heSeamless="cap",ot(n.page);return}Ue=!0,bs=Date.now();try{let o=n.page+V+1,s=await Iu(n,o);if(s.length===0){document.documentElement.dataset.heSeamless="end",fr=o;return}let c=ko(),d=s.filter(m=>!pr.has(m));if(d.length===0){V++,document.documentElement.dataset.heSeamless=V>=pe?"cap":"dup",ot(n.page);return}let u=await Promise.all(d.map(m=>vs(c,m).catch(()=>""))),f=document.createElement("div");f.innerHTML=u.join("");let b=[...f.children];for(let m of b){t.appendChild(m),m instanceof HTMLElement&&mr.push(m);let x=m.querySelector("a[href]"),_=x&&/-(\d+)\.html$/.exec(x.getAttribute("href")??"");_&&pr.add(_[1])}let h=b.reduce((m,x)=>m+xs(x),0);V++,fr=o,Ie=!1,document.documentElement.dataset.heSeamless=V>=pe?"cap":`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+b.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+h),wo(o,r),ot(n.page)}catch(o){Ie=!0,document.documentElement.dataset.heSeamless="error",ot(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{Ue=!1}}function Es(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Bu(){!Ct||Ue||Date.now()-bs<700||Es()&&(window.clearTimeout(ms),ms=window.setTimeout(()=>{Mt?ks():_o()},120))}function Fu(){vo||(vo=!0,window.addEventListener("scroll",Bu,{passive:!0}),document.addEventListener("click",ju,!0))}function Eo(e,t=10){if(Ct=e,!e){document.documentElement.dataset.heSeamless="off",xr(),qu(),zu();return}if(vo||Fu(),$u(),/^\/search(\.html)?$/i.test(location.pathname)){Mt=Array.isArray(lt)&&lt.length>0,Mt&&(document.documentElement.dataset.heSeamless=wr()?"search:"+V:"end",_s());return}let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=a=>Math.max(0,a-1);if(n!==bo&&(bo=n,pe=r(n)),document.documentElement.dataset.heSeamlessCap=String(pe+1),fs!==location.href){fs=location.href;let a=yo(location.href);V=0,Ie=!1,pe=r(n),bo=n,fr=a?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(pe+1),St=null,vr="",yr="",xo=0,xr(),a&&(wo(a.page,br()),ot(a.page));for(let o of[600,1600,3200])window.setTimeout(()=>{Ct&&!Ue&&Es()&&document.documentElement.dataset.heSeamless!=="cap"&&_o()},o)}else{let a=document.documentElement.dataset.heSeamless;(!a||a==="off")&&(document.documentElement.dataset.heSeamless="on");let o=yo(location.href);o&&(wo(o.page+V,br()),ot(o.page))}}var gs,Au,Pu,Ct,vo,Ue,bs,V,fr,fs,ms,pe,bo,Ie,mr,St,pr,ps,xo,vr,yr,lt,it,Mt,Ts=O(()=>{"use strict";gs=".nozomi",Au="galleryblock",Pu=".html",Ct=!1,vo=!1,Ue=!1,bs=0,V=0,fr=0,fs="",ms=0,pe=10,bo=-1,Ie=!1,mr=[],St=null,pr=new Set,ps=new Map;xo=0;vr="",yr="";lt=[],it=0,Mt=!1});function To(e){return e.closest(".simplePagerNav, .pagination, .pager")?!0:(e.getAttribute("href")??"").startsWith("#")&&e.querySelector("img")===null}function Ss(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var Ls,Cs=O(()=>{"use strict";Ls=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ")});function Gu(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function Uu(e){for(let t of e){if(hn.has(t))continue;let n=new Image;n.decoding="async",n.src=t,hn.set(t,n),Lo.push(t)}for(;Lo.length>12;){let t=Lo.shift();t&&hn.delete(t)}try{document.documentElement.dataset.heWarm=String(hn.size)}catch{}}function As(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=Gu(e);if(r===Ms)return;Ms=r;let a=Math.max(1,Math.min(12,Math.floor(t)||6)),o=[];for(let c=0;c<a&&c<n.length;c++){let d=n[c]?.url;d&&o.push(d)}if(o.length===0)return;let s=()=>Uu(o);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(s,{timeout:2e3}):window.setTimeout(s,200)}function Ps(e){return hn.has(e)}var hn,Lo,Ms,So=O(()=>{"use strict";hn=new Map,Lo=[],Ms=""});function Ds(e){let t=String(e??"").trim().toLowerCase();if(Hs[t])return{from:"",skip:Hs[t],label:"\u8DF3\u8FC7"};if(Ku.has(t))return{from:"auto",skip:null,label:"\u81EA\u52A8\u8BC6\u522B"};let n=Wu[t];return n?{from:n,skip:null,label:Rs(t)}:{from:"",skip:"vivo \u4E0D\u652F\u6301\u300C"+Rs(t)+"\u300D\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1",label:"\u8DF3\u8FC7"}}function Rs(e){return Yu[String(e??"").toLowerCase()]||e||"\u672A\u77E5"}var Wu,Hs,Ku,Yu,Is=O(()=>{"use strict";Wu={japanese:"ja",korean:"ko",english:"en",french:"fr",german:"de",spanish:"es",italian:"it",portuguese:"pt",russian:"ru",thai:"th",vietnamese:"vi",indonesian:"id",dutch:"nl",polish:"pl",hungarian:"hu",czech:"cs",slovak:"sk",turkish:"tr",swedish:"sv",danish:"da",finnish:"fi",norwegian:"no",tagalog:"tl",catalan:"ca",esperanto:"eo",latin:"la",icelandic:"is",albanian:"sq",estonian:"et",romanian:"ro",bulgarian:"bg",greek:"el",hebrew:"he",arabic:"ar",persian:"fa",hindi:"hi",ukrainian:"uk",mongolian:"mn",khmer:"km",burmese:"my",cebuano:"ceb",javanese:"jw",serbian:"sr-Latn"},Hs={chinese:"\u8FD9\u672C\u6807\u6CE8\u4E3A\u4E2D\u6587\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1","textless narrative":"\u8FD9\u672C\u6807\u6CE8\u4E3A\u65E0\u6587\u5B57\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1"},Ku=new Set(["","not-applicable","unspecified","unknown","n/a"]);Yu={japanese:"\u65E5\u6587",korean:"\u97E9\u6587",english:"\u82F1\u6587",chinese:"\u4E2D\u6587",french:"\u6CD5\u6587",german:"\u5FB7\u6587",spanish:"\u897F\u73ED\u7259\u6587",italian:"\u610F\u5927\u5229\u6587",portuguese:"\u8461\u8404\u7259\u6587",russian:"\u4FC4\u6587",thai:"\u6CF0\u6587",vietnamese:"\u8D8A\u5357\u6587",indonesian:"\u5370\u5C3C\u6587",dutch:"\u8377\u5170\u6587",polish:"\u6CE2\u5170\u6587",hungarian:"\u5308\u7259\u5229\u6587",czech:"\u6377\u514B\u6587",slovak:"\u65AF\u6D1B\u4F10\u514B\u6587",turkish:"\u571F\u8033\u5176\u6587",swedish:"\u745E\u5178\u6587",danish:"\u4E39\u9EA6\u6587",finnish:"\u82AC\u5170\u6587",norwegian:"\u632A\u5A01\u6587",tagalog:"\u4ED6\u52A0\u7984\u6587",catalan:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u6587",esperanto:"\u4E16\u754C\u6587",latin:"\u62C9\u4E01\u6587",icelandic:"\u51B0\u5C9B\u6587",albanian:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u6587",estonian:"\u7231\u6C99\u5C3C\u4E9A\u6587",romanian:"\u7F57\u9A6C\u5C3C\u4E9A\u6587",bulgarian:"\u4FDD\u52A0\u5229\u4E9A\u6587",greek:"\u5E0C\u814A\u6587",hebrew:"\u5E0C\u4F2F\u6765\u6587",arabic:"\u963F\u62C9\u4F2F\u6587",persian:"\u6CE2\u65AF\u6587",hindi:"\u5370\u5730\u6587",ukrainian:"\u4E4C\u514B\u5170\u6587",mongolian:"\u8499\u53E4\u6587",khmer:"\u9AD8\u68C9\u6587",burmese:"\u7F05\u7538\u6587",cebuano:"\u5BBF\u52A1\u6587",javanese:"\u722A\u54C7\u6587",serbian:"\u585E\u5C14\u7EF4\u4E9A\u6587","textless narrative":"\u65E0\u6587\u5B57","not-applicable":"\u65E0\u8BED\u8A00",unspecified:"\u672A\u6307\u5B9A",auto:"\u81EA\u52A8\u8BC6\u522B"}});function Sr(){return Ds(J.galleryLang)}function We(){return Sr().from}function Er(e){return We()+"|"+J.to+"|"+e}function zs(e){let t=J.enabled,n=We(),r=J.to;J={...e,galleryLang:e.galleryLang??J.galleryLang};let a=J.to!==r||We()!==n;return(t&&!e.enabled||t&&a)&&Cr(),a}function js(e){let t=String(e??"").trim().toLowerCase();if(t===J.galleryLang)return;let n=We();J.galleryLang=t,J.enabled&&We()!==n&&Cr()}function Ao(){return J.enabled}function Bs(){for(;Tr<At&&Lr.length>0;){let e=Lr.shift();e&&(Tr+=1,e())}}function Ns(e){Tr-=1,e?At<$s&&(At=Math.min($s,At*2)):At=1,Bs()}function Vu(e){return new Promise((t,n)=>{Lr.push(()=>{e().then(r=>{Ns(!0),t(r)},r=>{Ns(!1),n(r)})}),Bs()})}function Gs(e){return e.closest(".he-reader-plate")??e.parentElement}function Ju(e){if(e.dataset.trbadge==="1")return;let t=Gs(e);if(!t)return;let n=document.createElement("span");n.className=Fs,n.textContent="\u7FFB\u8BD1\u4E2D",t.appendChild(n),e.dataset.trbadge="1"}function Mo(e){if(e.dataset.trbadge!=="1")return;delete e.dataset.trbadge,Gs(e)?.querySelector(":scope > ."+Fs)?.remove()}function Cr(){st.clear(),Lr.length=0,At=1,Tr=0;for(let e of Co){let t=e.dataset.orig;t&&(e.src=t),delete e.dataset.orig,delete e.dataset.trans}for(let e of document.querySelectorAll('[data-trbadge="1"]'))Mo(e);Co.clear();for(let e of ke.values())URL.revokeObjectURL(e);ke.clear(),_r.clear(),chrome.runtime.sendMessage({type:qs+":translate-image-clear"}).catch(()=>{})}function Xu(e,t){let n=ke.get(e);if(n)return n;let r=URL.createObjectURL(t);for(ke.set(e,r);ke.size>200;){let a=ke.keys().next();if(a.done)break;let o=ke.get(a.value);ke.delete(a.value),_r.delete(o??""),o&&URL.revokeObjectURL(o)}return r}function Zu(e){return _r.has(e)?Promise.resolve(!0):new Promise(t=>{let n=new Image;n.decoding="sync",n.onload=()=>{_r.add(e),t(!0)},n.onerror=()=>t(!1),n.src=e})}async function Us(e){let t;try{t=await Vu(()=>chrome.runtime.sendMessage({type:qs+":translate-image",url:e,maxEdge:J.maxEdge,from:We(),to:J.to}))}catch{return null}if(!t||!t.ok||!t.data)return null;let n=atob(t.data),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return Xu(Er(e),new Blob([r],{type:"image/jpeg"}))}async function Pt(e,t){if(!J.enabled||!e||!t||!We()||e.dataset.trans==="1")return;let n=ke.get(Er(t));if(n){await Os(e,t,n);return}Ju(e);let r=Er(t),a=st.get(r);a||(a=Us(t).finally(()=>st.delete(r)),st.set(r,a));let o=await a;if(!o||!e.isConnected){Mo(e);return}J.enabled&&(await Os(e,t,o),Mo(e))}async function Os(e,t,n){e.dataset.trans!=="1"&&(await Zu(n),!(!e.isConnected||!J.enabled)&&Qu(e,t,n))}function Qu(e,t,n){e.dataset.orig||(e.dataset.orig=t),e.dataset.trans="1",e.src=n,Co.add(e)}function Mr(e,t){if(!J.enabled||!We())return;let n=Math.max(0,J.prefetch);for(let r=0;r<=n;r++)for(let a of[t+r,t-r]){if(a<0||a>=e.length)continue;let o=e[a],s=o?Er(o):"";if(!o||ke.has(s)||st.has(s))continue;let c=Us(o).finally(()=>st.delete(s));st.set(s,c),c.catch(()=>{})}}var qs,ke,st,Co,_r,J,$s,At,Tr,Lr,Fs,Ws=O(()=>{"use strict";Is();qs="hitomi-enhancer",ke=new Map,st=new Map,Co=new Set,_r=new Set,J={enabled:!1,maxEdge:1568,prefetch:6,galleryLang:"",to:"zh-CHS"};$s=4,At=1,Tr=0,Lr=[];Fs="he-reader-trbadge"});function $o(e){let t=Ye.get(e);t&&window.clearTimeout(t),Ye.delete(e)}function ec(){for(let e of Ye.values())window.clearTimeout(e);Ye.clear(),ht.clear()}function tc(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}function rh(){if(document.getElementById(Ks))return;let e=document.createElement("style");e.id=Ks,e.textContent=nh,(document.head||document.documentElement).appendChild(e)}function ah(){if(rh(),H)return H;let e=document.createElement("div");return e.className=T,e.dataset.mode=D.mode,e.dataset.fit=D.fit,e.style.setProperty("--he-zoom",String(ce)),e.innerHTML=`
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
  `,document.body.appendChild(e),H=e,_e=e.querySelector(".he-reader-stage"),S=e.querySelector(".he-reader-stream"),Y=e.querySelector(".he-reader-img"),be=e.querySelector(".he-reader-state"),Rt=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Oo()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),Ke(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),Ke(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),Dr(ce+Pr)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),Dr(ce-Pr)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),lc()}),Y&&oh(Y),_e&&ih(_e),S&&lh(S),e}function oh(e){e.addEventListener("load",()=>{!H||e.dataset.want!==String(P)||(e.style.visibility="",$t("none"),e.dataset.trans!=="1"&&ac(),Pt(e,q[P]??""),Mr(q,P))}),e.addEventListener("error",()=>{if(!H||e.dataset.want!==String(P))return;e.style.visibility="hidden";let t=q[P]??"";if(!t){$t("error");return}let n=ht.get(t)??0;ht.set(t,n+1);let r=Hr[Math.min(n,Hr.length-1)]??Qs;$t("loading"),be&&n>0&&(be.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${P+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),$o(t),Ye.set(t,window.setTimeout(()=>{Ye.delete(t),!(!H||t!==q[P])&&(e.dataset.want="",e.dataset.want=String(P),e.src=tc(t,n+1))},r))})}function ih(e){let t=0,n=0,r=0,a=!1,o=!1,s=0,c=0,d=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",u=>{ct=!1,!(u.pointerType==="mouse"&&u.button!==0)&&(u.target?.closest?.("button")||(o=!0,a=!1,t=u.clientX,n=u.clientY,r=Date.now(),s=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",u=>{if(!o||u.pointerType!=="mouse"||!d())return;let f=u.clientX-t,b=u.clientY-n;!a&&Math.abs(f)+Math.abs(b)>6&&(a=!0),a&&(e.scrollLeft=s-f,e.scrollTop=c-b)}),e.addEventListener("pointercancel",()=>{o=!1,a=!1}),e.addEventListener("pointerup",u=>{let f=o;if(o=!1,!f)return;let b=u.clientX-t,h=u.clientY-n,m=Date.now()-r<600;if(u.pointerType==="mouse"){a&&(ct=!0);return}if(D.mode==="paged"){if(Math.abs(b)>Math.abs(h)*1.2&&Math.abs(b)>40&&m){ct=!0,Ke(b<0?1:-1);return}if(!a&&m){ct=!0;let x=e.getBoundingClientRect();Ke(u.clientX-x.left<x.width/2?-1:1)}}}),e.addEventListener("click",u=>{if(ct){ct=!1;return}if(u.target?.closest?.("button"))return;if(be?.classList.contains("err")){gh();return}if(D.mode!=="paged")return;let f=e.getBoundingClientRect();Ke(u.clientX-f.left<f.width/2?-1:1)}),e.addEventListener("wheel",u=>{if(D.mode!=="paged")return;let f=Math.abs(u.deltaY)>=Math.abs(u.deltaX)?u.deltaY:u.deltaX;if(!f)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,x=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(f>0&&!x||f<0&&!m)return}u.preventDefault();let h=Date.now();h-Ro<eh||(Ro=h,Ke(f>0?1:-1))},{passive:!1})}function lh(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Nr(n)}),e.addEventListener("scroll",()=>{It||(It=window.requestAnimationFrame(()=>{It=0,hh()}))})}function Js(){if(!S)return;gt?.disconnect();let e=Math.round(600*K(D.preload,1,50));gt=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Nr(n.target)},{root:S,rootMargin:`${e}px 0px`,threshold:0});for(let t of S.querySelectorAll(".he-reader-page"))gt.observe(t)}function Nr(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=q[n];if(!r)return;e.dataset.state="loading";let a=e.querySelector(".he-reader-ph");a&&!Ps(r)&&(a.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`),e.querySelectorAll(".he-reader-plate").forEach(d=>d.remove());let o=document.createElement("div");o.className="he-reader-plate",No(o,n);let s=document.createElement("img");s.alt=`${vn} ${n+1}`,s.decoding="async",o.appendChild(s),s.addEventListener("load",()=>{if(e.dataset.state="loaded",ch(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),s.dataset.trans!=="1"){if(e.dataset.ar)delete e.dataset.ar,e.style.removeProperty("aspect-ratio");else if(D.fit!=="original"){let d=s.naturalWidth||0,u=s.naturalHeight||0;d>0&&u>0&&(Nt[n]={w:d,h:u})}if(D.fit==="original"){let d=s.naturalWidth||0;d>0&&o.style.setProperty("--he-nat-w",`${d}px`)}}}),s.addEventListener("error",()=>{s.dataset.trbadge="0",o.querySelector(":scope > .he-reader-trbadge")?.remove(),s.remove();let d=ht.get(r)??0;ht.set(r,d+1);let u=Hr[Math.min(d,Hr.length-1)]??Qs;e.dataset.state="loading",e.classList.remove("err");let f=e.querySelector(".he-reader-ph");f||(f=document.createElement("span"),f.className="he-reader-ph",e.appendChild(f)),f.textContent=d===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(u/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${d} \u6B21\uFF0C${Math.round(u/100)/10}s \u540E\u518D\u8BD5\u2026`,$o(r),Ye.set(r,window.setTimeout(()=>{Ye.delete(r),e.dataset.state="",Nr(e)},u))});let c=ht.get(r)??0;s.src=tc(r,c),e.insertBefore(o,e.firstChild),Pt(s,r),Mr(q,n)}function ch(e){let t=$e.indexOf(e);if(t>=0&&$e.splice(t,1),$e.push(e),$e.length<=sh)return;let n=Math.max(4,D.preload*3),r=-1,a=-1;for(let s=0;s<$e.length;s++){let c=Math.abs($e[s]-P);c<=n||c>a&&(a=c,r=s)}if(r<0)return;let o=$e.splice(r,1)[0];dh(o)}function dh(e){let t=S?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(pn(t,e),t.querySelector(".he-reader-plate")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function Do(e){if(!S)return;let t=Math.max(1,Math.round(K(D.preload,1,50)));for(let n=-t;n<=t;n++){let r=S.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&Nr(r)}}function uh(){if(!S)return;let e=P;if(gt?.disconnect(),gt=null,q.length>0&&S.children.length===q.length){for(let r of S.querySelectorAll(".he-reader-page"))pn(r,Number(r.dataset.index));Js();let n=S.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(S.scrollTop=Math.max(0,n.offsetTop-8)),Do(e);return}S.innerHTML="",$e.length=0;let t=document.createDocumentFragment();for(let n=0;n<q.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n),pn(r,n);let a=document.createElement("span");a.className="he-reader-ph",a.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(a),t.appendChild(r)}S.appendChild(t),Js(),window.requestAnimationFrame(()=>{if(!S)return;let n=S.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(S.scrollTop=Math.max(0,n.offsetTop-8)),Do(e)})}function hh(){if(!S||D.mode!=="scroll"||Date.now()<nc)return;let e=S.children,t=e.length;if(t===0)return;let n=S.scrollTop+S.clientHeight/2,r=0,a=t-1,o=0;for(;r<=a;){let s=r+a>>1;e[s].offsetTop<=n?(o=s,r=s+1):a=s-1}o!==P&&(P=o,yn())}function rc(e=0){if(!S)return;let t=S.querySelector(`.he-reader-page[data-index="${P}"]`);if(!t)return;nc=Date.now()+160;let n=e>0?t.offsetTop+e*t.offsetHeight:Math.max(0,t.offsetTop-8);Math.abs(S.scrollTop-n)>4&&(S.scrollTop=n)}function $t(e){be&&(be.classList.toggle("on",e!=="none"),be.classList.toggle("err",e==="error"),e==="loading"?be.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?be.innerHTML=`<div>\u7B2C ${P+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:be.innerHTML="")}function ac(){if(!H||!Y||D.fit!=="original")return;let e=Y.naturalWidth||0;e>0&&H.style.setProperty("--he-nat-w",`${e}px`)}function oc(){if(!H)return;let e=S?.clientHeight||_e?.clientHeight||window.innerHeight;e>0&&H.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function Xs(){return Math.round(window.visualViewport?.width||window.innerWidth||0)}function No(e,t){let n=Nt[t];n&&n.w>0&&n.h>0?e.style.setProperty("--he-ar",String(n.w/n.h)):e.style.removeProperty("--he-ar")}function pn(e,t){let n=Nt[t];if(D.fit!=="width"||!n||n.w<=0||n.h<=0){e.dataset.ar&&(delete e.dataset.ar,e.style.removeProperty("aspect-ratio"));return}e.dataset.ar="1",e.style.aspectRatio=`${n.w} / ${n.h*ce}`;let r=e.querySelector(".he-reader-plate");r&&No(r,t)}function ic(){if(!H||!Y||P<0||P>=q.length)return;let e=q[P];Y.dataset.want=String(P),Y.alt=`${vn} ${P+1}`,H.style.setProperty("--he-nat-w","100%");let t=Y.getAttribute("src")===e&&Y.complete&&Y.naturalWidth>0;t?($t("none"),ac()):($t("loading"),Y.src=e);let n=_e?.querySelector(".he-reader-plate");n&&(No(n,P),t&&Pt(Y,e)),_e&&(_e.scrollTop=0,_e.scrollLeft=0),yn(),fh(P)}function gh(){if(!Y)return;let e=q[P]??"";ht.delete(e),$o(e),Y.removeAttribute("src"),Y.dataset.want="",$t("loading"),Y.dataset.want=String(P),Y.src=e}function fh(e){if(!H)return;let t=K(D.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=q.length)continue;let a=q[r];if(!a||Ht.has(a))continue;let o=new Image;o.decoding="async",o.src=a,Ht.set(a,o)}for(;Ht.size>th;){let n=Ht.keys().next();if(n.done)break;Ht.delete(n.value)}}function yn(){if(!H)return;let e=H.querySelector(".he-reader-count");e&&(e.textContent=`${P+1} / ${q.length}`);let t=H.querySelector(".he-reader-title");t&&(t.textContent=vn);let n=H.querySelector(".he-reader-badge");if(n){let o=D.fit==="page"?"\u6574\u9875":D.fit==="width"?"\u5BBD\u5EA6":D.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB",s=`${D.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${o} \xB7 ${Math.round(ce*100)}%`;if(Ao()){let c=Sr();s+=" \xB7 \u6F2B\u753B "+(c.skip?"\u8DF3\u8FC7":c.label)}n.textContent=s}let r=H.querySelector(".he-reader-nav.prev"),a=H.querySelector(".he-reader-nav.next");r&&(r.disabled=P<=0),a&&(a.disabled=P>=q.length-1)}function bn(e){Rt&&(Rt.textContent=e,Rt.classList.add("on"),window.clearTimeout(Rr),Rr=window.setTimeout(()=>Rt?.classList.remove("on"),1200))}function Io(e,t=!1){if(q.length===0)return!1;let n=K(e,0,q.length-1);return n===P?(t||bn(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(P=n,D.mode==="scroll"?(rc(),yn(),Do(P)):ic(),!0)}function Ke(e){Io(P+e)}function Dr(e){let t=K(Math.round(e*10)/10,Ys,Vs);if(t===ce){e>Vs?bn("\u6700\u5927 4 \u500D"):e<Ys&&bn("\u6700\u5C0F 0.5 \u500D");return}if(ce=t,H?.style.setProperty("--he-zoom",String(ce)),D.mode==="scroll"&&D.fit==="width"&&S)for(let n of S.querySelectorAll(".he-reader-page"))pn(n,Number(n.dataset.index));if(D.mode==="scroll"&&D.fit==="original"&&S)for(let n of S.querySelectorAll(".he-reader-page")){let r=n.querySelector(".he-reader-plate");if(!r)continue;let a=Nt[Number(n.dataset.index)]?.w??0;a>0&&r.style.setProperty("--he-nat-w",`${Math.round(a*ce)}px`)}yn()}async function lc(){let e=H;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{bn("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function sc(){if(H){if(H.dataset.mode=D.mode,H.dataset.fit=D.fit,H.style.setProperty("--he-zoom",String(ce)),D.mode==="scroll"?uh():ic(),oc(),D.mode==="scroll"&&S)for(let e of S.querySelectorAll(".he-reader-page"))pn(e,Number(e.dataset.index));yn()}}async function Ir(){try{let e=await yt();D={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:K(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts};let t=Ao(),n=e.translate.target==="zh-Hant"?"zh-CHT":e.translate.target==="en"?"en":"zh-CHS",r=zs({enabled:e.translate.image===!0,maxEdge:K(Number(e.translate.imageMaxEdge)||1568,512,4096),prefetch:K(Number(e.translate.imagePrefetch)||6,0,20),to:n});if((!t&&e.translate.image===!0||t&&r)&&mh(),e.translate.image===!0){let a=Sr();a.skip&&Po!==a.skip&&(Po=a.skip,bn(a.skip)),a.skip||(Po="")}}catch{}H&&sc()}function mh(){if(!H)return;for(let t of H.querySelectorAll(".he-reader-page")){let n=Number(t.dataset.index),r=t.querySelector(".he-reader-plate img");r&&q[n]&&Pt(r,q[n])}let e=_e?.querySelector(".he-reader-plate img");e&&q[P]&&Pt(e,q[P]),Mr(q,P)}function Oo(){if(Dt&&(window.removeEventListener("keydown",Dt,!0),Dt=null),dt){try{chrome.storage.onChanged.removeListener(dt)}catch{}dt=null}gt?.disconnect(),gt=null,window.clearTimeout(Rr),Rr=0,It&&(window.cancelAnimationFrame(It),It=0),ut&&(window.removeEventListener("resize",ut),ut=null),fn&&(window.visualViewport?.removeEventListener("resize",fn),fn=null),window.clearTimeout(mn),mn=0,Ht.clear(),$e.length=0,ec(),Cr(),H?.remove(),H=null,_e=null,S=null,Y=null,be=null,Rt=null,q=[],Nt=[],P=0,vn="",Ar=0,ct=!1,Ro=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function ph(e,t=0){let n=e.files.filter(o=>o.url),r=n.map(o=>o.url);if(r.length===0)return;if(q=r,Nt=n.map(o=>o.width&&o.height&&o.width>0&&o.height>0?{w:o.width,h:o.height}:void 0),vn=e.title,js(e.language),P=K(t,0,r.length-1),ec(),ah().classList.add("on"),document.documentElement.classList.add("he-reading"),Ar=Xs(),sc(),Ir(),Dt||(Dt=o=>{if(!H)return;let s=o.target;if(!(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),Oo();return}if(D.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),D.mode==="scroll"?S?.scrollBy({top:window.innerHeight*.9}):Ke(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),D.mode==="scroll"?S?.scrollBy({top:-window.innerHeight*.9}):Ke(-1);break;case"Home":o.preventDefault(),Io(0);break;case"End":o.preventDefault(),Io(q.length-1);break;case"+":case"=":o.preventDefault(),Dr(ce+Pr);break;case"-":case"_":o.preventDefault(),Dr(ce-Pr);break;case"f":case"F":o.preventDefault(),lc();break;default:break}}},window.addEventListener("keydown",Dt,!0)),!dt){dt=(o,s)=>{s!=="local"||!o.settings||!H||Ir()};try{chrome.storage.onChanged.addListener(dt)}catch{dt=null}}ut||(ut=()=>{H&&(window.clearTimeout(mn),mn=window.setTimeout(()=>{if(mn=0,!H)return;let o=Xs(),s=Math.abs(o-Ar)>1;if(Ar=o,!s)return;let c=S?.querySelector(`.he-reader-page[data-index="${P}"]`),d=c&&c.offsetHeight>0?K((S.scrollTop-c.offsetTop)/c.offsetHeight,0,1):0;oc(),D.mode==="scroll"&&rc(d)},150))},window.addEventListener("resize",ut),window.visualViewport&&(fn=ut,window.visualViewport.addEventListener("resize",fn)))}function dc(e){gn=e}async function uc(e){if(!Ho){Ho=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(gn?t=await gn():t=await new Promise(r=>{let a=Date.now(),o=window.setInterval(()=>{let s=window.__heGallery;s&&s.files.length>0?(window.clearInterval(o),r(s)):gn?(window.clearInterval(o),r(null),gn().then(r)):Date.now()-a>1500&&(window.clearInterval(o),r(null))},50)})),t&&t.files.length>0){ph(t,Ss(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{Ho=!1}}}function Zs(e){try{document.documentElement.dataset.heReaderLast=e}catch{}try{sessionStorage.setItem("heReaderLast",e)}catch{}}function hc(e){if(!qo||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(cc);if(n){if(To(n)){Zs("pager:"+(n.closest(".simplePagerNav")?"nav":"other"));return}Zs("hit:"+(n.getAttribute("href")??"")),e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),uc(n)}}function bh(){let e=window.__heGallery;return!!e&&e.files.length>0}function gc(){qo=Z.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&uc(t.el)}$r||(document.addEventListener("click",hc,!0),$r=!0,Ir())}function xn(e){qo=e,$r||(document.addEventListener("click",hc,!0),$r=!0,Ir()),!e&&H&&Oo();let t=e&&bh();for(let n of document.querySelectorAll(cc))To(n)||(t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending)}var T,Ks,Ys,Vs,Pr,eh,th,Hr,Qs,ht,Ye,H,_e,S,Y,be,Rt,q,Nt,vn,P,ce,D,Dt,dt,ut,fn,mn,Ar,gt,Rr,Ro,ct,It,nc,Ht,nh,sh,$e,Po,cc,$r,gn,Ho,qo,fc=O(()=>{"use strict";tt();rn();Cs();So();Ws();T="he-reader",Ks="hitomi-enhancer-reader-css",Ys=.5,Vs=4,Pr=.1,eh=380,th=40,Hr=[300,600,1200,2400,5e3],Qs=5e3,ht=new Map,Ye=new Map;H=null,_e=null,S=null,Y=null,be=null,Rt=null,q=[],Nt=[],vn="",P=0,ce=1,D={...Z.reader},Dt=null,dt=null,ut=null,fn=null,mn=0,Ar=0,gt=null,Rr=0,Ro=0,ct=!1,It=0,nc=0,Ht=new Map,nh=`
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
`;sh=120,$e=[];Po="";cc=Ls,$r=!1,gn=null;Ho=!1;qo=!1});function mc(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!vh.test(t.hostname)}catch{return!1}}function Or(e){return e.id&&xh.has(e.id)?!0:!!e.closest(`#hitomi-enhancer-sidebar, #hitomi-enhancer-worker, #${Me}`)}function wh(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?yh.test(r)?!0:mc(r):!1}if(t==="IFRAME"){let r=e;if(Or(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let a=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(a&&mc(a))return!0;let o=r.getBoundingClientRect();return!a&&(o.width<=1||o.height<=1)||!a&&o.width===0&&o.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(zo.test(n)||zo.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function kh(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||Or(t))return;let r=t.parentElement;t.remove(),t=r}}function pc(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{Or(r)||wh(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(Or(r))return;let a=typeof r.className=="string"?r.className:"";a&&zo.test(a)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let a=r.parentElement;r.remove(),n+=1,a&&kh(a)}return{removed:n}}function jo(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var vh,yh,zo,xh,bc=O(()=>{"use strict";Yt();vh=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,yh=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,zo=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,xh=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar",Me])});var Uh={};function Tc(){!ne||Bo||(Bo=!0,queueMicrotask(()=>{Bo=!1,Qe()&&window.parent.postMessage({channel:ie,type:"hitomi-enhancer:preview-context",context:{gallery:z,stats:Tn,pageTags:Bt}},location.origin)}))}function Xo(e){te?.contentWindow?.postMessage({channel:ie,type:e},location.origin)}function Eh(e,t=!1){(e!==te||t)&&(te=e,ft=null,Ec++,ee()),e&&t&&Xo("hitomi-enhancer:preview-query")}function Sc(){y.enabled&&(Bt=Bt.map(e=>({...e,label:or(e.slug,e.kind,y.translate)})),(ne||(Ee()?y.ui.sidebarOpen:se))&&ee())}function jr(){let e=y.enabled?y.ui.theme:{...y.ui.theme,mode:"light"};Fo?Fo.update(e):Fo=Zi(e,n=>{let r=Wo!==n,a=document.documentElement,o=r&&vc&&y.enabled&&!!document.getElementById(qr)&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches;r&&(window.clearTimeout(Ko),a.classList.toggle("he-theme-transition",o),o&&a.offsetWidth),Wo=n,a.classList.toggle("he-dark",n),o&&(Ko=window.setTimeout(()=>a.classList.remove("he-theme-transition"),220)),vc=!0,ae&&(ae.dataset.heTheme=n?"dark":"light"),r&&ee()})}function Gr(e=1500){return z&&z.fileCount>0?Promise.resolve(z):(window.postMessage({channel:ie,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(z),e);Lc.push(r=>{window.clearTimeout(n),t(r)})}))}function Yo(){if(document.getElementById(qr))return;let e=document.createElement("style");e.id=qr,e.textContent=`
#${kn}{position:fixed;z-index:1000;display:none;background:#fff}
#${kn}.he-embedded{display:block;top:0;right:0;width:${zr}px;height:100vh}
#${kn}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${zr}px}
@media (max-width:${kc-1}px){body.he-sidebar-on{padding-right:0}}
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
/* \u641C\u7D22\u6309\u94AE\uFF1A\u6587\u5B57\u300C\u641C\u7D22\u300D\u6362\u6210\u653E\u5927\u955C\u56FE\u6807\uFF08\u7528\u6237\u63D0\u4F9B\u7684 SVG\uFF09\uFF0C\u505A\u6210\u65B9\u5F62\u56FE\u6807\u6309\u94AE\u3002
   \u539F\u6765\u5B83\u9760 11px \u5B57\u53F7\u7684\u300C\u641C\u7D22\u300D\u4E8C\u5B57\u6491\u51FA 30px\uFF1B\u6362\u6210\u56FE\u6807\u540E\u5BBD\u5EA6\u7531 SVG \u51B3\u5B9A\uFF0C
   \u8FD9\u91CC\u9489\u6210 28\xD728 \u7684\u6B63\u65B9\u5F62\uFF0C\u4E0E\u8F93\u5165\u6846\u3001\u2630 \u4E09\u8005\u540C\u9AD8\uFF08\u7528\u6237\u8981\u6C42\u9AD8\u5EA6\u4E00\u81F4\uFF09\u3002
   \u6CE8\u610F\u5B83\u672C\u6765\u662F .header-table\uFF08display:table\uFF09\u7684 table-cell\uFF0C\u5BBD\u5EA6\u7531\u5185\u5BB9\u7B97\u51FA\u3001flex \u538B\u4E0D\u4E0B\u53BB\uFF0C
   \u5FC5\u987B\u6539\u6210 display:block \u624D\u4F1A\u6309\u56FA\u5B9A\u5C3A\u5BF8\u6536\u7F29\u3002 */
/* \u6309\u94AE\u4E5F\u53BB\u6389\u81EA\u8EAB\u80CC\u666F\u4E0E\u8FB9\u6846\uFF0C\u4F5C\u4E3A\u80F6\u56CA\u53F3\u7AEF\u7684\u56FE\u6807\u533A\u3002 */
html.he-compact-nav .navbar .header-table #search-button{flex:0 0 auto;display:flex;align-items:center;justify-content:center;align-self:stretch;margin:0;height:auto;width:32px;min-width:32px;padding:0;box-sizing:border-box;border:0 !important;background:transparent !important;border-radius:0;letter-spacing:0;border-left:1px solid rgba(255,255,255,.16) !important}
/* \u641C\u7D22\u56FE\u6807\u989C\u8272\u4E0E \u2630 \u7684\u4E09\u6761\u7EBF\u7EDF\u4E00\u4E3A\u767D\u8272\uFF1B\u6309\u94AE\u80CC\u666F\u7EE7\u7EED\u7EE7\u627F\u540C\u4E00\u4E2A\u6DF1\u8272\u641C\u7D22\u80F6\u56CA\u3002 */
html.he-compact-nav .navbar .header-table #search-button .he-search-icon{display:block;width:15px;height:15px;fill:currentColor;color:#fff;pointer-events:none}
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
${cl}
${ul}
`,document.head.appendChild(e)}function Lh(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function Sh(){for(let e of document.querySelectorAll(`#${kn}`))if(e!==ae)return e;return null}function Qo(){if(ne||ae?.isConnected&&Ve)return;if(Sh()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}ae=document.createElement("aside"),ae.id=kn,ae.dataset.heTheme=Wo?"dark":"light",document.body.appendChild(ae);let t=ae.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(ll),t.adoptedStyleSheets=[n],Lh(t),Ve=document.createElement("div"),Ve.style.height="100%",t.appendChild(Ve)}function Oe(){if(!ae)return;let e=Ee(),t=e?y.ui.sidebarOpen:se;ae.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!Th())}function Ch(){let e=[];for(let t of document.querySelectorAll(".navbar nav > ul > li")){let n=t.querySelector(":scope > a");if(!n)continue;let r=(n.textContent??"").trim();r&&e.push({label:r,href:n.getAttribute("href")??""})}return e}function _n(){let e=document.documentElement,t=window.innerWidth<jt,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-nav-merged",t&&y.ui.navMerge),Zo=t&&y.ui.navMerge?Ch():[],e.classList.toggle("he-fluid",window.innerWidth>=jt),n}function ee(){if(ne){Tc();return}if(!Ve)return;let e=Ee();if(!(e?y.ui.sidebarOpen:se)){ga(null,Ve);return}ga(i(al,{settings:y,stats:te?ft?.stats??{total:0,visible:0,types:{},languages:{}}:Tn,gallery:te?ft?.gallery??null:z,pageTags:te?ft?.pageTags??[]:Bt,isDetail:!!te||Fr(),pageContextRevision:Ec,siteNav:Zo,labelTag:n=>or(n,"tag",y.translate),tagPath:n=>ir(n,y.translate),kindOf:n=>Dl(n,y.translate),progress:L,mode:e?"embedded":"drawer",position:_c,onPatch:n=>{y=n(y),jr(),nt(y),Oe(),Sn(),ee()},onReplace:n=>{y=n,jr(),nt(y),Oe(),Sn(),ee()},onDownload:()=>{te?Xo("hitomi-enhancer:preview-download"):ai()},onCancel:Wr,downloadWorkerId:Ur,onClose:()=>{e?(y={...y,ui:{...y.ui,sidebarOpen:!1}},nt(y)):se=!1,Oe(),ee()}}),Ve)}function Br(e){if(Qo(),Ee())y={...y,ui:{...y.ui,sidebarOpen:!y.ui.sidebarOpen}},nt(y);else{let t=e.getBoundingClientRect();_c={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-zr),window.innerWidth-zr-8))},se=!se}Oe(),ee(),te?Xo("hitomi-enhancer:preview-query"):!z&&Fr()&&Gr().then(()=>ee())}function Cc(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Fr(){return/-\d+\.html$/.test(location.pathname)}function Ah(){let e=document.querySelector(".navbar .header-table #search-button");if(!e)return;let t=window.innerWidth<jt,n=!!e.querySelector(".he-search-icon");t&&!n?(e.dataset.heOrigText=(e.textContent??"").trim(),e.innerHTML=Mh):!t&&n&&(e.textContent=e.dataset.heOrigText||"Search",delete e.dataset.heOrigText)}function qt(){if(ne)return;let e=window.innerWidth<jt,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(Ah(),e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(zt);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let a=document.createElement("li");a.id=zt,a.dataset.heMine="1";let o=document.createElement("a");if(o.textContent=Cc()?"\u589E\u5F3A":"enhance",o.setAttribute("role","button"),o.tabIndex=0,o.style.cursor="pointer",o.addEventListener("click",s=>{s.preventDefault(),Br(o)}),a.appendChild(o),e){Ph(n);return}ei(),t.appendChild(a),a.style.cssText="display:inline-block;",o.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;"}function ei(){Ne&&En&&(Ne.removeEventListener("click",En,!0),Ne.style.cursor="",delete Ne.dataset.hePanel),Ne=null,En=null}function Ph(e){Ne!==e&&(ei(),Ne=e,En=t=>{t.preventDefault(),t.stopPropagation(),Br(e)},e.dataset.hePanel="1",e.style.cursor="pointer",e.addEventListener("click",En,!0))}function Mc(){if(ne||document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html")+"#"+Ur,e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Hh(){return Cc()?"\u4E0B\u8F7D":"Download"}function Ac(e,t){e.textContent!==t&&(e.textContent=t)}function Vo(e){let t=document.querySelector("#dl-button");t&&Ac(t.querySelector("h1")??t,e)}function ti(){return L?`${L.active?1:0}|${L.cancelled?1:0}|${L.total}|${L.done}|${L.failed}|${L.phase??""}`:""}function Rh(e){window.clearTimeout(yc),Ln=!0,Vo(e),yc=window.setTimeout(()=>{Ln=!1,Ot=ti(),ni(),ri()},3e3)}function ni(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=ti();if(L?.active){Ot=t,Vo("\u53D6\u6D88\u4E0B\u8F7D");return}if(!Ln){if(L&&L.total>0&&t!==Ot){Ot=t,Rh(L.cancelled?"\u5DF2\u53D6\u6D88":L.archiveSaveFailed?"ZIP \u672A\u4FDD\u5B58":L.failed>0?`\u5931\u8D25 ${L.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Ot=t,Vo(Hh())}}function Dh(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(o=>o.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let a=e.querySelector(":scope > .he-dlt");return a||(a=document.createElement("span"),a.className="he-dlt",e.appendChild(a)),{wrap:n,fill:r,text:a}}function Pc(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let a=document.createElement("div");a.className="ui-progressbar-overlay",t.appendChild(a)}}else r&&r.remove()}function Ih(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Wr(){L?.active&&chrome.runtime.sendMessage({type:`${ie}:cancel-download`}).catch(()=>{})}function Hc(){return!!L?.active||Ln}function Rc(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function xc(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),Wr()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function $h(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Nh(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{L?.active&&(t.target?.closest?.(".he-dl-cancel")||$h(t)&&(t.preventDefault(),Wr()))},!0))}function ri(){let e=document.querySelector("#progressbar");if(!e)return;Nh();let t=!!L?.active;if(Rc(Hc()),!(!!L&&(t||Ln))){e.style.display!=="none"&&(e.style.display="none"),xc(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=Dh(e);if(!r||!L)return;let a=L.total?Math.round(L.done/L.total*100):0,o=Ih(L),s=o||!L.active&&!L.cancelled?"100%":`${a}%`,c=`${L.done}/${L.total}`,d=L.active?L.phase==="awaiting-save"?"\u7B49\u5F85\u6D4F\u89C8\u5668\u4FDD\u5B58 ZIP\u2026":L.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:L.cancelled?"\u5DF2\u53D6\u6D88":L.archiveSaveFailed?"ZIP \u672A\u4FDD\u5B58":L.failed>0?`\u5931\u8D25 ${L.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==s&&(r.fill.style.width=s),Pc(r.wrap,r.fill,o),xc(e,t),Ac(r.text,d),L.lastError?e.title!==L.lastError&&(e.title=L.lastError):e.title&&e.removeAttribute("title")}function Oh(e){if(!(!y.enabled||!document.querySelector("#dl-button")?.dataset.heHooked)){if(e.preventDefault(),e.stopImmediatePropagation(),L?.active){Wr();return}ai()}}function Jo(){let e=document.querySelector("#dl-button");if(!(!e||!y.enabled)){if(e.dataset.heHooked!=="1"){e.dataset.heHooked="1";let t=e.getAttribute("href");t&&(e.dataset.heHref=t),e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",Oh,!0)}ni(),Rc(Hc())}}function Dc(){if(!y.adblock.enabled){jo(!1,0);return}try{let t=pc(document);jo(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function qh(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&Pc(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Ic(){Ma(!1);let e=document.documentElement;try{ts(),document.getElementById(qr)?.remove()}catch{}document.getElementById(zt)?.remove(),ae?.remove(),ae=null,Ve=null,document.getElementById("hitomi-enhancer-worker")?.remove();try{xn(!1)}catch{}try{Eo(!1)}catch{}try{ls()}catch{}try{ns(document)}catch{}try{Nl(document)}catch{}try{qh()}catch{}let t=document.querySelector("#dl-button");t&&(t.dataset.heHref&&(t.setAttribute("href",t.dataset.heHref),delete t.dataset.heHref),delete t.dataset.heHooked,t.style.cursor="",t.style.userSelect=""),document.querySelectorAll(".gallery-content > div").forEach(n=>{n.style.display&&(n.style.display=""),n.classList.remove("he-filtered")}),ei(),window.clearTimeout(Ko),e.classList.remove("he-reading","he-compact-nav","he-fluid","he-nav-merged","he-dark","he-theme-transition"),document.body.classList.remove("he-sidebar-on","he-sticky"),Bt=[],Zo=[],se=!1,["heOff","heDup","heLayoutWarn","hePicking","heTr","heTrLog","heMt","heReaderHooked","heReaderPending","heSeamlessAdded","heSeamlessImg","heError"].forEach(n=>delete e.dataset[n]),e.dataset.heOff="1"}function Sn(){try{if(!y.enabled){wn&&(wn=!1,Ic());return}wn||(wn=!0,delete document.documentElement.dataset.heOff,dr(),Yo(),to(),Mc(),Qo(),_n(),qt(),Jo(),Oe()),dr(),Yo(),Ma(y.enhance.openGalleryInNewTab,Ur,Eh),_n()&&qt(),Dc();let e=Qa(document,y);Tn=e.stats,Uo=e.allHidden,Kl(n=>{Tn=n.stats,Uo=n.allHidden,(ne||(Ee()?y.ui.sidebarOpen:se))&&ee(),wc()}),cr(document,y.highlight);let t=Object.values(y.filter.pagesByType??{}).some(n=>n&&(n.min>0||n.max>0));us(document,y.enhance,y.filter.minPages>0||y.filter.maxPages>0||t),Bt=es(document).map(n=>({...n,label:or(n.slug,n.kind,y.translate)})),Eo(!ne&&y.enhance.seamless,y.enhance.seamlessPages),xn(y.enhance.readerOverlay),za(document,y.translate).then(()=>{Sc()}),rs(),(ne||(Ee()?y.ui.sidebarOpen:se))&&ee(),wc()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function zh(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function wc(){if(ne||!y.filter.enabled||!y.filter.autoNext||!Uo||!zh())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}function jh(e){let t=/-(\d+)\.html$/i.exec(location.pathname)?.[1],n=Number(t)===e.galleryid?document.querySelector("#gallery-brand"):null,r=n?.querySelector(":scope > a")??n;if(r){let a=r.cloneNode(!0);a.querySelectorAll(".he-detail-pages, .he-pages, .he-tr-title, .he-tr-row, [hidden], script, style").forEach(s=>s.remove());let o=a.textContent?.trim();if(o)return o}return e.originalTitle?.trim()||e.title}function Bh(e){let t=/-(\d+)\.html$/i.exec(location.pathname)?.[1],n=Number(t)===e.galleryid?document.querySelector(".gallery-info"):null,r=x=>Array.from(n?.querySelectorAll(x)??[],_=>_.textContent?.trim()??"").filter(Boolean),a=Number(t)===e.galleryid?Array.from(document.querySelectorAll('#artists a[href*="/artist/"]'),x=>x.textContent?.trim()??"").filter(Boolean):[],o=a.length?a:r('a[href*="/artist/"]'),s=r('a[href*="/group/"], a[href*="/circle/"]'),c=x=>[...new Set(x.map(_=>_.trim()).filter(Boolean))],d=c(o),u=c(e.artists??[]),f=d[0]??u[0];if(f)return{name:f,multiple:Math.max(d.length,u.length)>1};let b=c(s),h=c(e.groups??[]),m=b.length?b:h;return m.sort((x,_)=>x.localeCompare(_,"zh-Hans",{numeric:!0})),{name:m[0]??"",multiple:Math.max(b.length,h.length)>1}}async function ai(){if(z||(z=await Gr(2e3)),!z)return;let e=y.download.format==="avif"&&z.filesAvif.some(r=>r.url),t=(e?z.filesAvif:z.files).filter(r=>r.url);if(t.length===0)return;let n=Bh(z);await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",workerId:Ur,title:jh(z),author:n.name,multipleAuthors:n.multiple,language:z.language,pageCount:z.fileCount,files:t,concurrency:y.download.concurrency,archive:y.download.archive,volumeMB:y.download.volumeMB,galleryid:z.galleryid,format:e?"avif":"webp"}).catch(()=>{})}function Fh(e){let t=o=>{let s=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(o);if(!s)return null;try{return decodeURIComponent(s[2])}catch{return s[2]}},n=e?t(e):null;if(n)return ir(n,y.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),a=r?t(r.getAttribute("href")??""):null;return a?ir(a,y.translate):null}async function Gh(){y=await yt(),jr();let e=Go,t=await chrome.storage.local.get("downloadProgress");e===Go&&(L=t.downloadProgress??null),Ot=ti(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(f=>{_h=f?.windowId??null}).catch(()=>{});let n=y.enabled;xn(n&&y.enhance.readerOverlay),n?(dr(),Yo(),to(),Mc(),Qo(),_n(),qt(),Jo(),ri(),Oe(),ee()):(wn=!1,Ic()),Sn();let r=0,a=-1,o=!1;new MutationObserver(f=>{if(y.enabled){for(let b of f){let h=b.target instanceof Element?b.target:b.target.parentElement;if(b.type==="attributes"&&h?.matches("a")&&h.closest("#artists, .gallery-info"))o=!0;else if(b.type==="childList"){let m=!!h?.closest("#artists, .gallery-info");[...b.addedNodes,...b.removedNodes].some(_=>_ instanceof Element&&(m?_.matches("a[href]")||!!_.querySelector("a[href]"):_.matches("#artists, .gallery-info")||!!_.querySelector("#artists a[href], .gallery-info a[href]")))&&(o=!0)}}r||(r=window.setTimeout(()=>{if(r=0,!y.enabled)return;qt(),Jo(),Dc();let h=document.querySelector(".gallery-content")?.children.length??-1,m=h!==a,x=o;o=!1,!(!m&&!x)&&(m&&(a=h,po()),Sn())},250))}}).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["href"]});let c=0,d=Ee(),u=window.innerWidth<jt;window.addEventListener("resize",()=>{window.clearTimeout(c),c=window.setTimeout(()=>{if(!y.enabled)return;let f=Ee(),b=window.innerWidth<jt;f!==d&&(d=f,se=!1),(b!==u||f!==u)&&(u=b,_n(),qt()),_n(),Oe(),ee()},200)}),document.addEventListener("click",f=>{if(Ee()||!se)return;let b=f.composedPath();if(ae&&b.includes(ae))return;let h=document.getElementById(zt);h&&b.includes(h)||Ne&&b.includes(Ne)||(se=!1,Oe(),ee())},!0)}var ne,kn,zt,qr,kc,zr,jt,y,z,L,Go,Tn,Uo,ae,Ve,se,_c,_h,Bt,te,ft,Ec,Bo,Zo,Lc,Ee,Th,Fo,Wo,vc,Ko,Mh,Ne,En,Ur,yc,Ln,Ot,wn,$c=O(()=>{"use strict";Jt();ol();il();sl();dl();ml();Yt();tn();ao();hs();ja();Ts();fc();So();bc();rn();tt();an();ne=Qe(),kn="hitomi-enhancer-sidebar",zt="hitomi-enh-btn",qr="hitomi-enhancer-page-css",kc=1460,zr=360,jt=960,y=structuredClone(Z),z=null,L=null,Go=0,Tn={total:0,visible:0,types:{},languages:{}},Uo=!1,ae=null,Ve=null,se=!1,_c={top:0,left:0},_h=null,Bt=[],te=null,ft=null,Ec=0,Bo=!1;Zo=[],Lc=[];$l(Sc);Ee=()=>window.innerWidth>=kc,Th=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages"),Fo=null,Wo=!1,vc=!1,Ko=0;window.addEventListener("message",e=>{let t=e.data;if(ne&&e.source===window.parent&&e.origin===location.origin&&t?.channel===ie&&Qe()){t.type==="hitomi-enhancer:preview-query"&&Tc(),t.type==="hitomi-enhancer:preview-download"&&ai();return}if(!ne&&te&&e.source===te.contentWindow&&e.origin===location.origin&&t?.channel===ie&&t.type==="hitomi-enhancer:preview-context"){let n=t.context;if(!n||!n.stats||!Array.isArray(n.pageTags))return;try{let r=/-(\d+)\.html$/i.exec(te.contentWindow?.location.pathname??"")?.[1];if(n.gallery&&Number(r)!==n.gallery.galleryid)return}catch{return}ft=n,ee();return}if(e.source===window){if(t?.channel===ie&&t?.type==="hitomi-enhancer:searchids"){ws(Array.isArray(t.ids)?t.ids:[]);return}t?.channel!==ie||t?.type!=="hitomi-enhancer:gallery"||(z=t,window.__heGallery=z,Lc.splice(0).forEach(n=>n(z)),ds(document,z),xn(y.enhance.readerOverlay),y.enabled&&As(z,Math.min(12,y.reader.preload+3)),ee())}});Mh='<svg class="he-search-icon" viewBox="0 0 1029 1024" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M942.616856 1024c-21.994245 0-43.986785-8.393708-60.775908-25.182831L623.876019 740.939247c-33.578245-33.494649-33.578245-87.97357 0-121.551815 33.579951-33.579951 87.97357-33.579951 121.553521 0l257.961518 257.877922c33.578245 33.492943 33.578245 87.97357 0 121.551815C986.603641 1015.606292 964.609396 1024 942.616856 1024z" fill="currentColor"></path><path d="M429.797105 859.971244c-236.975541 0-429.797105-192.819858-429.797105-429.83805 0-236.975541 192.819858-429.75616 429.797105-429.75616S859.594209 193.157654 859.594209 430.133194C859.594209 667.151386 666.772645 859.971244 429.797105 859.971244zM429.797105 172.296218c-142.203408 0-257.877922 115.676219-257.877922 257.836977 0 142.159051 115.676219 257.920573 257.877922 257.920573s257.877922-115.761521 257.877922-257.920573C687.675026 287.972437 571.998807 172.296218 429.797105 172.296218z" fill="currentColor"></path></svg>';Ne=null,En=null;Ur=ne??Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");yc=0,Ln=!1,Ot="";wn=!0;chrome.runtime.onMessage.addListener((e,t,n)=>{if(ne)return!1;if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(!te&&Fr()&&!z&&(z=await Gr(2e3)),n({gallery:te?ft?.gallery??null:z,stats:te?ft?.stats??{total:0,visible:0,types:{},languages:{}}:Tn,isDetail:!!te||Fr()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),a=Fh(r);return a&&window.open(a,"_blank","noopener"),n({ok:!!a,url:a}),!1}return!1});chrome.storage.onChanged.addListener((e,t)=>{if(t==="local"&&(e.settings&&(y=nn(e.settings.newValue),jr(),Sn(),Oe()),e.downloadProgress&&(Go++,L=e.downloadProgress.newValue??null,ni(),ri(),ee()),!ne&&e["ui:openPanelAt"])){let n=document.getElementById(zt);if(n)Br(n);else if(y.enabled){qt();let r=document.getElementById(zt);r&&Br(r)}}});dc(()=>Gr(1500));gc();cs(()=>{try{cr(document,y.highlight),za(document,y.translate).then(()=>{(ne||(Ee()?y.ui.sidebarOpen:se))&&ee()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});Gh()});Yt();Ei()&&Promise.resolve().then(()=>($c(),Uh));})();
