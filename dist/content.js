"use strict";(()=>{var Ve,E,on,Rr,ne,en,an,ln,gt,Ge,Pe,sn,vt,mt,bt,Ir,Ye={},Je=[],zr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Xe=Array.isArray;function W(e,t){for(var n in t)e[n]=t[n];return e}function _t(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function qr(e,t,n){var r,o,a,l={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:l[a]=t[a];if(arguments.length>2&&(l.children=arguments.length>3?Ve.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)l[a]===void 0&&(l[a]=e.defaultProps[a]);return Ue(e,l,r,o,null)}function Ue(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++on,__i:-1,__u:0};return o==null&&E.vnode!=null&&E.vnode(a),a}function re(e){return e.children}function We(e,t){this.props=e,this.context=t}function fe(e,t){if(t==null)return e.__?fe(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?fe(e):null}function Fr(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=W({},t);a.__v=t.__v+1,E.vnode&&E.vnode(a),yt(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??fe(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,hn(r,a,o),t.__e=t.__=null,a.__e!=n&&cn(a)}}function cn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),cn(e)}function tn(e){(!e.__d&&(e.__d=!0)&&ne.push(e)&&!Ke.__r++||en!=E.debounceRendering)&&((en=E.debounceRendering)||an)(Ke)}function Ke(){try{for(var e,t=1;ne.length;)ne.length>t&&ne.sort(ln),e=ne.shift(),t=ne.length,Fr(e)}finally{ne.length=Ke.__r=0}}function dn(e,t,n,r,o,a,l,c,f,d,h){var v,u,p,T,R,P,C=r&&r.__k||Je,x=t.length;for(f=Or(n,t,C,f,x),v=0;v<x;v++)(p=n.__k[v])!=null&&(u=p.__i!=-1&&C[p.__i]||Ye,p.__i=v,P=yt(e,p,u,o,a,l,c,f,d,h),T=p.__e,p.ref&&u.ref!=p.ref&&(u.ref&&xt(u.ref,null,p),h.push(p.ref,p.__c||T,p)),R==null&&T!=null&&(R=T),4&p.__u?(f=un(p,f,e),u.__e&&(u.__e=null)):typeof p.type=="function"&&P!==void 0?f=P:T&&(f=T.nextSibling),p.__u&=-7);return n.__e=R,f}function Or(e,t,n,r,o){var a,l,c,f,d,h=n.length,v=h,u=0;for(e.__k=new Array(o),a=0;a<o;a++)(l=t[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[a]=Ue(null,l,null,null,null):Xe(l)?l=e.__k[a]=Ue(re,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[a]=Ue(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[a]=l,f=a+u,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=jr(l,n,f,v))!=-1&&(v--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>h?u--:o<h&&u++),typeof l.type!="function"&&(l.__u|=4)):d!=f&&(d==f-1?u--:d==f+1?u++:(d>f?u--:u++,l.__u|=4))):e.__k[a]=null;if(v)for(a=0;a<h;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=fe(c)),gn(c,c));return r}function un(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=un(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=fe(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function jr(e,t,n,r){var o,a,l,c=e.key,f=e.type,d=t[n],h=d!=null&&(2&d.__u)==0;if(d===null&&c==null||h&&c==d.key&&f==d.type)return n;if(r>(h?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[l=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&f==d.type)return l}return-1}function nn(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||zr.test(t)?n:n+"px"}function Be(e,t,n,r,o){var a,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||nn(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||nn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(sn,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[Pe]=r[Pe]:(n[Pe]=vt,e.addEventListener(t,a?bt:mt,a)):e.removeEventListener(t,a?bt:mt,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function rn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Ge]==null)t[Ge]=vt++;else if(t[Ge]<n[Pe])return;return n(E.event?E.event(t):t)}}}function yt(e,t,n,r,o,a,l,c,f,d){var h,v,u,p,T,R,P,C,x,q,Z,U,de,Fe,ve,Ce,O=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),a=[c=t.__e=n.__e]),(h=E.__b)&&h(t);e:if(typeof O=="function"){v=l.length;try{if(x=t.props,q=O.prototype&&O.prototype.render,Z=(h=O.contextType)&&r[h.__c],U=h?Z?Z.props.value:h.__:r,n.__c?C=(u=t.__c=n.__c).__=u.__E:(q?t.__c=u=new O(x,U):(t.__c=u=new We(x,U),u.constructor=O,u.render=Gr),Z&&Z.sub(u),u.state||(u.state={}),u.__n=r,p=u.__d=!0,u.__h=[],u._sb=[]),q&&u.__s==null&&(u.__s=u.state),q&&O.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=W({},u.__s)),W(u.__s,O.getDerivedStateFromProps(x,u.__s))),T=u.props,R=u.state,u.__v=t,p)q&&O.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),q&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(q&&O.getDerivedStateFromProps==null&&x!==T&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(x,U),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(x,u.__s,U)===!1){t.__v!=n.__v&&(u.props=x,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Q){Q&&(Q.__=t)}),Je.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&l.push(u),c=fe(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(x,u.__s,U),q&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(T,R,P)})}if(u.context=U,u.props=x,u.__P=e,u.__e=!1,de=E.__r,Fe=0,q)u.state=u.__s,u.__d=!1,de&&de(t),h=u.render(u.props,u.state,u.context),Je.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,de&&de(t),h=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++Fe<25);u.state=u.__s,u.getChildContext!=null&&(r=W(W({},r),u.getChildContext())),q&&!p&&u.getSnapshotBeforeUpdate!=null&&(P=u.getSnapshotBeforeUpdate(T,R)),ve=h!=null&&h.type===re&&h.key==null?pn(h.props.children):h,c=dn(e,Xe(ve)?ve:[ve],t,n,r,o,a,l,c,f,d),u.base=t.__e,t.__u&=-161,u.__h.length&&l.push(u),C&&(u.__E=u.__=null)}catch(Q){if(l.length=v,t.__v=null,f||a!=null){if(Q.then){for(t.__u|=f?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(Ce=a.length;Ce--;)_t(a[Ce])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Q.then||fn(t),E.__e(Q,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Br(n.__e,t,n,r,o,a,l,f,d);return(h=E.diffed)&&h(t),128&t.__u?void 0:c}function fn(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(fn))}function hn(e,t,n){for(var r=0;r<n.length;r++)xt(n[r],n[++r],n[++r]);E.__c&&E.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){E.__e(a,o.__v)}})}function pn(e){return typeof e!="object"||e==null||e.__b>0?e:Xe(e)?e.map(pn):e.constructor!==void 0?null:W({},e)}function Br(e,t,n,r,o,a,l,c,f){var d,h,v,u,p,T,R,P=n.props||Ye,C=t.props,x=t.type;if(x=="svg"?o="http://www.w3.org/2000/svg":x=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((p=a[d])&&"setAttribute"in p==!!x&&(x?p.localName==x:p.nodeType==3)){e=p,a[d]=null;break}}if(e==null){if(x==null)return document.createTextNode(C);e=document.createElementNS(o,x,C.is&&C),c&&(E.__m&&E.__m(t,a),c=!1),a=null}if(x==null)P===C||c&&e.data==C||(e.data=C);else{if(a=x=="textarea"&&C.defaultValue!=null?null:a&&Ve.call(e.childNodes),!c&&a!=null)for(P={},d=0;d<e.attributes.length;d++)P[(p=e.attributes[d]).name]=p.value;for(d in P)p=P[d],d=="dangerouslySetInnerHTML"?v=p:d=="children"||d in C||d=="value"&&"defaultValue"in C||d=="checked"&&"defaultChecked"in C||Be(e,d,null,p,o);for(d in C)p=C[d],d=="children"?u=p:d=="dangerouslySetInnerHTML"?h=p:d=="value"?T=p:d=="checked"?R=p:c&&typeof p!="function"||P[d]===p||Be(e,d,p,P[d],o);if(h)c||v&&(h.__html==v.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(v&&(e.innerHTML=""),dn(t.type=="template"?e.content:e,Xe(u)?u:[u],t,n,r,x=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,l,a?a[0]:n.__k&&fe(n,0),c,f),a!=null)for(d=a.length;d--;)_t(a[d]);c&&x!="textarea"||(d="value",x=="progress"&&T==null?e.removeAttribute("value"):T!=null&&(T!==e[d]||x=="progress"&&!T||x=="option"&&T!=P[d])&&Be(e,d,T,P[d],o),d="checked",R!=null&&R!=e[d]&&Be(e,d,R,P[d],o))}return e}function xt(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){E.__e(o,n)}}function gn(e,t,n){var r,o;if(E.unmount&&E.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||xt(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){E.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&gn(r[o],t,n||typeof e.type!="function");n||_t(e.__e),e.__c=e.__=e.__e=void 0}function Gr(e,t,n){return this.constructor(e,n)}function wt(e,t,n){var r,o,a,l;t==document&&(t=document.documentElement),E.__&&E.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],l=[],yt(t,e=(!r&&n||t).__k=qr(re,null,[e]),o||Ye,Ye,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?Ve.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,l),hn(a,e,l),e.props.children=null}Ve=Je.slice,E={__e:function(e,t,n,r){for(var o,a,l;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),l=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),l=o.__d),l)return o.__E=o}catch(c){e=c}throw e}},on=0,Rr=function(e){return e!=null&&e.constructor===void 0},We.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=W({},this.state),typeof e=="function"&&(e=e(W({},n),this.props)),e&&W(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),tn(this))},We.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),tn(this))},We.prototype.render=re,ne=[],an=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ln=function(e,t){return e.__v.__b-t.__v.__b},Ke.__r=0,gt=Math.random().toString(8),Ge="__d"+gt,Pe="__a"+gt,sn=/(PointerCapture)$|Capture$/i,vt=0,mt=rn(!1),bt=rn(!0),Ir=0;var Me,M,kt,mn,Qe=0,En=[],H=E,bn=H.__b,vn=H.__r,_n=H.diffed,yn=H.__c,xn=H.unmount,wn=H.__;function Tt(e,t){H.__h&&H.__h(M,e,Qe||t),Qe=0;var n=M.__H||(M.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function j(e){return Qe=1,Ur(Sn,e)}function Ur(e,t,n){var r=Tt(Me++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Sn(void 0,t),function(c){var f=r.__N?r.__N[0]:r.__[0],d=r.t(f,c);f!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=M,!M.__f)){var o=function(c,f,d){if(!r.__c.__H)return!0;var h=!1,v=r.__c.props!==c;if(r.__c.__H.__.some(function(p){if(p.__N){h=!0;var T=p.__[0];p.__=p.__N,p.__N=void 0,T!==p.__[0]&&(v=!0)}}),a){var u=a.call(this,c,f,d);return h?u||v:u}return!h||v};M.__f=!0;var a=M.shouldComponentUpdate,l=M.componentWillUpdate;M.componentWillUpdate=function(c,f,d){if(this.__e){var h=a;a=void 0,o(c,f,d),a=h}l&&l.call(this,c,f,d)},M.shouldComponentUpdate=o}return r.__N||r.__}function et(e,t){var n=Tt(Me++,3);!H.__s&&Tn(n.__H,t)&&(n.__=e,n.u=t,M.__H.__h.push(n))}function He(e){return Qe=5,Wr(function(){return{current:e}},[])}function Wr(e,t){var n=Tt(Me++,7);return Tn(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Yr(){for(var e;e=En.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ze),t.__h.some(Et),t.__h=[]}catch(n){t.__h=[],H.__e(n,e.__v)}}}H.__b=function(e){M=null,bn&&bn(e)},H.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),wn&&wn(e,t)},H.__r=function(e){vn&&vn(e),Me=0;var t=(M=e.__c).__H;t&&(kt===M?(t.__h=[],M.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Ze),t.__h.some(Et),t.__h=[],Me=0)),kt=M},H.diffed=function(e){_n&&_n(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(En.push(t)!==1&&mn===H.requestAnimationFrame||((mn=H.requestAnimationFrame)||Jr)(Yr)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),kt=M=null},H.__c=function(e,t){t.some(function(n){try{n.__h.some(Ze),n.__h=n.__h.filter(function(r){return!r.__||Et(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],H.__e(r,n.__v)}}),yn&&yn(e,t)},H.unmount=function(e){xn&&xn(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Ze(r)}catch(o){t=o}}),n.__H=void 0,t&&H.__e(t,n.__v))};var kn=typeof requestAnimationFrame=="function";function Jr(e){var t,n=function(){clearTimeout(r),kn&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);kn&&(t=requestAnimationFrame(n))}function Ze(e){var t=M,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),M=t}function Et(e){var t=M;e.__c=e.__(),M=t}function Tn(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Sn(e,t){return typeof t=="function"?t(e):t}var he="hitomi-enhancer",Ln=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Cn=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],F={filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[]},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,wheelNav:!1,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},reader:{mode:"scroll",fit:"page",preload:3,shortcuts:!0},ui:{sidebarOpen:!0}},St="dl:job:",tt="dl:history",oe="ehtag:dict";function nt(e){return e.split(/[,，\n]+/).map(t=>t.trim().toLowerCase()).filter(Boolean)}function B(e,t,n){return Math.min(Math.max(e,t),n)}function Pn(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=Pn(a,o):o!==void 0&&(n[r]=o)}return n}function Kr(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:Array.isArray(t.blacklist)?t.blacklist:[],types:[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:B(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function Ae(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return Kr(t);let n=Pn(structuredClone(F),t);return n.download.concurrency=B(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=B(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=B(Number(n.download.historyLimit)||0,0,100),n.reader.preload=B(Number(n.reader.preload)||3,1,10),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n}var Lt="readerScrollMigrated",Ct="readerFitMigrated";async function rt(){try{let e=await chrome.storage.local.get(["settings",Lt,Ct]),t=Ae(e.settings),n=!1;return e[Lt]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Ct]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),n&&await chrome.storage.local.set({settings:t,[Lt]:!0,[Ct]:!0}),t}catch{return structuredClone(F)}}async function De(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Vr=0,ha=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var l,c,f=t;if("ref"in f)for(c in f={},t)c=="ref"?l=t[c]:f[c]=t[c];var d={type:e,props:f,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Vr,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)f[c]===void 0&&(f[c]=l[c]);return E.vnode&&E.vnode(d),d}var Xr=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Zr={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"};function z({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function Qr(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Mn(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function ye(e){let[t,n]=j(String(e.value)),r=He(!1),o=He(!1),a=He(!1);et(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let f=c.trim(),d=f===""?NaN:Number(f);if(!Number.isFinite(d)){n(String(e.value));return}let h=Qr(d,e.min,e.max);n(String(h)),h!==e.value&&e.onChange(h)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let f=c.target;if(c.isComposing)return;let d=Mn(f.value);/^-?\d*$/.test(d)?(d!==f.value&&(f.value=d),o.current=!0,n(d)):f.value=t},onCompositionEnd:c=>{let f=c.target,d=Mn(f.value).replace(/\D/g,"");f.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let f=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}l(f.value)},onKeyDown:c=>{let f=c.target;c.key==="Enter"?f.blur():c.key==="Escape"&&(a.current=!0,f.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Hn(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function An(e){let[t,n]=j("filter"),[r,o]=j(""),[a,l]=j(!1),c=He(null),[f,d]=j(""),[h,v]=j(!1),[u,p]=j(""),[T,R]=j("\u8BFB\u53D6\u4E2D\u2026"),[P,C]=j([]),[x,q]=j(null),[Z,U]=j(""),de=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5";et(()=>{(async()=>{try{let s=await chrome.storage.local.get(oe);R(de(s[oe]))}catch{R("\u8BFB\u53D6\u5931\u8D25")}})()},[]),et(()=>{(async()=>{try{let s=[tt];e.gallery&&s.push(`${St}${e.gallery.galleryid}`);let g=await chrome.storage.local.get(s),N=g[tt];C(Array.isArray(N)?N:[]);let te=e.gallery?g[`${St}${e.gallery.galleryid}`]:void 0;q(te??null)}catch{C([]),q(null)}})()},[e.progress,e.gallery]);async function Fe(){if(e.gallery){U("");try{await chrome.runtime.sendMessage({type:`${he}:retry-failed`,galleryid:e.gallery.galleryid}),U("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){U(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function ve(){v(!0),p("");try{let s=await chrome.runtime.sendMessage({type:`${he}:dict-update`});s?.ok?(p(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),R(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{v(!1)}}async function Ce(){try{await chrome.storage.local.set({[tt]:[]}),C([])}catch{}}function O(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},g=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),N=URL.createObjectURL(g),te=document.createElement("a");te.href=N,te.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,te.click(),window.setTimeout(()=>URL.revokeObjectURL(N),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Q(s){let g=s.target,N=g.files?.[0];if(g.value="",!!N)try{let te=JSON.parse(await N.text()),$r=Ae(te.settings??te);e.onReplace($r),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let b=e.settings,{stats:Oe,gallery:je,progress:D}=e,Zt=D&&D.total>0?Math.round(D.done/D.total*100):0,ue=(s,g)=>e.onPatch(N=>({...N,filter:{...N.filter,[s]:g}})),_e=(s,g)=>e.onPatch(N=>({...N,enhance:{...N.enhance,[s]:g}})),ee=(s,g)=>e.onPatch(N=>({...N,reader:{...N.reader,[s]:g}})),Qt=(s,g)=>s.includes(g)?s.filter(N=>N!==g):[...s,g],ht=r.trim().toLowerCase(),pt=Cn.filter(s=>!ht||s.label.toLowerCase().includes(ht)||s.key.includes(ht)),Nr=a||r?pt:pt.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]}),i("div",{class:"tabs",children:Xr.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(z,{checked:b.filter.enabled,onChange:s=>ue("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Oe.visible," / ",Oe.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Hn,{options:Ln.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:b.filter.types,counts:Oe.types,onToggle:s=>ue("types",Qt(b.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>o(s.target.value)}),i(Hn,{options:Nr.map(s=>({key:s.key,label:s.label,title:s.key})),selected:b.filter.languages,counts:Oe.languages,onToggle:s=>ue("languages",Qt(b.filter.languages,s))}),!a&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",pt.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(ye,{value:b.filter.minPages,min:0,max:9999,onChange:s=>ue("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(ye,{value:b.filter.maxPages,min:0,max:9999,onChange:s=>ue("maxPages",s)})]}),i("div",{class:"sec",children:"\u6807\u7B7E\u9ED1\u540D\u5355"}),i("textarea",{placeholder:"\u4F8B\uFF1Asole male, guro, \u7537\u6027\u5411",defaultValue:b.filter.blacklist.join(", "),onInput:s=>ue("blacklist",nt(s.target.value))}),i("div",{class:"hint",children:"\u5339\u914D\u6807\u7B7E / \u4F5C\u8005 / \u7CFB\u5217 / \u89D2\u8272 / \u7C7B\u578B / \u8BED\u8A00\uFF0C\u652F\u6301\u88F8\u540D\uFF08apron\uFF09\u548C\u5168 slug\uFF08female:apron\uFF09\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(z,{checked:b.filter.autoNext,onChange:s=>ue("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:"sec",children:["\u559C\u597D\u6807\u7B7E",i("em",{children:"\u7EFF\u8272\u9AD8\u4EAE"})]}),i("textarea",{placeholder:"\u4F8B\uFF1Afemales only, stockings",defaultValue:b.highlight.favorite.join(", "),onInput:s=>e.onPatch(g=>({...g,highlight:{...g.highlight,favorite:nt(s.target.value)}}))}),i("div",{class:"sec",children:["\u538C\u6076\u6807\u7B7E",i("em",{children:"\u7EA2\u8272\u9AD8\u4EAE"})]}),i("textarea",{placeholder:"\u4F8B\uFF1Aguro, scat",defaultValue:b.highlight.disliked.join(", "),onInput:s=>e.onPatch(g=>({...g,highlight:{...g.highlight,disliked:nt(s.target.value)}}))}),i("div",{class:"hint",children:["\u652F\u6301 ",i("code",{children:"a & b"}),"\uFF08\u540C\u65F6\u6EE1\u8DB3\uFF09\u4E0E ",i("code",{children:"a | b"}),"\uFF08\u4EFB\u4E00\u6EE1\u8DB3\uFF09\uFF0C\u4F8B\u5982 ",i("code",{children:"stockings & maid | kimono"}),"\u3002"]})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(z,{checked:b.enhance.expandTags,onChange:s=>_e("expandTags",s)})]}),i("div",{class:"hint",children:"\u5217\u8868\u5361\u7247\u9ED8\u8BA4\u53EA\u663E\u793A 10 \u4E2A\u6807\u7B7E\uFF0C\u5F00\u542F\u540E\u79FB\u9664\u672B\u5C3E\u7701\u7565\u53F7\u5E76\u5168\u90E8\u5C55\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(z,{checked:b.enhance.showPages,onChange:s=>_e("showPages",s)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),i(z,{checked:b.enhance.previewNewTab,onChange:s=>_e("previewNewTab",s)})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(z,{checked:b.enhance.pageJump,onChange:s=>_e("pageJump",s)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6EDA\u8F6E\u5FEB\u6ED1\u81EA\u52A8\u7FFB\u9875"}),i(z,{checked:b.enhance.wheelNav,onChange:s=>_e("wheelNav",s)})]}),i("div",{class:"hint",children:"\u6EDA\u5230\u5E95\u90E8\u7FFB\u9875\u6761\u53EF\u89C1\u65F6\uFF0C\u8FDE\u7EED\u4E24\u6B21\u5FEB\u901F\u4E0B\u6ED1\u76F4\u63A5\u8FDB\u5165\u4E0B\u4E00\u9875\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(z,{checked:b.enhance.readerOverlay,onChange:s=>_e("readerOverlay",s)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:b.reader.mode==="paged"?"on":"",onClick:()=>ee("mode","paged"),children:"\u5206\u9875"}),i("button",{class:b.reader.mode==="scroll"?"on":"",onClick:()=>ee("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:b.reader.fit==="page"?"on":"",onClick:()=>ee("fit","page"),children:"\u6574\u9875"}),i("button",{class:b.reader.fit==="width"?"on":"",onClick:()=>ee("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:b.reader.fit==="height"?"on":"",onClick:()=>ee("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:b.reader.fit==="original"?"on":"",onClick:()=>ee("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(ye,{value:b.reader.preload,min:1,max:10,onChange:s=>ee("preload",s),suffix:"\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(z,{checked:b.reader.shortcuts,onChange:s=>ee("shortcuts",s)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(z,{checked:b.translate.ui,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,ui:s}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(z,{checked:b.translate.tags,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,tags:s}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(z,{checked:b.translate.titles,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,titles:s}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:b.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:b.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:b.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:b.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:b.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:b.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(z,{checked:b.translate.offlineDict,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:s}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:T})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:h,onClick:ve,children:h?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),u?i("div",{class:"hint",children:u}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:je?`${je.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:b.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:b.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(z,{checked:b.download.archive==="zip",onChange:s=>e.onPatch(g=>({...g,download:{...g.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(ye,{value:b.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,concurrency:s}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(ye,{value:b.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:s}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:D?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!je||je.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),D&&(D.active||D.done+D.failed>0)?i(re,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${Zt}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[D.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${D.done} \xB7 \u5931\u8D25 ${D.failed} \xB7 \u5171 ${D.total}`,D.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[Zt,"%"]})]}),D.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",D.effectiveConcurrency]}):null,D.lastError?i("div",{class:"hint err",children:D.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(z,{checked:b.download.resume,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,resume:s}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(x?.failedNames?.length??0)>0&&!D?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Fe,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",x?.failedNames?.length,"\uFF09"]})}):null,Z?i("div",{class:"hint",children:Z}):null,P.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:P.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",Zr[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(ye,{value:b.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:s}}))})]}),P.length>0?i("button",{class:"btn",onClick:Ce,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:O,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Q}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),f?i("div",{class:"hint",children:f}):null]}):null]})}var Dn=`:host {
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
`;var to=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",no=["dj","manga","acg","cg","imageset","anime"],$n=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Rn(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function ro(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=$n.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=Rn(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function oo(e){let t=no.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:ro(e),pages:o}}function ao(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Nn(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function io(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>ao(n,t.blacklist)))}function In(e,t){let n=[...e.querySelectorAll(to)],r=t.filter,o={total:n.length,visible:0,types:{},languages:{}},a=0;return n.forEach(l=>{let c=oo(l);c.type&&(o.types[c.type]=(o.types[c.type]??0)+1),c.language&&(o.languages[c.language]=(o.languages[c.language]??0)+1);let f=!r.enabled||io(c,r),d=f?"":"none";l.style.display!==d&&(l.style.display=d),f?o.visible++:a++}),{stats:o,hidden:a,allHidden:n.length>0&&o.visible===0}}var lo=["he-fav","he-dis"];function zn(e,t){let n=e.querySelectorAll(".gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a");if(t.favorite.length===0&&t.disliked.length===0){n.forEach(r=>r.classList.remove(...lo));return}n.forEach(r=>{let o=$n.exec(r.getAttribute("href")??"");if(!o)return;let a=o[1].toLowerCase(),l=Rn(o[2]),c=[l,a==="tag"&&l.includes(":")?l.slice(l.indexOf(":")+1):l],f=t.favorite.some(h=>Nn(h,c)),d=t.disliked.some(h=>Nn(h,c));r.classList.toggle("he-fav",f&&!d),r.classList.toggle("he-dis",d)})}var so=`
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
`;function Pt(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=so,document.head.appendChild(e)}var co=/-(\d+)\.html$/,uo=".relatedtags ul, .artist-list ul, .series-list ul";function fo(e,t){t&&e.querySelectorAll(uo).forEach(n=>{if(n.dataset.heFold==="1")return;let r=[...n.children],o=r.find(h=>(h.textContent??"").trim().replace(/\./g,"")===""&&(h.textContent??"").includes(".")),a=r.filter(h=>h.classList.contains("hidden-list-item"));if(!o&&a.length===0)return;n.dataset.heFold="1";let l=a.length;o&&(o.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let f=document.createElement("a");f.setAttribute("role","button"),f.tabIndex=0,f.textContent=l>0?`\u5C55\u5F00 +${l}`:"\u5C55\u5F00";let d=h=>{h?n.querySelectorAll("li.hidden-list-item").forEach(v=>{v.classList.remove("hidden-list-item"),v.dataset.heWasHidden="1"}):n.querySelectorAll("li[data-he-was-hidden]").forEach(v=>{v.classList.add("hidden-list-item"),delete v.dataset.heWasHidden}),f.textContent=h?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};f.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation();let v=n.dataset.heOpen!=="1";n.dataset.heOpen=v?"1":"0",d(v)}),c.appendChild(f),n.appendChild(c)})}function ho(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function po(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let l=Number(o.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(o)}function go(e){let t=e.querySelector('a[href$=".html"]'),n=t?co.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function Fn(e,t){if(e.dataset.hePages=String(t),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`${t}P`;let o=n.querySelector("a");o?o.after(r):n.insertBefore(r,n.firstChild)}var Ht=new Map,qn=new Set,ae=null,Ne=[],Mt=!1;async function On(){if(Mt||Ne.length===0)return;Mt=!0;let e=Ne.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let r=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:o,card:a}of e){let l=r[String(o)];l&&l>0&&(Ht.set(o,l),Fn(a,l))}}catch{}finally{Mt=!1,Ne.length>0&&On()}}function mo(e){let t=go(e);if(!(!t||qn.has(t))){if(Ht.has(t)){Fn(e,Ht.get(t));return}qn.add(t),Ne.push({id:t,card:e}),On()}}function jn(){ae?.disconnect(),ae=null,Ne=[]}function bo(e,t){if(!t){ae?.disconnect(),ae=null;return}ae||(ae=new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&(mo(r.target),ae?.unobserve(r.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&ae.observe(n)})}function Bn(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount}) `,n.prepend(r)}function Gn(e,t){t.expandTags&&fo(e,!0),ho(e,t.previewNewTab),po(e,t.pageJump),bo(e,t.showPages)}var vo=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function _o(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function Un(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(vo.has(o))return o}}function Wn(e,t,n){if(!e?.map)return;let r=_o(t);if(r){if(n){let o=e.map[`${n.toLowerCase()}:${r}`];if(o)return o}return e.map[r]}}var Yn={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},xe=(e,t)=>`${t}|${e}`,Dt="translateCache",Y={},Jn=!1,Kn=0;async function Xn(){if(!Jn){try{Y=(await chrome.storage.local.get(Dt))[Dt]??{}}catch{Y={}}Jn=!0}}function yo(){window.clearTimeout(Kn),Kn=window.setTimeout(()=>{chrome.storage.local.set({[Dt]:Y}).catch(()=>{})},1500)}var at=null,ot=null,Nt=null;function Zn(){return ot||(ot=(async()=>{try{at=(await chrome.storage.local.get(oe))[oe]??null}catch{at=null}})()),ot}Zn();function xo(e){return e.offlineDict&&e.target==="zh-Hans"?at:null}async function Qn(e,t){let n=[...new Set(e)].filter(o=>!Y[xe(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,l])=>l);for(let[l,c]of a)Y[xe(l,t.target)]=c;yo(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function wo(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let l=a.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Yn[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",l=a.trim(),c=Yn[l];if(!c)continue;let f=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=f+c+d}}var er='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[oe])){at=e[oe].newValue??null,ot=Promise.resolve();for(let n of document.querySelectorAll(er))delete n.dataset.heTr,delete n.dataset.hePending;Nt?.tags&&tr(document,Nt)}});function At(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function tr(e,t){if(!t.tags)return;await Xn(),await Zn(),Nt=t;let n=xo(t),r=[...e.querySelectorAll(er)],o=[],a=0;for(let l of r){if(l.dataset.heTr||l.dataset.hePending)continue;let c=(l.textContent??"").trim();if(!c)continue;let f=c.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;l.dataset.hePending="1";let d=Wn(n,f,Un(l.getAttribute("href")??""));if(d){a+=1,l.textContent=d+At(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending;continue}let h=Y[xe(f,t.target)];h?(l.textContent=h+At(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending):o.push({el:l,text:f,mark:At(c)})}if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",o.length!==0){await Qn(o.map(l=>l.text),t);for(let{el:l,text:c,mark:f}of o){let d=Y[xe(c,t.target)];d&&(l.textContent=d+f,l.title=c,l.dataset.heTr="1"),delete l.dataset.hePending}}}var ko=15;function Eo(e){return!!e.querySelector(":scope > .he-tr-title")}function To(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function Vn(e,t){Eo(e)||!e.isConnected||e.appendChild(To(t))}async function So(e,t){if(!t.titles)return;await Xn();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let l=r.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,ko);for(let l of o){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let f=(c.textContent??"").trim();f.length<2||(l.dataset.hePending="1",n.push({host:l,text:f}))}if(n.length===0)return;let a=[];for(let l of n){let c=Y[xe(l.text,t.target)];c?(Vn(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):a.push(l)}if(a.length!==0){await Qn(a.map(l=>l.text),t);for(let l of a){let c=Y[xe(l.text,t.target)];c&&l.host.isConnected&&(Vn(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function nr(e,t){wo(t.ui),await Promise.all([tr(e,t),So(e,t)])}var ir=!1,rr=!1,$t=!1,or=0,$e=0,ar=0;function Lo(e){return[...e.querySelectorAll("ul > li")].find(n=>!n.querySelector("a")&&/^\d+$/.test((n.textContent??"").trim()))??null}function Co(e){let t=Lo(e);if(!t)return null;let n=[...e.querySelectorAll("ul > li")],r=n.indexOf(t)+1;for(let o=r;o<n.length;o++){let a=n[o].querySelector("a");if(a?.href)return a.href}return null}function Po(){let e=document.querySelector(".page-container:not(.page-top)");if(!e)return;let t=Co(e);!t||t===location.href||($t=!0,location.href=t,window.setTimeout(()=>{$t=!1},1500))}function Mo(e){if(!ir||$t||e.deltaY<=0)return;let t=document.querySelector(".page-container:not(.page-top)");if(!t)return;let n=t.getBoundingClientRect();if(n.bottom<0||n.top>window.innerHeight)return;let r=Date.now();$e=r-or<300?$e+1:0,or=r,window.clearTimeout(ar),ar=window.setTimeout(()=>{$e=0},600),$e>=1&&($e=0,Po())}function lr(){rr||(rr=!0,window.addEventListener("wheel",Mo,{passive:!0}))}function sr(e){ir=e}var m="he-reader",cr="hitomi-enhancer-reader-css",dr=.5,ur=4,it=.1,Ho=380,Ao=40,k=null,le=null,w=null,$=null,J=null,ke=null,I=[],Ie="",S=0,G=1,L={...F.reader},Ee=null,ge=null,Te=null,me=null,lt=0,Rt=0,pe=!1,Se=0,pr=0,we=new Map,Do=`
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
/* \u6574\u9875\u9002\u914D\uFF1A\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u7F29\u653E\u901A\u8FC7 max-width/max-height \u7684\u500D\u6570\u8868\u8FBE\uFF0C\u56FE\u7247\u6C38\u8FDC\u5B8C\u6574\u53EF\u89C1 */
.${m}[data-fit="page"] .he-reader-img{max-width:calc(100% * var(--he-zoom));max-height:calc(100% * var(--he-zoom));width:auto;height:auto}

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
/* \u6574\u9875\u9002\u914D\uFF08\u6EDA\u52A8\u6A21\u5F0F\uFF09\uFF1A\u6BCF\u9875\u5360\u6EE1\u4E00\u5C4F\uFF08--he-page-h \u7531 JS \u6309\u6D41\u5BB9\u5668\u5B9E\u6D4B\u9AD8\u5EA6\u5199\u5165\uFF09\uFF0C
   \u56FE\u7247\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u4E00\u5C4F\u6B63\u597D\u770B\u5B8C\u6574\u4E00\u9875\uFF1B\u653E\u5927\u540E\u5355\u9875\u9AD8\u5EA6\u8DDF\u7740\u957F\uFF0C\u4E0D\u4F1A\u88C1\u5207\u3002 */
.${m}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh)}
.${m}[data-mode="scroll"][data-fit="page"] .he-reader-simg{width:auto;height:auto;max-width:calc(100% * var(--he-zoom));max-height:calc(var(--he-page-h,100vh) * var(--he-zoom));object-fit:contain}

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
`;function No(){if(document.getElementById(cr))return;let e=document.createElement("style");e.id=cr,e.textContent=Do,(document.head||document.documentElement).appendChild(e)}function $o(){if(No(),k)return k;let e=document.createElement("div");return e.className=m,e.dataset.mode=L.mode,e.dataset.fit=L.fit,e.style.setProperty("--he-zoom",String(G)),e.innerHTML=`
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
  `,document.body.appendChild(e),k=e,le=e.querySelector(".he-reader-stage"),w=e.querySelector(".he-reader-stream"),$=e.querySelector(".he-reader-img"),J=e.querySelector(".he-reader-state"),ke=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Ot()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),ie(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),ie(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),ct(G+it)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),ct(G-it)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),vr()}),$&&Ro($),le&&Io(le),w&&zo(w),e}function Ro(e){e.addEventListener("load",()=>{!k||e.dataset.want!==String(S)||(e.style.visibility="",Re("none"),gr())}),e.addEventListener("error",()=>{!k||e.dataset.want!==String(S)||(e.style.visibility="hidden",Re("error"))})}function Io(e){let t=0,n=0,r=0,o=!1,a=!1,l=0,c=0,f=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{pe=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!f())return;let h=d.clientX-t,v=d.clientY-n;!o&&Math.abs(h)+Math.abs(v)>6&&(o=!0),o&&(e.scrollLeft=l-h,e.scrollTop=c-v)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let h=a;if(a=!1,!h)return;let v=d.clientX-t,u=d.clientY-n,p=Date.now()-r<600;if(d.pointerType==="mouse"){o&&(pe=!0);return}if(L.mode==="paged"){if(Math.abs(v)>Math.abs(u)*1.2&&Math.abs(v)>40&&p){pe=!0,ie(v<0?1:-1);return}if(!o&&p){pe=!0;let T=e.getBoundingClientRect();ie(d.clientX-T.left<T.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(pe){pe=!1;return}if(d.target?.closest?.("button"))return;if(J?.classList.contains("err")){jo();return}if(L.mode!=="paged")return;let h=e.getBoundingClientRect();ie(d.clientX-h.left<h.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(L.mode!=="paged")return;let h=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!h)return;if(e.scrollHeight>e.clientHeight+1){let p=e.scrollTop<=0,T=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(h>0&&!T||h<0&&!p)return}d.preventDefault();let u=Date.now();u-Rt<Ho||(Rt=u,ie(h>0?1:-1))},{passive:!1})}function zo(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Ft(n)}),e.addEventListener("scroll",()=>{Se||(Se=window.requestAnimationFrame(()=>{Se=0,Fo()}))})}function fr(){if(!w)return;me?.disconnect();let e=Math.round(600*B(L.preload,1,10));me=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Ft(n.target)},{root:w,rootMargin:`${e}px 0px`,threshold:0});for(let t of w.querySelectorAll(".he-reader-page"))me.observe(t)}function Ft(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=I[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${Ie} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),L.fit==="original"){let l=a.naturalWidth||0;l>0&&(a.dataset.natw=String(l),a.style.width=`${Math.round(l*G)}px`)}}),a.addEventListener("error",()=>{e.dataset.state="error",e.classList.add("err"),a.remove();let l=e.querySelector(".he-reader-ph");l||(l=document.createElement("span"),l.className="he-reader-ph",e.appendChild(l)),l.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5`}),a.src=r,e.insertBefore(a,e.firstChild)}function It(e){if(w)for(let t=-1;t<=1;t++){let n=w.querySelector(`.he-reader-page[data-index="${e+t}"]`);n&&Ft(n)}}function qo(){if(!w)return;let e=S;if(me?.disconnect(),me=null,I.length>0&&w.children.length===I.length){fr();let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),It(e);return}w.innerHTML="";let t=document.createDocumentFragment();for(let n=0;n<I.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}w.appendChild(t),fr(),window.requestAnimationFrame(()=>{if(!w)return;let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),It(e)})}function Fo(){if(!w||L.mode!=="scroll"||Date.now()<pr)return;let e=w.scrollTop+w.clientHeight/2,t=S,n=w.children;for(let r=0;r<n.length&&n[r].offsetTop<=e;r++)t=r;t!==S&&(S=t,ze())}function Oo(){if(!w)return;let e=w.querySelector(`.he-reader-page[data-index="${S}"]`);if(!e)return;pr=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(w.scrollTop-t)>4&&(w.scrollTop=t)}function Re(e){J&&(J.classList.toggle("on",e!=="none"),J.classList.toggle("err",e==="error"),e==="loading"?J.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?J.innerHTML=`<div>\u7B2C ${S+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:J.innerHTML="")}function gr(){if(!k||!$||L.fit!=="original")return;let e=$.naturalWidth||0;e>0&&k.style.setProperty("--he-nat-w",`${e}px`)}function mr(){if(!k)return;let e=w?.clientHeight||le?.clientHeight||window.innerHeight;e>0&&k.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function br(){if(!k||!$||S<0||S>=I.length)return;let e=I[S];$.dataset.want=String(S),$.alt=`${Ie} ${S+1}`,k.style.setProperty("--he-nat-w","100%"),$.getAttribute("src")===e&&$.complete&&$.naturalWidth>0?(Re("none"),gr()):(Re("loading"),$.src=e),le&&(le.scrollTop=0,le.scrollLeft=0),ze(),Bo(S)}function jo(){$&&($.removeAttribute("src"),$.dataset.want="",Re("loading"),$.dataset.want=String(S),$.src=I[S])}function Bo(e){if(!k)return;let t=B(L.preload,1,10);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=I.length)continue;let o=I[r];if(!o||we.has(o))continue;let a=new Image;a.decoding="async",a.src=o,we.set(o,a)}for(;we.size>Ao;){let n=we.keys().next();if(n.done)break;we.delete(n.value)}}function ze(){if(!k)return;let e=k.querySelector(".he-reader-count");e&&(e.textContent=`${S+1} / ${I.length}`);let t=k.querySelector(".he-reader-title");t&&(t.textContent=Ie);let n=k.querySelector(".he-reader-badge");if(n){let a=L.fit==="page"?"\u6574\u9875":L.fit==="width"?"\u5BBD\u5EA6":L.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${L.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(G*100)}%`}let r=k.querySelector(".he-reader-nav.prev"),o=k.querySelector(".he-reader-nav.next");r&&(r.disabled=S<=0),o&&(o.disabled=S>=I.length-1)}function st(e){ke&&(ke.textContent=e,ke.classList.add("on"),window.clearTimeout(lt),lt=window.setTimeout(()=>ke?.classList.remove("on"),1200))}function zt(e,t=!1){if(I.length===0)return!1;let n=B(e,0,I.length-1);return n===S?(t||st(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(S=n,L.mode==="scroll"?(Oo(),ze(),It(S)):br(),!0)}function ie(e){zt(S+e)}function ct(e){let t=B(Math.round(e*10)/10,dr,ur);if(t===G){e>ur?st("\u6700\u5927 4 \u500D"):e<dr&&st("\u6700\u5C0F 0.5 \u500D");return}if(G=t,k?.style.setProperty("--he-zoom",String(G)),L.mode==="scroll"&&L.fit==="original"&&w)for(let n of w.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*G)}px`)}ze()}async function vr(){let e=k;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{st("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function _r(){k&&(k.dataset.mode=L.mode,k.dataset.fit=L.fit,k.style.setProperty("--he-zoom",String(G)),L.mode==="scroll"?qo():br(),mr(),ze())}async function qt(){try{let e=await rt();L={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:B(Number(e.reader.preload)||3,1,10),shortcuts:!!e.reader.shortcuts}}catch{}k&&_r()}function Ot(){if(Ee&&(window.removeEventListener("keydown",Ee,!0),Ee=null),ge){try{chrome.storage.onChanged.removeListener(ge)}catch{}ge=null}me?.disconnect(),me=null,window.clearTimeout(lt),lt=0,Se&&(window.cancelAnimationFrame(Se),Se=0),Te&&(window.removeEventListener("resize",Te),Te=null),we.clear(),k?.remove(),k=null,le=null,w=null,$=null,J=null,ke=null,I=[],S=0,Ie="",pe=!1,Rt=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Go(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(I=n,Ie=e.title,S=B(t,0,n.length-1),$o().classList.add("on"),document.documentElement.classList.add("he-reading"),_r(),qt(),Ee||(Ee=o=>{if(!k)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),Ot();return}if(L.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),L.mode==="scroll"?w?.scrollBy({top:window.innerHeight*.9}):ie(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),L.mode==="scroll"?w?.scrollBy({top:-window.innerHeight*.9}):ie(-1);break;case"Home":o.preventDefault(),zt(0);break;case"End":o.preventDefault(),zt(I.length-1);break;case"+":case"=":o.preventDefault(),ct(G+it);break;case"-":case"_":o.preventDefault(),ct(G-it);break;case"f":case"F":o.preventDefault(),vr();break;default:break}}},window.addEventListener("keydown",Ee,!0)),!ge){ge=(o,a)=>{a!=="local"||!o.settings||!k||qt()};try{chrome.storage.onChanged.addListener(ge)}catch{ge=null}}Te||(Te=()=>mr(),window.addEventListener("resize",Te))}var yr=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function Uo(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var hr=!1;function Wo(e){if(!xr)return;let n=e.target?.closest?.(yr);if(!n)return;let r=window.__heGallery;!r||r.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Go(r,Uo(n)))}var xr=!1;function jt(e){xr=e,hr||(document.addEventListener("click",Wo,!0),hr=!0,qt()),!e&&k&&Ot();for(let t of document.querySelectorAll(yr))e?t.dataset.heReaderHooked="1":delete t.dataset.heReaderHooked}var dt="hitomi-enhancer-sidebar",Gt="hitomi-enh-btn",wr="hitomi-enhancer-page-css",Tr=1460,ut=360,y=structuredClone(F),A=null,_=null,Yt={total:0,visible:0,types:{},languages:{}},Sr=!1,K=null,be=null,V=!1,Lr={top:0,left:0},Yo=null,Cr=[],se=()=>window.innerWidth>=Tr,Jo=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==he||t?.type!=="hitomi-enhancer:gallery"||(A=t,window.__heGallery=A,Cr.splice(0).forEach(n=>n(A)),Bn(document,A),jt(y.enhance.readerOverlay))});function Jt(e=1500){return A&&A.fileCount>0?Promise.resolve(A):(window.postMessage({channel:he,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(A),e);Cr.push(r=>{window.clearTimeout(n),t(r)})}))}function Pr(){if(document.getElementById(wr))return;let e=document.createElement("style");e.id=wr,e.textContent=`
#${dt}{position:fixed;z-index:1000;display:none;background:#fff}
#${dt}.he-embedded{display:block;top:0;right:0;width:${ut}px;height:100vh}
#${dt}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${ut}px}
@media (max-width:${Tr-1}px){body.he-sidebar-on{padding-right:0}}
body.he-sticky .container{overflow:visible !important}
body.he-sticky .navbar{position:sticky;top:0;z-index:900}
/* \u8BD1\u6587\u653E\u8FDB\u6807\u9898\u5185\u90E8\uFF0C\u8DDF\u968F\u6807\u9898\u7684\u5B57\u8272\u4E0E\u5185\u8FB9\u8DDD\uFF0C\u53EA\u7F29\u5C0F\u5B57\u53F7 */
.he-tr-title{display:block;margin:1px 0 0;font-size:.72em;line-height:1.45;font-weight:400;opacity:.92;text-transform:none;letter-spacing:0;white-space:normal;word-break:break-word}
/* \u4E0B\u8F7D\u6309\u94AE\uFF1A\u539F\u7AD9\u662F <a id="dl-button"><h1>Download</h1></a>\uFF0C\u53EA\u6539\u6587\u6848\u4E0D\u52A8\u7ED3\u6784 */
#dl-button{cursor:pointer;-webkit-user-select:none;user-select:none}
/* \u8FDB\u5EA6\u6761\uFF1A\u590D\u523B\u539F\u7AD9 jQuery UI progressbar\uFF08#progressbar.progressbar({value:N})\uFF09\u7684\u5916\u89C2\u3002
   \u539F\u7AD9 gallery.css \u7684\u8986\u76D6\u503C\uFF1A#progressbar{margin-top:5px;height:21px;background:#fff}\u3001
   #progressbar>div{background:#50d08a;border:#40c070} \u2014\u2014 \u767D\u5E95 + 21px + \u7EFF\u8272\u586B\u5145\u3002 */
#progressbar{position:relative;margin-top:5px;height:21px;line-height:21px;font-size:12px;background:#fff;text-align:center;overflow:hidden}
#progressbar .ui-progressbar,#progressbar.ui-progressbar{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}
#progressbar .ui-progressbar-value{position:relative;height:100%;width:0;background:#50d08a;border:1px solid #40c070;box-sizing:border-box;transition:width .18s linear}
/* indeterminate\uFF08\u539F\u7AD9\u8D77\u624B progressbar({value:false})\uFF09\uFF1AjQuery UI \u5728 value div \u5185\u585E .ui-progressbar-overlay \u505A\u659C\u6761\u7EB9\u6D41\u52A8\u3002
   \u539F\u7248\u7528 base64 \u7684 animated GIF\uFF0C\u8FD9\u91CC\u7528\u7B49\u4EF7\u7684\u659C\u6761\u7EB9 CSS + \u5E73\u79FB keyframes \u4EE3\u66FF\uFF08\u4E0D\u52A0 GIF\uFF0C\u7701\u4F53\u79EF\uFF09\u3002
   background-size \u4E0E keyframes \u7684\u5E73\u79FB\u91CF\u90FD\u53D6 32px\uFF0C\u6B63\u597D\u4E00\u4E2A\u56FE\u5757\uFF0C\u5FAA\u73AF\u5904\u770B\u4E0D\u51FA\u63A5\u7F1D\u3002 */
#progressbar .ui-progressbar-overlay{position:absolute;top:0;right:0;bottom:0;left:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.35) 0 8px,transparent 8px 16px);background-size:32px 32px;animation:he-dlt-stripes 1s linear infinite}
#progressbar .ui-progressbar-indeterminate .ui-progressbar-value,#progressbar.ui-progressbar-indeterminate .ui-progressbar-value{background-image:none;transition:none}
#progressbar .he-dlt{position:absolute;top:0;right:0;left:0;height:21px;line-height:21px;color:#333;pointer-events:none}
@keyframes he-dlt-stripes{from{background-position:0 0}to{background-position:32px 0}}
@media (prefers-reduced-motion:reduce){#progressbar .ui-progressbar-overlay{animation:none}}
`,document.head.appendChild(e)}function Ko(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function Mr(){if(K?.isConnected&&be)return;K=document.createElement("aside"),K.id=dt,document.body.appendChild(K);let e=K.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(Dn),e.adoptedStyleSheets=[t],Ko(e),be=document.createElement("div"),be.style.height="100%",e.appendChild(be)}function ce(){if(!K)return;let e=se(),t=e?y.ui.sidebarOpen:V;K.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!Jo())}function X(){if(!be)return;let e=se();if(!(e?y.ui.sidebarOpen:V)){wt(null,be);return}wt(i(An,{settings:y,stats:Yt,gallery:A,progress:_,mode:e?"embedded":"drawer",position:Lr,onPatch:n=>{y=n(y),De(y),ce(),qe(),X()},onReplace:n=>{y=n,De(y),ce(),qe(),X()},onDownload:()=>void Dr(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(y={...y,ui:{...y.ui,sidebarOpen:!1}},De(y)):V=!1,ce(),X()}}),be)}function Vo(e){if(Mr(),se())y={...y,ui:{...y.ui,sidebarOpen:!y.ui.sidebarOpen}},De(y);else{let t=e.getBoundingClientRect();Lr={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-ut),window.innerWidth-ut-8))},V=!V}ce(),X(),!A&&Ut()&&Jt().then(()=>X())}function Hr(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Ut(){return/-\d+\.html$/.test(location.pathname)}function Bt(){let e=!se()&&window.innerWidth<=768,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let r=document.getElementById(Gt);if(r){if(e?r.previousElementSibling===n:r.parentElement===t)return;r.remove()}let o=document.createElement("li");o.id=Gt;let a=document.createElement("a");a.textContent=Hr()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",l=>{l.preventDefault(),Vo(a)}),o.appendChild(a),e?(o.style.cssText="float:right;margin:5px 0 0;display:block;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function Xo(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Zo(){return Hr()?"\u4E0B\u8F7D":"Download"}function Ar(e,t){e.textContent!==t&&(e.textContent=t)}function Wt(e){let t=document.querySelector("#dl-button");t&&Ar(t.querySelector("h1")??t,e)}var kr=0,ft=!1,Le="";function Kt(){return _?`${_.active?1:0}|${_.cancelled?1:0}|${_.total}|${_.done}|${_.failed}|${_.phase??""}`:""}function Qo(e){window.clearTimeout(kr),ft=!0,Wt(e),kr=window.setTimeout(()=>{ft=!1,Le=Kt(),Vt(),Xt()},3e3)}function Vt(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Kt();if(_?.active){Le=t,Wt("\u53D6\u6D88\u4E0B\u8F7D");return}if(!ft){if(_&&_.total>0&&t!==Le){Le=t,Qo(_.cancelled?"\u5DF2\u53D6\u6D88":_.failed>0?`\u5931\u8D25 ${_.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Le=t,Wt(Zo())}}function ea(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{wrap:n,fill:r,text:o}}function ta(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let o=document.createElement("div");o.className="ui-progressbar-overlay",t.appendChild(o)}}else r&&r.remove()}function na(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Xt(){let e=document.querySelector("#progressbar");if(!e)return;if(!(!!_&&(_.active||ft))){e.style.display!=="none"&&(e.style.display="none");return}e.style.display!=="block"&&(e.style.display="block");let n=ea(e);if(!n||!_)return;let r=_.total?Math.round(_.done/_.total*100):0,o=na(_),a=o||!_.active&&!_.cancelled?"100%":`${r}%`,l=_.active?_.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`${_.done}/${_.total}`:_.cancelled?"\u5DF2\u53D6\u6D88":_.failed>0?`\u5931\u8D25 ${_.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";n.fill.style.width!==a&&(n.fill.style.width=a),ta(n.wrap,n.fill,o),Ar(n.text,l),_.lastError?e.title!==_.lastError&&(e.title=_.lastError):e.title&&e.removeAttribute("title")}function Er(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),_?.active){chrome.runtime.sendMessage({type:`${he}:cancel-download`}).catch(()=>{});return}Dr()},!0)),Vt())}function qe(){try{Pt(),Pr();let e=In(document,y);Yt=e.stats,Sr=e.allHidden,zn(document,y.highlight),Gn(document,y.enhance),sr(y.enhance.wheelNav),jt(y.enhance.readerOverlay),nr(document,y.translate),(se()?y.ui.sidebarOpen:V)&&X(),oa()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function ra(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function oa(){if(!y.filter.enabled||!y.filter.autoNext||!Sr||!ra())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function Dr(){if(A||(A=await Jt(2e3)),!A)return;let t=(y.download.format==="avif"&&A.filesAvif.some(n=>n.url)?A.filesAvif:A.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:A.title,files:t,concurrency:y.download.concurrency,archive:y.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(Ut()&&!A&&(A=await Jt(2e3)),n({gallery:A,stats:Yt,isDetail:Ut()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(_=e.downloadProgress.newValue??null,Vt(),Xt()),e.settings&&(y=Ae(e.settings.newValue),qe(),ce()))});async function aa(){y=await rt(),_=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Le=Kt(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(l=>{Yo=l?.windowId??null}).catch(()=>{}),Pt(),Pr(),lr(),Xo(),Mr(),Bt(),Er(),Xt(),ce(),X(),qe();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{t=0,Bt(),Er();let l=document.querySelector(".gallery-content");if(!l)return;let c=l.children.length;c!==n&&(n=c,jn(),qe())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,a=se();window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{let l=se();l!==a&&(a=l,V=!1,Bt()),ce(),X()},200)}),document.addEventListener("click",l=>{if(se()||!V)return;let c=l.composedPath();if(K&&c.includes(K))return;let f=document.getElementById(Gt);f&&c.includes(f)||(V=!1,ce(),X())},!0)}aa();})();
