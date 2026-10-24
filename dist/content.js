"use strict";(()=>{var Ke,k,nn,Dr,te,Zt,rn,on,pt,Be,Ce,an,bt,gt,mt,Nr,We={},Ye=[],$r=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ve=Array.isArray;function W(e,t){for(var n in t)e[n]=t[n];return e}function _t(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Rr(e,t,n){var r,o,a,l={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:l[a]=t[a];if(arguments.length>2&&(l.children=arguments.length>3?Ke.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)l[a]===void 0&&(l[a]=e.defaultProps[a]);return Ge(e,l,r,o,null)}function Ge(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++nn,__i:-1,__u:0};return o==null&&k.vnode!=null&&k.vnode(a),a}function ne(e){return e.children}function Ue(e,t){this.props=e,this.context=t}function ue(e,t){if(t==null)return e.__?ue(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ue(e):null}function Ir(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=W({},t);a.__v=t.__v+1,k.vnode&&k.vnode(a),vt(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ue(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,un(r,a,o),t.__e=t.__=null,a.__e!=n&&ln(a)}}function ln(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),ln(e)}function Qt(e){(!e.__d&&(e.__d=!0)&&te.push(e)&&!Je.__r++||Zt!=k.debounceRendering)&&((Zt=k.debounceRendering)||rn)(Je)}function Je(){try{for(var e,t=1;te.length;)te.length>t&&te.sort(on),e=te.shift(),t=te.length,Ir(e)}finally{te.length=Je.__r=0}}function sn(e,t,n,r,o,a,l,c,f,d,h){var b,u,p,E,R,P,C=r&&r.__k||Ye,x=t.length;for(f=zr(n,t,C,f,x),b=0;b<x;b++)(p=n.__k[b])!=null&&(u=p.__i!=-1&&C[p.__i]||We,p.__i=b,P=vt(e,p,u,o,a,l,c,f,d,h),E=p.__e,p.ref&&u.ref!=p.ref&&(u.ref&&yt(u.ref,null,p),h.push(p.ref,p.__c||E,p)),R==null&&E!=null&&(R=E),4&p.__u?(f=cn(p,f,e),u.__e&&(u.__e=null)):typeof p.type=="function"&&P!==void 0?f=P:E&&(f=E.nextSibling),p.__u&=-7);return n.__e=R,f}function zr(e,t,n,r,o){var a,l,c,f,d,h=n.length,b=h,u=0;for(e.__k=new Array(o),a=0;a<o;a++)(l=t[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[a]=Ge(null,l,null,null,null):Ve(l)?l=e.__k[a]=Ge(ne,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[a]=Ge(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[a]=l,f=a+u,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=qr(l,n,f,b))!=-1&&(b--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>h?u--:o<h&&u++),typeof l.type!="function"&&(l.__u|=4)):d!=f&&(d==f-1?u--:d==f+1?u++:(d>f?u--:u++,l.__u|=4))):e.__k[a]=null;if(b)for(a=0;a<h;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=ue(c)),hn(c,c));return r}function cn(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=cn(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ue(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function qr(e,t,n,r){var o,a,l,c=e.key,f=e.type,d=t[n],h=d!=null&&(2&d.__u)==0;if(d===null&&c==null||h&&c==d.key&&f==d.type)return n;if(r>(h?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[l=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&f==d.type)return l}return-1}function en(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||$r.test(t)?n:n+"px"}function je(e,t,n,r,o){var a,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||en(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||en(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(an,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[Ce]=r[Ce]:(n[Ce]=bt,e.addEventListener(t,a?mt:gt,a)):e.removeEventListener(t,a?mt:gt,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function tn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Be]==null)t[Be]=bt++;else if(t[Be]<n[Ce])return;return n(k.event?k.event(t):t)}}}function vt(e,t,n,r,o,a,l,c,f,d){var h,b,u,p,E,R,P,C,x,q,Z,U,se,qe,_e,Le,O=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),a=[c=t.__e=n.__e]),(h=k.__b)&&h(t);e:if(typeof O=="function"){b=l.length;try{if(x=t.props,q=O.prototype&&O.prototype.render,Z=(h=O.contextType)&&r[h.__c],U=h?Z?Z.props.value:h.__:r,n.__c?C=(u=t.__c=n.__c).__=u.__E:(q?t.__c=u=new O(x,U):(t.__c=u=new Ue(x,U),u.constructor=O,u.render=Or),Z&&Z.sub(u),u.state||(u.state={}),u.__n=r,p=u.__d=!0,u.__h=[],u._sb=[]),q&&u.__s==null&&(u.__s=u.state),q&&O.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=W({},u.__s)),W(u.__s,O.getDerivedStateFromProps(x,u.__s))),E=u.props,R=u.state,u.__v=t,p)q&&O.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),q&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(q&&O.getDerivedStateFromProps==null&&x!==E&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(x,U),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(x,u.__s,U)===!1){t.__v!=n.__v&&(u.props=x,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Q){Q&&(Q.__=t)}),Ye.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&l.push(u),c=ue(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(x,u.__s,U),q&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(E,R,P)})}if(u.context=U,u.props=x,u.__P=e,u.__e=!1,se=k.__r,qe=0,q)u.state=u.__s,u.__d=!1,se&&se(t),h=u.render(u.props,u.state,u.context),Ye.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,se&&se(t),h=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++qe<25);u.state=u.__s,u.getChildContext!=null&&(r=W(W({},r),u.getChildContext())),q&&!p&&u.getSnapshotBeforeUpdate!=null&&(P=u.getSnapshotBeforeUpdate(E,R)),_e=h!=null&&h.type===ne&&h.key==null?fn(h.props.children):h,c=sn(e,Ve(_e)?_e:[_e],t,n,r,o,a,l,c,f,d),u.base=t.__e,t.__u&=-161,u.__h.length&&l.push(u),C&&(u.__E=u.__=null)}catch(Q){if(l.length=b,t.__v=null,f||a!=null){if(Q.then){for(t.__u|=f?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(Le=a.length;Le--;)_t(a[Le])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Q.then||dn(t),k.__e(Q,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Fr(n.__e,t,n,r,o,a,l,f,d);return(h=k.diffed)&&h(t),128&t.__u?void 0:c}function dn(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(dn))}function un(e,t,n){for(var r=0;r<n.length;r++)yt(n[r],n[++r],n[++r]);k.__c&&k.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){k.__e(a,o.__v)}})}function fn(e){return typeof e!="object"||e==null||e.__b>0?e:Ve(e)?e.map(fn):e.constructor!==void 0?null:W({},e)}function Fr(e,t,n,r,o,a,l,c,f){var d,h,b,u,p,E,R,P=n.props||We,C=t.props,x=t.type;if(x=="svg"?o="http://www.w3.org/2000/svg":x=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((p=a[d])&&"setAttribute"in p==!!x&&(x?p.localName==x:p.nodeType==3)){e=p,a[d]=null;break}}if(e==null){if(x==null)return document.createTextNode(C);e=document.createElementNS(o,x,C.is&&C),c&&(k.__m&&k.__m(t,a),c=!1),a=null}if(x==null)P===C||c&&e.data==C||(e.data=C);else{if(a=x=="textarea"&&C.defaultValue!=null?null:a&&Ke.call(e.childNodes),!c&&a!=null)for(P={},d=0;d<e.attributes.length;d++)P[(p=e.attributes[d]).name]=p.value;for(d in P)p=P[d],d=="dangerouslySetInnerHTML"?b=p:d=="children"||d in C||d=="value"&&"defaultValue"in C||d=="checked"&&"defaultChecked"in C||je(e,d,null,p,o);for(d in C)p=C[d],d=="children"?u=p:d=="dangerouslySetInnerHTML"?h=p:d=="value"?E=p:d=="checked"?R=p:c&&typeof p!="function"||P[d]===p||je(e,d,p,P[d],o);if(h)c||b&&(h.__html==b.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(b&&(e.innerHTML=""),sn(t.type=="template"?e.content:e,Ve(u)?u:[u],t,n,r,x=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,l,a?a[0]:n.__k&&ue(n,0),c,f),a!=null)for(d=a.length;d--;)_t(a[d]);c&&x!="textarea"||(d="value",x=="progress"&&E==null?e.removeAttribute("value"):E!=null&&(E!==e[d]||x=="progress"&&!E||x=="option"&&E!=P[d])&&je(e,d,E,P[d],o),d="checked",R!=null&&R!=e[d]&&je(e,d,R,P[d],o))}return e}function yt(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){k.__e(o,n)}}function hn(e,t,n){var r,o;if(k.unmount&&k.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||yt(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){k.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&hn(r[o],t,n||typeof e.type!="function");n||_t(e.__e),e.__c=e.__=e.__e=void 0}function Or(e,t,n){return this.constructor(e,n)}function xt(e,t,n){var r,o,a,l;t==document&&(t=document.documentElement),k.__&&k.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],l=[],vt(t,e=(!r&&n||t).__k=Rr(ne,null,[e]),o||We,We,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?Ke.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,l),un(a,e,l),e.props.children=null}Ke=Ye.slice,k={__e:function(e,t,n,r){for(var o,a,l;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),l=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),l=o.__d),l)return o.__E=o}catch(c){e=c}throw e}},nn=0,Dr=function(e){return e!=null&&e.constructor===void 0},Ue.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=W({},this.state),typeof e=="function"&&(e=e(W({},n),this.props)),e&&W(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Qt(this))},Ue.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Qt(this))},Ue.prototype.render=ne,te=[],rn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,on=function(e,t){return e.__v.__b-t.__v.__b},Je.__r=0,pt=Math.random().toString(8),Be="__d"+pt,Ce="__a"+pt,an=/(PointerCapture)$|Capture$/i,bt=0,gt=tn(!1),mt=tn(!0),Nr=0;var Pe,M,wt,pn,Ze=0,wn=[],H=k,gn=H.__b,mn=H.__r,bn=H.diffed,_n=H.__c,vn=H.unmount,yn=H.__;function Et(e,t){H.__h&&H.__h(M,e,Ze||t),Ze=0;var n=M.__H||(M.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function j(e){return Ze=1,jr(En,e)}function jr(e,t,n){var r=Et(Pe++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):En(void 0,t),function(c){var f=r.__N?r.__N[0]:r.__[0],d=r.t(f,c);f!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=M,!M.__f)){var o=function(c,f,d){if(!r.__c.__H)return!0;var h=!1,b=r.__c.props!==c;if(r.__c.__H.__.some(function(p){if(p.__N){h=!0;var E=p.__[0];p.__=p.__N,p.__N=void 0,E!==p.__[0]&&(b=!0)}}),a){var u=a.call(this,c,f,d);return h?u||b:u}return!h||b};M.__f=!0;var a=M.shouldComponentUpdate,l=M.componentWillUpdate;M.componentWillUpdate=function(c,f,d){if(this.__e){var h=a;a=void 0,o(c,f,d),a=h}l&&l.call(this,c,f,d)},M.shouldComponentUpdate=o}return r.__N||r.__}function Qe(e,t){var n=Et(Pe++,3);!H.__s&&kn(n.__H,t)&&(n.__=e,n.u=t,M.__H.__h.push(n))}function Me(e){return Ze=5,Br(function(){return{current:e}},[])}function Br(e,t){var n=Et(Pe++,7);return kn(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Gr(){for(var e;e=wn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Xe),t.__h.some(kt),t.__h=[]}catch(n){t.__h=[],H.__e(n,e.__v)}}}H.__b=function(e){M=null,gn&&gn(e)},H.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),yn&&yn(e,t)},H.__r=function(e){mn&&mn(e),Pe=0;var t=(M=e.__c).__H;t&&(wt===M?(t.__h=[],M.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Xe),t.__h.some(kt),t.__h=[],Pe=0)),wt=M},H.diffed=function(e){bn&&bn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(wn.push(t)!==1&&pn===H.requestAnimationFrame||((pn=H.requestAnimationFrame)||Ur)(Gr)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),wt=M=null},H.__c=function(e,t){t.some(function(n){try{n.__h.some(Xe),n.__h=n.__h.filter(function(r){return!r.__||kt(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],H.__e(r,n.__v)}}),_n&&_n(e,t)},H.unmount=function(e){vn&&vn(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Xe(r)}catch(o){t=o}}),n.__H=void 0,t&&H.__e(t,n.__v))};var xn=typeof requestAnimationFrame=="function";function Ur(e){var t,n=function(){clearTimeout(r),xn&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);xn&&(t=requestAnimationFrame(n))}function Xe(e){var t=M,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),M=t}function kt(e){var t=M;e.__c=e.__(),M=t}function kn(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function En(e,t){return typeof t=="function"?t(e):t}var fe="hitomi-enhancer",Tn=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Sn=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],F={filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[]},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,wheelNav:!1,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},reader:{mode:"scroll",fit:"width",preload:3,shortcuts:!0},ui:{sidebarOpen:!0}},Tt="dl:job:",et="dl:history",re="ehtag:dict";function tt(e){return e.split(/[,，\n]+/).map(t=>t.trim().toLowerCase()).filter(Boolean)}function B(e,t,n){return Math.min(Math.max(e,t),n)}function Ln(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=Ln(a,o):o!==void 0&&(n[r]=o)}return n}function Wr(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:Array.isArray(t.blacklist)?t.blacklist:[],types:[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:B(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function He(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return Wr(t);let n=Ln(structuredClone(F),t);return n.download.concurrency=B(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=B(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=B(Number(n.download.historyLimit)||0,0,100),n.reader.preload=B(Number(n.reader.preload)||3,1,10),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["width","height","original"].includes(n.reader.fit)||(n.reader.fit="width"),n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n}var St="readerScrollMigrated";async function nt(){try{let e=await chrome.storage.local.get(["settings",St]),t=He(e.settings);return e[St]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),await chrome.storage.local.set({settings:t,[St]:!0})),t}catch{return structuredClone(F)}}async function Ae(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Yr=0,sa=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var l,c,f=t;if("ref"in f)for(c in f={},t)c=="ref"?l=t[c]:f[c]=t[c];var d={type:e,props:f,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Yr,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)f[c]===void 0&&(f[c]=l[c]);return k.vnode&&k.vnode(d),d}var Jr=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Kr={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"};function z({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function Vr(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Cn(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function ye(e){let[t,n]=j(String(e.value)),r=Me(!1),o=Me(!1),a=Me(!1);Qe(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let f=c.trim(),d=f===""?NaN:Number(f);if(!Number.isFinite(d)){n(String(e.value));return}let h=Vr(d,e.min,e.max);n(String(h)),h!==e.value&&e.onChange(h)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let f=c.target;if(c.isComposing)return;let d=Cn(f.value);/^-?\d*$/.test(d)?(d!==f.value&&(f.value=d),o.current=!0,n(d)):f.value=t},onCompositionEnd:c=>{let f=c.target,d=Cn(f.value).replace(/\D/g,"");f.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let f=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}l(f.value)},onKeyDown:c=>{let f=c.target;c.key==="Enter"?f.blur():c.key==="Escape"&&(a.current=!0,f.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Pn(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function Mn(e){let[t,n]=j("filter"),[r,o]=j(""),[a,l]=j(!1),c=Me(null),[f,d]=j(""),[h,b]=j(!1),[u,p]=j(""),[E,R]=j("\u8BFB\u53D6\u4E2D\u2026"),[P,C]=j([]),[x,q]=j(null),[Z,U]=j(""),se=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5";Qe(()=>{(async()=>{try{let s=await chrome.storage.local.get(re);R(se(s[re]))}catch{R("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Qe(()=>{(async()=>{try{let s=[et];e.gallery&&s.push(`${Tt}${e.gallery.galleryid}`);let g=await chrome.storage.local.get(s),N=g[et];C(Array.isArray(N)?N:[]);let ee=e.gallery?g[`${Tt}${e.gallery.galleryid}`]:void 0;q(ee??null)}catch{C([]),q(null)}})()},[e.progress,e.gallery]);async function qe(){if(e.gallery){U("");try{await chrome.runtime.sendMessage({type:`${fe}:retry-failed`,galleryid:e.gallery.galleryid}),U("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){U(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function _e(){b(!0),p("");try{let s=await chrome.runtime.sendMessage({type:`${fe}:dict-update`});s?.ok?(p(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),R(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{b(!1)}}async function Le(){try{await chrome.storage.local.set({[et]:[]}),C([])}catch{}}function O(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},g=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),N=URL.createObjectURL(g),ee=document.createElement("a");ee.href=N,ee.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,ee.click(),window.setTimeout(()=>URL.revokeObjectURL(N),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Q(s){let g=s.target,N=g.files?.[0];if(g.value="",!!N)try{let ee=JSON.parse(await N.text()),Ar=He(ee.settings??ee);e.onReplace(Ar),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let _=e.settings,{stats:Fe,gallery:Oe,progress:D}=e,Vt=D&&D.total>0?Math.round(D.done/D.total*100):0,ce=(s,g)=>e.onPatch(N=>({...N,filter:{...N.filter,[s]:g}})),ve=(s,g)=>e.onPatch(N=>({...N,enhance:{...N.enhance,[s]:g}})),de=(s,g)=>e.onPatch(N=>({...N,reader:{...N.reader,[s]:g}})),Xt=(s,g)=>s.includes(g)?s.filter(N=>N!==g):[...s,g],ft=r.trim().toLowerCase(),ht=Sn.filter(s=>!ft||s.label.toLowerCase().includes(ft)||s.key.includes(ft)),Hr=a||r?ht:ht.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]}),i("div",{class:"tabs",children:Jr.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(z,{checked:_.filter.enabled,onChange:s=>ce("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Fe.visible," / ",Fe.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Pn,{options:Tn.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:_.filter.types,counts:Fe.types,onToggle:s=>ce("types",Xt(_.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>o(s.target.value)}),i(Pn,{options:Hr.map(s=>({key:s.key,label:s.label,title:s.key})),selected:_.filter.languages,counts:Fe.languages,onToggle:s=>ce("languages",Xt(_.filter.languages,s))}),!a&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",ht.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(ye,{value:_.filter.minPages,min:0,max:9999,onChange:s=>ce("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(ye,{value:_.filter.maxPages,min:0,max:9999,onChange:s=>ce("maxPages",s)})]}),i("div",{class:"sec",children:"\u6807\u7B7E\u9ED1\u540D\u5355"}),i("textarea",{placeholder:"\u4F8B\uFF1Asole male, guro, \u7537\u6027\u5411",defaultValue:_.filter.blacklist.join(", "),onInput:s=>ce("blacklist",tt(s.target.value))}),i("div",{class:"hint",children:"\u5339\u914D\u6807\u7B7E / \u4F5C\u8005 / \u7CFB\u5217 / \u89D2\u8272 / \u7C7B\u578B / \u8BED\u8A00\uFF0C\u652F\u6301\u88F8\u540D\uFF08apron\uFF09\u548C\u5168 slug\uFF08female:apron\uFF09\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(z,{checked:_.filter.autoNext,onChange:s=>ce("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:"sec",children:["\u559C\u597D\u6807\u7B7E",i("em",{children:"\u7EFF\u8272\u9AD8\u4EAE"})]}),i("textarea",{placeholder:"\u4F8B\uFF1Afemales only, stockings",defaultValue:_.highlight.favorite.join(", "),onInput:s=>e.onPatch(g=>({...g,highlight:{...g.highlight,favorite:tt(s.target.value)}}))}),i("div",{class:"sec",children:["\u538C\u6076\u6807\u7B7E",i("em",{children:"\u7EA2\u8272\u9AD8\u4EAE"})]}),i("textarea",{placeholder:"\u4F8B\uFF1Aguro, scat",defaultValue:_.highlight.disliked.join(", "),onInput:s=>e.onPatch(g=>({...g,highlight:{...g.highlight,disliked:tt(s.target.value)}}))}),i("div",{class:"hint",children:["\u652F\u6301 ",i("code",{children:"a & b"}),"\uFF08\u540C\u65F6\u6EE1\u8DB3\uFF09\u4E0E ",i("code",{children:"a | b"}),"\uFF08\u4EFB\u4E00\u6EE1\u8DB3\uFF09\uFF0C\u4F8B\u5982 ",i("code",{children:"stockings & maid | kimono"}),"\u3002"]})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(z,{checked:_.enhance.expandTags,onChange:s=>ve("expandTags",s)})]}),i("div",{class:"hint",children:"\u5217\u8868\u5361\u7247\u9ED8\u8BA4\u53EA\u663E\u793A 10 \u4E2A\u6807\u7B7E\uFF0C\u5F00\u542F\u540E\u79FB\u9664\u672B\u5C3E\u7701\u7565\u53F7\u5E76\u5168\u90E8\u5C55\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(z,{checked:_.enhance.showPages,onChange:s=>ve("showPages",s)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),i(z,{checked:_.enhance.previewNewTab,onChange:s=>ve("previewNewTab",s)})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(z,{checked:_.enhance.pageJump,onChange:s=>ve("pageJump",s)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6EDA\u8F6E\u5FEB\u6ED1\u81EA\u52A8\u7FFB\u9875"}),i(z,{checked:_.enhance.wheelNav,onChange:s=>ve("wheelNav",s)})]}),i("div",{class:"hint",children:"\u6EDA\u5230\u5E95\u90E8\u7FFB\u9875\u6761\u53EF\u89C1\u65F6\uFF0C\u8FDE\u7EED\u4E24\u6B21\u5FEB\u901F\u4E0B\u6ED1\u76F4\u63A5\u8FDB\u5165\u4E0B\u4E00\u9875\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(z,{checked:_.enhance.readerOverlay,onChange:s=>ve("readerOverlay",s)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:_.reader.mode==="paged"?"on":"",onClick:()=>de("mode","paged"),children:"\u5206\u9875"}),i("button",{class:_.reader.mode==="scroll"?"on":"",onClick:()=>de("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:_.reader.fit==="width"?"on":"",onClick:()=>de("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:_.reader.fit==="height"?"on":"",onClick:()=>de("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:_.reader.fit==="original"?"on":"",onClick:()=>de("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(ye,{value:_.reader.preload,min:1,max:10,onChange:s=>de("preload",s),suffix:"\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(z,{checked:_.reader.shortcuts,onChange:s=>de("shortcuts",s)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(z,{checked:_.translate.ui,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,ui:s}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(z,{checked:_.translate.tags,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,tags:s}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(z,{checked:_.translate.titles,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,titles:s}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:_.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:_.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:_.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:_.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:_.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:_.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(z,{checked:_.translate.offlineDict,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:s}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:E})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:h,onClick:_e,children:h?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),u?i("div",{class:"hint",children:u}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:Oe?`${Oe.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:_.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:_.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(z,{checked:_.download.archive==="zip",onChange:s=>e.onPatch(g=>({...g,download:{...g.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(ye,{value:_.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,concurrency:s}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(ye,{value:_.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:s}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:D?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!Oe||Oe.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),D&&(D.active||D.done+D.failed>0)?i(ne,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${Vt}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[D.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${D.done} \xB7 \u5931\u8D25 ${D.failed} \xB7 \u5171 ${D.total}`,D.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[Vt,"%"]})]}),D.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",D.effectiveConcurrency]}):null,D.lastError?i("div",{class:"hint err",children:D.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(z,{checked:_.download.resume,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,resume:s}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(x?.failedNames?.length??0)>0&&!D?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:qe,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",x?.failedNames?.length,"\uFF09"]})}):null,Z?i("div",{class:"hint",children:Z}):null,P.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:P.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",Kr[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(ye,{value:_.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:s}}))})]}),P.length>0?i("button",{class:"btn",onClick:Le,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:O,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Q}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),f?i("div",{class:"hint",children:f}):null]}):null]})}var Hn=`:host {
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
`;var Zr=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Qr=["dj","manga","acg","cg","imageset","anime"],Dn=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Nn(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function eo(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=Dn.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=Nn(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function to(e){let t=Qr.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:eo(e),pages:o}}function no(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function An(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function ro(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>no(n,t.blacklist)))}function $n(e,t){let n=[...e.querySelectorAll(Zr)],r=t.filter,o={total:n.length,visible:0,types:{},languages:{}},a=0;return n.forEach(l=>{let c=to(l);c.type&&(o.types[c.type]=(o.types[c.type]??0)+1),c.language&&(o.languages[c.language]=(o.languages[c.language]??0)+1);let f=!r.enabled||ro(c,r),d=f?"":"none";l.style.display!==d&&(l.style.display=d),f?o.visible++:a++}),{stats:o,hidden:a,allHidden:n.length>0&&o.visible===0}}var oo=["he-fav","he-dis"];function Rn(e,t){let n=e.querySelectorAll(".gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a");if(t.favorite.length===0&&t.disliked.length===0){n.forEach(r=>r.classList.remove(...oo));return}n.forEach(r=>{let o=Dn.exec(r.getAttribute("href")??"");if(!o)return;let a=o[1].toLowerCase(),l=Nn(o[2]),c=[l,a==="tag"&&l.includes(":")?l.slice(l.indexOf(":")+1):l],f=t.favorite.some(h=>An(h,c)),d=t.disliked.some(h=>An(h,c));r.classList.toggle("he-fav",f&&!d),r.classList.toggle("he-dis",d)})}var ao=`
.he-fav{background-color:#3fb950 !important;color:#fff !important}
.he-fav:hover{background-color:#2ea043 !important}
.he-dis{background-color:#f85149 !important;color:#fff !important}
.he-dis:hover{background-color:#da3633 !important}
.he-pages{display:inline-block;margin-left:6px;padding:0 5px;border-radius:4px;background:#2563eb;color:#fff;font-size:11px;font-style:normal;vertical-align:middle}
.he-jump{width:62px;margin-left:8px;padding:2px 6px;border:1px solid #d0d7de;border-radius:5px;font-size:12px}
/* \u5217\u8868\u6807\u9898\u81EA\u52A8\u6362\u884C\uFF08\u5BF9\u9F50 430203 \u7684\u884C\u4E3A\uFF09 */
.gallery-content > div > h1.lillie{white-space:normal}
#gallery-brand{white-space:normal;word-break:break-word}
/* \u6807\u7B7E\u6298\u53E0\u5207\u6362\u5668 */
.he-tag-toggle a{cursor:pointer;font-weight:600;color:#30425f}
.he-tag-toggle a:hover{text-decoration:underline}
#progressbar{margin:6px auto;max-width:460px;text-align:center}
.he-track{height:8px;background:#e5e7eb;border-radius:999px;overflow:hidden}
.he-fill{height:100%;width:0;background:linear-gradient(90deg,#2563eb,#60a5fa);transition:width .25s}
.he-text{display:inline-block;margin-top:4px;font-size:12px;color:#57606a}
/* \u5217\u8868\u7F29\u7565\u56FE\u5782\u76F4\u5C45\u4E2D\uFF08\u4E0D\u540C\u957F\u5BBD\u6BD4\u7684\u5C01\u9762\u4E0D\u518D\u9876\u5BF9\u9F50\uFF09 */
.gallery-content .dj-img1{display:flex;align-items:center;justify-content:center}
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
`;function Lt(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=ao,document.head.appendChild(e)}var io=/-(\d+)\.html$/,lo=".relatedtags ul, .artist-list ul, .series-list ul";function so(e,t){t&&e.querySelectorAll(lo).forEach(n=>{if(n.dataset.heFold==="1")return;let r=[...n.children],o=r.find(h=>(h.textContent??"").trim().replace(/\./g,"")===""&&(h.textContent??"").includes(".")),a=r.filter(h=>h.classList.contains("hidden-list-item"));if(!o&&a.length===0)return;n.dataset.heFold="1";let l=a.length;o&&(o.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let f=document.createElement("a");f.setAttribute("role","button"),f.tabIndex=0,f.textContent=l>0?`\u5C55\u5F00 +${l}`:"\u5C55\u5F00";let d=h=>{h?n.querySelectorAll("li.hidden-list-item").forEach(b=>{b.classList.remove("hidden-list-item"),b.dataset.heWasHidden="1"}):n.querySelectorAll("li[data-he-was-hidden]").forEach(b=>{b.classList.add("hidden-list-item"),delete b.dataset.heWasHidden}),f.textContent=h?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};f.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation();let b=n.dataset.heOpen!=="1";n.dataset.heOpen=b?"1":"0",d(b)}),c.appendChild(f),n.appendChild(c)})}function co(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function uo(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let l=Number(o.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(o)}function fo(e){let t=e.querySelector('a[href$=".html"]'),n=t?io.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function zn(e,t){if(e.dataset.hePages=String(t),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`${t}P`;let o=n.querySelector("a");o?o.after(r):n.insertBefore(r,n.firstChild)}var Pt=new Map,In=new Set,oe=null,De=[],Ct=!1;async function qn(){if(Ct||De.length===0)return;Ct=!0;let e=De.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let r=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:o,card:a}of e){let l=r[String(o)];l&&l>0&&(Pt.set(o,l),zn(a,l))}}catch{}finally{Ct=!1,De.length>0&&qn()}}function ho(e){let t=fo(e);if(!(!t||In.has(t))){if(Pt.has(t)){zn(e,Pt.get(t));return}In.add(t),De.push({id:t,card:e}),qn()}}function Fn(){oe?.disconnect(),oe=null,De=[]}function po(e,t){if(!t){oe?.disconnect(),oe=null;return}oe||(oe=new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&(ho(r.target),oe?.unobserve(r.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&oe.observe(n)})}function On(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount}) `,n.prepend(r)}function jn(e,t){t.expandTags&&so(e,!0),co(e,t.previewNewTab),uo(e,t.pageJump),po(e,t.showPages)}var go=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function mo(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function Bn(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(go.has(o))return o}}function Gn(e,t,n){if(!e?.map)return;let r=mo(t);if(r){if(n){let o=e.map[`${n.toLowerCase()}:${r}`];if(o)return o}return e.map[r]}}var Un={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},xe=(e,t)=>`${t}|${e}`,Ht="translateCache",Y={},Wn=!1,Yn=0;async function Kn(){if(!Wn){try{Y=(await chrome.storage.local.get(Ht))[Ht]??{}}catch{Y={}}Wn=!0}}function bo(){window.clearTimeout(Yn),Yn=window.setTimeout(()=>{chrome.storage.local.set({[Ht]:Y}).catch(()=>{})},1500)}var ot=null,rt=null,At=null;function Vn(){return rt||(rt=(async()=>{try{ot=(await chrome.storage.local.get(re))[re]??null}catch{ot=null}})()),rt}Vn();function _o(e){return e.offlineDict&&e.target==="zh-Hans"?ot:null}async function Xn(e,t){let n=[...new Set(e)].filter(o=>!Y[xe(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,l])=>l);for(let[l,c]of a)Y[xe(l,t.target)]=c;bo(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function vo(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let l=a.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Un[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",l=a.trim(),c=Un[l];if(!c)continue;let f=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=f+c+d}}var Zn='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[re])){ot=e[re].newValue??null,rt=Promise.resolve();for(let n of document.querySelectorAll(Zn))delete n.dataset.heTr,delete n.dataset.hePending;At?.tags&&Qn(document,At)}});function Mt(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Qn(e,t){if(!t.tags)return;await Kn(),await Vn(),At=t;let n=_o(t),r=[...e.querySelectorAll(Zn)],o=[],a=0;for(let l of r){if(l.dataset.heTr||l.dataset.hePending)continue;let c=(l.textContent??"").trim();if(!c)continue;let f=c.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;l.dataset.hePending="1";let d=Gn(n,f,Bn(l.getAttribute("href")??""));if(d){a+=1,l.textContent=d+Mt(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending;continue}let h=Y[xe(f,t.target)];h?(l.textContent=h+Mt(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending):o.push({el:l,text:f,mark:Mt(c)})}if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",o.length!==0){await Xn(o.map(l=>l.text),t);for(let{el:l,text:c,mark:f}of o){let d=Y[xe(c,t.target)];d&&(l.textContent=d+f,l.title=c,l.dataset.heTr="1"),delete l.dataset.hePending}}}var yo=15;function xo(e){return!!e.querySelector(":scope > .he-tr-title")}function wo(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function Jn(e,t){xo(e)||!e.isConnected||e.appendChild(wo(t))}async function ko(e,t){if(!t.titles)return;await Kn();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let l=r.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,yo);for(let l of o){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let f=(c.textContent??"").trim();f.length<2||(l.dataset.hePending="1",n.push({host:l,text:f}))}if(n.length===0)return;let a=[];for(let l of n){let c=Y[xe(l.text,t.target)];c?(Jn(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):a.push(l)}if(a.length!==0){await Xn(a.map(l=>l.text),t);for(let l of a){let c=Y[xe(l.text,t.target)];c&&l.host.isConnected&&(Jn(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function er(e,t){vo(t.ui),await Promise.all([Qn(e,t),ko(e,t)])}var or=!1,tr=!1,Dt=!1,nr=0,Ne=0,rr=0;function Eo(e){return[...e.querySelectorAll("ul > li")].find(n=>!n.querySelector("a")&&/^\d+$/.test((n.textContent??"").trim()))??null}function To(e){let t=Eo(e);if(!t)return null;let n=[...e.querySelectorAll("ul > li")],r=n.indexOf(t)+1;for(let o=r;o<n.length;o++){let a=n[o].querySelector("a");if(a?.href)return a.href}return null}function So(){let e=document.querySelector(".page-container:not(.page-top)");if(!e)return;let t=To(e);!t||t===location.href||(Dt=!0,location.href=t,window.setTimeout(()=>{Dt=!1},1500))}function Lo(e){if(!or||Dt||e.deltaY<=0)return;let t=document.querySelector(".page-container:not(.page-top)");if(!t)return;let n=t.getBoundingClientRect();if(n.bottom<0||n.top>window.innerHeight)return;let r=Date.now();Ne=r-nr<300?Ne+1:0,nr=r,window.clearTimeout(rr),rr=window.setTimeout(()=>{Ne=0},600),Ne>=1&&(Ne=0,So())}function ar(){tr||(tr=!0,window.addEventListener("wheel",Lo,{passive:!0}))}function ir(e){or=e}var m="he-reader",lr="hitomi-enhancer-reader-css",sr=.5,cr=4,at=.1,Co=380,Po=40,T=null,ge=null,w=null,$=null,J=null,ke=null,I=[],Re="",S=0,G=1,L={...F.reader},Ee=null,pe=null,me=null,it=0,Nt=0,he=!1,Te=0,fr=0,we=new Map,Mo=`
.${m}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${m}.on{display:flex}
.he-reading{overflow:hidden !important}
.${m} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${m} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${m} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${m} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${m} .he-reader-btn,.${m} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${m} .he-reader-btn:hover,.${m} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${m} .he-reader-x{font-size:22px;line-height:1}

/* \u821E\u53F0\uFF1A\u5206\u9875\u6A21\u5F0F\u4E0B\u662F\u552F\u4E00\u53EF\u89C1\u533A\u57DF\uFF0C\u56FE\u7247\u8D85\u5C3A\u5BF8\u65F6\u5185\u90E8\u6EDA\u52A8 + \u62D6\u62FD\u5E73\u79FB */
.${m} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y}
.${m} .he-reader-img{display:block;margin:auto;max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.${m}[data-fit="width"] .he-reader-img{max-width:none;max-height:none;width:calc(100% * var(--he-zoom));height:auto}
.${m}[data-fit="height"] .he-reader-img{max-width:none;max-height:none;width:auto;height:calc(100% * var(--he-zoom))}
.${m}[data-fit="original"] .he-reader-img{max-width:none;max-height:none;width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto}

/* \u52A0\u8F7D\u4E2D / \u5931\u8D25\u5360\u4F4D\uFF1A\u4EFB\u4F55\u60C5\u51B5\u4E0B\u90FD\u4E0D\u4F1A\u767D\u5C4F */
.${m} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${m} .he-reader-state.on{display:flex}
.${m} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${m} .he-reader-tip{font-size:12px;opacity:.8}
.${m} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* \u6EDA\u52A8\u6A21\u5F0F\u7684\u957F\u56FE\u6D41 */
.${m} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${m}[data-mode="scroll"] .he-reader-stream{display:block}
.${m}[data-mode="scroll"] .he-reader-stage{display:none}
.${m}[data-mode="scroll"] .he-reader-nav{display:none}
.${m} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
.${m} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${m} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${m} .he-reader-simg{display:block;max-width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.${m}[data-mode="scroll"][data-fit="width"] .he-reader-simg{width:calc(100% * var(--he-zoom));max-width:none}
.${m}[data-mode="scroll"][data-fit="height"] .he-reader-simg{height:calc(100vh * var(--he-zoom));width:auto;max-width:none}
.${m}[data-mode="scroll"][data-fit="original"] .he-reader-simg{width:auto;max-width:none}

/* \u7FFB\u9875\u6309\u94AE */
.${m} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${m}:hover .he-reader-nav{opacity:1}
.${m} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${m} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${m} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${m} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* \u8FB9\u754C\u63D0\u793A */
.${m} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${m} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

/* \u88AB\u63A5\u7BA1\u7684\u7AD9\u70B9\u5165\u53E3\uFF08\u5C01\u9762 <a> \u539F\u672C\u6CA1\u6709 href\uFF0C\u9ED8\u8BA4\u4E0D\u53EF\u70B9\uFF0C\u8FD9\u91CC\u8865\u4E0A\u6307\u9488\u6837\u5F0F\uFF09 */
a[data-he-reader-hooked="1"]{cursor:pointer}

@media (max-width:768px){
  .${m} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${m} .he-reader-badge{display:none}
}
`;function Ho(){if(document.getElementById(lr))return;let e=document.createElement("style");e.id=lr,e.textContent=Mo,(document.head||document.documentElement).appendChild(e)}function Ao(){if(Ho(),T)return T;let e=document.createElement("div");return e.className=m,e.dataset.mode=L.mode,e.dataset.fit=L.fit,e.style.setProperty("--he-zoom",String(G)),e.innerHTML=`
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
  `,document.body.appendChild(e),T=e,ge=e.querySelector(".he-reader-stage"),w=e.querySelector(".he-reader-stream"),$=e.querySelector(".he-reader-img"),J=e.querySelector(".he-reader-state"),ke=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),qt()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),ae(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),ae(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),st(G+at)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),st(G-at)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),gr()}),$&&Do($),ge&&No(ge),w&&$o(w),e}function Do(e){e.addEventListener("load",()=>{!T||e.dataset.want!==String(S)||(e.style.visibility="",$e("none"),hr())}),e.addEventListener("error",()=>{!T||e.dataset.want!==String(S)||(e.style.visibility="hidden",$e("error"))})}function No(e){let t=0,n=0,r=0,o=!1,a=!1,l=0,c=0,f=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{he=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!f())return;let h=d.clientX-t,b=d.clientY-n;!o&&Math.abs(h)+Math.abs(b)>6&&(o=!0),o&&(e.scrollLeft=l-h,e.scrollTop=c-b)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let h=a;if(a=!1,!h)return;let b=d.clientX-t,u=d.clientY-n,p=Date.now()-r<600;if(d.pointerType==="mouse"){o&&(he=!0);return}if(L.mode==="paged"){if(Math.abs(b)>Math.abs(u)*1.2&&Math.abs(b)>40&&p){he=!0,ae(b<0?1:-1);return}if(!o&&p){he=!0;let E=e.getBoundingClientRect();ae(d.clientX-E.left<E.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(he){he=!1;return}if(d.target?.closest?.("button"))return;if(J?.classList.contains("err")){qo();return}if(L.mode!=="paged")return;let h=e.getBoundingClientRect();ae(d.clientX-h.left<h.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(L.mode!=="paged")return;let h=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!h)return;if(e.scrollHeight>e.clientHeight+1){let p=e.scrollTop<=0,E=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(h>0&&!E||h<0&&!p)return}d.preventDefault();let u=Date.now();u-Nt<Co||(Nt=u,ae(h>0?1:-1))},{passive:!1})}function $o(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),zt(n)}),e.addEventListener("scroll",()=>{Te||(Te=window.requestAnimationFrame(()=>{Te=0,Io()}))})}function dr(){if(!w)return;me?.disconnect();let e=Math.round(600*B(L.preload,1,10));me=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&zt(n.target)},{root:w,rootMargin:`${e}px 0px`,threshold:0});for(let t of w.querySelectorAll(".he-reader-page"))me.observe(t)}function zt(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=I[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${Re} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),L.fit==="original"){let l=a.naturalWidth||0;l>0&&(a.dataset.natw=String(l),a.style.width=`${Math.round(l*G)}px`)}}),a.addEventListener("error",()=>{e.dataset.state="error",e.classList.add("err"),a.remove();let l=e.querySelector(".he-reader-ph");l||(l=document.createElement("span"),l.className="he-reader-ph",e.appendChild(l)),l.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5`}),a.src=r,e.insertBefore(a,e.firstChild)}function $t(e){if(w)for(let t=-1;t<=1;t++){let n=w.querySelector(`.he-reader-page[data-index="${e+t}"]`);n&&zt(n)}}function Ro(){if(!w)return;let e=S;if(me?.disconnect(),me=null,I.length>0&&w.children.length===I.length){dr();let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),$t(e);return}w.innerHTML="";let t=document.createDocumentFragment();for(let n=0;n<I.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}w.appendChild(t),dr(),window.requestAnimationFrame(()=>{if(!w)return;let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),$t(e)})}function Io(){if(!w||L.mode!=="scroll"||Date.now()<fr)return;let e=w.scrollTop+w.clientHeight/2,t=S,n=w.children;for(let r=0;r<n.length&&n[r].offsetTop<=e;r++)t=r;t!==S&&(S=t,Ie())}function zo(){if(!w)return;let e=w.querySelector(`.he-reader-page[data-index="${S}"]`);if(!e)return;fr=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(w.scrollTop-t)>4&&(w.scrollTop=t)}function $e(e){J&&(J.classList.toggle("on",e!=="none"),J.classList.toggle("err",e==="error"),e==="loading"?J.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?J.innerHTML=`<div>\u7B2C ${S+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:J.innerHTML="")}function hr(){if(!T||!$||L.fit!=="original")return;let e=$.naturalWidth||0;e>0&&T.style.setProperty("--he-nat-w",`${e}px`)}function pr(){if(!T||!$||S<0||S>=I.length)return;let e=I[S];$.dataset.want=String(S),$.alt=`${Re} ${S+1}`,T.style.setProperty("--he-nat-w","100%"),$.getAttribute("src")===e&&$.complete&&$.naturalWidth>0?($e("none"),hr()):($e("loading"),$.src=e),ge&&(ge.scrollTop=0,ge.scrollLeft=0),Ie(),Fo(S)}function qo(){$&&($.removeAttribute("src"),$.dataset.want="",$e("loading"),$.dataset.want=String(S),$.src=I[S])}function Fo(e){if(!T)return;let t=B(L.preload,1,10);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=I.length)continue;let o=I[r];if(!o||we.has(o))continue;let a=new Image;a.decoding="async",a.src=o,we.set(o,a)}for(;we.size>Po;){let n=we.keys().next();if(n.done)break;we.delete(n.value)}}function Ie(){if(!T)return;let e=T.querySelector(".he-reader-count");e&&(e.textContent=`${S+1} / ${I.length}`);let t=T.querySelector(".he-reader-title");t&&(t.textContent=Re);let n=T.querySelector(".he-reader-badge");if(n){let a=L.fit==="width"?"\u5BBD\u5EA6":L.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${L.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(G*100)}%`}let r=T.querySelector(".he-reader-nav.prev"),o=T.querySelector(".he-reader-nav.next");r&&(r.disabled=S<=0),o&&(o.disabled=S>=I.length-1)}function lt(e){ke&&(ke.textContent=e,ke.classList.add("on"),window.clearTimeout(it),it=window.setTimeout(()=>ke?.classList.remove("on"),1200))}function Rt(e,t=!1){if(I.length===0)return!1;let n=B(e,0,I.length-1);return n===S?(t||lt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(S=n,L.mode==="scroll"?(zo(),Ie(),$t(S)):pr(),!0)}function ae(e){Rt(S+e)}function st(e){let t=B(Math.round(e*10)/10,sr,cr);if(t===G){e>cr?lt("\u6700\u5927 4 \u500D"):e<sr&&lt("\u6700\u5C0F 0.5 \u500D");return}if(G=t,T?.style.setProperty("--he-zoom",String(G)),L.mode==="scroll"&&L.fit==="original"&&w)for(let n of w.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*G)}px`)}Ie()}async function gr(){let e=T;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{lt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function mr(){T&&(T.dataset.mode=L.mode,T.dataset.fit=L.fit,T.style.setProperty("--he-zoom",String(G)),L.mode==="scroll"?Ro():pr(),Ie())}async function It(){try{let e=await nt();L={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:B(Number(e.reader.preload)||3,1,10),shortcuts:!!e.reader.shortcuts}}catch{}T&&mr()}function qt(){if(Ee&&(window.removeEventListener("keydown",Ee,!0),Ee=null),pe){try{chrome.storage.onChanged.removeListener(pe)}catch{}pe=null}me?.disconnect(),me=null,window.clearTimeout(it),it=0,Te&&(window.cancelAnimationFrame(Te),Te=0),we.clear(),T?.remove(),T=null,ge=null,w=null,$=null,J=null,ke=null,I=[],S=0,Re="",he=!1,Nt=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Oo(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(I=n,Re=e.title,S=B(t,0,n.length-1),Ao().classList.add("on"),document.documentElement.classList.add("he-reading"),mr(),It(),Ee||(Ee=o=>{if(!T)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),qt();return}if(L.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),L.mode==="scroll"?w?.scrollBy({top:window.innerHeight*.9}):ae(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),L.mode==="scroll"?w?.scrollBy({top:-window.innerHeight*.9}):ae(-1);break;case"Home":o.preventDefault(),Rt(0);break;case"End":o.preventDefault(),Rt(I.length-1);break;case"+":case"=":o.preventDefault(),st(G+at);break;case"-":case"_":o.preventDefault(),st(G-at);break;case"f":case"F":o.preventDefault(),gr();break;default:break}}},window.addEventListener("keydown",Ee,!0)),!pe){pe=(o,a)=>{a!=="local"||!o.settings||!T||It()};try{chrome.storage.onChanged.addListener(pe)}catch{pe=null}}}var br=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function jo(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var ur=!1;function Bo(e){if(!_r)return;let n=e.target?.closest?.(br);if(!n)return;let r=window.__heGallery;!r||r.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Oo(r,jo(n)))}var _r=!1;function Ft(e){_r=e,ur||(document.addEventListener("click",Bo,!0),ur=!0,It()),!e&&T&&qt();for(let t of document.querySelectorAll(br))e?t.dataset.heReaderHooked="1":delete t.dataset.heReaderHooked}var ct="hitomi-enhancer-sidebar",jt="hitomi-enh-btn",vr="hitomi-enhancer-page-css",wr=1460,dt=360,y=structuredClone(F),A=null,v=null,Ut={total:0,visible:0,types:{},languages:{}},kr=!1,K=null,be=null,V=!1,Er={top:0,left:0},Go=null,Tr=[],ie=()=>window.innerWidth>=wr,Uo=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==fe||t?.type!=="hitomi-enhancer:gallery"||(A=t,window.__heGallery=A,Tr.splice(0).forEach(n=>n(A)),On(document,A),Ft(y.enhance.readerOverlay))});function Wt(e=1500){return A&&A.fileCount>0?Promise.resolve(A):(window.postMessage({channel:fe,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(A),e);Tr.push(r=>{window.clearTimeout(n),t(r)})}))}function Sr(){if(document.getElementById(vr))return;let e=document.createElement("style");e.id=vr,e.textContent=`
#${ct}{position:fixed;z-index:1000;display:none;background:#fff}
#${ct}.he-embedded{display:block;top:0;right:0;width:${dt}px;height:100vh}
#${ct}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${dt}px}
@media (max-width:${wr-1}px){body.he-sidebar-on{padding-right:0}}
body.he-sticky .container{overflow:visible !important}
body.he-sticky .navbar{position:sticky;top:0;z-index:900}
/* \u8BD1\u6587\u653E\u8FDB\u6807\u9898\u5185\u90E8\uFF0C\u8DDF\u968F\u6807\u9898\u7684\u5B57\u8272\u4E0E\u5185\u8FB9\u8DDD\uFF0C\u53EA\u7F29\u5C0F\u5B57\u53F7 */
.he-tr-title{display:block;margin:1px 0 0;font-size:.72em;line-height:1.45;font-weight:400;opacity:.92;text-transform:none;letter-spacing:0;white-space:normal;word-break:break-word}
/* \u4E0B\u8F7D\u6309\u94AE\uFF1A\u539F\u7AD9\u662F <a id="dl-button"><h1>Download</h1></a>\uFF0C\u53EA\u6539\u6587\u6848\u4E0D\u52A8\u7ED3\u6784 */
#dl-button{cursor:pointer;-webkit-user-select:none;user-select:none}
/* \u8FDB\u5EA6\u6761\uFF1A\u590D\u523B\u539F\u7AD9 jQuery UI progressbar\uFF08#progressbar.progressbar({value:N})\uFF09\u7684\u5916\u89C2 */
#progressbar{position:relative;text-align:center;height:20px;line-height:20px;font-size:12px;color:#fff}
#progressbar .ui-progressbar,#progressbar.ui-progressbar{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden;background:#d9d9d9;border-radius:3px}
#progressbar .ui-progressbar-value{height:100%;width:0;background:#2563eb;transition:width .18s linear}
#progressbar .he-dlt{position:absolute;top:0;right:0;left:0;height:20px;line-height:20px;text-shadow:0 1px 2px rgba(0,0,0,.65);pointer-events:none}
`,document.head.appendChild(e)}function Wo(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function Lr(){if(K?.isConnected&&be)return;K=document.createElement("aside"),K.id=ct,document.body.appendChild(K);let e=K.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(Hn),e.adoptedStyleSheets=[t],Wo(e),be=document.createElement("div"),be.style.height="100%",e.appendChild(be)}function le(){if(!K)return;let e=ie(),t=e?y.ui.sidebarOpen:V;K.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!Uo())}function X(){if(!be)return;let e=ie();if(!(e?y.ui.sidebarOpen:V)){xt(null,be);return}xt(i(Mn,{settings:y,stats:Ut,gallery:A,progress:v,mode:e?"embedded":"drawer",position:Er,onPatch:n=>{y=n(y),Ae(y),le(),ze(),X()},onReplace:n=>{y=n,Ae(y),le(),ze(),X()},onDownload:()=>void Mr(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(y={...y,ui:{...y.ui,sidebarOpen:!1}},Ae(y)):V=!1,le(),X()}}),be)}function Yo(e){if(Lr(),ie())y={...y,ui:{...y.ui,sidebarOpen:!y.ui.sidebarOpen}},Ae(y);else{let t=e.getBoundingClientRect();Er={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-dt),window.innerWidth-dt-8))},V=!V}le(),X(),!A&&Bt()&&Wt().then(()=>X())}function Cr(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Bt(){return/-\d+\.html$/.test(location.pathname)}function Ot(){let e=!ie()&&window.innerWidth<=768,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let r=document.getElementById(jt);if(r){if(e?r.previousElementSibling===n:r.parentElement===t)return;r.remove()}let o=document.createElement("li");o.id=jt;let a=document.createElement("a");a.textContent=Cr()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",l=>{l.preventDefault(),Yo(a)}),o.appendChild(a),e?(o.style.cssText="float:right;margin:5px 0 0;display:block;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function Jo(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Ko(){return Cr()?"\u4E0B\u8F7D":"Download"}function Pr(e,t){e.textContent!==t&&(e.textContent=t)}function Gt(e){let t=document.querySelector("#dl-button");t&&Pr(t.querySelector("h1")??t,e)}var yr=0,ut=!1,Se="";function Yt(){return v?`${v.active?1:0}|${v.cancelled?1:0}|${v.total}|${v.done}|${v.failed}|${v.phase??""}`:""}function Vo(e){window.clearTimeout(yr),ut=!0,Gt(e),yr=window.setTimeout(()=>{ut=!1,Se=Yt(),Jt(),Kt()},3e3)}function Jt(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Yt();if(v?.active){Se=t,Gt("\u53D6\u6D88\u4E0B\u8F7D");return}if(!ut){if(v&&v.total>0&&t!==Se){Se=t,Vo(v.cancelled?"\u5DF2\u53D6\u6D88":v.failed>0?`\u5931\u8D25 ${v.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Se=t,Gt(Ko())}}function Xo(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{fill:r,text:o}}function Kt(){let e=document.querySelector("#progressbar");if(!e)return;if(!(!!v&&(v.active||ut))){e.style.display!=="none"&&(e.style.display="none");return}e.style.display!=="block"&&(e.style.display="block");let n=Xo(e);if(!n||!v)return;let r=v.total?Math.round(v.done/v.total*100):0,o=v.active||v.cancelled?`${r}%`:"100%",a=v.active?v.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`${v.done}/${v.total}`:v.cancelled?"\u5DF2\u53D6\u6D88":v.failed>0?`\u5931\u8D25 ${v.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";n.fill.style.width!==o&&(n.fill.style.width=o),Pr(n.text,a),v.lastError?e.title!==v.lastError&&(e.title=v.lastError):e.title&&e.removeAttribute("title")}function xr(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),v?.active){chrome.runtime.sendMessage({type:`${fe}:cancel-download`}).catch(()=>{});return}Mr()},!0)),Jt())}function ze(){try{Lt(),Sr();let e=$n(document,y);Ut=e.stats,kr=e.allHidden,Rn(document,y.highlight),jn(document,y.enhance),ir(y.enhance.wheelNav),Ft(y.enhance.readerOverlay),er(document,y.translate),(ie()?y.ui.sidebarOpen:V)&&X(),Qo()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Zo(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Qo(){if(!y.filter.enabled||!y.filter.autoNext||!kr||!Zo())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function Mr(){if(A||(A=await Wt(2e3)),!A)return;let t=(y.download.format==="avif"&&A.filesAvif.some(n=>n.url)?A.filesAvif:A.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:A.title,files:t,concurrency:y.download.concurrency,archive:y.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(Bt()&&!A&&(A=await Wt(2e3)),n({gallery:A,stats:Ut,isDetail:Bt()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(v=e.downloadProgress.newValue??null,Jt(),Kt()),e.settings&&(y=He(e.settings.newValue),ze(),le()))});async function ea(){y=await nt(),v=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Se=Yt(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(l=>{Go=l?.windowId??null}).catch(()=>{}),Lt(),Sr(),ar(),Jo(),Lr(),Ot(),xr(),Kt(),le(),X(),ze();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{t=0,Ot(),xr();let l=document.querySelector(".gallery-content");if(!l)return;let c=l.children.length;c!==n&&(n=c,Fn(),ze())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,a=ie();window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{let l=ie();l!==a&&(a=l,V=!1,Ot()),le(),X()},200)}),document.addEventListener("click",l=>{if(ie()||!V)return;let c=l.composedPath();if(K&&c.includes(K))return;let f=document.getElementById(jt);f&&c.includes(f)||(V=!1,le(),X())},!0)}ea();})();
