"use strict";(()=>{var ft,T,er,aa,ce,Xn,tr,nr,zt,it,Ge,rr,Gt,qt,Ot,ia,ct={},dt=[],sa=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ht=Array.isArray;function V(e,t){for(var n in t)e[n]=t[n];return e}function Ft(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function la(e,t,n){var r,o,a,l={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:l[a]=t[a];if(arguments.length>2&&(l.children=arguments.length>3?ft.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)l[a]===void 0&&(l[a]=e.defaultProps[a]);return st(e,l,r,o,null)}function st(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++er,__i:-1,__u:0};return o==null&&T.vnode!=null&&T.vnode(a),a}function Z(e){return e.children}function lt(e,t){this.props=e,this.context=t}function _e(e,t){if(t==null)return e.__?_e(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?_e(e):null}function ca(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=V({},t);a.__v=t.__v+1,T.vnode&&T.vnode(a),Bt(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??_e(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,lr(r,a,o),t.__e=t.__=null,a.__e!=n&&or(a)}}function or(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),or(e)}function Vn(e){(!e.__d&&(e.__d=!0)&&ce.push(e)&&!ut.__r++||Xn!=T.debounceRendering)&&((Xn=T.debounceRendering)||tr)(ut)}function ut(){try{for(var e,t=1;ce.length;)ce.length>t&&ce.sort(nr),e=ce.shift(),t=ce.length,ca(e)}finally{ce.length=ut.__r=0}}function ar(e,t,n,r,o,a,l,c,f,d,h){var b,u,p,k,z,A,P=r&&r.__k||dt,E=t.length;for(f=da(n,t,P,f,E),b=0;b<E;b++)(p=n.__k[b])!=null&&(u=p.__i!=-1&&P[p.__i]||ct,p.__i=b,A=Bt(e,p,u,o,a,l,c,f,d,h),k=p.__e,p.ref&&u.ref!=p.ref&&(u.ref&&jt(u.ref,null,p),h.push(p.ref,p.__c||k,p)),z==null&&k!=null&&(z=k),4&p.__u?(f=ir(p,f,e),u.__e&&(u.__e=null)):typeof p.type=="function"&&A!==void 0?f=A:k&&(f=k.nextSibling),p.__u&=-7);return n.__e=z,f}function da(e,t,n,r,o){var a,l,c,f,d,h=n.length,b=h,u=0;for(e.__k=new Array(o),a=0;a<o;a++)(l=t[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[a]=st(null,l,null,null,null):ht(l)?l=e.__k[a]=st(Z,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[a]=st(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[a]=l,f=a+u,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=ua(l,n,f,b))!=-1&&(b--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>h?u--:o<h&&u++),typeof l.type!="function"&&(l.__u|=4)):d!=f&&(d==f-1?u--:d==f+1?u++:(d>f?u--:u++,l.__u|=4))):e.__k[a]=null;if(b)for(a=0;a<h;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=_e(c)),dr(c,c));return r}function ir(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=ir(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=_e(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ua(e,t,n,r){var o,a,l,c=e.key,f=e.type,d=t[n],h=d!=null&&(2&d.__u)==0;if(d===null&&c==null||h&&c==d.key&&f==d.type)return n;if(r>(h?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[l=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&f==d.type)return l}return-1}function Zn(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||sa.test(t)?n:n+"px"}function at(e,t,n,r,o){var a,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Zn(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Zn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(rr,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[Ge]=r[Ge]:(n[Ge]=Gt,e.addEventListener(t,a?Ot:qt,a)):e.removeEventListener(t,a?Ot:qt,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Qn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[it]==null)t[it]=Gt++;else if(t[it]<n[Ge])return;return n(T.event?T.event(t):t)}}}function Bt(e,t,n,r,o,a,l,c,f,d){var h,b,u,p,k,z,A,P,E,F,oe,W,ae,ze,ve,ie,j=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),a=[c=t.__e=n.__e]),(h=T.__b)&&h(t);e:if(typeof j=="function"){b=l.length;try{if(E=t.props,F=j.prototype&&j.prototype.render,oe=(h=j.contextType)&&r[h.__c],W=h?oe?oe.props.value:h.__:r,n.__c?P=(u=t.__c=n.__c).__=u.__E:(F?t.__c=u=new j(E,W):(t.__c=u=new lt(E,W),u.constructor=j,u.render=ha),oe&&oe.sub(u),u.state||(u.state={}),u.__n=r,p=u.__d=!0,u.__h=[],u._sb=[]),F&&u.__s==null&&(u.__s=u.state),F&&j.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=V({},u.__s)),V(u.__s,j.getDerivedStateFromProps(E,u.__s))),k=u.props,z=u.state,u.__v=t,p)F&&j.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),F&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(F&&j.getDerivedStateFromProps==null&&E!==k&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(E,W),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(E,u.__s,W)===!1){t.__v!=n.__v&&(u.props=E,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Y){Y&&(Y.__=t)}),dt.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&l.push(u),c=_e(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(E,u.__s,W),F&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(k,z,A)})}if(u.context=W,u.props=E,u.__P=e,u.__e=!1,ae=T.__r,ze=0,F)u.state=u.__s,u.__d=!1,ae&&ae(t),h=u.render(u.props,u.state,u.context),dt.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,ae&&ae(t),h=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++ze<25);u.state=u.__s,u.getChildContext!=null&&(r=V(V({},r),u.getChildContext())),F&&!p&&u.getSnapshotBeforeUpdate!=null&&(A=u.getSnapshotBeforeUpdate(k,z)),ve=h!=null&&h.type===Z&&h.key==null?cr(h.props.children):h,c=ar(e,ht(ve)?ve:[ve],t,n,r,o,a,l,c,f,d),u.base=t.__e,t.__u&=-161,u.__h.length&&l.push(u),P&&(u.__E=u.__=null)}catch(Y){if(l.length=b,t.__v=null,f||a!=null){if(Y.then){for(t.__u|=f?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(ie=a.length;ie--;)Ft(a[ie])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Y.then||sr(t),T.__e(Y,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=fa(n.__e,t,n,r,o,a,l,f,d);return(h=T.diffed)&&h(t),128&t.__u?void 0:c}function sr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(sr))}function lr(e,t,n){for(var r=0;r<n.length;r++)jt(n[r],n[++r],n[++r]);T.__c&&T.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){T.__e(a,o.__v)}})}function cr(e){return typeof e!="object"||e==null||e.__b>0?e:ht(e)?e.map(cr):e.constructor!==void 0?null:V({},e)}function fa(e,t,n,r,o,a,l,c,f){var d,h,b,u,p,k,z,A=n.props||ct,P=t.props,E=t.type;if(E=="svg"?o="http://www.w3.org/2000/svg":E=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((p=a[d])&&"setAttribute"in p==!!E&&(E?p.localName==E:p.nodeType==3)){e=p,a[d]=null;break}}if(e==null){if(E==null)return document.createTextNode(P);e=document.createElementNS(o,E,P.is&&P),c&&(T.__m&&T.__m(t,a),c=!1),a=null}if(E==null)A===P||c&&e.data==P||(e.data=P);else{if(a=E=="textarea"&&P.defaultValue!=null?null:a&&ft.call(e.childNodes),!c&&a!=null)for(A={},d=0;d<e.attributes.length;d++)A[(p=e.attributes[d]).name]=p.value;for(d in A)p=A[d],d=="dangerouslySetInnerHTML"?b=p:d=="children"||d in P||d=="value"&&"defaultValue"in P||d=="checked"&&"defaultChecked"in P||at(e,d,null,p,o);for(d in P)p=P[d],d=="children"?u=p:d=="dangerouslySetInnerHTML"?h=p:d=="value"?k=p:d=="checked"?z=p:c&&typeof p!="function"||A[d]===p||at(e,d,p,A[d],o);if(h)c||b&&(h.__html==b.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(b&&(e.innerHTML=""),ar(t.type=="template"?e.content:e,ht(u)?u:[u],t,n,r,E=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,l,a?a[0]:n.__k&&_e(n,0),c,f),a!=null)for(d=a.length;d--;)Ft(a[d]);c&&E!="textarea"||(d="value",E=="progress"&&k==null?e.removeAttribute("value"):k!=null&&(k!==e[d]||E=="progress"&&!k||E=="option"&&k!=A[d])&&at(e,d,k,A[d],o),d="checked",z!=null&&z!=e[d]&&at(e,d,z,A[d],o))}return e}function jt(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){T.__e(o,n)}}function dr(e,t,n){var r,o;if(T.unmount&&T.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||jt(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){T.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&dr(r[o],t,n||typeof e.type!="function");n||Ft(e.__e),e.__c=e.__=e.__e=void 0}function ha(e,t,n){return this.constructor(e,n)}function Ut(e,t,n){var r,o,a,l;t==document&&(t=document.documentElement),T.__&&T.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],l=[],Bt(t,e=(!r&&n||t).__k=la(Z,null,[e]),o||ct,ct,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?ft.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,l),lr(a,e,l),e.props.children=null}ft=dt.slice,T={__e:function(e,t,n,r){for(var o,a,l;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),l=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),l=o.__d),l)return o.__E=o}catch(c){e=c}throw e}},er=0,aa=function(e){return e!=null&&e.constructor===void 0},lt.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=V({},this.state),typeof e=="function"&&(e=e(V({},n),this.props)),e&&V(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Vn(this))},lt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Vn(this))},lt.prototype.render=Z,ce=[],tr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,nr=function(e,t){return e.__v.__b-t.__v.__b},ut.__r=0,zt=Math.random().toString(8),it="__d"+zt,Ge="__a"+zt,rr=/(PointerCapture)$|Capture$/i,Gt=0,qt=Qn(!1),Ot=Qn(!0),ia=0;var Fe,M,Wt,ur,pt=0,yr=[],$=T,fr=$.__b,hr=$.__r,gr=$.diffed,pr=$.__c,mr=$.unmount,br=$.__;function Yt(e,t){$.__h&&$.__h(M,e,pt||t),pt=0;var n=M.__H||(M.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function I(e){return pt=1,ga(xr,e)}function ga(e,t,n){var r=Yt(Fe++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):xr(void 0,t),function(c){var f=r.__N?r.__N[0]:r.__[0],d=r.t(f,c);f!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=M,!M.__f)){var o=function(c,f,d){if(!r.__c.__H)return!0;var h=!1,b=r.__c.props!==c;if(r.__c.__H.__.some(function(p){if(p.__N){h=!0;var k=p.__[0];p.__=p.__N,p.__N=void 0,k!==p.__[0]&&(b=!0)}}),a){var u=a.call(this,c,f,d);return h?u||b:u}return!h||b};M.__f=!0;var a=M.shouldComponentUpdate,l=M.componentWillUpdate;M.componentWillUpdate=function(c,f,d){if(this.__e){var h=a;a=void 0,o(c,f,d),a=h}l&&l.call(this,c,f,d)},M.shouldComponentUpdate=o}return r.__N||r.__}function Be(e,t){var n=Yt(Fe++,3);!$.__s&&_r(n.__H,t)&&(n.__=e,n.u=t,M.__H.__h.push(n))}function je(e){return pt=5,pa(function(){return{current:e}},[])}function pa(e,t){var n=Yt(Fe++,7);return _r(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function ma(){for(var e;e=yr.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(gt),t.__h.some(Kt),t.__h=[]}catch(n){t.__h=[],$.__e(n,e.__v)}}}$.__b=function(e){M=null,fr&&fr(e)},$.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),br&&br(e,t)},$.__r=function(e){hr&&hr(e),Fe=0;var t=(M=e.__c).__H;t&&(Wt===M?(t.__h=[],M.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(gt),t.__h.some(Kt),t.__h=[],Fe=0)),Wt=M},$.diffed=function(e){gr&&gr(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(yr.push(t)!==1&&ur===$.requestAnimationFrame||((ur=$.requestAnimationFrame)||ba)(ma)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Wt=M=null},$.__c=function(e,t){t.some(function(n){try{n.__h.some(gt),n.__h=n.__h.filter(function(r){return!r.__||Kt(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],$.__e(r,n.__v)}}),pr&&pr(e,t)},$.unmount=function(e){mr&&mr(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{gt(r)}catch(o){t=o}}),n.__H=void 0,t&&$.__e(t,n.__v))};var vr=typeof requestAnimationFrame=="function";function ba(e){var t,n=function(){clearTimeout(r),vr&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);vr&&(t=requestAnimationFrame(n))}function gt(e){var t=M,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),M=t}function Kt(e){var t=M;e.__c=e.__(),M=t}function _r(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function xr(e,t){return typeof t=="function"?t(e):t}var de="hitomi-enhancer",wr=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],kr=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],Jt=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],G={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off"},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,seamless:!0,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...Jt],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0}},Xt="dl:job:",mt="dl:history",ue="ehtag:dict",Vt="adblock:subs";function B(e,t,n){return Math.min(Math.max(e,t),n)}function Er(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=Er(a,o):o!==void 0&&(n[r]=o)}return n}function va(e){let t=e.filter??{};return{...structuredClone(G),filter:{...G.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...G.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...G.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:B(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function Ue(e){if(!e||typeof e!="object")return structuredClone(G);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return va(t);let n=Er(structuredClone(G),t);n.enabled=n.enabled!==!1,n.download.concurrency=B(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=B(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=B(Number(n.download.historyLimit)||0,0,100),n.reader.preload=B(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off");for(let r of["favorite","disliked","blocked"]){let o=n.highlight[r];n.highlight[r]=(Array.isArray(o)?o:[]).filter(a=>typeof a=="string"&&a.trim().length>0).map(a=>a.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...Jt]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n}var Zt="readerScrollMigrated",Qt="readerFitMigrated",en="highlightBlockedMigrated";async function Ce(){try{let e=await chrome.storage.local.get(["settings",Zt,Qt,en]),t=Ue(e.settings),n=!1;if(e[Zt]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Qt]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[en]){let r=t.filter.blacklist??[],o=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:o}},n=!0}return n&&await chrome.storage.local.set({settings:t,[Zt]:!0,[Qt]:!0,[en]:!0}),t}catch{return structuredClone(G)}}async function xe(e){try{await chrome.storage.local.set({settings:e})}catch{}}var ya=0,ls=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var l,c,f=t;if("ref"in f)for(c in f={},t)c=="ref"?l=t[c]:f[c]=t[c];var d={type:e,props:f,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ya,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)f[c]===void 0&&(f[c]=l[c]);return T.vnode&&T.vnode(d),d}var _a=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],xa={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},tn=[{key:"favorite",title:"\u559C\u597D\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],fe=null;function R({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function wa(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Sr(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Pe(e){let[t,n]=I(String(e.value)),r=je(!1),o=je(!1),a=je(!1);Be(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let f=c.trim(),d=f===""?NaN:Number(f);if(!Number.isFinite(d)){n(String(e.value));return}let h=wa(d,e.min,e.max);n(String(h)),h!==e.value&&e.onChange(h)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let f=c.target;if(c.isComposing)return;let d=Sr(f.value);/^-?\d*$/.test(d)?(d!==f.value&&(f.value=d),o.current=!0,n(d)):f.value=t},onCompositionEnd:c=>{let f=c.target,d=Sr(f.value).replace(/\D/g,"");f.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let f=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}l(f.value)},onKeyDown:c=>{let f=c.target;c.key==="Enter"?f.blur():c.key==="Escape"&&(a.current=!0,f.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Tr(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function Lr(e){let[t,n]=I("filter"),[r,o]=I(""),[a,l]=I(!1),c=je(null),[f,d]=I(""),[h,b]=I(!1),[u,p]=I(""),[k,z]=I("\u8BFB\u53D6\u4E2D\u2026"),[A,P]=I([]),[E,F]=I(null),[oe,W]=I(""),[ae,ze]=I(!1),[ve,ie]=I(""),[j,Y]=I("\u8BFB\u53D6\u4E2D\u2026"),Uo=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",Wo=s=>s&&s.count?`${s.count} \u6761\u57DF\u540D \xB7 ${new Date(s.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";Be(()=>{(async()=>{try{let s=await chrome.storage.local.get(ue);z(Uo(s[ue]))}catch{z("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Be(()=>{(async()=>{try{let s=await chrome.storage.local.get(Vt);Y(Wo(s[Vt]))}catch{Y("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Be(()=>{(async()=>{try{let s=[mt];e.gallery&&s.push(`${Xt}${e.gallery.galleryid}`);let g=await chrome.storage.local.get(s),y=g[mt];P(Array.isArray(y)?y:[]);let O=e.gallery?g[`${Xt}${e.gallery.galleryid}`]:void 0;F(O??null)}catch{P([]),F(null)}})()},[e.progress,e.gallery]);async function Ko(){if(e.gallery){W("");try{await chrome.runtime.sendMessage({type:`${de}:retry-failed`,galleryid:e.gallery.galleryid}),W("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){W(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function Yo(){b(!0),p("");try{let s=await chrome.runtime.sendMessage({type:`${de}:dict-update`});s?.ok?(p(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),z(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{b(!1)}}async function Jo(){try{await chrome.storage.local.set({[mt]:[]}),P([])}catch{}}async function Xo(){ze(!0),ie("");try{let s=await chrome.runtime.sendMessage({type:`${de}:subs-update`});s?.ok?(ie(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u62E6\u622A\u57DF\u540D`),Y(`${s.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):ie(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){ie(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{ze(!1)}}function Vo(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},g=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),y=URL.createObjectURL(g),O=document.createElement("a");O.href=y,O.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,O.click(),window.setTimeout(()=>URL.revokeObjectURL(y),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Zo(s){let g=s.target,y=g.files?.[0];if(g.value="",!!y)try{let O=JSON.parse(await y.text()),le=Ue(O.settings??O);e.onReplace(le),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let m=e.settings,{stats:tt,gallery:nt,progress:D}=e,zn=D&&D.total>0?Math.round(D.done/D.total*100):0,Te=(s,g)=>e.onPatch(y=>({...y,filter:{...y.filter,[s]:g}})),Le=(s,g)=>e.onPatch(y=>({...y,enhance:{...y.enhance,[s]:g}})),se=(s,g)=>e.onPatch(y=>({...y,reader:{...y.reader,[s]:g}})),qn=(s,g)=>e.onPatch(y=>({...y,adblock:{...y.adblock,[s]:g}})),On=(s,g)=>e.onPatch(y=>({...y,highlight:{...y.highlight,[s]:g}})),Gn=(s,g)=>s.includes(g)?s.filter(y=>y!==g):[...s,g],[J,rt]=I(null),[Fn,It]=I(""),[Bn,Qo]=I(!1),[jn,ye]=I(null),X=e.pageTags,ea=s=>X.find(g=>g.slug===s)?.label??s,ot=(s,g,y)=>{e.onPatch(O=>{let le={...O.highlight};for(let Oe of["favorite","disliked","blocked"]){let Jn=le[Oe].filter(oa=>oa!==g);le[Oe]=Oe===s&&y?[...Jn,g]:Jn}return{...O,highlight:le}})},Un=(s,g)=>ot(s,g,!1),Wn=s=>{let g=fe;if(fe=null,ye(null),!!g){if(s==="page"){e.onPatch(y=>{let O={...y.highlight};for(let le of["favorite","disliked","blocked"])O[le]=O[le].filter(Oe=>Oe!==g.slug);return{...y,highlight:O}});return}ot(s,g.slug,!0)}},qe=m.highlight.picking,Kn=X.filter(s=>{let g=Fn.trim().toLowerCase();return g?s.slug.toLowerCase().includes(g)||s.label.toLowerCase().includes(g):!0}),ta=J?tn.find(s=>s.key===J).title:"",Yn=s=>On("picking",qe===s?"off":s),na=s=>{let g=m.highlight[s].length;g!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${tn.find(y=>y.key===s).title}\u5417\uFF1F\u5171 ${g} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&On(s,[])},Nt=r.trim().toLowerCase(),Rt=kr.filter(s=>!Nt||s.label.toLowerCase().includes(Nt)||s.key.includes(Nt)),ra=a||r?Rt:Rt.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:m.enabled?"master on":"master off",onClick:()=>e.onPatch(s=>({...s,enabled:!s.enabled})),title:"\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u5DE5\u5177\u680F\u4E0A\u7684\u6269\u5C55\u56FE\u6807\u5207\u6362\u603B\u5F00\u5173",children:m.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:_a.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(R,{checked:m.filter.enabled,onChange:s=>Te("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",tt.visible," / ",tt.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Tr,{options:wr.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:m.filter.types,counts:tt.types,onToggle:s=>Te("types",Gn(m.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>o(s.target.value)}),i(Tr,{options:ra.map(s=>({key:s.key,label:s.label,title:s.key})),selected:m.filter.languages,counts:tt.languages,onToggle:s=>Te("languages",Gn(m.filter.languages,s))}),!a&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",Rt.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Pe,{value:m.filter.minPages,min:0,max:9999,onChange:s=>Te("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(Pe,{value:m.filter.maxPages,min:0,max:9999,onChange:s=>Te("maxPages",s)})]}),i("div",{class:"hint",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(R,{checked:m.filter.autoNext,onChange:s=>Te("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:jn==="page"?"tagzone drop":"tagzone",onDragOver:s=>{fe&&(s.preventDefault(),ye("page"))},onDragLeave:()=>ye(s=>s==="page"?null:s),onDrop:s=>{s.preventDefault(),Wn("page")},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:X.length})]}),i("span",{class:"meta",children:"\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),X.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002"}):i(Z,{children:[i("div",{class:"chips",children:(Bn?X:X.slice(0,40)).map(s=>i("button",{class:"chip page",title:`${s.slug}${s.kind?` \xB7 ${s.kind}`:""}${s.count>1?` \xB7 \u51FA\u73B0 ${s.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{fe={from:"page",slug:s.slug}},onDragEnd:()=>{fe=null,ye(null)},onClick:()=>ot("favorite",s.slug,!0),children:[s.label,s.count>1?i("em",{children:s.count}):null]},`${s.kind}:${s.slug}`))}),X.length>40?i("button",{class:"more",onClick:()=>Qo(s=>!s),children:Bn?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${X.length} \u4E2A`}):null]})]}),tn.map(s=>{let g=m.highlight[s.key];return i("div",{class:jn===s.key?`tagzone drop ${s.cls}`:"tagzone",onDragOver:y=>{fe&&(y.preventDefault(),ye(s.key))},onDragLeave:()=>ye(y=>y===s.key?null:y),onDrop:y=>{y.preventDefault(),Wn(s.key)},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[s.title,i("em",{children:g.length})]}),i("span",{class:"row-actions",children:[i("button",{class:qe===s.key?"mini on":"mini",onClick:()=>Yn(s.key),title:"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:qe===s.key?"\u70B9\u7F51\u9875\u6807\u7B7E\u2026":"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>rt(s.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:g.length===0,onClick:()=>na(s.key),children:"\u6E05\u7A7A"})]})]}),g.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:g.map(y=>i("button",{class:`chip on ${s.cls}`,title:`${y} \xB7 \u70B9\u51FB\u79FB\u9664`,draggable:!0,onDragStart:()=>{fe={from:s.key,slug:y}},onDragEnd:()=>{fe=null,ye(null)},onClick:()=>Un(s.key,y),children:[ea(y),i("em",{children:"\xD7"})]},y))}),i("div",{class:"hint",children:[s.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},s.key)}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u559C\u597D\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(R,{checked:m.enhance.expandTags,onChange:s=>Le("expandTags",s)})]}),i("div",{class:"hint",children:"\u5217\u8868\u5361\u7247\u9ED8\u8BA4\u53EA\u663E\u793A 10 \u4E2A\u6807\u7B7E\uFF0C\u5F00\u542F\u540E\u79FB\u9664\u672B\u5C3E\u7701\u7565\u53F7\u5E76\u5168\u90E8\u5C55\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(R,{checked:m.enhance.showPages,onChange:s=>Le("showPages",s)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),i(R,{checked:m.enhance.previewNewTab,onChange:s=>Le("previewNewTab",s)})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(R,{checked:m.enhance.pageJump,onChange:s=>Le("pageJump",s)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(R,{checked:m.enhance.seamless,onChange:s=>Le("seamless",s)})]}),i("div",{class:"hint",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(R,{checked:m.enhance.readerOverlay,onChange:s=>Le("readerOverlay",s)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(R,{checked:m.adblock.enabled,onChange:s=>qn("enabled",s)})]}),i("div",{class:"hint",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(R,{checked:m.adblock.useSubscriptions,onChange:s=>qn("useSubscriptions",s)})]}),i("div",{class:"hint",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:j})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:ae,onClick:Xo,children:ae?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),ve?i("div",{class:"hint",children:ve}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:m.reader.mode==="paged"?"on":"",onClick:()=>se("mode","paged"),children:"\u5206\u9875"}),i("button",{class:m.reader.mode==="scroll"?"on":"",onClick:()=>se("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:m.reader.fit==="page"?"on":"",onClick:()=>se("fit","page"),children:"\u6574\u9875"}),i("button",{class:m.reader.fit==="width"?"on":"",onClick:()=>se("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:m.reader.fit==="height"?"on":"",onClick:()=>se("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:m.reader.fit==="original"?"on":"",onClick:()=>se("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Pe,{value:m.reader.preload,min:1,max:50,onChange:s=>se("preload",s),suffix:"\u9875"})]}),i("div",{class:"hint",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(R,{checked:m.reader.shortcuts,onChange:s=>se("shortcuts",s)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(R,{checked:m.translate.ui,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,ui:s}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(R,{checked:m.translate.tags,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,tags:s}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(R,{checked:m.translate.titles,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,titles:s}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:m.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:m.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:m.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:m.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:m.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:m.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(R,{checked:m.translate.offlineDict,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:s}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:k})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:h,onClick:Yo,children:h?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),u?i("div",{class:"hint",children:u}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:nt?`${nt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:m.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:m.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(R,{checked:m.download.archive==="zip",onChange:s=>e.onPatch(g=>({...g,download:{...g.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Pe,{value:m.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,concurrency:s}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Pe,{value:m.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:s}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:D?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!nt||nt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),D&&(D.active||D.done+D.failed>0)?i(Z,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${zn}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[D.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${D.done} \xB7 \u5931\u8D25 ${D.failed} \xB7 \u5171 ${D.total}`,D.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[zn,"%"]})]}),D.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",D.effectiveConcurrency]}):null,D.lastError?i("div",{class:"hint err",children:D.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(R,{checked:m.download.resume,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,resume:s}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(E?.failedNames?.length??0)>0&&!D?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Ko,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",E?.failedNames?.length,"\uFF09"]})}):null,oe?i("div",{class:"hint",children:oe}):null,A.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:A.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",xa[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Pe,{value:m.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:s}}))})]}),A.length>0?i("button",{class:"btn",onClick:Jo,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Vo,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Zo}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(G)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),f?i("div",{class:"hint",children:f}):null]}):null,J?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&(rt(null),It(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",ta,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{rt(null),It("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:Fn,onInput:s=>It(s.target.value)}),X.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):Kn.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:Kn.map(s=>{let g=m.highlight[J].includes(s.slug);return i("button",{class:g?"chip on":"chip",title:s.slug,onClick:()=>{g?Un(J,s.slug):ot(J,s.slug,!0)},children:s.label},`${s.kind}:${s.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:qe===J?"btn":"mini",onClick:()=>{Yn(J),rt(null)},children:qe===J?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002"})]})}):null]})}var Cr=`:host {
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
`;var Ea=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Sa=["dj","manga","acg","cg","imageset","anime"],vt=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function yt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Ta(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=vt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=yt(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function La(e){let t=Sa.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Ta(e),pages:o}}function Ar(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function bt(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function Ca(e,t){return t.length===0?!1:Pa(e.slugs,t)||t.some(n=>bt(n,e.slugs))}function Pa(e,t){return e.some(n=>Ar(n,t))}function Aa(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>Ar(n,t.blacklist)))}function sn(e,t){let n=[...e.querySelectorAll(Ea)],r=t.filter,o=t.highlight?.blocked??[];on=t;let a={total:n.length,visible:0,types:{},languages:{}},l=0;return n.forEach(c=>{let f=La(c);f.type&&(a.types[f.type]=(a.types[f.type]??0)+1),f.language&&(a.languages[f.language]=(a.languages[f.language]??0)+1);let d=!Ca(f,o)&&(!r.enabled||Aa(f,r)),h=d?"":"none";c.style.display!==h&&(c.style.display=h),d?a.visible++:l++}),{stats:a,hidden:l,allHidden:n.length>0&&a.visible===0}}var Ma=250,on=null,nn=0;function Mr(){let e=on?.filter;!e||e.minPages<=0&&e.maxPages<=0||nn||(nn=window.setTimeout(()=>{nn=0;let t=on;if(t){sn(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},Ma))}var Hr=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",an=null,Pr=!1,rn=!1;function Ha(e){let t=vt.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=yt(t[2]);return{slug:r,kind:n,name:r}}function $a(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function Da(e){let t=an?.picking??"off";if(t==="off"||rn)return;let r=e.target?.closest?.(Hr);if(!r)return;let o=Ha(r);if(o){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),rn=!0;try{let a=await Ce(),l=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",c=[...a.highlight[l]],f=c.indexOf(o.slug);f>=0?c.splice(f,1):c.push(o.slug);let d={...a,highlight:{...a.highlight,[l]:c}};await xe(d),an=d.highlight,ln(document,d.highlight),$a(r)}catch(a){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",a)}finally{rn=!1}}}function $r(){Pr||(Pr=!0,document.addEventListener("click",e=>void Da(e),!0))}function Ia(e){document.documentElement.dataset.hePicking=e;let t="he-pick";document.querySelectorAll(Hr).forEach(n=>{n.classList.toggle(t,e!=="off"),n.classList.toggle("he-pick-fav",e==="favorite"),n.classList.toggle("he-pick-dis",e==="disliked"),n.classList.toggle("he-pick-blk",e==="blocked")})}var Na=["he-fav","he-dis","he-blk"];function ln(e,t){an=t;let n=e.querySelectorAll('.gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a, #related-content a[href*="-all.html"], .artist-list a[href*="-all.html"], .series-list a[href*="-all.html"]');Ia(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(o=>o.classList.remove(...Na));return}n.forEach(o=>{let a=vt.exec(o.getAttribute("href")??"");if(!a)return;let l=a[1].toLowerCase(),c=yt(a[2]),f=[c,l==="tag"&&c.includes(":")?c.slice(c.indexOf(":")+1):c],d=r.some(u=>bt(u,f)),h=t.disliked.some(u=>bt(u,f)),b=t.favorite.some(u=>bt(u,f));o.classList.toggle("he-blk",d),o.classList.toggle("he-dis",!d&&h),o.classList.toggle("he-fav",!d&&!h&&b),(d||h||b)&&(o.title=o.title||o.textContent?.trim()||"")})}function Dr(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=vt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=yt(r[2]);if(!a||!n.closest(".relatedtags, .artist-list, .series-list, #related-content"))return;let l=t.get(a);l?l.count+=1:t.set(a,{slug:a,kind:o,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var Ra=`
/* \u9AD8\u4EAE/\u5C4F\u853D\u914D\u8272\u4E0E\u7AD9\u70B9\u4FDD\u6301\u540C\u4E00\u57FA\u8C03\uFF1A\u7AD9\u70B9\u7684\u6309\u94AE\u662F #53617b / #29313e \u8FD9\u7C7B\u4F4E\u9971\u548C\u6DF1\u8272\uFF0C
   \u6240\u4EE5\u8FD9\u91CC\u4E0D\u7528 GitHub \u90A3\u79CD\u4EAE\u7EFF\u4EAE\u7EA2\uFF08#3fb950 / #f85149 \u592A\u523A\u773C\uFF09\uFF0C\u6539\u6210\u540C\u660E\u5EA6\u7684\u58A8\u7EFF\u4E0E\u6697\u7EA2\u3002 */
.he-fav{background-color:#4a7c59 !important;color:#fff !important}
.he-fav:hover{background-color:#3d6849 !important}
.he-dis{background-color:#8f3a3a !important;color:#fff !important}
.he-dis:hover{background-color:#7a2f2f !important}
/* \u5C4F\u853D\uFF1A\u6BD4\u538C\u6076\u66F4\u6C89\uFF0C\u6DF1\u7070\u5E95 + \u5220\u9664\u7EBF\uFF0C\u4E00\u773C\u80FD\u533A\u5206\u300C\u53EA\u662F\u4E0D\u559C\u6B22\u300D\u548C\u300C\u76F4\u63A5\u4E0D\u770B\u300D */
.he-blk{background-color:#5b6472 !important;color:#dfe4ea !important;text-decoration:line-through !important}
.he-blk:hover{background-color:#4a5260 !important}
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
.he-jump{width:62px;margin-left:8px;padding:2px 6px;border:1px solid #d0d7de;border-radius:5px;font-size:12px}
/* \u5217\u8868\u6807\u9898\u81EA\u52A8\u6362\u884C\uFF08\u5BF9\u9F50 430203 \u7684\u884C\u4E3A\uFF09 */
.gallery-content > div > h1.lillie{white-space:normal}
#gallery-brand{white-space:normal;word-break:break-word}
/* \u6807\u7B7E\u6298\u53E0\u5207\u6362\u5668 */
.he-tag-toggle a{cursor:pointer;font-weight:600;color:#30425f}
.he-tag-toggle a:hover{text-decoration:underline}
/* #progressbar \u7684\u5916\u89C2\u5B8C\u5168\u7531 content/index.tsx \u7684 injectPageStyle() \u8D1F\u8D23\uFF08jQuery-UI \u540C\u6784 + \u539F\u7AD9\u914D\u8272\uFF09\uFF0C
   \u8FD9\u91CC\u4E0D\u8981\u518D\u5199\u4EFB\u4F55 #progressbar / .he-track / .he-fill / .he-text \u89C4\u5219\uFF0C\u907F\u514D\u4E24\u5904 CSS \u4E92\u76F8\u8986\u76D6\u3002 */
/* \u6CE8\u610F\uFF1A\u8FD9\u91CC\u66FE\u7ECF\u6709\u4E00\u6761 .gallery-content .dj-img1{display:flex} \u60F3\u7ED9\u5C01\u9762\u505A\u5782\u76F4\u5C45\u4E2D\uFF0C
   \u4F46\u7AD9\u70B9\u7684 .dj-img1 \u662F position:absolute \u7684\u5C42\u53E0\u5C01\u9762\uFF08.dj-img2 \u505A\u4E66\u9875\u9519\u4F4D\u6548\u679C\uFF09\uFF0C
   \u6539\u6210 flex \u4F1A\u91CD\u65B0\u5E03\u5C40\u5176\u7EDD\u5BF9\u5B9A\u4F4D\u5B50\u5143\u7D20\uFF0C\u5BFC\u81F4\u5C01\u9762\u88AB\u9876\u8D77\u3001\u8DE8\u5361\u7247\u6EA2\u51FA\u3002
   \u5C01\u9762\u6E32\u67D3\u4E00\u5F8B\u4EA4\u56DE\u7AD9\u70B9\u81EA\u5DF1\u8D1F\u8D23\uFF0C\u6269\u5C55\u4E0D\u518D\u5E72\u9884\u3002 */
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
`;function cn(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=Ra,document.head.appendChild(e)}var za=/-(\d+)\.html$/,qa=".relatedtags ul, .artist-list ul, .series-list ul";function Oa(e,t){t&&e.querySelectorAll(qa).forEach(n=>{if(n.dataset.heFold==="1")return;let r=[...n.children],o=r.find(h=>(h.textContent??"").trim().replace(/\./g,"")===""&&(h.textContent??"").includes(".")),a=r.filter(h=>h.classList.contains("hidden-list-item"));if(!o&&a.length===0)return;n.dataset.heFold="1";let l=a.length;o&&(o.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let f=document.createElement("a");f.setAttribute("role","button"),f.tabIndex=0,f.textContent=l>0?`\u5C55\u5F00 +${l}`:"\u5C55\u5F00";let d=h=>{h?n.querySelectorAll("li.hidden-list-item").forEach(b=>{b.classList.remove("hidden-list-item"),b.dataset.heWasHidden="1"}):n.querySelectorAll("li[data-he-was-hidden]").forEach(b=>{b.classList.add("hidden-list-item"),delete b.dataset.heWasHidden}),f.textContent=h?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};f.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation();let b=n.dataset.heOpen!=="1";n.dataset.heOpen=b?"1":"0",d(b)}),c.appendChild(f),n.appendChild(c)})}function Ga(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function Fa(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let l=Number(o.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(o)}function Ba(e){let t=e.querySelector('a[href$=".html"]'),n=t?za.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function Nr(e,t){if(e.dataset.hePages=String(t),Mr(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var un=new Map,Ir=new Set,he=null,We=[],dn=!1;async function Rr(){if(dn||We.length===0)return;dn=!0;let e=We.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let r=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:o,card:a}of e){let l=r[String(o)];l&&l>0&&(un.set(o,l),Nr(a,l))}}catch{}finally{dn=!1,We.length>0&&Rr()}}function ja(e){let t=Ba(e);if(!(!t||Ir.has(t))){if(un.has(t)){Nr(e,un.get(t));return}Ir.add(t),We.push({id:t,card:e}),Rr()}}function zr(){he?.disconnect(),he=null,We=[]}function Ua(e,t){if(!t){he?.disconnect(),he=null;return}he||(he=new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&(ja(r.target),he?.unobserve(r.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&he.observe(n)})}function qr(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function Or(e,t){t.expandTags&&Oa(e,!0),Ga(e,t.previewNewTab),Fa(e,t.pageJump),Ua(e,t.showPages)}var Wa=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function Ka(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function Gr(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(Wa.has(o))return o}}function fn(e,t,n){if(!e?.map)return;let r=Ka(t);if(r){if(n){let o=e.map[`${n.toLowerCase()}:${r}`];if(o)return o}return e.map[r]}}var Fr={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ae=(e,t)=>`${t}|${e}`,gn="translateCache",Q={},Br=!1,jr=0;async function Wr(){if(!Br){try{Q=(await chrome.storage.local.get(gn))[gn]??{}}catch{Q={}}Br=!0}}function Ya(){window.clearTimeout(jr),jr=window.setTimeout(()=>{chrome.storage.local.set({[gn]:Q}).catch(()=>{})},1500)}var xt=null,_t=null,pn=null;function Kr(){return _t||(_t=(async()=>{try{xt=(await chrome.storage.local.get(ue))[ue]??null}catch{xt=null}})()),_t}Kr();function Yr(e){return e.offlineDict&&e.target==="zh-Hans"?xt:null}function Jr(e,t,n){let r=Yr(n);return r?fn(r,e,t==="series"?"parody":t)??e:e}async function Xr(e,t){let n=[...new Set(e)].filter(o=>!Q[Ae(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,l])=>l);for(let[l,c]of a)Q[Ae(l,t.target)]=c;Ya(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function Ja(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let l=a.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Fr[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",l=a.trim(),c=Fr[l];if(!c)continue;let f=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=f+c+d}}var Vr='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[ue])){xt=e[ue].newValue??null,_t=Promise.resolve();for(let n of document.querySelectorAll(Vr))delete n.dataset.heTr,delete n.dataset.hePending;pn?.tags&&Zr(document,pn)}});function hn(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Zr(e,t){if(!t.tags)return;await Wr(),await Kr(),pn=t;let n=Yr(t),r=[...e.querySelectorAll(Vr)],o=[],a=0;for(let l of r){if(l.dataset.heTr||l.dataset.hePending)continue;let c=(l.textContent??"").trim();if(!c)continue;let f=c.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;l.dataset.hePending="1";let d=fn(n,f,Gr(l.getAttribute("href")??""));if(d){a+=1,l.textContent=d+hn(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending;continue}let h=Q[Ae(f,t.target)];h?(l.textContent=h+hn(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending):o.push({el:l,text:f,mark:hn(c)})}if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",o.length!==0){await Xr(o.map(l=>l.text),t);for(let{el:l,text:c,mark:f}of o){let d=Q[Ae(c,t.target)];d&&(l.textContent=d+f,l.title=c,l.dataset.heTr="1"),delete l.dataset.hePending}}}var Xa=15;function Va(e){return!!e.querySelector(":scope > .he-tr-title")}function Za(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function Ur(e,t){Va(e)||!e.isConnected||e.appendChild(Za(t))}async function Qa(e,t){if(!t.titles)return;await Wr();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let l=r.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,Xa);for(let l of o){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let f=(c.textContent??"").trim();f.length<2||(l.dataset.hePending="1",n.push({host:l,text:f}))}if(n.length===0)return;let a=[];for(let l of n){let c=Q[Ae(l.text,t.target)];c?(Ur(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):a.push(l)}if(a.length!==0){await Xr(a.map(l=>l.text),t);for(let l of a){let c=Q[Ae(l.text,t.target)];c&&l.host.isConnected&&(Ur(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function Qr(e,t){Ja(t.ui),await Promise.all([Zr(e,t),Qa(e,t)])}var mn=".nozomi",ei="galleryblock",ti=".html";var kt=!1,bn=!1,wt=!1,ro=0,Me=0,oo=0,eo="",to=0,vn=new Set,no=new Map;function ao(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let o=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(o&&/gold-usergeneratedcontent\.net$/.test(o[1]))return o[1]}return"ltn.hitomi.la"}function io(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let o=t.replace(/\.html$/i,"").split("-");if(o.length<2)return null;for(;o.length>2;)o[1]=`${o[0]}-${o[1]}`,o.shift();let a=o[0],l="",c="",f="";if(a.includes("/")){let h=a.split("/");if(["popular","date"].includes(h[1]??"")?(c=h[1],f=h[2]??"",h.splice(1,2)):["popular","date"].includes(h[0]??"")&&(c=h[0],f=h[1]??""),h.length!==2||(l=h[0],!l||/[^A-Za-z0-9_]/.test(l)))return null;a=h[1]}let d=o[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:a,language:d,area:l,orderby:c,orderbykey:f,page:n}}function ni(e,t){let n=ao(),r=[e.tag,e.language].join("-");return e.orderby&&e.orderbykey?`//${n}/${e.area}/${e.orderby}/${e.orderbykey}/${r}${mn}`:e.area?`//${n}/${e.area}/${r}${mn}`:`//${n}/${r}${mn}`}function ri(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let o=t.getInt32(r,!1);o>0&&n.push(String(o))}return n}async function oi(e,t){let n=(t-1)*25*4,r=n+25*4-1,o=await fetch(ni(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(o.status!==200&&o.status!==206)throw new Error(`nozomi HTTP ${o.status}`);let a=await o.arrayBuffer(),l=ri(a);return o.status===200&&l.length>25?l.slice((t-1)*25,t*25):l}async function ai(e,t){let n=no.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${ei}/${t}${ti}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let o=await r.text();return no.set(t,o),o}function ii(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&vn.add(t[1])}}function si(){return document.querySelector(".gallery-content")}function li(){let e=0;for(let t of document.querySelectorAll(".page-container:not(.page-top) ul > li")){let n=Number((t.textContent??"").trim());Number.isFinite(n)&&n>e&&(e=n);let r=t.querySelector('a[href*="page="]'),o=r&&/\?page=(\d+)/.exec(r.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return e}function ci(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++)}),t}async function so(){if(!kt||wt)return;let e=si();if(!e)return;let t=io(location.href);if(!t)return;let n=li();if(n>0&&t.page+Me>=n){document.documentElement.dataset.heSeamless="end";return}if(Me>=20){document.documentElement.dataset.heSeamless="cap";return}wt=!0,ro=Date.now();try{let o=t.page+Me+1,a=await oi(t,o);if(a.length===0){document.documentElement.dataset.heSeamless="end";return}let l=ao(),c=a.filter(u=>!vn.has(u));if(c.length===0){Me++,document.documentElement.dataset.heSeamless="dup";return}let f=await Promise.all(c.map(u=>ai(l,u).catch(()=>""))),d=document.createElement("div");d.innerHTML=f.join("");let h=[...d.children];for(let u of h){e.appendChild(u);let p=u.querySelector("a[href]"),k=p&&/-(\d+)\.html$/.exec(p.getAttribute("href")??"");k&&vn.add(k[1])}let b=h.reduce((u,p)=>u+ci(p),0);Me++,oo=o,document.documentElement.dataset.heSeamless=`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+h.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+b)}catch(o){document.documentElement.dataset.heSeamless="error",console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{wt=!1}}function lo(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function di(){!kt||wt||Date.now()-ro<700||lo()&&(window.clearTimeout(to),to=window.setTimeout(()=>void so(),120))}function ui(){bn||(bn=!0,window.addEventListener("scroll",di,{passive:!0}))}function yn(e){if(kt=e,!e){document.documentElement.dataset.heSeamless="off";return}if(bn||ui(),ii(),eo!==location.href){eo=location.href;let t=io(location.href);Me=0,oo=t?.page??1,document.documentElement.dataset.heSeamless="on",window.setTimeout(()=>{kt&&lo()&&so()},600)}else{let t=document.documentElement.dataset.heSeamless;(!t||t==="off")&&(document.documentElement.dataset.heSeamless="on")}}var Ke=new Map,_n=[],co="";function fi(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function hi(e){for(let t of e){if(Ke.has(t))continue;let n=new Image;n.decoding="async",n.src=t,Ke.set(t,n),_n.push(t)}for(;_n.length>12;){let t=_n.shift();t&&Ke.delete(t)}try{document.documentElement.dataset.heWarm=String(Ke.size)}catch{}}function uo(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=fi(e);if(r===co)return;co=r;let o=Math.max(1,Math.min(12,Math.floor(t)||6)),a=[];for(let c=0;c<o&&c<n.length;c++){let f=n[c]?.url;f&&a.push(f)}if(a.length===0)return;let l=()=>hi(a);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(l,{timeout:2e3}):window.setTimeout(l,200)}function fo(e){return Ke.has(e)}var v="he-reader",ho="hitomi-enhancer-reader-css",go=.5,po=4,Et=.1,gi=380,pi=40,S=null,pe=null,w=null,N=null,te=null,$e=null,q=[],Je="",C=0,U=1,L={...G.reader},De=null,ke=null,Ie=null,Ee=null,St=0,xn=0,we=!1,Ne=0,vo=0,He=new Map,mi=`
.${v}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${v}.on{display:flex}
.he-reading{overflow:hidden !important}
.${v} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${v} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${v} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${v} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${v} .he-reader-btn,.${v} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${v} .he-reader-btn:hover,.${v} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${v} .he-reader-x{font-size:22px;line-height:1}

/* \u821E\u53F0\uFF1A\u5206\u9875\u6A21\u5F0F\u4E0B\u662F\u552F\u4E00\u53EF\u89C1\u533A\u57DF\uFF0C\u56FE\u7247\u8D85\u5C3A\u5BF8\u65F6\u5185\u90E8\u6EDA\u52A8 + \u62D6\u62FD\u5E73\u79FB */
.${v} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y}
.${v} .he-reader-img{display:block;margin:auto;max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.${v}[data-fit="width"] .he-reader-img{max-width:none;max-height:none;width:calc(100% * var(--he-zoom));height:auto}
.${v}[data-fit="height"] .he-reader-img{max-width:none;max-height:none;width:auto;height:calc(100% * var(--he-zoom))}
.${v}[data-fit="original"] .he-reader-img{max-width:none;max-height:none;width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto}
/* \u6574\u9875\u9002\u914D\uFF1A\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u7F29\u653E\u901A\u8FC7 max-width/max-height \u7684\u500D\u6570\u8868\u8FBE\uFF0C\u56FE\u7247\u6C38\u8FDC\u5B8C\u6574\u53EF\u89C1 */
.${v}[data-fit="page"] .he-reader-img{max-width:calc(100% * var(--he-zoom));max-height:calc(100% * var(--he-zoom));width:auto;height:auto}

/* \u52A0\u8F7D\u4E2D / \u5931\u8D25\u5360\u4F4D\uFF1A\u4EFB\u4F55\u60C5\u51B5\u4E0B\u90FD\u4E0D\u4F1A\u767D\u5C4F */
.${v} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${v} .he-reader-state.on{display:flex}
.${v} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${v} .he-reader-tip{font-size:12px;opacity:.8}
.${v} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* \u6EDA\u52A8\u6A21\u5F0F\u7684\u957F\u56FE\u6D41 */
.${v} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${v}[data-mode="scroll"] .he-reader-stream{display:block}
.${v}[data-mode="scroll"] .he-reader-stage{display:none}
.${v}[data-mode="scroll"] .he-reader-nav{display:none}
.${v} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
.${v} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${v} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${v} .he-reader-simg{display:block;max-width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.${v}[data-mode="scroll"][data-fit="width"] .he-reader-simg{width:calc(100% * var(--he-zoom));max-width:none}
.${v}[data-mode="scroll"][data-fit="height"] .he-reader-simg{height:calc(100vh * var(--he-zoom));width:auto;max-width:none}
.${v}[data-mode="scroll"][data-fit="original"] .he-reader-simg{width:auto;max-width:none}
/* \u6574\u9875\u9002\u914D\uFF08\u6EDA\u52A8\u6A21\u5F0F\uFF09\uFF1A\u6BCF\u9875\u5360\u6EE1\u4E00\u5C4F\uFF08--he-page-h \u7531 JS \u6309\u6D41\u5BB9\u5668\u5B9E\u6D4B\u9AD8\u5EA6\u5199\u5165\uFF09\uFF0C
   \u56FE\u7247\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u4E00\u5C4F\u6B63\u597D\u770B\u5B8C\u6574\u4E00\u9875\uFF1B\u653E\u5927\u540E\u5355\u9875\u9AD8\u5EA6\u8DDF\u7740\u957F\uFF0C\u4E0D\u4F1A\u88C1\u5207\u3002 */
.${v}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh);content-visibility:auto;contain-intrinsic-size:auto var(--he-page-h,100vh)}
.${v}[data-mode="scroll"][data-fit="page"] .he-reader-simg{width:auto;height:auto;max-width:calc(100% * var(--he-zoom));max-height:calc(var(--he-page-h,100vh) * var(--he-zoom));object-fit:contain}

/* \u7FFB\u9875\u6309\u94AE */
.${v} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${v}:hover .he-reader-nav{opacity:1}
.${v} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${v} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${v} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${v} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* \u8FB9\u754C\u63D0\u793A */
.${v} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${v} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

/* \u88AB\u63A5\u7BA1\u7684\u7AD9\u70B9\u5165\u53E3\uFF08\u5C01\u9762 <a> \u539F\u672C\u6CA1\u6709 href\uFF0C\u9ED8\u8BA4\u4E0D\u53EF\u70B9\uFF0C\u8FD9\u91CC\u8865\u4E0A\u6307\u9488\u6837\u5F0F\uFF09 */
a[data-he-reader-hooked="1"]{cursor:pointer}

@media (max-width:768px){
  .${v} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${v} .he-reader-badge{display:none}
}
`;function bi(){if(document.getElementById(ho))return;let e=document.createElement("style");e.id=ho,e.textContent=mi,(document.head||document.documentElement).appendChild(e)}function vi(){if(bi(),S)return S;let e=document.createElement("div");return e.className=v,e.dataset.mode=L.mode,e.dataset.fit=L.fit,e.style.setProperty("--he-zoom",String(U)),e.innerHTML=`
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
      <img class="he-reader-img" alt="" decoding="async" />
      <div class="he-reader-state"></div>
    </div>
    <div class="he-reader-stream"></div>
    <button class="he-reader-nav prev" type="button" title="\u4E0A\u4E00\u9875 (\u2190)">\u2039</button>
    <button class="he-reader-nav next" type="button" title="\u4E0B\u4E00\u9875 (\u2192)">\u203A</button>
    <div class="he-reader-hint" role="status" aria-live="polite"></div>
  `,document.body.appendChild(e),S=e,pe=e.querySelector(".he-reader-stage"),w=e.querySelector(".he-reader-stream"),N=e.querySelector(".he-reader-img"),te=e.querySelector(".he-reader-state"),$e=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Tn()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),ge(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),ge(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),Lt(U+Et)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),Lt(U-Et)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),wo()}),N&&yi(N),pe&&_i(pe),w&&xi(w),e}function yi(e){e.addEventListener("load",()=>{!S||e.dataset.want!==String(C)||(e.style.visibility="",Ye("none"),yo())}),e.addEventListener("error",()=>{!S||e.dataset.want!==String(C)||(e.style.visibility="hidden",Ye("error"))})}function _i(e){let t=0,n=0,r=0,o=!1,a=!1,l=0,c=0,f=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{we=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!f())return;let h=d.clientX-t,b=d.clientY-n;!o&&Math.abs(h)+Math.abs(b)>6&&(o=!0),o&&(e.scrollLeft=l-h,e.scrollTop=c-b)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let h=a;if(a=!1,!h)return;let b=d.clientX-t,u=d.clientY-n,p=Date.now()-r<600;if(d.pointerType==="mouse"){o&&(we=!0);return}if(L.mode==="paged"){if(Math.abs(b)>Math.abs(u)*1.2&&Math.abs(b)>40&&p){we=!0,ge(b<0?1:-1);return}if(!o&&p){we=!0;let k=e.getBoundingClientRect();ge(d.clientX-k.left<k.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(we){we=!1;return}if(d.target?.closest?.("button"))return;if(te?.classList.contains("err")){Ci();return}if(L.mode!=="paged")return;let h=e.getBoundingClientRect();ge(d.clientX-h.left<h.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(L.mode!=="paged")return;let h=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!h)return;if(e.scrollHeight>e.clientHeight+1){let p=e.scrollTop<=0,k=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(h>0&&!k||h<0&&!p)return}d.preventDefault();let u=Date.now();u-xn<gi||(xn=u,ge(h>0?1:-1))},{passive:!1})}function xi(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Sn(n)}),e.addEventListener("scroll",()=>{Ne||(Ne=window.requestAnimationFrame(()=>{Ne=0,Ti()}))})}function mo(){if(!w)return;Ee?.disconnect();let e=Math.round(600*B(L.preload,1,50));Ee=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Sn(n.target)},{root:w,rootMargin:`${e}px 0px`,threshold:0});for(let t of w.querySelectorAll(".he-reader-page"))Ee.observe(t)}function Sn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=q[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&!fo(r)&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${Je} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",ki(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),L.fit==="original"){let l=a.naturalWidth||0;l>0&&(a.dataset.natw=String(l),a.style.width=`${Math.round(l*U)}px`)}}),a.addEventListener("error",()=>{e.dataset.state="error",e.classList.add("err"),a.remove();let l=e.querySelector(".he-reader-ph");l||(l=document.createElement("span"),l.className="he-reader-ph",e.appendChild(l)),l.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5`}),a.src=r,e.insertBefore(a,e.firstChild)}var wi=120,ee=[];function ki(e){let t=ee.indexOf(e);if(t>=0&&ee.splice(t,1),ee.push(e),ee.length<=wi)return;let n=Math.max(4,L.preload*3),r=-1,o=-1;for(let l=0;l<ee.length;l++){let c=Math.abs(ee[l]-C);c<=n||c>o&&(o=c,r=l)}if(r<0)return;let a=ee.splice(r,1)[0];Ei(a)}function Ei(e){let t=w?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function wn(e){if(!w)return;let t=Math.max(1,Math.round(B(L.preload,1,50)));for(let n=-t;n<=t;n++){let r=w.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&Sn(r)}}function Si(){if(!w)return;let e=C;if(Ee?.disconnect(),Ee=null,q.length>0&&w.children.length===q.length){mo();let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),wn(e);return}w.innerHTML="",ee.length=0;let t=document.createDocumentFragment();for(let n=0;n<q.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}w.appendChild(t),mo(),window.requestAnimationFrame(()=>{if(!w)return;let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),wn(e)})}function Ti(){if(!w||L.mode!=="scroll"||Date.now()<vo)return;let e=w.children,t=e.length;if(t===0)return;let n=w.scrollTop+w.clientHeight/2,r=0,o=t-1,a=0;for(;r<=o;){let l=r+o>>1;e[l].offsetTop<=n?(a=l,r=l+1):o=l-1}a!==C&&(C=a,Xe())}function Li(){if(!w)return;let e=w.querySelector(`.he-reader-page[data-index="${C}"]`);if(!e)return;vo=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(w.scrollTop-t)>4&&(w.scrollTop=t)}function Ye(e){te&&(te.classList.toggle("on",e!=="none"),te.classList.toggle("err",e==="error"),e==="loading"?te.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?te.innerHTML=`<div>\u7B2C ${C+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:te.innerHTML="")}function yo(){if(!S||!N||L.fit!=="original")return;let e=N.naturalWidth||0;e>0&&S.style.setProperty("--he-nat-w",`${e}px`)}function _o(){if(!S)return;let e=w?.clientHeight||pe?.clientHeight||window.innerHeight;e>0&&S.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function xo(){if(!S||!N||C<0||C>=q.length)return;let e=q[C];N.dataset.want=String(C),N.alt=`${Je} ${C+1}`,S.style.setProperty("--he-nat-w","100%"),N.getAttribute("src")===e&&N.complete&&N.naturalWidth>0?(Ye("none"),yo()):(Ye("loading"),N.src=e),pe&&(pe.scrollTop=0,pe.scrollLeft=0),Xe(),Pi(C)}function Ci(){N&&(N.removeAttribute("src"),N.dataset.want="",Ye("loading"),N.dataset.want=String(C),N.src=q[C])}function Pi(e){if(!S)return;let t=B(L.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=q.length)continue;let o=q[r];if(!o||He.has(o))continue;let a=new Image;a.decoding="async",a.src=o,He.set(o,a)}for(;He.size>pi;){let n=He.keys().next();if(n.done)break;He.delete(n.value)}}function Xe(){if(!S)return;let e=S.querySelector(".he-reader-count");e&&(e.textContent=`${C+1} / ${q.length}`);let t=S.querySelector(".he-reader-title");t&&(t.textContent=Je);let n=S.querySelector(".he-reader-badge");if(n){let a=L.fit==="page"?"\u6574\u9875":L.fit==="width"?"\u5BBD\u5EA6":L.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${L.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(U*100)}%`}let r=S.querySelector(".he-reader-nav.prev"),o=S.querySelector(".he-reader-nav.next");r&&(r.disabled=C<=0),o&&(o.disabled=C>=q.length-1)}function Tt(e){$e&&($e.textContent=e,$e.classList.add("on"),window.clearTimeout(St),St=window.setTimeout(()=>$e?.classList.remove("on"),1200))}function kn(e,t=!1){if(q.length===0)return!1;let n=B(e,0,q.length-1);return n===C?(t||Tt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(C=n,L.mode==="scroll"?(Li(),Xe(),wn(C)):xo(),!0)}function ge(e){kn(C+e)}function Lt(e){let t=B(Math.round(e*10)/10,go,po);if(t===U){e>po?Tt("\u6700\u5927 4 \u500D"):e<go&&Tt("\u6700\u5C0F 0.5 \u500D");return}if(U=t,S?.style.setProperty("--he-zoom",String(U)),L.mode==="scroll"&&L.fit==="original"&&w)for(let n of w.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*U)}px`)}Xe()}async function wo(){let e=S;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{Tt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function ko(){S&&(S.dataset.mode=L.mode,S.dataset.fit=L.fit,S.style.setProperty("--he-zoom",String(U)),L.mode==="scroll"?Si():xo(),_o(),Xe())}async function En(){try{let e=await Ce();L={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:B(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}S&&ko()}function Tn(){if(De&&(window.removeEventListener("keydown",De,!0),De=null),ke){try{chrome.storage.onChanged.removeListener(ke)}catch{}ke=null}Ee?.disconnect(),Ee=null,window.clearTimeout(St),St=0,Ne&&(window.cancelAnimationFrame(Ne),Ne=0),Ie&&(window.removeEventListener("resize",Ie),Ie=null),He.clear(),ee.length=0,S?.remove(),S=null,pe=null,w=null,N=null,te=null,$e=null,q=[],C=0,Je="",we=!1,xn=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Ai(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(q=n,Je=e.title,C=B(t,0,n.length-1),vi().classList.add("on"),document.documentElement.classList.add("he-reading"),ko(),En(),De||(De=o=>{if(!S)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),Tn();return}if(L.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),L.mode==="scroll"?w?.scrollBy({top:window.innerHeight*.9}):ge(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),L.mode==="scroll"?w?.scrollBy({top:-window.innerHeight*.9}):ge(-1);break;case"Home":o.preventDefault(),kn(0);break;case"End":o.preventDefault(),kn(q.length-1);break;case"+":case"=":o.preventDefault(),Lt(U+Et);break;case"-":case"_":o.preventDefault(),Lt(U-Et);break;case"f":case"F":o.preventDefault(),wo();break;default:break}}},window.addEventListener("keydown",De,!0)),!ke){ke=(o,a)=>{a!=="local"||!o.settings||!S||En()};try{chrome.storage.onChanged.addListener(ke)}catch{ke=null}}Ie||(Ie=()=>_o(),window.addEventListener("resize",Ie))}var Eo=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function Mi(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var bo=!1;function Hi(e){if(!So)return;let n=e.target?.closest?.(Eo);if(!n)return;let r=window.__heGallery;!r||r.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Ai(r,Mi(n)))}var So=!1;function $i(){let e=window.__heGallery;return!!e&&e.files.length>0}function Ct(e){So=e,bo||(document.addEventListener("click",Hi,!0),bo=!0,En()),!e&&S&&Tn();let t=e&&$i();for(let n of document.querySelectorAll(Eo))t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked}var Di=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,Ii=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,Ln=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,Ni=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function To(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!Di.test(t.hostname)}catch{return!1}}function Pt(e){return e.id&&Ni.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function Ri(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?Ii.test(r)?!0:To(r):!1}if(t==="IFRAME"){let r=e;if(Pt(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let o=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(o&&To(o))return!0;let a=r.getBoundingClientRect();return!o&&(a.width<=1||a.height<=1)||!o&&a.width===0&&a.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(Ln.test(n)||Ln.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function zi(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||Pt(t))return;let r=t.parentElement;t.remove(),t=r}}function Lo(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{Pt(r)||Ri(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(Pt(r))return;let o=typeof r.className=="string"?r.className:"";o&&Ln.test(o)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let o=r.parentElement;r.remove(),n+=1,o&&zi(o)}return{removed:n}}function Cn(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var Mt="hitomi-enhancer-sidebar",$t="hitomi-enh-btn",Co="hitomi-enhancer-page-css",Ho=1460,Dt=360,Ze=960,x=structuredClone(G),H=null,_=null,Mn={total:0,visible:0,types:{},languages:{}},$o=!1,K=null,me=null,ne=!1,Do={top:0,left:0},qi=null,Io=[],No=[],Se=()=>window.innerWidth>=Ho,Oi=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==de||t?.type!=="hitomi-enhancer:gallery"||(H=t,window.__heGallery=H,No.splice(0).forEach(n=>n(H)),qr(document,H),Ct(x.enhance.readerOverlay),x.enabled&&uo(H,Math.min(12,x.reader.preload+3)))});function Hn(e=1500){return H&&H.fileCount>0?Promise.resolve(H):(window.postMessage({channel:de,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(H),e);No.push(r=>{window.clearTimeout(n),t(r)})}))}function Ro(){if(document.getElementById(Co))return;let e=document.createElement("style");e.id=Co,e.textContent=`
#${Mt}{position:fixed;z-index:1000;display:none;background:#fff}
#${Mt}.he-embedded{display:block;top:0;right:0;width:${Dt}px;height:100vh}
#${Mt}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Dt}px}
@media (max-width:${Ho-1}px){body.he-sidebar-on{padding-right:0}}
body.he-sticky .container{overflow:visible !important}
body.he-sticky .navbar{position:sticky;top:0;z-index:900}
/* \u753B\u5ECA\u5BBD\u5EA6\u81EA\u9002\u5E94\uFF1A\u7AD9\u70B9\u628A .navbar/.container \u90FD\u5199\u6B7B max-width:1060px\uFF0C\u4E14
   \u300C@media (min-width:768px){.container{width:1060px}}\u300D\u628A\u5BBD\u5EA6\u9501\u6B7B\uFF0C\u5BBD\u5C4F\u4E24\u4FA7\u6C38\u8FDC\u7559\u767D\u3002
   \u8FD9\u91CC\u653E\u5F00\u4E0A\u9650\u3001\u8BA9\u5B83\u4EEC\u8DDF\u7740\u53EF\u7528\u5BBD\u5EA6\u8D70 \u2014\u2014 body.he-sidebar-on \u5DF2\u7ECF\u7528 padding-right \u8BA9\u51FA\u4FA7\u680F\uFF0C
   \u6240\u4EE5 width:auto \u5929\u7136\u5C31\u662F\u300C\u89C6\u53E3 - \u4FA7\u680F\u300D\uFF0C\u7A84\u5C4F\uFF08\u65E0\u4FA7\u680F\uFF09\u5C31\u662F\u6574\u6761\u89C6\u53E3\u3002 */
html.he-fluid .navbar,html.he-fluid .container{max-width:none;width:auto}
/* \u9876\u680F\u6536\u62E2\uFF1A\u7AD9\u70B9\u53EA\u5728 768px \u4EE5\u4E0B\u6536\u62E2\uFF0C769\u20131060 \u662F\u6B7B\u533A\uFF08nav \u4E0E\u641C\u7D22\u533A\u4E92\u76F8\u6324\u538B + \u51FA\u6A2A\u5411\u6EDA\u52A8\u6761\uFF09\u3002
   \u8FD9\u91CC\u8865\u4E00\u4E2A 960px \u65AD\u70B9\uFF0C\u884C\u4E3A\u5BF9\u9F50\u7AD9\u70B9\u81EA\u5DF1\u7684\u7A84\u5C4F\u65B9\u6848\uFF1Anav \u85CF\u8D77\u6765\u3001.drop-button \u9732\u51FA\u6765\u3001
   \u641C\u7D22\u533A\u6362\u5230\u7B2C\u4E8C\u884C\u3002\u7528 flex \u800C\u4E0D\u662F float \u2014\u2014 \u7AD9\u70B9\u7684 .header-table/.drop-button \u90FD\u662F float:right\uFF0C
   \u8981\u5B83\u4EEC\u6362\u884C\u5FC5\u987B clear\uFF0C\u800C clear \u4F1A\u8FDE\u5E26\u5F71\u54CD sticky\uFF1Bflex \u91CC order + 100% \u5BBD\u5EA6\u66F4\u5E72\u51C0\u3002 */
html.he-compact-nav .navbar{display:flex;flex-wrap:wrap;align-items:center;height:auto;min-height:40px;max-width:none;width:auto;padding:4px 8px;box-sizing:border-box;position:relative;background-size:auto 100%;background-repeat:repeat-x}
/* \u6536\u62E2\u6001\u8FD8\u5FC5\u987B\u89E3\u6389\u7AD9\u70B9\u300C@media (min-width:768px){.container{width:1060px}}\u300D\u90A3\u628A\u9501\uFF0C
   \u5426\u5219 769\u20131060 \u4E4B\u95F4\u5BB9\u5668\u4ECD\u662F 1060\uFF0C\u9875\u9762\u7EE7\u7EED\u51FA\u6A2A\u5411\u6EDA\u52A8\u6761\u3002 */
html.he-compact-nav .container{width:auto;max-width:none;margin:0}
html.he-compact-nav body.he-sticky .navbar{position:sticky;top:0}
html.he-compact-nav .navbar nav{display:none}
html.he-compact-nav .navbar nav.active{display:block;position:absolute;top:100%;left:0;right:0;margin:0;padding:6px 12px;z-index:99999;background:#29313d;border-radius:0 0 3px 3px}
html.he-compact-nav .navbar nav.active ul li{display:block}
html.he-compact-nav .navbar .drop-button{display:block;float:none;margin:0 0 0 auto}
html.he-compact-nav .navbar .header-table{float:none;display:flex;align-items:center;gap:8px;order:9;width:100%;margin:4px 0 0;padding:0;box-sizing:border-box}
/* \u7AD9\u70B9\u7528 display:table-cell + width:100% \u8BA9\u8F93\u5165\u6846\u5403\u6EE1\u5269\u4F59\u5BBD\u5EA6\uFF1B\u6536\u62E2\u6001\u7236\u7EA7\u53D8\u6210 flex\uFF0C
   \u8FD9\u91CC\u6539\u6210 flex:1\uFF0C\u5426\u5219 table-cell \u5728\u6CA1\u6709 table \u5305\u88F9\u65F6\u4F1A\u6309\u5185\u5BB9\u5BBD\u5EA6\u584C\u7F29\u3002 */
html.he-compact-nav .navbar .header-table .search-input{display:block;flex:1 1 auto;min-width:0;width:auto}
html.he-compact-nav .navbar .header-table #query-input{width:100%;box-sizing:border-box}
html.he-compact-nav .navbar .header-table #search-button{flex:0 0 auto;margin-left:0}
/* \u8BD1\u6587\u653E\u8FDB\u6807\u9898\u5185\u90E8\uFF0C\u8DDF\u968F\u6807\u9898\u7684\u5B57\u8272\u4E0E\u5185\u8FB9\u8DDD\uFF0C\u53EA\u7F29\u5C0F\u5B57\u53F7 */
.he-tr-title{display:block;margin:1px 0 0;font-size:.72em;line-height:1.45;font-weight:400;opacity:.92;text-transform:none;letter-spacing:0;white-space:normal;word-break:break-word}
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
`,document.head.appendChild(e)}function Gi(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function $n(){if(K?.isConnected&&me)return;K=document.createElement("aside"),K.id=Mt,document.body.appendChild(K);let e=K.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(Cr),e.adoptedStyleSheets=[t],Gi(e),me=document.createElement("div"),me.style.height="100%",e.appendChild(me)}function be(){if(!K)return;let e=Se(),t=e?x.ui.sidebarOpen:ne;K.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!Oi())}function Ht(){let e=document.documentElement,t=window.innerWidth<Ze,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-fluid",window.innerWidth>=Ze),n}function re(){if(!me)return;let e=Se();if(!(e?x.ui.sidebarOpen:ne)){Ut(null,me);return}Ut(i(Lr,{settings:x,stats:Mn,gallery:H,pageTags:Io,progress:_,mode:e?"embedded":"drawer",position:Do,onPatch:n=>{x=n(x),xe(x),be(),et(),re()},onReplace:n=>{x=n,xe(x),be(),et(),re()},onDownload:()=>void jo(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(x={...x,ui:{...x.ui,sidebarOpen:!1}},xe(x)):ne=!1,be(),re()}}),me)}function Fi(e){if($n(),Se())x={...x,ui:{...x.ui,sidebarOpen:!x.ui.sidebarOpen}},xe(x);else{let t=e.getBoundingClientRect();Do={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Dt),window.innerWidth-Dt-8))},ne=!ne}be(),re(),!H&&Pn()&&Hn().then(()=>re())}function zo(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Pn(){return/-\d+\.html$/.test(location.pathname)}function Ve(){let e=window.innerWidth<Ze,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let r=document.getElementById($t);if(r){if(e?r.previousElementSibling===n:r.parentElement===t)return;r.remove()}let o=document.createElement("li");o.id=$t;let a=document.createElement("a");a.textContent=zo()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",l=>{l.preventDefault(),Fi(a)}),o.appendChild(a),e?(o.style.cssText="display:block;margin:0 0 0 4px;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function Bi(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function ji(){return zo()?"\u4E0B\u8F7D":"Download"}function qo(e,t){e.textContent!==t&&(e.textContent=t)}function An(e){let t=document.querySelector("#dl-button");t&&qo(t.querySelector("h1")??t,e)}var Po=0,Qe=!1,Re="";function Dn(){return _?`${_.active?1:0}|${_.cancelled?1:0}|${_.total}|${_.done}|${_.failed}|${_.phase??""}`:""}function Ui(e){window.clearTimeout(Po),Qe=!0,An(e),Po=window.setTimeout(()=>{Qe=!1,Re=Dn(),In(),Rn()},3e3)}function In(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Dn();if(_?.active){Re=t,An("\u53D6\u6D88\u4E0B\u8F7D");return}if(!Qe){if(_&&_.total>0&&t!==Re){Re=t,Ui(_.cancelled?"\u5DF2\u53D6\u6D88":_.failed>0?`\u5931\u8D25 ${_.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Re=t,An(ji())}}function Wi(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{wrap:n,fill:r,text:o}}function Oo(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let o=document.createElement("div");o.className="ui-progressbar-overlay",t.appendChild(o)}}else r&&r.remove()}function Ki(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Nn(){_?.active&&chrome.runtime.sendMessage({type:`${de}:cancel-download`}).catch(()=>{})}function Go(){return!!_?.active||Qe}function Fo(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function Ao(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),Nn()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Yi(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Ji(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{_?.active&&(t.target?.closest?.(".he-dl-cancel")||Yi(t)&&(t.preventDefault(),Nn()))},!0))}function Rn(){let e=document.querySelector("#progressbar");if(!e)return;Ji();let t=!!_?.active;if(Fo(Go()),!(!!_&&(t||Qe))){e.style.display!=="none"&&(e.style.display="none"),Ao(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=Wi(e);if(!r||!_)return;let o=_.total?Math.round(_.done/_.total*100):0,a=Ki(_),l=a||!_.active&&!_.cancelled?"100%":`${o}%`,c=`${_.done}/${_.total}`,f=_.active?_.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:_.cancelled?"\u5DF2\u53D6\u6D88":_.failed>0?`\u5931\u8D25 ${_.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==l&&(r.fill.style.width=l),Oo(r.wrap,r.fill,a),Ao(e,t),qo(r.text,f),_.lastError?e.title!==_.lastError&&(e.title=_.lastError):e.title&&e.removeAttribute("title")}function Mo(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),_?.active){Nn();return}jo()},!0)),In(),Fo(Go()))}function Bo(){if(!x.adblock.enabled){Cn(!1,0);return}try{let t=Lo(document);Cn(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function Xi(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&Oo(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Vi(){document.getElementById($t)?.remove(),K?.remove(),K=null,me=null;try{Ct(!1),yn(!1),Xi()}catch{}document.documentElement.classList.remove("he-reading"),document.documentElement.dataset.heOff="1"}var At=!0;function et(){try{if(!x.enabled){At&&(At=!1,Vi());return}At||(At=!0,delete document.documentElement.dataset.heOff,$n(),Ve()),cn(),Ro(),Ht()&&Ve(),Bo();let e=sn(document,x);Mn=e.stats,$o=e.allHidden,ln(document,x.highlight),Or(document,x.enhance),Io=Dr(document).map(t=>({...t,label:Jr(t.slug,t.kind,x.translate)})),yn(x.enhance.seamless),Ct(x.enhance.readerOverlay),Qr(document,x.translate),(Se()?x.ui.sidebarOpen:ne)&&re(),Qi()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Zi(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Qi(){if(!x.filter.enabled||!x.filter.autoNext||!$o||!Zi())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function jo(){if(H||(H=await Hn(2e3)),!H)return;let t=(x.download.format==="avif"&&H.filesAvif.some(n=>n.url)?H.filesAvif:H.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:H.title,files:t,concurrency:x.download.concurrency,archive:x.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(Pn()&&!H&&(H=await Hn(2e3)),n({gallery:H,stats:Mn,isDetail:Pn()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(_=e.downloadProgress.newValue??null,In(),Rn()),e.settings&&(x=Ue(e.settings.newValue),et(),be()))});async function es(){x=await Ce(),_=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Re=Dn(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(c=>{qi=c?.windowId??null}).catch(()=>{}),cn(),Ro(),$r(),Bi(),$n(),Ht(),Ve(),Mo(),Rn(),be(),re(),et();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{if(t=0,!x.enabled)return;Ve(),Mo(),Bo();let c=document.querySelector(".gallery-content");if(!c)return;let f=c.children.length;f!==n&&(n=f,zr(),et())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,a=Se(),l=window.innerWidth<Ze;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{let c=Se(),f=window.innerWidth<Ze;c!==a&&(a=c,ne=!1),(f!==l||c!==l)&&(l=f,Ht(),Ve()),Ht(),be(),re()},200)}),document.addEventListener("click",c=>{if(Se()||!ne)return;let f=c.composedPath();if(K&&f.includes(K))return;let d=document.getElementById($t);d&&f.includes(d)||(ne=!1,be(),re())},!0)}es();})();
