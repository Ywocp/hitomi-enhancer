"use strict";(()=>{var Jt,P,Za,Fs,_e,Ya,Qa,eo,tr,jt,ut,to,ar,nr,rr,Gs,Wt={},Kt=[],js=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Xt=Array.isArray;function ce(e,t){for(var n in t)e[n]=t[n];return e}function or(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Bs(e,t,n){var r,a,o,l={};for(o in t)o=="key"?r=t[o]:o=="ref"?a=t[o]:l[o]=t[o];if(arguments.length>2&&(l.children=arguments.length>3?Jt.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)l[o]===void 0&&(l[o]=e.defaultProps[o]);return Bt(e,l,r,a,null)}function Bt(e,t,n,r,a){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Za,__i:-1,__u:0};return a==null&&P.vnode!=null&&P.vnode(o),o}function J(e){return e.children}function Ut(e,t){this.props=e,this.context=t}function He(e,t){if(t==null)return e.__?He(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?He(e):null}function Us(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],a=[],o=ce({},t);o.__v=t.__v+1,P.vnode&&P.vnode(o),ir(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??He(t),!!(32&t.__u),a),o.__v=t.__v,o.__.__k[o.__i]=o,io(r,o,a),t.__e=t.__=null,o.__e!=n&&no(o)}}function no(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),no(e)}function Ja(e){(!e.__d&&(e.__d=!0)&&_e.push(e)&&!Yt.__r++||Ya!=P.debounceRendering)&&((Ya=P.debounceRendering)||Qa)(Yt)}function Yt(){try{for(var e,t=1;_e.length;)_e.length>t&&_e.sort(eo),e=_e.shift(),t=_e.length,Us(e)}finally{_e.length=Yt.__r=0}}function ro(e,t,n,r,a,o,l,c,u,d,f){var y,g,m,E,M,$,R=r&&r.__k||Kt,C=t.length;for(u=Ws(n,t,R,u,C),y=0;y<C;y++)(m=n.__k[y])!=null&&(g=m.__i!=-1&&R[m.__i]||Wt,m.__i=y,$=ir(e,m,g,a,o,l,c,u,d,f),E=m.__e,m.ref&&g.ref!=m.ref&&(g.ref&&sr(g.ref,null,m),f.push(m.ref,m.__c||E,m)),M==null&&E!=null&&(M=E),4&m.__u?(u=ao(m,u,e),g.__e&&(g.__e=null)):typeof m.type=="function"&&$!==void 0?u=$:E&&(u=E.nextSibling),m.__u&=-7);return n.__e=M,u}function Ws(e,t,n,r,a){var o,l,c,u,d,f=n.length,y=f,g=0;for(e.__k=new Array(a),o=0;o<a;o++)(l=t[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[o]=Bt(null,l,null,null,null):Xt(l)?l=e.__k[o]=Bt(J,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[o]=Bt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[o]=l,u=o+g,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=Ks(l,n,u,y))!=-1&&(y--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(a>f?g--:a<f&&g++),typeof l.type!="function"&&(l.__u|=4)):d!=u&&(d==u-1?g--:d==u+1?g++:(d>u?g--:g++,l.__u|=4))):e.__k[o]=null;if(y)for(o=0;o<f;o++)(c=n[o])!=null&&!(2&c.__u)&&(c.__e==r&&(r=He(c)),lo(c,c));return r}function ao(e,t,n){var r,a;if(typeof e.type=="function"){for(r=e.__k,a=0;r&&a<r.length;a++)r[a]&&(r[a].__=e,t=ao(r[a],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=He(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ks(e,t,n,r){var a,o,l,c=e.key,u=e.type,d=t[n],f=d!=null&&(2&d.__u)==0;if(d===null&&c==null||f&&c==d.key&&u==d.type)return n;if(r>(f?1:0)){for(a=n-1,o=n+1;a>=0||o<t.length;)if((d=t[l=a>=0?a--:o++])!=null&&!(2&d.__u)&&c==d.key&&u==d.type)return l}return-1}function Xa(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||js.test(t)?n:n+"px"}function Gt(e,t,n,r,a){var o,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Xa(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Xa(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(to,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[ut]=r[ut]:(n[ut]=ar,e.addEventListener(t,o?rr:nr,o)):e.removeEventListener(t,o?rr:nr,o);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Va(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[jt]==null)t[jt]=ar++;else if(t[jt]<n[ut])return;return n(P.event?P.event(t):t)}}}function ir(e,t,n,r,a,o,l,c,u,d){var f,y,g,m,E,M,$,R,C,W,be,Q,ve,st,Me,ye,K=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),o=[c=t.__e=n.__e]),(f=P.__b)&&f(t);e:if(typeof K=="function"){y=l.length;try{if(C=t.props,W=K.prototype&&K.prototype.render,be=(f=K.contextType)&&r[f.__c],Q=f?be?be.props.value:f.__:r,n.__c?R=(g=t.__c=n.__c).__=g.__E:(W?t.__c=g=new K(C,Q):(t.__c=g=new Ut(C,Q),g.constructor=K,g.render=Js),be&&be.sub(g),g.state||(g.state={}),g.__n=r,m=g.__d=!0,g.__h=[],g._sb=[]),W&&g.__s==null&&(g.__s=g.state),W&&K.getDerivedStateFromProps!=null&&(g.__s==g.state&&(g.__s=ce({},g.__s)),ce(g.__s,K.getDerivedStateFromProps(C,g.__s))),E=g.props,M=g.state,g.__v=t,m)W&&K.getDerivedStateFromProps==null&&g.componentWillMount!=null&&g.componentWillMount(),W&&g.componentDidMount!=null&&g.__h.push(g.componentDidMount);else{if(W&&K.getDerivedStateFromProps==null&&C!==E&&g.componentWillReceiveProps!=null&&g.componentWillReceiveProps(C,Q),t.__v==n.__v||!g.__e&&g.shouldComponentUpdate!=null&&g.shouldComponentUpdate(C,g.__s,Q)===!1){t.__v!=n.__v&&(g.props=C,g.state=g.__s,g.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(ne){ne&&(ne.__=t)}),Kt.push.apply(g.__h,g._sb),g._sb=[],g.__h.length&&l.push(g),c=He(n);break e}g.componentWillUpdate!=null&&g.componentWillUpdate(C,g.__s,Q),W&&g.componentDidUpdate!=null&&g.__h.push(function(){g.componentDidUpdate(E,M,$)})}if(g.context=Q,g.props=C,g.__P=e,g.__e=!1,ve=P.__r,st=0,W)g.state=g.__s,g.__d=!1,ve&&ve(t),f=g.render(g.props,g.state,g.context),Kt.push.apply(g.__h,g._sb),g._sb=[];else do g.__d=!1,ve&&ve(t),f=g.render(g.props,g.state,g.context),g.state=g.__s;while(g.__d&&++st<25);g.state=g.__s,g.getChildContext!=null&&(r=ce(ce({},r),g.getChildContext())),W&&!m&&g.getSnapshotBeforeUpdate!=null&&($=g.getSnapshotBeforeUpdate(E,M)),Me=f!=null&&f.type===J&&f.key==null?so(f.props.children):f,c=ro(e,Xt(Me)?Me:[Me],t,n,r,a,o,l,c,u,d),g.base=t.__e,t.__u&=-161,g.__h.length&&l.push(g),R&&(g.__E=g.__=null)}catch(ne){if(l.length=y,t.__v=null,u||o!=null){if(ne.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),t.__e=c}else if(o!=null)for(ye=o.length;ye--;)or(o[ye])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),ne.then||oo(t),P.__e(ne,t,n)}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Ys(n.__e,t,n,r,a,o,l,u,d);return(f=P.diffed)&&f(t),128&t.__u?void 0:c}function oo(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(oo))}function io(e,t,n){for(var r=0;r<n.length;r++)sr(n[r],n[++r],n[++r]);P.__c&&P.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){P.__e(o,a.__v)}})}function so(e){return typeof e!="object"||e==null||e.__b>0?e:Xt(e)?e.map(so):e.constructor!==void 0?null:ce({},e)}function Ys(e,t,n,r,a,o,l,c,u){var d,f,y,g,m,E,M,$=n.props||Wt,R=t.props,C=t.type;if(C=="svg"?a="http://www.w3.org/2000/svg":C=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(d=0;d<o.length;d++)if((m=o[d])&&"setAttribute"in m==!!C&&(C?m.localName==C:m.nodeType==3)){e=m,o[d]=null;break}}if(e==null){if(C==null)return document.createTextNode(R);e=document.createElementNS(a,C,R.is&&R),c&&(P.__m&&P.__m(t,o),c=!1),o=null}if(C==null)$===R||c&&e.data==R||(e.data=R);else{if(o=C=="textarea"&&R.defaultValue!=null?null:o&&Jt.call(e.childNodes),!c&&o!=null)for($={},d=0;d<e.attributes.length;d++)$[(m=e.attributes[d]).name]=m.value;for(d in $)m=$[d],d=="dangerouslySetInnerHTML"?y=m:d=="children"||d in R||d=="value"&&"defaultValue"in R||d=="checked"&&"defaultChecked"in R||Gt(e,d,null,m,a);for(d in R)m=R[d],d=="children"?g=m:d=="dangerouslySetInnerHTML"?f=m:d=="value"?E=m:d=="checked"?M=m:c&&typeof m!="function"||$[d]===m||Gt(e,d,m,$[d],a);if(f)c||y&&(f.__html==y.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(y&&(e.innerHTML=""),ro(t.type=="template"?e.content:e,Xt(g)?g:[g],t,n,r,C=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,l,o?o[0]:n.__k&&He(n,0),c,u),o!=null)for(d=o.length;d--;)or(o[d]);c&&C!="textarea"||(d="value",C=="progress"&&E==null?e.removeAttribute("value"):E!=null&&(E!==e[d]||C=="progress"&&!E||C=="option"&&E!=$[d])&&Gt(e,d,E,$[d],a),d="checked",M!=null&&M!=e[d]&&Gt(e,d,M,$[d],a))}return e}function sr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(a){P.__e(a,n)}}function lo(e,t,n){var r,a;if(P.unmount&&P.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||sr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){P.__e(o,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(a=0;a<r.length;a++)r[a]&&lo(r[a],t,n||typeof e.type!="function");n||or(e.__e),e.__c=e.__=e.__e=void 0}function Js(e,t,n){return this.constructor(e,n)}function lr(e,t,n){var r,a,o,l;t==document&&(t=document.documentElement),P.__&&P.__(e,t),a=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],l=[],ir(t,e=(!r&&n||t).__k=Bs(J,null,[e]),a||Wt,Wt,t.namespaceURI,!r&&n?[n]:a?null:t.firstChild?Jt.call(t.childNodes):null,o,!r&&n?n:a?a.__e:t.firstChild,r,l),io(o,e,l),e.props.children=null}Jt=Kt.slice,P={__e:function(e,t,n,r){for(var a,o,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,r||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},Za=0,Fs=function(e){return e!=null&&e.constructor===void 0},Ut.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ce({},this.state),typeof e=="function"&&(e=e(ce({},n),this.props)),e&&ce(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ja(this))},Ut.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ja(this))},Ut.prototype.render=J,_e=[],Qa=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,eo=function(e,t){return e.__v.__b-t.__v.__b},Yt.__r=0,tr=Math.random().toString(8),jt="__d"+tr,ut="__a"+tr,to=/(PointerCapture)$|Capture$/i,ar=0,nr=Va(!1),rr=Va(!0),Gs=0;var gt,D,cr,co,Zt=0,vo=[],q=P,uo=q.__b,go=q.__r,ho=q.diffed,fo=q.__c,po=q.unmount,mo=q.__;function ur(e,t){q.__h&&q.__h(D,e,Zt||t),Zt=0;var n=D.__H||(D.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function I(e){return Zt=1,Xs(xo,e)}function Xs(e,t,n){var r=ur(gt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):xo(void 0,t),function(c){var u=r.__N?r.__N[0]:r.__[0],d=r.t(u,c);u!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=D,!D.__f)){var a=function(c,u,d){if(!r.__c.__H)return!0;var f=!1,y=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){f=!0;var E=m.__[0];m.__=m.__N,m.__N=void 0,E!==m.__[0]&&(y=!0)}}),o){var g=o.call(this,c,u,d);return f?g||y:g}return!f||y};D.__f=!0;var o=D.shouldComponentUpdate,l=D.componentWillUpdate;D.componentWillUpdate=function(c,u,d){if(this.__e){var f=o;o=void 0,a(c,u,d),o=f}l&&l.call(this,c,u,d)},D.shouldComponentUpdate=a}return r.__N||r.__}function ht(e,t){var n=ur(gt++,3);!q.__s&&yo(n.__H,t)&&(n.__=e,n.u=t,D.__H.__h.push(n))}function ft(e){return Zt=5,Vs(function(){return{current:e}},[])}function Vs(e,t){var n=ur(gt++,7);return yo(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Zs(){for(var e;e=vo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Vt),t.__h.some(dr),t.__h=[]}catch(n){t.__h=[],q.__e(n,e.__v)}}}q.__b=function(e){D=null,uo&&uo(e)},q.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),mo&&mo(e,t)},q.__r=function(e){go&&go(e),gt=0;var t=(D=e.__c).__H;t&&(cr===D?(t.__h=[],D.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Vt),t.__h.some(dr),t.__h=[],gt=0)),cr=D},q.diffed=function(e){ho&&ho(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(vo.push(t)!==1&&co===q.requestAnimationFrame||((co=q.requestAnimationFrame)||Qs)(Zs)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),cr=D=null},q.__c=function(e,t){t.some(function(n){try{n.__h.some(Vt),n.__h=n.__h.filter(function(r){return!r.__||dr(r)})}catch(r){t.some(function(a){a.__h&&(a.__h=[])}),t=[],q.__e(r,n.__v)}}),fo&&fo(e,t)},q.unmount=function(e){po&&po(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Vt(r)}catch(a){t=a}}),n.__H=void 0,t&&q.__e(t,n.__v))};var bo=typeof requestAnimationFrame=="function";function Qs(e){var t,n=function(){clearTimeout(r),bo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);bo&&(t=requestAnimationFrame(n))}function Vt(e){var t=D,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),D=t}function dr(e){var t=D;e.__c=e.__(),D=t}function yo(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function xo(e,t){return typeof t=="function"?t(e):t}var we="hitomi-enhancer",_o=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],wo=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],gr=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],B={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0,image:!1,imageMaxEdge:1568,imagePrefetch:6,imageFrom:"gallery"},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...gr],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0,navMerge:!0,showHints:!0},toolbar:{quick:["adblock","translateUi","translateTags","seamless","readerOverlay"]},bridge:{enabled:!0,inject:"detail",autoJump:!1,language:"chinese"}};var hr="dl:job:",Qt="dl:history",ke="ehtag:dict",fr="adblock:subs",en="tagAuto";function F(e,t,n){return Math.min(Math.max(e,t),n)}function ko(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,a]of Object.entries(t)){let o=e[r];Array.isArray(o)?n[r]=Array.isArray(a)?a:o:o&&typeof o=="object"?n[r]=ko(o,a):a!==void 0&&(n[r]=a)}return n}function el(e){let t=e.filter??{};return{...structuredClone(B),filter:{...B.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...B.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...B.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:F(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function pt(e){if(!e||typeof e!="object")return structuredClone(B);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return el(t);let n=ko(structuredClone(B),t);n.enabled=n.enabled!==!1,n.download.concurrency=F(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=F(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=F(Number(n.download.historyLimit)||0,0,100),n.reader.preload=F(Number(n.reader.preload)||10,1,50),n.translate.imageMaxEdge=F(Number(n.translate.imageMaxEdge)||1568,512,4096),n.translate.image=n.translate.image===!0,n.translate.imagePrefetch=F(Number(n.translate.imagePrefetch)||6,0,20),["gallery","auto","ja","en","ko","zh-CHS","zh-CHT"].includes(n.translate.imageFrom)||(n.translate.imageFrom="gallery"),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=F(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let a=n.highlight[r];n.highlight[r]=(Array.isArray(a)?a:[]).filter(o=>typeof o=="string"&&o.trim().length>0).map(o=>o.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...gr]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n.ui.navMerge=n.ui.navMerge!==!1,n.ui.showHints=n.ui.showHints!==!1,n.bridge.inject!=="detailList"&&(n.bridge.inject="detail"),n.bridge.autoJump=n.bridge.autoJump===!0,n.bridge.language!=="all"&&(n.bridge.language="chinese"),n.bridge.enabled=n.bridge.enabled!==!1,n.toolbar.quick=[...new Set((Array.isArray(n.toolbar.quick)?n.toolbar.quick:[]).filter(r=>typeof r=="string"&&r.trim().length>0))].slice(0,20),n.toolbar.quick.length===0&&(n.toolbar.quick=[...B.toolbar.quick]),n}var pr="readerScrollMigrated",mr="readerFitMigrated",br="highlightBlockedMigrated";async function We(){try{let e=await chrome.storage.local.get(["settings",pr,mr,br]),t=pt(e.settings),n=!1;if(e[pr]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[mr]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[br]){let r=t.filter.blacklist??[],a=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:a}},n=!0}return n&&await chrome.storage.local.set({settings:t,[pr]:!0,[mr]:!0,[br]:!0}),t}catch{return structuredClone(B)}}async function $e(e){try{await chrome.storage.local.set({settings:e})}catch{}}var vr="title:";function ae(e){return typeof e=="string"&&e.startsWith(vr)}function tn(e){return ae(e)?e.slice(vr.length):e}function yr(e){let t=(e??"").replace(/\s+/g," ").trim();return t?vr+t:""}var tl=0,fd=Array.isArray;function i(e,t,n,r,a,o){t||(t={});var l,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?l=t[c]:u[c]=t[c];var d={type:e,props:u,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--tl,__i:-1,__u:0,__source:a,__self:o};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)u[c]===void 0&&(u[c]=l[c]);return P.vnode&&P.vnode(d),d}var nl=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],rl={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},xr=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],de=null;function O({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function al(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Eo(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Re(e){let[t,n]=I(String(e.value)),r=ft(!1),a=ft(!1),o=ft(!1);ht(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let u=c.trim(),d=u===""?NaN:Number(u);if(!Number.isFinite(d)){n(String(e.value));return}let f=al(d,e.min,e.max);n(String(f)),f!==e.value&&e.onChange(f)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let u=c.target;if(c.isComposing)return;let d=Eo(u.value);/^-?\d*$/.test(d)?(d!==u.value&&(u.value=d),a.current=!0,n(d)):u.value=t},onCompositionEnd:c=>{let u=c.target,d=Eo(u.value).replace(/\D/g,"");u.value=d,a.current=!0,n(d)},onBlur:c=>{r.current=!1;let u=c.target,d=a.current;if(a.current=!1,o.current){o.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}l(u.value)},onKeyDown:c=>{let u=c.target;c.key==="Enter"?u.blur():c.key==="Escape"&&(o.current=!0,u.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function To(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function ol(e){switch(e){case"gallery":return"\u6309\u753B\u5ECA\u6807\u7B7E";case"ja":return"\u65E5\u6587";case"en":return"\u82F1\u6587";case"ko":return"\u97E9\u6587";case"zh-CHS":return"\u7B80\u4E2D";case"zh-CHT":return"\u7E41\u4E2D";case"auto":return"\u81EA\u52A8\u8BC6\u522B";default:return"\u6309\u753B\u5ECA\u6807\u7B7E"}}function Lo(e){let[t,n]=I("filter"),[r,a]=I(""),[o,l]=I(!1),c=ft(null),[u,d]=I(""),[f,y]=I(!1),[g,m]=I(""),[E,M]=I("\u8BFB\u53D6\u4E2D\u2026"),[$,R]=I([]),[C,W]=I(null),[be,Q]=I(""),[ve,st]=I(!1),[Me,ye]=I(""),[K,ne]=I("\u8BFB\u53D6\u4E2D\u2026"),ws=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",ks=s=>s&&s.count?`${s.count} \u6761\u57DF\u540D \xB7 ${new Date(s.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";ht(()=>{(async()=>{try{let s=await chrome.storage.local.get(ke);M(ws(s[ke]))}catch{M("\u8BFB\u53D6\u5931\u8D25")}})()},[]),ht(()=>{(async()=>{try{let s=await chrome.storage.local.get(fr);ne(ks(s[fr]))}catch{ne("\u8BFB\u53D6\u5931\u8D25")}})()},[]),ht(()=>{(async()=>{try{let s=[Qt];e.gallery&&s.push(`${hr}${e.gallery.galleryid}`);let h=await chrome.storage.local.get(s),p=h[Qt];R(Array.isArray(p)?p:[]);let _=e.gallery?h[`${hr}${e.gallery.galleryid}`]:void 0;W(_??null)}catch{R([]),W(null)}})()},[e.progress,e.gallery]);async function Es(){if(e.gallery){Q("");try{await chrome.runtime.sendMessage({type:`${we}:retry-failed`,galleryid:e.gallery.galleryid}),Q("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){Q(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function Ts(){y(!0),m("");try{let s=await chrome.runtime.sendMessage({type:`${we}:dict-update`});s?.ok?(m(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),M(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{y(!1)}}async function Ls(){try{await chrome.storage.local.set({[Qt]:[]}),R([])}catch{}}async function Ss(){st(!0),ye("");try{let s=await chrome.runtime.sendMessage({type:`${we}:subs-update`});s?.ok?(ye(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u62E6\u622A\u57DF\u540D`),ne(`${s.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):ye(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){ye(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{st(!1)}}function Cs(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},h=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),p=URL.createObjectURL(h),_=document.createElement("a");_.href=p,_.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,_.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Ms(s){let h=s.target,p=h.files?.[0];if(h.value="",!!p)try{let _=JSON.parse(await p.text()),A=pt(_.settings??_);e.onReplace(A),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let b=e.settings,{stats:Dt,gallery:It,progress:z}=e,Ha=z&&z.total>0?Math.round(z.done/z.total*100):0,je=(s,h)=>e.onPatch(p=>({...p,filter:{...p.filter,[s]:h}})),Pe=(s,h)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[s]:h}})),xe=(s,h)=>e.onPatch(p=>({...p,reader:{...p.reader,[s]:h}})),$a=(s,h)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[s]:h}})),Bn=(s,h)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[s]:h}})),Ra=(s,h)=>s.includes(h)?s.filter(p=>p!==h):[...s,h],Ps=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(h=>({ok:!1,error:String(h)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[le,Nt]=I(null),[Da,Un]=I(""),[qt,As]=I(!1),[Hs,Wn]=I(!1),[Ia,Ae]=I(null),lt=e.pageTags,Na=s=>ae(s)?tn(s):e.labelTag(s),ct=s=>ae(s)?"":e.tagPath(s),qa=s=>{let h=new Map;for(let p of s){let _=ae(p)?"title":e.kindOf(p)||"tag",A=h.get(_);A?A.push(p):h.set(_,[p])}return[...h.entries()].sort((p,_)=>zt(p[0])-zt(_[0])||_[1].length-p[1].length).map(([p,_])=>({kind:p,slugs:_}))},[Kn,Oa]=I({}),$s=new Set([...b.highlight.favorite,...b.highlight.disliked,...b.highlight.blocked]),Ot=lt.filter(s=>!$s.has(s.slug)),za=["tag","title","artist","series","character","type","language","group","circle"],Fa={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},zt=s=>{let h=za.indexOf(s);return h<0?za.length:h},Yn=[...Ot].sort((s,h)=>zt(s.kind)-zt(h.kind)||h.count-s.count||s.slug.localeCompare(h.slug)).reduce((s,h)=>{let p=s[s.length-1];return p&&p.kind===h.kind?p.tags.push(h):s.push({kind:h.kind,tags:[h]}),s},[]),Jn=Yn.filter(s=>s.kind==="tag"),Rs=Yn.length>Jn.length,Ga=s=>!de&&!!s.dataTransfer&&[...s.dataTransfer.types].some(h=>h==="text/uri-list"||h==="application/x-he-title"||h==="text/plain"),Ds=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,ja=s=>{let h=s.dataTransfer;if(!h)return null;let p=h.getData("application/x-he-title");if(p)return p.trim()||null;for(let Y of["text/plain","text/uri-list"]){let re=h.getData(Y);if(re&&ae(re.trim()))return re.trim()}let _=h.getData("text/uri-list")||h.getData("text/plain");if(!_)return null;let A=Ds.exec(_.trim());if(!A)return null;try{return decodeURIComponent(A[1])}catch{return A[1]}},Ft=(s,h,p)=>{e.onPatch(_=>{let A={..._.highlight};for(let Y of["favorite","disliked","blocked"]){let re=A[Y].filter(Qn=>Qn!==h);A[Y]=Y===s&&p?[...re,h]:re}return{..._,highlight:A}})},Xn=(s,h)=>Ft(s,h,!1),Ba=(s,h)=>{let p=h||de?.slug||null;if(de=null,Ae(null),!!p){if(s==="page"){e.onPatch(_=>{let A={..._.highlight};for(let Y of["favorite","disliked","blocked"])A[Y]=A[Y].filter(re=>re!==p);return{..._,highlight:A}});return}Ft(s,p,!0)}},dt=b.highlight.picking,Ua=lt.filter(s=>{let h=Da.trim().toLowerCase();return h?s.slug.toLowerCase().includes(h)||s.label.toLowerCase().includes(h):!0}),Is=le?xr.find(s=>s.key===le).title:"",Wa=s=>Bn("picking",dt===s?"off":s),Ns=s=>{let h=b.highlight[s].length;h!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${xr.find(p=>p.key===s).title}\u5417\uFF1F\u5171 ${h} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&Bn(s,[])},Vn=r.trim().toLowerCase(),Zn=wo.filter(s=>!Vn||s.label.toLowerCase().includes(Vn)||s.key.includes(Vn)),qs=o||r?Zn:Zn.slice(0,8);return i("div",{class:`${e.mode==="embedded"?"panel embedded":"panel drawer"}${b.ui.showHints?"":" no-hints"}`,style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:b.enabled?"master on":"master off",onClick:()=>e.onPatch(s=>({...s,enabled:!s.enabled})),title:"\u5DE5\u5177\u680F\u9762\u677F\uFF08\u70B9\u6269\u5C55\u56FE\u6807\uFF09\u91CC\u4E5F\u6709\u540C\u4E00\u4E2A\u603B\u5F00\u5173",children:b.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:nl.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),e.siteNav.length>0?i("div",{class:"sitenav",children:[i("div",{class:"sec",children:["\u7AD9\u5185\u5BFC\u822A",i("em",{children:"\u9876\u680F\u5DF2\u6536\u8FDB\u8FD9\u91CC"})]}),i("div",{class:"sitenav-links",children:e.siteNav.map(s=>s.href?i("a",{class:"sitenav-link",href:s.href,title:s.href,children:s.label},s.label):i("span",{class:"sitenav-link static",title:"\u7AD9\u70B9\u7528\u4E0B\u62C9\u83DC\u5355\u5C55\u793A\uFF0C\u8BF7\u5728\u5BBD\u5C4F\u4E0B\u4F7F\u7528",children:s.label},s.label))})]}):null,t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(O,{checked:b.filter.enabled,onChange:s=>je("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Dt.visible," / ",Dt.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(To,{options:_o.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:b.filter.types,counts:Dt.types,onToggle:s=>je("types",Ra(b.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>a(s.target.value)}),i(To,{options:qs.map(s=>({key:s.key,label:s.label,title:s.key})),selected:b.filter.languages,counts:Dt.languages,onToggle:s=>je("languages",Ra(b.filter.languages,s))}),!o&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",Zn.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Re,{value:b.filter.minPages,min:0,max:9999,onChange:s=>je("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(Re,{value:b.filter.maxPages,min:0,max:9999,onChange:s=>je("maxPages",s)})]}),i("div",{class:"hint hint-desc",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(O,{checked:b.filter.autoNext,onChange:s=>je("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:Ia==="page"?"tagzone drop":"tagzone",onDragOver:s=>{!de&&!Ga(s)||(s.preventDefault(),Ae("page"))},onDragLeave:()=>Ae(s=>s==="page"?null:s),onDrop:s=>{s.preventDefault(),Ba("page",ja(s))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:Ot.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),Ot.length===0?i("div",{class:"hint",children:lt.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${lt.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(J,{children:[(qt?Yn:Jn).map(s=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:Fa[s.kind]??s.kind}),i("div",{class:"chips",children:(qt?s.tags:s.tags.slice(0,40)).map(h=>i("button",{class:"chip page",title:`${h.slug}${h.kind?` \xB7 ${h.kind}`:""}${h.count>1?` \xB7 \u51FA\u73B0 ${h.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{de={from:"page",slug:h.slug}},onDragEnd:()=>{de=null,Ae(null)},onClick:()=>Ft("favorite",h.slug,!0),children:[h.label,h.count>1?i("em",{children:h.count}):null]},`${h.kind}:${h.slug}`))})]},s.kind)),qt||Rs||Jn.some(s=>s.tags.length>40)?i("button",{class:"more",onClick:()=>As(s=>!s),children:qt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${Ot.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),xr.map(s=>{let h=b.highlight[s.key];return i("div",{class:Ia===s.key?`tagzone drop ${s.cls}`:"tagzone",onDragOver:p=>{!de&&!Ga(p)||(p.preventDefault(),Ae(s.key))},onDragLeave:()=>Ae(p=>p===s.key?null:p),onDrop:p=>{p.preventDefault(),Ba(s.key,ja(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[s.title,i("em",{children:h.length})]}),i("span",{class:"row-actions",children:[i("button",{class:dt===s.key?"mini on":"mini",onClick:()=>Wa(s.key),title:dt===s.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>Nt(s.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:h.length===0,onClick:()=>Ns(s.key),children:"\u6E05\u7A7A"})]})]}),h.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(Kn[s.key]?qa(h):qa(h).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[Fa[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(_=>i("div",{class:`chip on ${s.cls}`,title:b.highlight.chipOpen?`${_} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${_} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{de={from:s.key,slug:_}},onDragEnd:()=>{de=null,Ae(null)},onClick:()=>{b.highlight.chipOpen||Xn(s.key,_)},onContextMenu:A=>{ct(_)&&(A.preventDefault(),A.stopPropagation(),window.open(ct(_),"_blank","noopener"))},onTouchStart:A=>{if(!ct(_))return;let Y=A.touches[0];if(!Y)return;let re=Y.clientX,Qn=Y.clientY,Be=A.currentTarget,Ue=()=>{window.clearTimeout(Os),Be.removeEventListener("touchmove",Ka),Be.removeEventListener("touchend",Ue),Be.removeEventListener("touchcancel",Ue)},Ka=zs=>{let er=zs.touches[0];(!er||Math.abs(er.clientX-re)>10||Math.abs(er.clientY-Qn)>10)&&Ue()},Os=window.setTimeout(()=>{Ue(),window.open(ct(_),"_blank","noopener")},500);Be.addEventListener("touchmove",Ka,{passive:!0}),Be.addEventListener("touchend",Ue),Be.addEventListener("touchcancel",Ue)},children:b.highlight.chipOpen?i(J,{children:[i("a",{class:"chip-main",href:ct(_)||void 0,target:"_blank",rel:"noopener",onClick:A=>A.stopPropagation(),children:Na(_)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:A=>{A.stopPropagation(),Xn(s.key,_)},children:"\xD7"})]}):i(J,{children:[Na(_),i("em",{children:"\xD7"})]})},_))})]},p.kind)),!Kn[s.key]&&h.some(p=>!ae(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Oa(p=>({...p,[s.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",h.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,Kn[s.key]&&h.some(p=>!ae(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Oa(p=>({...p,[s.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint hint-desc",children:[s.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},s.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(O,{checked:b.highlight.chipOpen,onChange:s=>Bn("chipOpen",s)})]}),i("div",{class:"hint hint-desc",children:[b.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(O,{checked:b.enhance.expandTags,onChange:s=>Pe("expandTags",s)})]}),i("div",{class:"hint hint-desc",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\u3002\u5173\u95ED\u65F6\u5728\u5361\u7247\u672B\u5C3E\u663E\u793A\u300C\u5C55\u5F00 +N\u300D\u6309\u94AE\uFF08\u53EA\u6709\u771F\u7684\u85CF\u4E86\u6807\u7B7E\u624D\u663E\u793A\uFF09\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\uFF0C\u4E0D\u518D\u9700\u8981\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(O,{checked:b.enhance.showPages,onChange:s=>Pe("showPages",s)})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00"}),i(O,{checked:b.enhance.openGalleryInNewTab,onChange:s=>Pe("openGalleryInNewTab",s)})]}),i("div",{class:"hint hint-desc",children:"\u5C01\u9762\u548C\u6807\u9898\u90FD\u7B97\u3002\u6253\u5F00\u540E\u5DE6\u952E\u70B9\u5361\u7247\u91CC\u7684\u4F5C\u54C1\u94FE\u63A5\u4F1A\u65B0\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\uFF0C\u4E0D\u518D\u9876\u6389\u5F53\u524D\u5217\u8868\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(O,{checked:b.enhance.pageJump,onChange:s=>Pe("pageJump",s)})]}),i("div",{class:"hint hint-desc",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(O,{checked:b.enhance.seamless,onChange:s=>Pe("seamless",s)})]}),i("div",{class:"hint hint-desc",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Re,{value:b.enhance.seamlessPages,min:1,max:50,onChange:s=>Pe("seamlessPages",s)})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(O,{checked:b.enhance.readerOverlay,onChange:s=>Pe("readerOverlay",s)})]}),i("div",{class:"hint hint-desc",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(O,{checked:b.adblock.enabled,onChange:s=>$a("enabled",s)})]}),i("div",{class:"hint hint-desc",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(O,{checked:b.adblock.useSubscriptions,onChange:s=>$a("useSubscriptions",s)})]}),i("div",{class:"hint hint-desc",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:K})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:ve,onClick:Ss,children:ve?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),Me?i("div",{class:"hint",children:Me}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:b.reader.mode==="paged"?"on":"",onClick:()=>xe("mode","paged"),children:"\u5206\u9875"}),i("button",{class:b.reader.mode==="scroll"?"on":"",onClick:()=>xe("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:b.reader.fit==="page"?"on":"",onClick:()=>xe("fit","page"),children:"\u6574\u9875"}),i("button",{class:b.reader.fit==="width"?"on":"",onClick:()=>xe("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:b.reader.fit==="height"?"on":"",onClick:()=>xe("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:b.reader.fit==="original"?"on":"",onClick:()=>xe("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint hint-desc",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Re,{value:b.reader.preload,min:1,max:50,onChange:s=>xe("preload",s),suffix:"\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(O,{checked:b.reader.shortcuts,onChange:s=>xe("shortcuts",s)})]}),i("div",{class:"hint hint-desc",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(O,{checked:b.translate.ui,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,ui:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(O,{checked:b.translate.tags,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,tags:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(O,{checked:b.translate.titles,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,titles:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:b.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:b.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:b.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:b.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:b.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:b.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(O,{checked:b.translate.offlineDict,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,offlineDict:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:E})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:f,onClick:Ts,children:f?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),g?i("div",{class:"hint",children:g}):null,i("div",{class:"sec",children:["\u56FE\u7247\u7FFB\u8BD1",i("em",{children:"vivo"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7FFB\u8BD1\u6F2B\u753B\u56FE\u5185\u6587\u5B57"}),i(O,{checked:b.translate.image,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,image:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u628A\u6F2B\u753B\u9875\u4EA4\u7ED9 vivo \u7684\u56FE\u7247\u7FFB\u8BD1\u63A5\u53E3\uFF0C**\u670D\u52A1\u7AEF\u6392\u597D\u7248\u540E\u56DE\u4F20\u6574\u56FE**\uFF0C\u76F4\u63A5\u66FF\u6362\u539F\u56FE\u663E\u793A\u3002 \u6CE8\u610F\uFF1A\u4F1A\u628A\u56FE\u7247\u4E0A\u4F20\u5230 vivotrans.vivo.com\uFF0C\u5C5E\u4E8E\u5916\u53D1\u8BF7\u6C42\uFF0C\u6240\u4EE5\u9ED8\u8BA4\u5173\u95ED\u3002 \u53EA\u5728\u6269\u5C55\u81EA\u5DF1\u7684\u9605\u8BFB\u6D6E\u5C42\u91CC\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6E90\u8BED\u8A00"}),i("span",{class:"meta",children:ol(b.translate.imageFrom)})]}),i("div",{class:"seg",children:[["gallery","\u6309\u753B\u5ECA\u6807\u7B7E"],["auto","\u81EA\u52A8"],["ja","\u65E5\u6587"],["en","\u82F1\u6587"],["ko","\u97E9\u6587"],["zh-CHS","\u7B80\u4E2D"],["zh-CHT","\u7E41\u4E2D"]].map(([s,h])=>i("button",{class:b.translate.imageFrom===s?"on":"",onClick:()=>e.onPatch(p=>({...p,translate:{...p.translate,imageFrom:s}})),children:h}))}),i("div",{class:"hint hint-desc",children:["\u300C",i("b",{children:"\u6309\u753B\u5ECA\u6807\u7B7E"}),"\u300D\u8BFB\u4F5C\u54C1\u9875\u4E0A\u7684\u8BED\u8A00 tag \u51B3\u5B9A\uFF1A",i("b",{children:"\u4E2D\u6587\u4F5C\u54C1\u8DF3\u8FC7"}),"\u4E0D\u4E0A\u4F20\u3001 \u65E0\u8BED\u8A00\u7684\u4F5C\u54C1\u4EA4\u7ED9 vivo \u8BC6\u522B\u3001\u5176\u4F59\u6309 tag \u9009\u5B9A\u8BED\u8A00\uFF08\u65E5\u6587/\u97E9\u6587/\u82F1\u6587/\u6CD5\u6587\u2026\uFF09\uFF1B tag \u662F vivo \u4E0D\u8BA4\u8BC6\u7684\u8BED\u79CD\u65F6\u4E5F\u76F4\u63A5\u8DF3\u8FC7\uFF0C\u4E0D\u767D\u82B1\u6D41\u91CF\u3002 \u300C\u81EA\u52A8\u300D\u5219\u4E00\u5F8B\u7531 ",i("b",{children:"vivo \u670D\u52A1\u7AEF"}),"\u8BC6\u522B\u56FE\u7247\u8BED\u79CD\u3002 \u6307\u5B9A\u5177\u4F53\u8BED\u8A00\u65F6\uFF0C\u82E5\u4E0E\u56FE\u7247\u5B9E\u9645\u8BED\u79CD\u4E0D\u7B26\uFF0C\u670D\u52A1\u7AEF\u4E0D\u62A5\u9519\uFF0C\u800C\u662F\u628A\u539F\u6587\u539F\u6837\u8FD4\u56DE\uFF0C\u6574\u9875\u7B49\u4E8E\u6CA1\u7FFB \u2014\u2014 \u62FF\u4E0D\u51C6\u5C31\u7528\u300C\u6309\u753B\u5ECA\u6807\u7B7E\u300D\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4E0A\u4F20\u957F\u8FB9\u4E0A\u9650"}),i("span",{class:"meta",children:[b.translate.imageMaxEdge,"px"]})]}),i("div",{class:"row",children:i("input",{type:"range",min:"512",max:"2048",step:"64",value:b.translate.imageMaxEdge,onInput:s=>e.onPatch(h=>({...h,translate:{...h.translate,imageMaxEdge:Number(s.target.value)}}))})}),i("div",{class:"hint hint-desc",children:"\u5927\u56FE\u5148\u7F29\u5230\u8FD9\u4E2A\u957F\u8FB9\u518D\u4E0A\u4F20\uFF0C\u8BD1\u6587\u56FE\u4E5F\u6309\u8FD9\u4E2A\u5C3A\u5BF8\u56DE\u4F20\u3002\u592A\u5C0F\uFF08<800\uFF09\u4F1A\u628A\u5C0F\u5B57\u53F7\u8FA8\u9519\u3001 \u653E\u5927\u540E\u53D1\u865A\uFF1B\u592A\u5927\u53EA\u662F\u8BA9\u6BCF\u9875\u591A\u4E0B\u51E0\u767E KB\u30021600 \u5DE6\u53F3\u662F\u6E05\u6670\u5EA6\u4E0E\u6D41\u91CF\u7684\u5E73\u8861\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u53D6\u9875\u6570"}),i("span",{class:"meta",children:b.translate.imagePrefetch===0?"\u53EA\u7FFB\u5F53\u524D\u9875":`\u524D\u540E\u5404 ${b.translate.imagePrefetch} \u9875`})]}),i("div",{class:"row",children:i("input",{type:"range",min:"0",max:"20",step:"1",value:b.translate.imagePrefetch,onInput:s=>e.onPatch(h=>({...h,translate:{...h.translate,imagePrefetch:Number(s.target.value)}}))})}),i("div",{class:"hint hint-desc",children:"\u8BD1\u6587\u56FE\u7531 vivo \u670D\u52A1\u7AEF\u6392\u597D\u7248\u56DE\u4F20\uFF08\u5355\u9875\u7EA6 1.5\u20133 s\u30010.7\u20131.9 MB\uFF09\u3002\u8FD9\u91CC\u8BA9\u524D\u540E\u51E0\u9875\u4E00\u8D77\u63D0\u4EA4\uFF0C \u8BFB\u8005\u6EDA\u5230\u4E0B\u4E00\u9875\u65F6\u901A\u5E38\u5DF2\u7ECF\u7FFB\u5B8C\u3002\u8BBE 0 \u5C31\u53EA\u7FFB\u5F53\u524D\u9875\uFF0C\u6700\u7701\u6D41\u91CF\u3002"})]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:It?`${It.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:b.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:b.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(O,{checked:b.download.archive==="zip",onChange:s=>e.onPatch(h=>({...h,download:{...h.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint hint-desc",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint hint-desc",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Re,{value:b.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,concurrency:s}}))})]}),i("div",{class:"hint hint-desc",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Re,{value:b.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,volumeMB:s}}))})]}),i("div",{class:"hint hint-desc",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:z?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!It||It.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),z&&(z.active||z.done+z.failed>0)?i(J,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${Ha}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[z.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${z.done} \xB7 \u5931\u8D25 ${z.failed} \xB7 \u5171 ${z.total}`,z.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[Ha,"%"]})]}),z.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",z.effectiveConcurrency]}):null,z.lastError?i("div",{class:"hint err",children:z.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(O,{checked:b.download.resume,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,resume:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(C?.failedNames?.length??0)>0&&!z?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Es,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",C?.failedNames?.length,"\uFF09"]})}):null,be?i("div",{class:"hint",children:be}):null,$.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:$.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",rl[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Re,{value:b.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,historyLimit:s}}))})]}),$.length>0?i("button",{class:"btn",onClick:Ls,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Cs,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Ms}),i("div",{class:"hint hint-desc",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void Ps(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:["\u754C\u9762",i("em",{children:"\u770B\u677F"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u663E\u793A\u529F\u80FD\u8BF4\u660E"}),i(O,{checked:b.ui.showHints,onChange:s=>e.onPatch(h=>({...h,ui:{...h.ui,showHints:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u5173\u95ED\u540E\u8BBE\u7F6E\u9762\u677F\u3001\u5DE5\u5177\u680F\u9762\u677F\u3001\u8BBE\u7F6E\u9875\u91CC\u6BCF\u9879\u529F\u80FD\u4E0B\u9762\u7684\u89E3\u91CA\u6587\u5B57\u90FD\u4F1A\u9690\u85CF\uFF0C\u53EA\u7559\u5F00\u5173\u672C\u8EAB\u3002 \u9519\u8BEF\u63D0\u793A\u3001\u7A7A\u72B6\u6001\u3001\u8FDB\u5EA6\u8FD9\u7C7B\u52A8\u6001\u6587\u6848\u4E0D\u53D7\u5F71\u54CD \u2014\u2014 \u5173\u8BF4\u660E\u4E0D\u8BE5\u8BA9\u4EBA\u770B\u4E0D\u5230\u300C\u540C\u6B65\u5931\u8D25\u300D\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),Hs?i(J,{children:[i("div",{class:"resetwarn",children:[i("b",{children:"\u786E\u8BA4\u6062\u590D\u9ED8\u8BA4\uFF1F"}),"\u8FD9\u4E00\u6B65\u4E0D\u53EF\u64A4\u9500\u3002",i("br",{}),i("b",{children:"\u9AD8\u4EAE / \u559C\u6B22 / \u5C4F\u853D\u7684\u6807\u7B7E\u6E05\u5355\u4F1A\u88AB\u6E05\u7A7A"}),"\uFF0C\u7B5B\u9009\u9879\u3001\u9605\u8BFB\u5668\u504F\u597D\u3001\u754C\u9762\u5F00\u5173\u4E5F\u4E00\u5E76\u56DE\u5230\u51FA\u5382\u503C\u3002 \u7FFB\u8BD1\u7F13\u5B58\u3001\u4E0B\u8F7D\u8BB0\u5F55\u3001\u4E91\u540C\u6B65\u51ED\u636E\u4E0D\u53D7\u5F71\u54CD\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>{Wn(!1),e.onReplace(structuredClone(B))},children:"\u786E\u8BA4\u6062\u590D"}),i("button",{class:"btn",onClick:()=>Wn(!1),children:"\u53D6\u6D88"})]})]}):i("button",{class:"btn danger",onClick:()=>Wn(!0),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint hint-desc",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),u?i("div",{class:"hint",children:u}):null]}):null,le?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&(Nt(null),Un(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",Is,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{Nt(null),Un("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:Da,onInput:s=>Un(s.target.value)}),lt.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):Ua.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:Ua.map(s=>{let h=b.highlight[le].includes(s.slug);return i("button",{class:h?"chip on":"chip",title:s.slug,onClick:()=>{h?Xn(le,s.slug):Ft(le,s.slug,!0)},children:s.label},`${s.kind}:${s.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:dt===le?"btn":"mini",onClick:()=>{Wa(le),Nt(null)},children:dt===le?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint hint-desc",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var So=`:host {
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
`;var Mo=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",sl=["dj","manga","acg","cg","imageset","anime"],on=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function sn(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function ll(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=on.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=sn(r[2]);t.add(o),t.add(`${a}:${o}`),a==="tag"&&o.includes(":")&&t.add(o.slice(o.indexOf(":")+1))}),[...t]}function cl(e){let t=sl.find(o=>e.classList.contains(o))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",a=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:ll(e),pages:a}}function Po(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function nn(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(a=>a===r||a.endsWith(":"+r))))}function dl(e,t){return t.length===0?!1:ul(e.slugs,t)||t.some(n=>nn(n,e.slugs))}function ul(e,t){return e.some(n=>Po(n,t))}function gl(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>Po(n,t.blacklist)))}function Lr(e,t){let n=[...e.querySelectorAll(Mo)],r=t.filter,a=t.highlight?.blocked??[];Er=t;let o={total:n.length,visible:0,types:{},languages:{}},l=0;return n.forEach(c=>{let u=cl(c);u.type&&(o.types[u.type]=(o.types[u.type]??0)+1),u.language&&(o.languages[u.language]=(o.languages[u.language]??0)+1);let d=!dl(u,a)&&!_l(c,a)&&(!r.enabled||gl(u,r)),f=d?"":"none";c.style.display!==f&&(c.style.display=f),d?o.visible++:l++}),{stats:o,hidden:l,allHidden:n.length>0&&o.visible===0}}var hl=250,Er=null,_r=0;function Ao(){let e=Er?.filter;!e||e.minPages<=0&&e.maxPages<=0||_r||(_r=window.setTimeout(()=>{_r=0;let t=Er;if(t){Lr(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},hl))}var Ho=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",Sr=".gallery-content > div > h1.lillie > a, #gallery-brand > a",an=null,Co=!1,wr=!1;function fl(e){let t=on.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=sn(t[2]);return{slug:r,kind:n,name:r}}function pl(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function ml(e){let t=an?.picking??"off";if(t==="off"||wr)return;let n=e.target,r=n?.closest?.(Ho),a=r?null:n?.closest?.(Sr);if(!r&&!a)return;let o=null;if(r){let c=fl(r);c&&(o=c.slug)}else if(a){let c=a.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(d=>d.remove());let u=yr(c.textContent??"");u&&(o=u)}if(!o)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let l=o;wr=!0;try{let c=await We(),u=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",d=[...c.highlight[u]],f=d.indexOf(l);f>=0?d.splice(f,1):d.push(l);let y={...c,highlight:{...c.highlight,[u]:d}};await $e(y),an=y.highlight,ln(document,y.highlight),pl(r??a)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{wr=!1}}var bl="application/x-he-title";function Cr(){Co||(Co=!0,document.addEventListener("click",e=>void ml(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(Sr);if(!r)return;let a=yr(Pr(r));if(a)try{t.setData(bl,a),t.setData("text/plain",a)}catch{}},!0))}function vl(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(Ho).forEach(n),document.querySelectorAll(Sr).forEach(n)}var Tr=["he-fav","he-dis","he-blk"],$o=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list, .dj-desc .he-chars",yl=$o.split(", ").map(e=>`${e} a`).join(", "),Mr=".gallery-content > div > h1.lillie > a, #gallery-brand > a";function ln(e,t){an=t;let n=e.querySelectorAll(yl);vl(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...Tr)),e.querySelectorAll(Mr).forEach(c=>c.classList.remove(...Tr));return}let a=kr(r),o=kr(t.disliked??[]),l=kr(t.favorite??[]);n.forEach(c=>{let u=on.exec(c.getAttribute("href")??"");if(!u)return;let d=u[1].toLowerCase(),f=sn(u[2]),y=[f,d==="tag"&&f.includes(":")?f.slice(f.indexOf(":")+1):f],g=a.some(M=>nn(M,y)),m=o.some(M=>nn(M,y)),E=l.some(M=>nn(M,y));c.classList.toggle("he-blk",g),c.classList.toggle("he-dis",!g&&m),c.classList.toggle("he-fav",!g&&!m&&E),(g||m||E)&&(c.title=c.title||c.textContent?.trim()||"")}),xl(e,t)}function kr(e){return e.filter(t=>!ae(t))}function rn(e){return e.map(tn)}function xl(e,t){let n=e.querySelectorAll(Mr);if(n.length===0)return;let r=rn(t.favorite??[]),a=rn(t.disliked??[]),o=rn(t.blocked??[]);n.forEach(l=>{let c=Pr(l).toLowerCase();if(!c)return;let u=g=>g.some(m=>m.toLowerCase().split("|").map(M=>M.split("&").map($=>$.trim()).filter(Boolean)).some(M=>M.length>0&&M.every($=>c.includes($)))),d=u(o),f=!d&&u(a),y=!d&&!f&&u(r);l.classList.toggle("he-blk",d),l.classList.toggle("he-dis",f),l.classList.toggle("he-fav",y)})}function Pr(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function _l(e,t){let n=rn(t);if(n.length===0)return!1;let r=e.querySelector(Mr),a=r?Pr(r).toLowerCase():"";return a?n.some(o=>o.toLowerCase().split("|").map(l=>l.split("&").map(c=>c.trim()).filter(Boolean)).some(l=>l.length>0&&l.every(c=>a.includes(c)))):!1}function Ro(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=on.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=sn(r[2]);if(!o||!n.closest($o))return;let l=t.get(o);l?l.count+=1:t.set(o,{slug:o,kind:a,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var wl=`
/* \u9AD8\u4EAE/\u5C4F\u853D\u914D\u8272\u4E0E\u7AD9\u70B9\u4FDD\u6301\u540C\u4E00\u57FA\u8C03\uFF1A\u7AD9\u70B9\u7684\u6309\u94AE\u662F #53617b / #29313e \u8FD9\u7C7B\u4F4E\u9971\u548C\u6DF1\u8272\uFF0C
   \u6240\u4EE5\u8FD9\u91CC\u4E0D\u7528 GitHub \u90A3\u79CD\u4EAE\u7EFF\u4EAE\u7EA2\uFF08#3fb950 / #f85149 \u592A\u523A\u773C\uFF09\uFF0C\u6539\u6210\u540C\u660E\u5EA6\u7684\u58A8\u7EFF\u4E0E\u6697\u7EA2\u3002 */
.he-fav{background-color:#4a7c59 !important;color:#fff !important}
.he-fav:hover{background-color:#3d6849 !important}
.he-dis{background-color:#8f3a3a !important;color:#fff !important}
.he-dis:hover{background-color:#7a2f2f !important}
/* \u5C4F\u853D\uFF1A\u6BD4\u538C\u6076\u66F4\u6C89\uFF0C\u6DF1\u7070\u5E95 + \u5220\u9664\u7EBF\uFF0C\u4E00\u773C\u80FD\u533A\u5206\u300C\u53EA\u662F\u4E0D\u559C\u6B22\u300D\u548C\u300C\u76F4\u63A5\u4E0D\u770B\u300D */
.he-blk{background-color:#5b6472 !important;color:#dfe4ea !important;text-decoration:line-through !important}
.he-blk:hover{background-color:#4a5260 !important}
/* \u6807\u9898\u9AD8\u4EAE\uFF1A\u6807\u9898\u662F\u7EC6\u957F\u4E00\u884C\uFF0C\u6574\u5757\u94FA\u8272\u592A\u91CD\uFF0C\u6539\u6210\u300C\u5DE6\u4FA7\u8272\u6761 + \u8F7B\u5FAE\u5E95\u8272\u300D\u3002
   \u7528 box-shadow \u753B\u5185\u5D4C\u8272\u6761\u800C\u4E0D\u662F border-left \u2014\u2014 \u540E\u8005\u4F1A\u628A\u6587\u5B57\u5F80\u53F3\u6324\uFF0C\u6807\u9898\u4F1A\u8DDF\u7F29\u7565\u56FE\u9519\u4F4D\u3002 */
.gallery-content h1.lillie > a.he-fav,
#gallery-brand > a.he-fav{box-shadow:inset 3px 0 0 #4a7c59;background-color:rgba(74,124,89,.22) !important;color:#fff !important}
.gallery-content h1.lillie > a.he-dis,
#gallery-brand > a.he-dis{box-shadow:inset 3px 0 0 #8f3a3a;background-color:rgba(143,58,58,.22) !important;color:#fff !important}
.gallery-content h1.lillie > a.he-blk,
#gallery-brand > a.he-blk{box-shadow:inset 3px 0 0 #5b6472;background-color:rgba(91,100,114,.28) !important;color:#dfe4ea !important;text-decoration:line-through !important}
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
  .gallery-content > div > .artist-list{order:2 !important}
  .gallery-content > div > a.lillie{order:3 !important;display:block !important;width:auto !important;height:auto !important}
  .gallery-content > div > .dj-content{order:4 !important;padding-top:0 !important}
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
`;function cn(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=wl,document.head.appendChild(e)}function Do(){document.getElementById("hitomi-enhancer-css")?.remove()}var kl=["he-pick","he-pick-fav","he-pick-dis","he-pick-blk","he-pick-flash"];function Io(e=document){e.querySelectorAll(".he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash").forEach(t=>{t.classList.remove(...Tr,...kl)}),an=null,delete document.documentElement.dataset.hePicking}var El=40;function No(){try{let e=document.documentElement,t=[...document.querySelectorAll(Mo)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,a)=>{let o=r.querySelector("h1.lillie");if(!o)return;let l=r.getBoundingClientRect(),c=o.getBoundingClientRect(),u=Math.round(c.left-l.left);u>El&&n.push(`#${a} h1\u504F\u79FB${u}px`);let d=r.querySelectorAll(".dj-img-cont").length;d>1&&n.push(`#${a} \u5C01\u9762\u5BB9\u5668${d}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var Tl=/-(\d+)\.html$/,Ll=".relatedtags ul, .artist-list ul, .series-list ul";function Ar(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function Dr(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function Sl(e,t){e.querySelectorAll(Ll).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(Dr(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){Ar(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],a=r.find(f=>(f.textContent??"").trim().replace(/\./g,"")===""&&(f.textContent??"").includes(".")),o=r.filter(f=>f.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",a&&a.classList.add("he-dots-hidden"),Ar(n);return}if(n.dataset.heFold==="1"||o.length===0)return;n.dataset.heFold="1";let l=o.length;a&&a.classList.add("he-dots-hidden");let c=document.createElement("li");c.className="he-tag-toggle";let u=document.createElement("a");u.setAttribute("role","button"),u.tabIndex=0,u.textContent=`\u5C55\u5F00 +${l}`;let d=f=>{f?Ar(n):Dr(n),u.textContent=f?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};u.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation();let y=n.dataset.heOpen!=="1";n.dataset.heOpen=y?"1":"0",d(y)}),c.appendChild(u),n.appendChild(c)})}var Cl=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a";function Ml(e,t){e.querySelectorAll(Cl).forEach(n=>{t?(n.target="_blank",n.rel="noopener"):(n.removeAttribute("target"),n.removeAttribute("rel"))})}function Pl(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let a=document.createElement("input");a.className="he-jump",a.type="number",a.min="1",a.placeholder="\u8DF3\u9875",a.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",a.addEventListener("keydown",o=>{if(o.key!=="Enter")return;let l=Number(a.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(a)}function Al(e){let t=e.querySelector('a[href$=".html"]'),n=t?Tl.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function zo(e,t){if(e.dataset.hePages=String(t),Ao(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var Ir=new Map,qo=new Set,Nr=!1,Ee=null,mt=[],Hr=!1,qr=new WeakSet;function Hl(e,t){if(t.length===0||qr.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;qr.add(e);let a=document.createElement("tr");a.className="he-chars-row";let o=document.createElement("td");o.textContent="\u89D2\u8272";let l=document.createElement("td");l.className="he-chars";let c=document.createElement("ul");for(let u of t){let d=document.createElement("li"),f=document.createElement("a");f.href=u.url,f.textContent=u.name,d.appendChild(f),c.appendChild(d)}l.appendChild(c),a.appendChild(o),a.appendChild(l),r.appendChild(a),dn=!0}var dn=!1;function $l(){let e=dn;return dn=!1,e}async function Fo(){if(Hr||mt.length===0)return;Hr=!0;let e=mt.splice(0,30),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:Nr}),r=n?.pages??{},a=n?.chars??{};for(let{id:o,card:l}of e){let c=r[String(o)];c&&c>0&&(Ir.set(o,c),zo(l,c),un>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-un))));let u=a[String(o)];u&&u.length>0&&Hl(l,u)}}catch{}finally{Hr=!1,mt.length>0&&Fo()}}function Oo(e){let t=Al(e);if(!(!t||qo.has(t))){if(Ir.has(t)){zo(e,Ir.get(t));return}qo.add(t),mt.push({id:t,card:e}),Fo()}}function Or(){Ee?.disconnect(),Ee=null,mt=[]}function Go(){Or(),Rl(),document.querySelectorAll(".he-pages, .he-detail-pages, .he-tag-toggle, .he-jump").forEach(e=>e.remove()),document.querySelectorAll(".he-chars-row").forEach(e=>e.remove()),document.querySelectorAll(".relatedtags ul, .artist-list ul, .series-list ul").forEach(e=>{Dr(e),delete e.dataset.heFold,delete e.dataset.heOpen}),document.querySelectorAll(".he-dots-hidden").forEach(e=>e.classList.remove("he-dots-hidden"))}function Rl(){qr=new WeakSet,dn=!1}var un=0;function Dl(e,t){if(Nr=t,!t){Ee?.disconnect(),Ee=null;return}Ee||(Ee=new IntersectionObserver(a=>{for(let o of a)o.isIntersecting&&(Oo(o.target),Ee?.unobserve(o.target))},{rootMargin:"1200px"}));let n=[...e.querySelectorAll(".gallery-content > *")].filter(a=>a.querySelector('a[href$=".html"]'));n.forEach(a=>Ee.observe(a)),!!document.querySelector("#gallery-brand")||(n.length>0&&un===0&&(un=performance.now()),n.forEach(a=>Oo(a)),Nr&&Il())}var $r=null,Rr=0;function Il(){$r||($r=new MutationObserver(()=>{Rr||(Rr=window.setTimeout(()=>{Rr=0,$l()&&jo?.()},120))}),$r.observe(document.body,{childList:!0,subtree:!0}))}var jo=null;function Bo(e){jo=e}function Uo(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function Wo(e,t){Sl(e,t.expandTags),Ml(e,t.openGalleryInNewTab),Pl(e,t.pageJump),Dl(e,t.showPages)}var Nl=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function ql(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function Ko(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let a=r[1].toLowerCase();if(a==="series")return"parody";if(Nl.has(a))return a}}function Yo(e){let t=e;for(let n=0;n<2;n++)t=t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," "),t=t.replace(/<[^>]*>/g,"");return t.replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function gn(e){return e?e.includes("<")||e.includes("&lt;")?Yo(e):e:""}function hn(e,t,n){if(!e?.map)return;let r=ql(t);if(!r)return;let a=o=>o===void 0?void 0:o.includes("<")||o.includes("&lt;")?Yo(o):o;if(n){let o=a(e.map[`${n.toLowerCase()}:${r}`]);if(o)return o}return a(e.map[r])}var Ol={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},Xo=["female","male","mixed","other","language","type","parody","character","artist","group"];function Jo(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function zr(e,t){let n=(e??"").trim();if(!n)return"tag";let r=Vo(n);if(r)return Jo(r.ns);if(t){for(let a of Xo)if(t[`${a}:${n.toLowerCase()}`]!==void 0)return Jo(a)}return"tag"}function Vo(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function Fr(e,t){let n=(e??"").trim();if(!n)return"";let r=Vo(n),a,o;if(r)a=r.ns,o=r.name;else{o=n;let d="";if(t){for(let f of Xo)if(t[`${f}:${o.toLowerCase()}`]!==void 0){d=f;break}}a=d||"tag"}let l=Ol[a]??"tag",u=l==="tag"&&(a==="female"||a==="male")?`${a}:${o}`:o;return`/${l}/${encodeURIComponent(u)}-all.html`}var Gr={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ke=(e,t)=>`${t}|${e}`,jr="translateCache",ge={},Zo=!1,Qo=0;async function ri(){if(!Zo){try{ge=(await chrome.storage.local.get(jr))[jr]??{}}catch{ge={}}Zo=!0}}function zl(){window.clearTimeout(Qo),Qo=window.setTimeout(()=>{chrome.storage.local.set({[jr]:ge}).catch(()=>{})},1500)}var ue={},ei=!1,ti=0,Br=(e,t)=>`${t}|${e.toLowerCase()}`;async function Fl(){if(!ei){try{ue=(await chrome.storage.local.get(en))[en]??{}}catch{ue={}}ei=!0}}function ai(){window.clearTimeout(ti),ti=window.setTimeout(()=>{chrome.storage.local.set({[en]:ue}).catch(()=>{})},1200)}function Gl(e){if(!e?.map)return;let t=0;for(let n of Object.keys(ue)){let r=n.indexOf("|"),a=r<0?"":n.slice(0,r),o=r<0?n:n.slice(r+1);o&&a==="zh-Hans"&&hn(e,o)&&(delete ue[n],t+=1)}t>0&&(ai(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var De=null,mn=null,Ur=null;function oi(){return mn||(mn=(async()=>{try{De=(await chrome.storage.local.get(ke))[ke]??null}catch{De=null}})()),mn}oi();function ii(e){return e.offlineDict&&e.target==="zh-Hans"?De:null}function bn(e,t,n){let r=ii(n);if(r){let o=hn(r,e,t==="series"?"parody":t);if(o)return o}return gn(ue[Br(e,n.target)])||e}function vn(e,t){return t.offlineDict?Fr(e,De?.map??null):Fr(e,null)}function si(e,t){return t.offlineDict?zr(e,De?.map??null):zr(e,null)}async function li(e,t){let n=[...new Set(e)].filter(a=>!ge[Ke(a,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${a?a.ok?"ok":"fail:"+(a.error??""):"undef"}`,a?.ok&&a.map){let o=Object.entries(a.map).filter(([,l])=>l);for(let[l,c]of o)ge[Ke(l,t.target)]=c;zl(),o.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(a){r.dataset.heTrLog+=`|err:${a instanceof Error?a.message:String(a)}`}}function jl(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){let o=a.parentElement;if(!o)return NodeFilter.FILTER_REJECT;let l=o.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||o.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(a.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Gr[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let a of n){let o=a.nodeValue??"",l=o.trim(),c=Gr[l];if(!c)continue;let u=/^\s*/.exec(o)?.[0]??"",d=/\s*$/.exec(o)?.[0]??"";a.nodeValue=u+c+d}}var ci='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[ke])){De=e[ke].newValue??null,mn=Promise.resolve(),Gl(De);for(let n of document.querySelectorAll(ci))delete n.dataset.heTr,delete n.dataset.hePending;Ur?.tags&&ui(document,Ur)}});function fn(e,t){e.dataset.heOrig||(e.dataset.heOrig=t)}function di(e=document){e.querySelectorAll("a[data-he-orig]").forEach(o=>{let l=o.dataset.heOrig??"";l&&(o.textContent=l),delete o.dataset.heOrig,delete o.dataset.heTr,delete o.dataset.hePending,o.title&&o.removeAttribute("title")}),e.querySelectorAll(".he-tr-title").forEach(o=>o.remove()),e.querySelectorAll("[data-he-tr]").forEach(o=>{delete o.dataset.heTr,delete o.dataset.hePending});let t={};for(let[o,l]of Object.entries(Gr))l in t||(t[l]=o);let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let l=o.parentElement;if(!l)return NodeFilter.FILTER_REJECT;let c=l.tagName;return c==="SCRIPT"||c==="STYLE"||c==="TEXTAREA"||c==="INPUT"||l.closest("#hitomi-enhancer-sidebar, .he-reader")?NodeFilter.FILTER_REJECT:t[(o.nodeValue??"").trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),r=[],a;for(;a=n.nextNode();)r.push(a);for(let o of r){let l=o.nodeValue??"",c=t[l.trim()];if(!c)continue;let u=/^\s*/.exec(l)?.[0]??"",d=/\s*$/.exec(l)?.[0]??"";o.nodeValue=u+c+d}}function pn(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function ui(e,t){if(!t.tags)return;await ri(),await oi(),await Fl(),Ur=t;let n=ii(t),r=[...e.querySelectorAll(ci)],a=[];for(let u of r){if(u.dataset.heTr||u.dataset.hePending)continue;let d=(u.textContent??"").trim();if(!d)continue;let f=d.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;u.dataset.hePending="1";let y=hn(n,f,Ko(u.getAttribute("href")??""));if(y){fn(u,d),u.textContent=y+pn(d),u.title=d,u.dataset.heTr="dict",delete u.dataset.hePending;continue}let g=gn(ue[Br(f,t.target)]);if(g){fn(u,d),u.textContent=g+pn(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending;continue}let m=ge[Ke(f,t.target)];m?(fn(u,d),u.textContent=m+pn(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending):a.push({el:u,text:f,mark:pn(d)})}let o=0,l=0;for(let u of r)u.dataset.heTr==="dict"?o+=1:u.dataset.heTr==="auto"&&(l+=1);if(document.documentElement.dataset.heDict=n?`hit:${o}`:"off",document.documentElement.dataset.heAutoTags=`hit:${l}`,a.length===0)return;chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{}),await li(a.map(u=>u.text),t);let c=0;for(let{el:u,text:d,mark:f}of a){let y=gn(ge[Ke(d,t.target)]);if(y){fn(u,(u.textContent??"").trim()),u.textContent=y+f,u.title=d,u.dataset.heTr="auto";let g=Br(d,t.target);ue[g]!==y&&(ue[g]=y,c+=1)}delete u.dataset.hePending}c>0&&(ai(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var Bl=15;function Ul(e){return!!e.querySelector(":scope > .he-tr-title")}function Wl(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function ni(e,t){Ul(e)||!e.isConnected||e.appendChild(Wl(t))}async function Kl(e,t){if(!t.titles)return;await ri();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let l=r.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let a=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,Bl);for(let l of a){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let u=(c.textContent??"").trim();u.length<2||(l.dataset.hePending="1",n.push({host:l,text:u}))}if(n.length===0)return;let o=[];for(let l of n){let c=ge[Ke(l.text,t.target)];c?(ni(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):o.push(l)}if(o.length!==0){await li(o.map(l=>l.text),t);for(let l of o){let c=ge[Ke(l.text,t.target)];c&&l.host.isConnected&&(ni(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function Wr(e,t){jl(t.ui),await Promise.all([ui(e,t),Kl(e,t)])}var gi=".nozomi",Yl="galleryblock",Jl=".html";var yn=!1,Yr=!1,bt=!1,mi=0,U=0,xn=0,hi="",fi=0,oe=10,Kr=-1,Je=!1,Jr=[],Ye=null,_n=new Set,pi=new Map;function bi(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let a=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(a&&/gold-usergeneratedcontent\.net$/.test(a[1]))return a[1]}return"ltn.hitomi.la"}function Xr(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",popular:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",popular:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let a=t.replace(/\.html$/i,"").split("-");if(a.length<2)return null;for(;a.length>2;)a[1]=`${a[0]}-${a[1]}`,a.shift();let o=a[0],l="",c="";if(o.includes("/")){let d=o.split("/");if(d[1]==="popular"&&(d.splice(1,1),c="popular"),d.length!==2||(l=d[0],!l||/[^A-Za-z0-9_]/.test(l)))return null;o=d[1]}let u=a[1];return!u||/[^A-Za-z]/.test(u)?null:{tag:o,language:u,area:l,popular:c,page:n}}function Xl(e,t){let n=bi(),r=[e.tag,e.language].join("-");if(!e.area)return`//${n}/${r}${gi}`;let a=[n,e.area];return e.popular&&a.push(e.popular),a.push(r),`//${a.join("/")}${gi}`}function Vl(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let a=t.getInt32(r,!1);a>0&&n.push(String(a))}return n}async function Zl(e,t){let n=(t-1)*25*4,r=n+25*4-1,a=await fetch(Xl(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(a.status===416)return[];if(a.status!==200&&a.status!==206)throw new Error(`nozomi HTTP ${a.status}`);let o=await a.arrayBuffer(),l=Vl(o);return a.status===200&&l.length>25?l.slice((t-1)*25,t*25):l}async function Ql(e,t){let n=pi.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${Yl}/${t}${Jl}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let a=await r.text();return pi.set(t,a),a}function ec(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&_n.add(t[1])}}function vi(){return document.querySelector(".gallery-content")}var Vr=0;function wn(){let e=Vr;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let a=n.querySelector('a[href*="page="]'),o=a&&/[?&]page=(\d+)/.exec(a.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return Vr=e,e}function tc(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function yi(){return document.querySelector(".page-container:not(.page-top) ul")}var kn="",En="";function nc(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function Zr(e,t){let n=yi();if(!n)return;Ye===null&&n.innerHTML!==En&&nc(n)&&(Ye=n.innerHTML);let r=l=>`<li><a href="${tc(l)}">${l}</a></li>`,a=[];e>1&&a.push(r(1)),e>4&&a.push("<li>...</li>"),e>3&&a.push(r(e-2)),e>2&&a.push(r(e-1)),a.push(`<li>${e}</li>`),t>0?(e+1<=t&&a.push(r(e+1)),e+2<=t&&a.push(r(e+2)),e+3<=t&&(e+4<=t&&a.push("<li>...</li>"),a.push(r(t)))):(a.push(r(e+1)),a.push(r(e+2)));let o=a.join("");o!==kn&&(n.innerHTML=o,kn=o,En=o),document.documentElement.dataset.heSeamlessPager=String(e)}function rc(){let e=yi();e&&Ye!==null&&(e.innerHTML=Ye),Ye=null,kn="",En="",delete document.documentElement.dataset.heSeamlessPager}function Qr(){document.querySelector(".he-more")?.remove()}function ac(){if(Jr.length===0){U=0;return}for(let e of Jr.splice(0)){e.remove();let t=e.querySelector("a[href]"),n=t&&/-(\d+)\.html$/.exec(t.getAttribute("href")??"");n&&_n.delete(n[1])}U=0,xn=0,Je=!1,delete document.documentElement.dataset.heSeamlessAdded,delete document.documentElement.dataset.heSeamlessImg,delete document.documentElement.dataset.heSeamless}function Ie(e){let t=vi();if(!t)return;let n=wn(),r=e+U,a=n>0&&r>=n,o=U>=oe;if(!a&&!o){Qr();return}let l=document.querySelector(".he-more");l||(l=document.createElement("div"),l.className="he-more",t.insertAdjacentElement("afterend",l));let c=t.children.length,u=a?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,d=Je?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":a?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,f=`${d}|${u}`;l.dataset.heSig!==f&&(l.dataset.heSig=f,l.innerHTML=`<button type="button" class="he-more-btn"${a?" disabled":""}>${d}</button><span class="he-more-meta">${u}</span>`)}function oc(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),oe=U+1,document.documentElement.dataset.heSeamlessCap=String(oe+1),Je=!1,ea(!0))}function ic(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++)}),t}async function ea(e=!1){if(!yn||bt)return;let t=vi();if(!t)return;let n=Xr(location.href);if(!n)return;let r=wn();if(r>0&&n.page+U>=r){document.documentElement.dataset.heSeamless="end",Ie(n.page);return}if(!e&&U>=oe){document.documentElement.dataset.heSeamless="cap",Ie(n.page);return}bt=!0,mi=Date.now();try{let o=n.page+U+1,l=await Zl(n,o);if(l.length===0){document.documentElement.dataset.heSeamless="end",xn=o;return}let c=bi(),u=l.filter(m=>!_n.has(m));if(u.length===0){U++,document.documentElement.dataset.heSeamless=U>=oe?"cap":"dup",Ie(n.page);return}let d=await Promise.all(u.map(m=>Ql(c,m).catch(()=>""))),f=document.createElement("div");f.innerHTML=d.join("");let y=[...f.children];for(let m of y){t.appendChild(m),m instanceof HTMLElement&&Jr.push(m);let E=m.querySelector("a[href]"),M=E&&/-(\d+)\.html$/.exec(E.getAttribute("href")??"");M&&_n.add(M[1])}let g=y.reduce((m,E)=>m+ic(E),0);U++,xn=o,Je=!1,document.documentElement.dataset.heSeamless=U>=oe?"cap":`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+y.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+g),Zr(o,r),Ie(n.page)}catch(o){Je=!0,document.documentElement.dataset.heSeamless="error",Ie(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{bt=!1}}function xi(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function sc(){!yn||bt||Date.now()-mi<700||xi()&&(window.clearTimeout(fi),fi=window.setTimeout(()=>void ea(),120))}function lc(){Yr||(Yr=!0,window.addEventListener("scroll",sc,{passive:!0}),document.addEventListener("click",oc,!0))}function ta(e,t=10){if(yn=e,!e){document.documentElement.dataset.heSeamless="off",Qr(),rc(),ac();return}Yr||lc(),ec();let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=a=>Math.max(0,a-1);if(n!==Kr&&(Kr=n,oe=r(n)),document.documentElement.dataset.heSeamlessCap=String(oe+1),hi!==location.href){hi=location.href;let a=Xr(location.href);U=0,Je=!1,oe=r(n),Kr=n,xn=a?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(oe+1),Ye=null,kn="",En="",Vr=0,Qr(),a&&(Zr(a.page,wn()),Ie(a.page));for(let o of[600,1600,3200])window.setTimeout(()=>{yn&&!bt&&xi()&&document.documentElement.dataset.heSeamless!=="cap"&&ea()},o)}else{let a=document.documentElement.dataset.heSeamless;(!a||a==="off")&&(document.documentElement.dataset.heSeamless="on");let o=Xr(location.href);o&&(Zr(o.page+U,wn()),Ie(o.page))}}var _i=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function na(e){return e.closest(".simplePagerNav, .pagination, .pager")?!0:(e.getAttribute("href")??"").startsWith("#")&&e.querySelector("img")===null}function wi(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var vt=new Map,ra=[],ki="";function cc(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function dc(e){for(let t of e){if(vt.has(t))continue;let n=new Image;n.decoding="async",n.src=t,vt.set(t,n),ra.push(t)}for(;ra.length>12;){let t=ra.shift();t&&vt.delete(t)}try{document.documentElement.dataset.heWarm=String(vt.size)}catch{}}function Ei(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=cc(e);if(r===ki)return;ki=r;let a=Math.max(1,Math.min(12,Math.floor(t)||6)),o=[];for(let c=0;c<a&&c<n.length;c++){let u=n[c]?.url;u&&o.push(u)}if(o.length===0)return;let l=()=>dc(o);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(l,{timeout:2e3}):window.setTimeout(l,200)}function Ti(e){return vt.has(e)}var uc={japanese:"ja",korean:"ko",english:"en",french:"fr",german:"de",spanish:"es",italian:"it",portuguese:"pt",russian:"ru",thai:"th",vietnamese:"vi",indonesian:"id",dutch:"nl",polish:"pl",hungarian:"hu",czech:"cs",slovak:"sk",turkish:"tr",swedish:"sv",danish:"da",finnish:"fi",norwegian:"no",tagalog:"tl",catalan:"ca",esperanto:"eo",latin:"la",icelandic:"is",albanian:"sq",estonian:"et",romanian:"ro",bulgarian:"bg",greek:"el",hebrew:"he",arabic:"ar",persian:"fa",hindi:"hi",ukrainian:"uk",mongolian:"mn",khmer:"km",burmese:"my",cebuano:"ceb",javanese:"jw",serbian:"sr-Latn"},Li={chinese:"\u8FD9\u672C\u4E66\u6807\u6CE8\u4E3A\u4E2D\u6587\uFF0C\u8DF3\u8FC7\u56FE\u7247\u7FFB\u8BD1","textless narrative":"\u8FD9\u672C\u4E66\u6807\u6CE8\u4E3A\u65E0\u6587\u5B57\uFF0C\u8DF3\u8FC7\u56FE\u7247\u7FFB\u8BD1"},gc=new Set(["","not-applicable","unspecified","unknown","n/a"]);function Si(e,t){let n=String(e??"").trim().toLowerCase();if(t&&t!=="gallery")return{from:t,skip:null,label:aa(t)};if(Li[n])return{from:"",skip:Li[n],label:"\u8DF3\u8FC7"};if(gc.has(n))return{from:"auto",skip:null,label:"\u81EA\u52A8\u8BC6\u522B"};let r=uc[n];return r?{from:r,skip:null,label:aa(n)}:{from:"",skip:"vivo \u4E0D\u652F\u6301\u300C"+aa(n)+"\u300D\uFF0C\u8DF3\u8FC7\u56FE\u7247\u7FFB\u8BD1",label:"\u8DF3\u8FC7"}}var hc={japanese:"\u65E5\u6587",korean:"\u97E9\u6587",english:"\u82F1\u6587",chinese:"\u4E2D\u6587",french:"\u6CD5\u6587",german:"\u5FB7\u6587",spanish:"\u897F\u73ED\u7259\u6587",italian:"\u610F\u5927\u5229\u6587",portuguese:"\u8461\u8404\u7259\u6587",russian:"\u4FC4\u6587",thai:"\u6CF0\u6587",vietnamese:"\u8D8A\u5357\u6587",indonesian:"\u5370\u5C3C\u6587",dutch:"\u8377\u5170\u6587",polish:"\u6CE2\u5170\u6587",hungarian:"\u5308\u7259\u5229\u6587",czech:"\u6377\u514B\u6587",slovak:"\u65AF\u6D1B\u4F10\u514B\u6587",turkish:"\u571F\u8033\u5176\u6587",swedish:"\u745E\u5178\u6587",danish:"\u4E39\u9EA6\u6587",finnish:"\u82AC\u5170\u6587",norwegian:"\u632A\u5A01\u6587",tagalog:"\u4ED6\u52A0\u7984\u6587",catalan:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u6587",esperanto:"\u4E16\u754C\u6587",latin:"\u62C9\u4E01\u6587",icelandic:"\u51B0\u5C9B\u6587",albanian:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u6587",estonian:"\u7231\u6C99\u5C3C\u4E9A\u6587",romanian:"\u7F57\u9A6C\u5C3C\u4E9A\u6587",bulgarian:"\u4FDD\u52A0\u5229\u4E9A\u6587",greek:"\u5E0C\u814A\u6587",hebrew:"\u5E0C\u4F2F\u6765\u6587",arabic:"\u963F\u62C9\u4F2F\u6587",persian:"\u6CE2\u65AF\u6587",hindi:"\u5370\u5730\u6587",ukrainian:"\u4E4C\u514B\u5170\u6587",mongolian:"\u8499\u53E4\u6587",khmer:"\u9AD8\u68C9\u6587",burmese:"\u7F05\u7538\u6587",cebuano:"\u5BBF\u52A1\u6587",javanese:"\u722A\u54C7\u6587",serbian:"\u585E\u5C14\u7EF4\u4E9A\u6587","textless narrative":"\u65E0\u6587\u5B57","not-applicable":"\u65E0\u8BED\u8A00",unspecified:"\u672A\u6307\u5B9A",auto:"\u81EA\u52A8\u8BC6\u522B"};function aa(e){return hc[String(e??"").toLowerCase()]||e||"\u672A\u77E5"}var Ai="hitomi-enhancer",ie=new Map,Ne=new Map,oa=new Set,Tn=new Set,G={enabled:!1,maxEdge:1568,prefetch:6,langMode:"gallery",galleryLang:"",to:"zh-CHS"};function Mn(){return Si(G.galleryLang,G.langMode)}function Te(){return Mn().from}function Ln(e){return Te()+"|"+G.to+"|"+e}function Hi(e){let t=G.enabled,n=Te(),r=G.to;G={...e,galleryLang:e.galleryLang??G.galleryLang};let a=G.to!==r||Te()!==n;return(t&&!e.enabled||t&&a)&&Pn(),a}function $i(e){let t=String(e??"").trim().toLowerCase();if(t===G.galleryLang)return;let n=Te();G.galleryLang=t,G.enabled&&Te()!==n&&Pn()}function sa(){return G.enabled}var Ci=4,Xe=1,Sn=0,Cn=[];function Ri(){for(;Sn<Xe&&Cn.length>0;){let e=Cn.shift();e&&(Sn+=1,e())}}function Mi(e){Sn-=1,e?Xe<Ci&&(Xe=Math.min(Ci,Xe*2)):Xe=1,Ri()}function fc(e){return new Promise((t,n)=>{Cn.push(()=>{e().then(r=>{Mi(!0),t(r)},r=>{Mi(!1),n(r)})}),Ri()})}var Di="he-reader-trbadge";function Ii(e){return e.closest(".he-reader-plate")??e.parentElement}function pc(e){if(e.dataset.trbadge==="1")return;let t=Ii(e);if(!t)return;let n=document.createElement("span");n.className=Di,n.textContent="\u7FFB\u8BD1\u4E2D",t.appendChild(n),e.dataset.trbadge="1"}function ia(e){if(e.dataset.trbadge!=="1")return;delete e.dataset.trbadge,Ii(e)?.querySelector(":scope > ."+Di)?.remove()}function Pn(){Ne.clear(),Cn.length=0,Xe=1,Sn=0;for(let e of oa){let t=e.dataset.orig;t&&(e.src=t),delete e.dataset.orig,delete e.dataset.trans}for(let e of document.querySelectorAll('[data-trbadge="1"]'))ia(e);oa.clear();for(let e of ie.values())URL.revokeObjectURL(e);ie.clear(),Tn.clear(),chrome.runtime.sendMessage({type:Ai+":translate-image-clear"}).catch(()=>{})}function mc(e,t){let n=ie.get(e);if(n)return n;let r=URL.createObjectURL(t);for(ie.set(e,r);ie.size>200;){let a=ie.keys().next();if(a.done)break;let o=ie.get(a.value);ie.delete(a.value),Tn.delete(o??""),o&&URL.revokeObjectURL(o)}return r}function bc(e){return Tn.has(e)?Promise.resolve(!0):new Promise(t=>{let n=new Image;n.decoding="sync",n.onload=()=>{Tn.add(e),t(!0)},n.onerror=()=>t(!1),n.src=e})}async function Ni(e){let t;try{t=await fc(()=>chrome.runtime.sendMessage({type:Ai+":translate-image",url:e,maxEdge:G.maxEdge,from:Te(),to:G.to}))}catch{return null}if(!t||!t.ok||!t.data)return null;let n=atob(t.data),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return mc(Ln(e),new Blob([r],{type:"image/jpeg"}))}async function Ve(e,t){if(!G.enabled||!e||!t||!Te()||e.dataset.trans==="1")return;let n=ie.get(Ln(t));if(n){await Pi(e,t,n);return}pc(e);let r=Ln(t),a=Ne.get(r);a||(a=Ni(t).finally(()=>Ne.delete(r)),Ne.set(r,a));let o=await a;if(!o||!e.isConnected){ia(e);return}G.enabled&&(await Pi(e,t,o),ia(e))}async function Pi(e,t,n){e.dataset.trans!=="1"&&(await bc(n),!(!e.isConnected||!G.enabled)&&vc(e,t,n))}function vc(e,t,n){e.dataset.orig||(e.dataset.orig=t),e.dataset.trans="1",e.src=n,oa.add(e)}function An(e,t){if(!G.enabled||!Te())return;let n=Math.max(0,G.prefetch);for(let r=0;r<=n;r++)for(let a of[t+r,t-r]){if(a<0||a>=e.length)continue;let o=e[a],l=o?Ln(o):"";if(!o||ie.has(l)||Ne.has(l))continue;let c=Ni(o).finally(()=>Ne.delete(l));Ne.set(l,c),c.catch(()=>{})}}var x="he-reader",qi="hitomi-enhancer-reader-css",Oi=.5,zi=4,$n=.1,yc=380,xc=40,Rn=[300,600,1200,2400,5e3],Bi=5e3,Fe=new Map,Se=new Map;function ha(e){let t=Se.get(e);t&&window.clearTimeout(t),Se.delete(e)}function Ui(){for(let e of Se.values())window.clearTimeout(e);Se.clear(),Fe.clear()}function Wi(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}var L=null,se=null,w=null,j=null,ee=null,Qe=null,H=[],rt=[],Et="",T=0,X=1,S={...B.reader},et=null,Oe=null,ze=null,xt=null,_t=0,Hn=0,Ge=null,Dn=0,da=0,qe=!1,tt=0,Ki=0,Ze=new Map,_c=`
.${x}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${x}.on{display:flex}
.he-reading{overflow:hidden !important}
.${x} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${x} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${x} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${x} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${x} .he-reader-btn,.${x} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${x} .he-reader-btn:hover,.${x} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${x} .he-reader-x{font-size:22px;line-height:1}

/* \u821E\u53F0\uFF1A\u5206\u9875\u6A21\u5F0F\u4E0B\u662F\u552F\u4E00\u53EF\u89C1\u533A\u57DF\uFF0C\u56FE\u7247\u8D85\u5C3A\u5BF8\u65F6\u5185\u90E8\u6EDA\u52A8 + \u62D6\u62FD\u5E73\u79FB */
.${x} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y;container-type:size}
/* \u56FE\u7247\u663E\u793A\u76D2\uFF1A\u8BD1\u6587\u5C42\u7684\u5B9A\u4F4D\u57FA\u51C6\u3002
   \u5C3A\u5BF8\u89C4\u5219\u4ECE img \u4E0A\u79FB\u5230\u8FD9\u4E00\u5C42\uFF0Cimg \u53EA\u8D1F\u8D23\u300C\u586B\u6EE1\u5E76\u4FDD\u6301\u6BD4\u4F8B\u300D\uFF08object-fit:contain\uFF09\u3002
   \u4E3A\u4EC0\u4E48\u5FC5\u987B\u5206\u4E24\u5C42\uFF1A\u8BD1\u6587\u8981\u6309 plate \u7684\u5BBD\u9AD8\u767E\u5206\u6BD4\u5B9A\u4F4D\uFF0Cplate \u7684\u76D2\u5B50\u5C31\u662F\u300C\u56FE\u7247\u5B9E\u9645\u663E\u793A\u533A\u57DF\u300D\uFF1B
   \u53EA\u6709 plate \u7684\u5C3A\u5BF8\u786E\u5B9A\uFF0C\u767E\u5206\u6BD4\u624D\u6709\u610F\u4E49 \u2014\u2014 \u6302\u5728 img \u4E0A\u7684\u8BDD\uFF0Cimg \u7684 max-width/max-height \u662F\u767E\u5206\u6BD4\uFF0C
   \u4F1A\u548C\u6D6E\u52A8\u5C42\u4E92\u76F8\u7275\u5236\u3002
   \u5BB9\u5668\u5355\u4F4D cqh \u7528\u4E8E fit=page / fit=height\uFF1A1cqh = \u821E\u53F0\u9AD8\u5EA6\u7684 1%\uFF0C\u4E0E plate \u81EA\u8EAB\u5C3A\u5BF8\u65E0\u5173\uFF0C
   \u6240\u4EE5\u4E0D\u4F1A\u56E0\u4E3A\u300Cplate \u5BBD\u53D6\u51B3\u4E8E\u56FE\u3001\u56FE\u5BBD\u53D6\u51B3\u4E8E plate\u300D\u800C\u5FAA\u73AF\u3002 */
.${x} .he-reader-plate{position:relative;display:block;margin:auto;container-type:size;line-height:0}
.${x} .he-reader-plate > img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;margin:0;user-select:none;-webkit-user-drag:none}
.${x}[data-fit="width"] .he-reader-plate{width:calc(100% * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
.${x}[data-fit="height"] .he-reader-plate{width:calc(100cqh * var(--he-zoom) * var(--he-ar,1));height:calc(100% * var(--he-zoom))}
.${x}[data-fit="original"] .he-reader-plate{width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u6574\u9875\u9002\u914D\uFF1A\u5BBD\u4E0E\uFF08\u9AD8 \xD7 \u6BD4\u4F8B\uFF09\u53D6\u5C0F\u8005\uFF0C\u56FE\u7247\u6C38\u8FDC\u5B8C\u6574\u53EF\u89C1 */
.${x}[data-fit="page"] .he-reader-plate{width:min(calc(100% * var(--he-zoom)),calc(100cqh * var(--he-zoom) * var(--he-ar,1)));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u2500\u2500 \u8BD1\u6587\u56FE \u2500\u2500
   **\u8FD9\u91CC\u6CA1\u6709\u6587\u672C\u5C42\u4E86**\uFF08v0.8.0 \u8D77\uFF09\u3002\u6392\u7248\u4EA4\u7ED9 vivo \u670D\u52A1\u7AEF\uFF1A\u5B83\u56DE\u4F20\u7684\u662F\u4E00\u5F20\u5DF2\u7ECF\u753B\u597D\u4E2D\u6587\u7684\u6574\u56FE\uFF0C
   \u6211\u4EEC\u53EA\u628A <img> \u7684 src \u6362\u6389\uFF08\u89C1 content/transimage.ts \u7684 swap\uFF09\u3002

   \u56E0\u6B64\u8BFB\u56FE\u76F8\u5173\u7684\u80FD\u529B\u7531 <img> \u4E0E\u73B0\u6709 CSS \u5929\u7136\u627F\u62C5\uFF0C\u4E0D\u9700\u8981\u4E13\u95E8\u7684\u89C4\u5219\uFF1A
     - \u7F29\u653E\uFF1Aplate \u7684 width/height \u89C4\u5219\u7167\u65E7\uFF0C\u8BD1\u6587\u56FE\u8DDF\u7740\u4E00\u8D77\u653E\u5927\u7F29\u5C0F\uFF0C\u5B57\u5F62\u7531\u4F4D\u56FE\u91CD\u91C7\u6837
     - \u6697\u8272\uFF1A\u4E0D\u518D\u6709"\u8BD1\u6587\u6846\u5E95\u8272"\u8FD9\u56DE\u4E8B\uFF0C\u670D\u52A1\u7AEF\u753B\u7684\u5C31\u662F\u6210\u54C1
     - \u957F\u6309/\u62D6\u52A8/\u61D2\u52A0\u8F7D\uFF1A\u4ECD\u662F\u540C\u4E00\u4E2A <img> \u5143\u7D20\uFF0C\u884C\u4E3A\u4E0D\u53D8
   \u6362\u56FE\u65F6\u7528 object-fit:contain\uFF0C\u4E0E\u539F\u59CB\u56FE\u4E00\u81F4\uFF0C\u4E0D\u4F1A\u53D8\u5F62\u3002 */

/* \u52A0\u8F7D\u4E2D / \u5931\u8D25\u5360\u4F4D\uFF1A\u4EFB\u4F55\u60C5\u51B5\u4E0B\u90FD\u4E0D\u4F1A\u767D\u5C4F */
.${x} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${x} .he-reader-state.on{display:flex}
.${x} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${x} .he-reader-tip{font-size:12px;opacity:.8}
.${x} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* \u6EDA\u52A8\u6A21\u5F0F\u7684\u957F\u56FE\u6D41 */
.${x} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${x}[data-mode="scroll"] .he-reader-stream{display:block}
.${x}[data-mode="scroll"] .he-reader-stage{display:none}
.${x}[data-mode="scroll"] .he-reader-nav{display:none}
/* \u6BCF\u4E00\u9875\u73B0\u5728\u662F\u300C\u56FE\u7247\u663E\u793A\u76D2\u300D\uFF1Afigure \u53EA\u505A\u6D41\u6C34\u7EBF\u5BB9\u5668\uFF0C\u5C3A\u5BF8\u89C4\u5219\u5168\u90E8\u843D\u5728 .he-reader-plate \u4E0A\u3002
   \u8BD1\u6587\u5C42\u6302\u5728 plate \u91CC\uFF0C\u6240\u4EE5 plate \u7684\u5C3A\u5BF8\u5FC5\u987B**\u6B63\u597D\u7B49\u4E8E\u56FE\u7247\u663E\u793A\u533A\u57DF** \u2014\u2014 \u8FD9\u5C31\u662F\u628A\u5B83\u4ECE img \u62C6\u51FA\u6765\u7684\u539F\u56E0\u3002 */
.${x} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
/* \u6709\u539F\u59CB\u5BBD\u9AD8\u65F6\u7531 JS \u5199 aspect-ratio + data-ar \u9501\u4F4F\u9AD8\u5EA6\uFF0C\u56FE\u7247\u6CA1\u5230\u4E5F\u4E0D\u4F1A\u4ECE 200px \u8DF3\u5230\u771F\u5B9E\u9AD8\u5EA6\uFF08\u65AD\u5C42\u7684\u6839\u56E0\uFF09 */
.${x} .he-reader-page[data-ar]{min-height:0}
.${x} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${x} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${x} .he-reader-plate{position:relative;display:block;margin:auto;container-type:size;line-height:0}
.${x} .he-reader-plate > img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;user-select:none;-webkit-user-drag:none}
/* \u300C\u7FFB\u8BD1\u4E2D\u300D\u89D2\u6807\uFF1A\u539F\u56FE\u7167\u5E38\u663E\u793A\uFF0C\u53EA\u5728\u89D2\u843D\u63D0\u793A\u4E00\u53E5\u3002\u7EDD\u4E0D\u80FD\u906E\u6321\u753B\u9762\u4E2D\u5FC3\uFF0C
   \u4E5F\u4E0D\u80FD\u53C2\u4E0E\u5E03\u5C40\uFF08position:absolute + pointer-events:none\uFF09\uFF0C\u5426\u5219\u6362\u56FE\u65F6\u4F1A\u6296\u4E00\u4E0B\u3002 */
.${x} .he-reader-trbadge{position:absolute;top:8px;right:8px;z-index:2;pointer-events:none;
  background:rgba(20,26,36,.82);color:#e6ebf2;font-size:12px;line-height:1;
  padding:5px 9px;border-radius:999px;letter-spacing:.04em;
  box-shadow:0 2px 8px rgba(0,0,0,.28);animation:he-trbadge-in .16s ease-out}
/* \u7F29\u5230\u5F88\u5C0F\u7684\u9875\uFF08fit=height \u7684\u957F\u6761\u56FE\uFF09\u4E0A\u89D2\u6807\u4F1A\u6324\u5360\u753B\u9762\uFF0C\u76F4\u63A5\u85CF\u6389\uFF1A\u72B6\u6001\u63D0\u793A\u4E0D\u503C\u5F97\u7834\u574F\u89C2\u611F */
@media (max-width:520px){.${x} .he-reader-trbadge{font-size:11px;padding:4px 7px}}
@keyframes he-trbadge-in{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
.${x}[data-mode="scroll"][data-fit="width"] .he-reader-plate{width:calc(100% * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u9AD8\u5EA6\u57FA\u51C6\u7528 --he-page-h\uFF08\u5DF2\u6263\u6389\u9876\u90E8\u5DE5\u5177\u6761\uFF09\u800C\u4E0D\u662F 100vh\uFF1A\u5426\u5219\u56FE\u9AD8\u6BD4\u53EF\u89C6\u533A\u9AD8\u4E00\u622A\u3001\u88AB\u88C1\u6389\uFF1B
   \u5BB9\u5668\u5141\u8BB8\u6A2A\u5411\u6EDA\u52A8\uFF0C\u8DE8\u9875\u5BBD\u56FE\u4E0D\u518D\u88AB overflow:hidden \u5207\u6389\u3002 */
.${x}[data-mode="scroll"][data-fit="height"] .he-reader-page{overflow-x:auto;overflow-y:hidden;min-height:0}
.${x}[data-mode="scroll"][data-fit="height"] .he-reader-plate{height:calc(var(--he-page-h,100vh) * var(--he-zoom));width:calc(var(--he-page-h,100vh) * var(--he-zoom) * var(--he-ar,1))}
.${x}[data-mode="scroll"][data-fit="original"] .he-reader-plate{width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto;aspect-ratio:var(--he-ar,1)}
/* \u6574\u9875\u9002\u914D\uFF08\u6EDA\u52A8\u6A21\u5F0F\uFF09\uFF1A\u6BCF\u9875\u5360\u6EE1\u4E00\u5C4F\uFF08--he-page-h \u7531 JS \u6309\u6D41\u5BB9\u5668\u5B9E\u6D4B\u9AD8\u5EA6\u5199\u5165\uFF09\uFF0C
   \u56FE\u7247\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u4E00\u5C4F\u6B63\u597D\u770B\u5B8C\u6574\u4E00\u9875\uFF1B\u653E\u5927\u540E\u5355\u9875\u9AD8\u5EA6\u8DDF\u7740\u957F\uFF0C\u4E0D\u4F1A\u88C1\u5207\u3002 */
.${x}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh);content-visibility:auto;contain-intrinsic-size:auto var(--he-page-h,100vh)}
.${x}[data-mode="scroll"][data-fit="page"] .he-reader-plate{width:min(calc(100% * var(--he-zoom)),calc(var(--he-page-h,100vh) * var(--he-zoom) * var(--he-ar,1)));height:auto;aspect-ratio:var(--he-ar,1)}

/* \u7FFB\u9875\u6309\u94AE */
.${x} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${x}:hover .he-reader-nav{opacity:1}
.${x} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${x} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${x} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${x} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* \u8FB9\u754C\u63D0\u793A */
.${x} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${x} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

/* \u88AB\u63A5\u7BA1\u7684\u7AD9\u70B9\u5165\u53E3\uFF08\u5C01\u9762 <a> \u539F\u672C\u6CA1\u6709 href\uFF0C\u9ED8\u8BA4\u4E0D\u53EF\u70B9\uFF0C\u8FD9\u91CC\u8865\u4E0A\u6307\u9488\u6837\u5F0F\uFF09 */
a[data-he-reader-hooked="1"]{cursor:pointer}

@media (max-width:768px){
  .${x} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${x} .he-reader-badge{display:none}
}
`;function wc(){if(document.getElementById(qi))return;let e=document.createElement("style");e.id=qi,e.textContent=_c,(document.head||document.documentElement).appendChild(e)}function kc(){if(wc(),L)return L;let e=document.createElement("div");return e.className=x,e.dataset.mode=S.mode,e.dataset.fit=S.fit,e.style.setProperty("--he-zoom",String(X)),e.innerHTML=`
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
  `,document.body.appendChild(e),L=e,se=e.querySelector(".he-reader-stage"),w=e.querySelector(".he-reader-stream"),j=e.querySelector(".he-reader-img"),ee=e.querySelector(".he-reader-state"),Qe=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),pa()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),Le(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),Le(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),In(X+$n)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),In(X-$n)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),Zi()}),j&&Ec(j),se&&Tc(se),w&&Lc(w),e}function Ec(e){e.addEventListener("load",()=>{!L||e.dataset.want!==String(T)||(e.style.visibility="",nt("none"),e.dataset.trans!=="1"&&Ji(),Ve(e,H[T]??""),An(H,T))}),e.addEventListener("error",()=>{if(!L||e.dataset.want!==String(T))return;e.style.visibility="hidden";let t=H[T]??"";if(!t){nt("error");return}let n=Fe.get(t)??0;Fe.set(t,n+1);let r=Rn[Math.min(n,Rn.length-1)]??Bi;nt("loading"),ee&&n>0&&(ee.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${T+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),ha(t),Se.set(t,window.setTimeout(()=>{Se.delete(t),!(!L||t!==H[T])&&(e.dataset.want="",e.dataset.want=String(T),e.src=Wi(t,n+1))},r))})}function Tc(e){let t=0,n=0,r=0,a=!1,o=!1,l=0,c=0,u=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{qe=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(o=!0,a=!1,t=d.clientX,n=d.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!o||d.pointerType!=="mouse"||!u())return;let f=d.clientX-t,y=d.clientY-n;!a&&Math.abs(f)+Math.abs(y)>6&&(a=!0),a&&(e.scrollLeft=l-f,e.scrollTop=c-y)}),e.addEventListener("pointercancel",()=>{o=!1,a=!1}),e.addEventListener("pointerup",d=>{let f=o;if(o=!1,!f)return;let y=d.clientX-t,g=d.clientY-n,m=Date.now()-r<600;if(d.pointerType==="mouse"){a&&(qe=!0);return}if(S.mode==="paged"){if(Math.abs(y)>Math.abs(g)*1.2&&Math.abs(y)>40&&m){qe=!0,Le(y<0?1:-1);return}if(!a&&m){qe=!0;let E=e.getBoundingClientRect();Le(d.clientX-E.left<E.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(qe){qe=!1;return}if(d.target?.closest?.("button"))return;if(ee?.classList.contains("err")){Hc();return}if(S.mode!=="paged")return;let f=e.getBoundingClientRect();Le(d.clientX-f.left<f.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(S.mode!=="paged")return;let f=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!f)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,E=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(f>0&&!E||f<0&&!m)return}d.preventDefault();let g=Date.now();g-da<yc||(da=g,Le(f>0?1:-1))},{passive:!1})}function Lc(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),On(n)}),e.addEventListener("scroll",()=>{tt||(tt=window.requestAnimationFrame(()=>{tt=0,Ac()}))})}function Fi(){if(!w)return;Ge?.disconnect();let e=Math.round(600*F(S.preload,1,50));Ge=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&On(n.target)},{root:w,rootMargin:`${e}px 0px`,threshold:0});for(let t of w.querySelectorAll(".he-reader-page"))Ge.observe(t)}function On(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=H[n];if(!r)return;e.dataset.state="loading";let a=e.querySelector(".he-reader-ph");a&&!Ti(r)&&(a.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`),e.querySelectorAll(".he-reader-plate").forEach(u=>u.remove());let o=document.createElement("div");o.className="he-reader-plate",fa(o,n);let l=document.createElement("img");l.alt=`${Et} ${n+1}`,l.decoding="async",o.appendChild(l),l.addEventListener("load",()=>{if(e.dataset.state="loaded",Cc(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),l.dataset.trans!=="1"){if(e.dataset.ar)delete e.dataset.ar,e.style.removeProperty("aspect-ratio");else if(S.fit!=="original"){let u=l.naturalWidth||0,d=l.naturalHeight||0;u>0&&d>0&&(rt[n]={w:u,h:d})}if(S.fit==="original"){let u=l.naturalWidth||0;u>0&&o.style.setProperty("--he-nat-w",`${u}px`)}}}),l.addEventListener("error",()=>{l.dataset.trbadge="0",o.querySelector(":scope > .he-reader-trbadge")?.remove(),l.remove();let u=Fe.get(r)??0;Fe.set(r,u+1);let d=Rn[Math.min(u,Rn.length-1)]??Bi;e.dataset.state="loading",e.classList.remove("err");let f=e.querySelector(".he-reader-ph");f||(f=document.createElement("span"),f.className="he-reader-ph",e.appendChild(f)),f.textContent=u===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(d/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${u} \u6B21\uFF0C${Math.round(d/100)/10}s \u540E\u518D\u8BD5\u2026`,ha(r),Se.set(r,window.setTimeout(()=>{Se.delete(r),e.dataset.state="",On(e)},d))});let c=Fe.get(r)??0;l.src=Wi(r,c),e.insertBefore(o,e.firstChild),Ve(l,r),An(H,n)}var Sc=120,he=[];function Cc(e){let t=he.indexOf(e);if(t>=0&&he.splice(t,1),he.push(e),he.length<=Sc)return;let n=Math.max(4,S.preload*3),r=-1,a=-1;for(let l=0;l<he.length;l++){let c=Math.abs(he[l]-T);c<=n||c>a&&(a=c,r=l)}if(r<0)return;let o=he.splice(r,1)[0];Mc(o)}function Mc(e){let t=w?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(wt(t,e),t.querySelector(".he-reader-plate")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function ua(e){if(!w)return;let t=Math.max(1,Math.round(F(S.preload,1,50)));for(let n=-t;n<=t;n++){let r=w.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&On(r)}}function Pc(){if(!w)return;let e=T;if(Ge?.disconnect(),Ge=null,H.length>0&&w.children.length===H.length){for(let r of w.querySelectorAll(".he-reader-page"))wt(r,Number(r.dataset.index));Fi();let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),ua(e);return}w.innerHTML="",he.length=0;let t=document.createDocumentFragment();for(let n=0;n<H.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n),wt(r,n);let a=document.createElement("span");a.className="he-reader-ph",a.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(a),t.appendChild(r)}w.appendChild(t),Fi(),window.requestAnimationFrame(()=>{if(!w)return;let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),ua(e)})}function Ac(){if(!w||S.mode!=="scroll"||Date.now()<Ki)return;let e=w.children,t=e.length;if(t===0)return;let n=w.scrollTop+w.clientHeight/2,r=0,a=t-1,o=0;for(;r<=a;){let l=r+a>>1;e[l].offsetTop<=n?(o=l,r=l+1):a=l-1}o!==T&&(T=o,Tt())}function Yi(e=0){if(!w)return;let t=w.querySelector(`.he-reader-page[data-index="${T}"]`);if(!t)return;Ki=Date.now()+160;let n=e>0?t.offsetTop+e*t.offsetHeight:Math.max(0,t.offsetTop-8);Math.abs(w.scrollTop-n)>4&&(w.scrollTop=n)}function nt(e){ee&&(ee.classList.toggle("on",e!=="none"),ee.classList.toggle("err",e==="error"),e==="loading"?ee.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?ee.innerHTML=`<div>\u7B2C ${T+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:ee.innerHTML="")}function Ji(){if(!L||!j||S.fit!=="original")return;let e=j.naturalWidth||0;e>0&&L.style.setProperty("--he-nat-w",`${e}px`)}function Xi(){if(!L)return;let e=w?.clientHeight||se?.clientHeight||window.innerHeight;e>0&&L.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function Gi(){return Math.round(window.visualViewport?.width||window.innerWidth||0)}function fa(e,t){let n=rt[t];n&&n.w>0&&n.h>0?e.style.setProperty("--he-ar",String(n.w/n.h)):e.style.removeProperty("--he-ar")}function wt(e,t){let n=rt[t];if(S.fit!=="width"||!n||n.w<=0||n.h<=0){e.dataset.ar&&(delete e.dataset.ar,e.style.removeProperty("aspect-ratio"));return}e.dataset.ar="1",e.style.aspectRatio=`${n.w} / ${n.h*X}`;let r=e.querySelector(".he-reader-plate");r&&fa(r,t)}function Vi(){if(!L||!j||T<0||T>=H.length)return;let e=H[T];j.dataset.want=String(T),j.alt=`${Et} ${T+1}`,L.style.setProperty("--he-nat-w","100%");let t=j.getAttribute("src")===e&&j.complete&&j.naturalWidth>0;t?(nt("none"),Ji()):(nt("loading"),j.src=e);let n=se?.querySelector(".he-reader-plate");n&&(fa(n,T),t&&Ve(j,e)),se&&(se.scrollTop=0,se.scrollLeft=0),Tt(),$c(T)}function Hc(){if(!j)return;let e=H[T]??"";Fe.delete(e),ha(e),j.removeAttribute("src"),j.dataset.want="",nt("loading"),j.dataset.want=String(T),j.src=e}function $c(e){if(!L)return;let t=F(S.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=H.length)continue;let a=H[r];if(!a||Ze.has(a))continue;let o=new Image;o.decoding="async",o.src=a,Ze.set(a,o)}for(;Ze.size>xc;){let n=Ze.keys().next();if(n.done)break;Ze.delete(n.value)}}function Tt(){if(!L)return;let e=L.querySelector(".he-reader-count");e&&(e.textContent=`${T+1} / ${H.length}`);let t=L.querySelector(".he-reader-title");t&&(t.textContent=Et);let n=L.querySelector(".he-reader-badge");if(n){let o=S.fit==="page"?"\u6574\u9875":S.fit==="width"?"\u5BBD\u5EA6":S.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB",l=`${S.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${o} \xB7 ${Math.round(X*100)}%`;if(sa()){let c=Mn();l+=" \xB7 \u56FE\u6587 "+(c.skip?"\u8DF3\u8FC7":c.label)}n.textContent=l}let r=L.querySelector(".he-reader-nav.prev"),a=L.querySelector(".he-reader-nav.next");r&&(r.disabled=T<=0),a&&(a.disabled=T>=H.length-1)}function kt(e){Qe&&(Qe.textContent=e,Qe.classList.add("on"),window.clearTimeout(Dn),Dn=window.setTimeout(()=>Qe?.classList.remove("on"),1200))}function ga(e,t=!1){if(H.length===0)return!1;let n=F(e,0,H.length-1);return n===T?(t||kt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(T=n,S.mode==="scroll"?(Yi(),Tt(),ua(T)):Vi(),!0)}function Le(e){ga(T+e)}function In(e){let t=F(Math.round(e*10)/10,Oi,zi);if(t===X){e>zi?kt("\u6700\u5927 4 \u500D"):e<Oi&&kt("\u6700\u5C0F 0.5 \u500D");return}if(X=t,L?.style.setProperty("--he-zoom",String(X)),S.mode==="scroll"&&S.fit==="width"&&w)for(let n of w.querySelectorAll(".he-reader-page"))wt(n,Number(n.dataset.index));if(S.mode==="scroll"&&S.fit==="original"&&w)for(let n of w.querySelectorAll(".he-reader-page")){let r=n.querySelector(".he-reader-plate");if(!r)continue;let a=rt[Number(n.dataset.index)]?.w??0;a>0&&r.style.setProperty("--he-nat-w",`${Math.round(a*X)}px`)}Tt()}async function Zi(){let e=L;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{kt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}var la="";function Qi(){if(L){if(L.dataset.mode=S.mode,L.dataset.fit=S.fit,L.style.setProperty("--he-zoom",String(X)),S.mode==="scroll"?Pc():Vi(),Xi(),S.mode==="scroll"&&w)for(let e of w.querySelectorAll(".he-reader-page"))wt(e,Number(e.dataset.index));Tt()}}async function Nn(){try{let e=await We();S={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:F(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts};let t=sa(),n=e.translate.target==="zh-Hant"?"zh-CHT":e.translate.target==="en"?"en":"zh-CHS",r=Hi({enabled:e.translate.image===!0,maxEdge:F(Number(e.translate.imageMaxEdge)||1568,512,4096),prefetch:F(Number(e.translate.imagePrefetch)||6,0,20),langMode:e.translate.imageFrom??"gallery",to:n});if((!t&&e.translate.image===!0||t&&r)&&Rc(),e.translate.image===!0){let a=Mn();a.skip&&la!==a.skip&&(la=a.skip,kt(a.skip)),a.skip||(la="")}}catch{}L&&Qi()}function Rc(){if(!L)return;for(let t of L.querySelectorAll(".he-reader-page")){let n=Number(t.dataset.index),r=t.querySelector(".he-reader-plate img");r&&H[n]&&Ve(r,H[n])}let e=se?.querySelector(".he-reader-plate img");e&&H[T]&&Ve(e,H[T]),An(H,T)}function pa(){if(et&&(window.removeEventListener("keydown",et,!0),et=null),Oe){try{chrome.storage.onChanged.removeListener(Oe)}catch{}Oe=null}Ge?.disconnect(),Ge=null,window.clearTimeout(Dn),Dn=0,tt&&(window.cancelAnimationFrame(tt),tt=0),ze&&(window.removeEventListener("resize",ze),ze=null),xt&&(window.visualViewport?.removeEventListener("resize",xt),xt=null),window.clearTimeout(_t),_t=0,Ze.clear(),he.length=0,Ui(),Pn(),L?.remove(),L=null,se=null,w=null,j=null,ee=null,Qe=null,H=[],rt=[],T=0,Et="",Hn=0,qe=!1,da=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Dc(e,t=0){let n=e.files.filter(o=>o.url),r=n.map(o=>o.url);if(r.length===0)return;if(H=r,rt=n.map(o=>o.width&&o.height&&o.width>0&&o.height>0?{w:o.width,h:o.height}:void 0),Et=e.title,$i(e.language),T=F(t,0,r.length-1),Ui(),kc().classList.add("on"),document.documentElement.classList.add("he-reading"),Hn=Gi(),Qi(),Nn(),et||(et=o=>{if(!L)return;let l=o.target;if(!(l&&(l.tagName==="INPUT"||l.tagName==="TEXTAREA"||l.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),pa();return}if(S.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),S.mode==="scroll"?w?.scrollBy({top:window.innerHeight*.9}):Le(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),S.mode==="scroll"?w?.scrollBy({top:-window.innerHeight*.9}):Le(-1);break;case"Home":o.preventDefault(),ga(0);break;case"End":o.preventDefault(),ga(H.length-1);break;case"+":case"=":o.preventDefault(),In(X+$n);break;case"-":case"_":o.preventDefault(),In(X-$n);break;case"f":case"F":o.preventDefault(),Zi();break;default:break}}},window.addEventListener("keydown",et,!0)),!Oe){Oe=(o,l)=>{l!=="local"||!o.settings||!L||Nn()};try{chrome.storage.onChanged.addListener(Oe)}catch{Oe=null}}ze||(ze=()=>{L&&(window.clearTimeout(_t),_t=window.setTimeout(()=>{if(_t=0,!L)return;let o=Gi(),l=Math.abs(o-Hn)>1;if(Hn=o,!l)return;let c=w?.querySelector(`.he-reader-page[data-index="${T}"]`),u=c&&c.offsetHeight>0?F((w.scrollTop-c.offsetTop)/c.offsetHeight,0,1):0;Xi(),S.mode==="scroll"&&Yi(u)},150))},window.addEventListener("resize",ze),window.visualViewport&&(xt=ze,window.visualViewport.addEventListener("resize",xt)))}var es=_i,qn=!1,yt=null;function ts(e){yt=e}var ca=!1;async function ns(e){if(!ca){ca=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(yt?t=await yt():t=await new Promise(r=>{let a=Date.now(),o=window.setInterval(()=>{let l=window.__heGallery;l&&l.files.length>0?(window.clearInterval(o),r(l)):yt?(window.clearInterval(o),r(null),yt().then(r)):Date.now()-a>1500&&(window.clearInterval(o),r(null))},50)})),t&&t.files.length>0){Dc(t,wi(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{ca=!1}}}function ji(e){try{document.documentElement.dataset.heReaderLast=e}catch{}try{sessionStorage.setItem("heReaderLast",e)}catch{}}function rs(e){if(!ma||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(es);if(n){if(na(n)){ji("pager:"+(n.closest(".simplePagerNav")?"nav":"other"));return}ji("hit:"+(n.getAttribute("href")??"")),e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),ns(n)}}var ma=!1;function Ic(){let e=window.__heGallery;return!!e&&e.files.length>0}function as(){ma=B.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&ns(t.el)}qn||(document.addEventListener("click",rs,!0),qn=!0,Nn())}function Lt(e){ma=e,qn||(document.addEventListener("click",rs,!0),qn=!0,Nn()),!e&&L&&pa();let t=e&&Ic();for(let n of document.querySelectorAll(es))na(n)||(t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending)}var Nc=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,qc=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,ba=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,Oc=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function os(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!Nc.test(t.hostname)}catch{return!1}}function zn(e){return e.id&&Oc.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function zc(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?qc.test(r)?!0:os(r):!1}if(t==="IFRAME"){let r=e;if(zn(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let a=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(a&&os(a))return!0;let o=r.getBoundingClientRect();return!a&&(o.width<=1||o.height<=1)||!a&&o.width===0&&o.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(ba.test(n)||ba.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function Fc(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||zn(t))return;let r=t.parentElement;t.remove(),t=r}}function is(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{zn(r)||zc(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(zn(r))return;let a=typeof r.className=="string"?r.className:"";a&&ba.test(a)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let a=r.parentElement;r.remove(),n+=1,a&&Fc(a)}return{removed:n}}function va(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var Ct="hitomi-enhancer-sidebar",it="hitomi-enh-btn",ya="hitomi-enhancer-page-css",cs=1460,Fn=360,Ht=960,v=structuredClone(B),N=null,k=null,Ea={total:0,visible:0,types:{},languages:{}},ds=!1,V=null,Ce=null,Z=!1,us={top:0,left:0},Gc=null,Mt=[],Ta=[],gs=[],pe=()=>window.innerWidth>=cs,jc=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==we||t?.type!=="hitomi-enhancer:gallery"||(N=t,window.__heGallery=N,gs.splice(0).forEach(n=>n(N)),Uo(document,N),Lt(v.enhance.readerOverlay),v.enabled&&Ei(N,Math.min(12,v.reader.preload+3)))});function jn(e=1500){return N&&N.fileCount>0?Promise.resolve(N):(window.postMessage({channel:we,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(N),e);gs.push(r=>{window.clearTimeout(n),t(r)})}))}function xa(){if(document.getElementById(ya))return;let e=document.createElement("style");e.id=ya,e.textContent=`
#${Ct}{position:fixed;z-index:1000;display:none;background:#fff}
#${Ct}.he-embedded{display:block;top:0;right:0;width:${Fn}px;height:100vh}
#${Ct}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Fn}px}
@media (max-width:${cs-1}px){body.he-sidebar-on{padding-right:0}}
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
html.he-compact-nav .navbar{max-width:none;width:auto;background-size:auto 100%;background-repeat:repeat-x}
/* \u6536\u62E2\u6001\u8FD8\u5FC5\u987B\u89E3\u6389\u7AD9\u70B9\u300C@media (min-width:768px){.container{width:1060px}}\u300D\u90A3\u628A\u9501\uFF0C
   \u5426\u5219 769\u20131060 \u4E4B\u95F4\u5BB9\u5668\u4ECD\u662F 1060\uFF0C\u9875\u9762\u7EE7\u7EED\u51FA\u6A2A\u5411\u6EDA\u52A8\u6761\u3002 */
html.he-compact-nav .container{width:auto;max-width:none;margin:0}
html.he-compact-nav body.he-sticky .navbar{position:sticky;top:0}
html.he-compact-nav .navbar nav{display:none}
html.he-compact-nav .navbar nav.active{display:block;position:absolute;top:100%;left:0;right:0;margin:0;padding:6px 12px;z-index:99999;background:#29313d;border-radius:0 0 3px 3px}
html.he-compact-nav .navbar nav.active ul li{display:block}
/* \u2630 \u5728 769\u2013960 \u4E4B\u95F4\u7AD9\u70B9\u81EA\u5DF1\u662F\u85CF\u8D77\u6765\u7684\uFF08\u5B83\u53EA\u5728 768 \u4EE5\u4E0B\u663E\u793A\uFF09\uFF0C\u8FD9\u91CC\u8865\u4E0A\u3002
   \u4FDD\u6301\u7AD9\u70B9\u7684 float:right \u2014\u2014 \u6B63\u662F\u5B83\u8BA9\u641C\u7D22\u533A\u88AB\u6324\u5230\u8272\u5757\u5916\u7684\u7B2C\u4E8C\u884C\uFF0C\u89C1\u4E0A\u9762\u90A3\u6BB5\u8BF4\u660E\u3002 */
html.he-compact-nav .navbar .drop-button{display:block;float:right}
/* \u641C\u7D22\u533A\u6362\u884C\uFF1Afloat:none + clear:both \u8BA9\u5B83\u843D\u5230\u4E24\u4E2A float\uFF08logo / \u2630\uFF09\u4E4B\u4E0B\u3001\u6574\u5BBD\u94FA\u5F00\u3002
   \u5173\u952E\u5728\u4E8E**\u5B83\u4ECD\u7136\u7559\u5728 .navbar \u5185\u90E8\u5E76\u6EA2\u51FA**\uFF08.navbar \u5199\u6B7B 40px\u3001overflow \u53EF\u89C1\uFF09\uFF0C
   \u6240\u4EE5\u6DF1\u84DD\u8272\u5757\u53EA\u753B\u7B2C\u4E00\u884C\uFF0C\u641C\u7D22\u884C\u843D\u5728\u8272\u5757\u5916\u9762 \u2014\u2014 \u4E0E\u7528\u6237\u8981\u7684\u300C\u539F\u7248\u9876\u680F\u4E0D\u5305\u641C\u7D22\u6846\u300D\u4E00\u81F4\u3002
   \u5343\u4E07\u522B\u6539\u6210\u7ED9 .navbar \u52A0 flex\uFF1A\u90A3\u4F1A\u628A\u8272\u5757\u6491\u6210\u4E24\u884C\u9AD8\uFF0C\u6574\u5757\u6DF1\u84DD\u538B\u4F4F\u641C\u7D22\u6846\uFF08v0.7.0 \u7684\u9519\uFF09\u3002 */
html.he-compact-nav .navbar .header-table{float:none;clear:both;display:flex;align-items:center;gap:6px;width:auto;margin:0;padding:2px 8px 6px;box-sizing:border-box}
/* \u7236\u7EA7\u4E0D\u518D\u662F table\uFF0Ctable-cell \u4F1A\u6309\u5185\u5BB9\u5BBD\u5EA6\u584C\u7F29\uFF1B.search-input \u6539 flex:1 \u5403\u6389\u5269\u4F59\u5BBD\u5EA6\uFF0C
   #search-button \u4FDD\u6301\u81EA\u8EAB\u5BBD\u5EA6 \u2014\u2014 \u53EA\u6709\u8FD9\u6837\u624D\u80FD\u4FDD\u4F4F\u7AD9\u70B9\u539F\u7248\u7684\u300C\u8F93\u5165\u6846\u4E0E\u6309\u94AE\u540C\u4E00\u884C\u300D\u3002
   v0.7.5 \u8FD9\u91CC\u5199\u7684\u662F .search-input{display:block;width:100%}\uFF0Cblock \u5360\u6EE1\u4E00\u884C\u540E
   \u6309\u94AE\u88AB\u6324\u5230\u7B2C\u4E8C\u884C\uFF08\u5B9E\u6D4B 390px\uFF1A#query-input y=40\u3001#search-button y=70\uFF09\u3002 */
html.he-compact-nav .navbar .header-table .search-input{display:block;flex:1 1 auto;min-width:0;width:auto;box-sizing:border-box}
html.he-compact-nav .navbar .header-table #query-input{width:100%;box-sizing:border-box}
html.he-compact-nav .navbar .header-table #search-button{flex:0 0 auto;display:inline-block;margin-left:0}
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
/* \u65E0\u7F1D\u52A0\u8F7D\u672B\u9875\u7684\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u5757\uFF1A\u63D2\u5728 .gallery-content \u4E4B\u540E\u3001\u5E95\u90E8\u9875\u7801\u6761\u4E4B\u524D\u3002
   \u5916\u89C2\u8DDF\u7740\u7AD9\u70B9\u8D70 \u2014\u2014 \u767D\u5E95\u30011px #cfd6e2 \u8FB9\u6846\uFF08\u4E0E .page-container \u540C\u8272\u7CFB\uFF09\u3001
   \u6587\u5B57 #30425f\uFF08\u9876\u680F\u5BFC\u822A\u8272\uFF09\uFF0Chover \u53CD\u8FC7\u6765\u7528 #29313e \u767D\u5B57\uFF08\u4E0E .cover-column h1:hover \u540C\u6B3E\uFF09\u3002 */
.he-more{margin:0 auto 16px;padding:14px 10px;border:1px solid #cfd6e2;border-radius:3px;background:#fff;text-align:center;clear:both}
.he-more-btn{display:inline-block;margin:0;padding:7px 22px;border:1px solid #29313e;background:#53617b;color:#fff;font:14px Arial,Helvetica,"Microsoft YaHei",sans-serif;border-radius:2px;cursor:pointer;-webkit-appearance:none;appearance:none}
.he-more-btn:hover:not(:disabled){background:#29313e}
.he-more-btn:disabled{background:#e8e8e8;border-color:#cfd6e2;color:#8a8a8a;cursor:default}
.he-more-meta{display:block;margin-top:6px;color:#696969;font-size:12px;font-variant-numeric:tabular-nums}
`,document.head.appendChild(e)}function Bc(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function Uc(){for(let e of document.querySelectorAll(`#${Ct}`))if(e!==V)return e;return null}function La(){if(V?.isConnected&&Ce)return;if(Uc()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}V=document.createElement("aside"),V.id=Ct,document.body.appendChild(V);let t=V.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(So),t.adoptedStyleSheets=[n],Bc(t),Ce=document.createElement("div"),Ce.style.height="100%",t.appendChild(Ce)}function me(){if(!V)return;let e=pe(),t=e?v.ui.sidebarOpen:Z;V.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!jc())}function Wc(){let e=[];for(let t of document.querySelectorAll(".navbar nav > ul > li")){let n=t.querySelector(":scope > a");if(!n)continue;let r=(n.textContent??"").trim();r&&e.push({label:r,href:n.getAttribute("href")??""})}return e}function Pt(){let e=document.documentElement,t=window.innerWidth<Ht,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-nav-merged",t&&v.ui.navMerge),Ta=t&&v.ui.navMerge?Wc():[],e.classList.toggle("he-fluid",window.innerWidth>=Ht),n}function te(){if(!Ce)return;let e=pe();if(!(e?v.ui.sidebarOpen:Z)){lr(null,Ce);return}lr(i(Lo,{settings:v,stats:Ea,gallery:N,pageTags:Mt,siteNav:Ta,labelTag:n=>bn(n,"tag",v.translate),tagPath:n=>vn(n,v.translate),kindOf:n=>si(n,v.translate),progress:k,mode:e?"embedded":"drawer",position:us,onPatch:n=>{v=n(v),$e(v),me(),Rt(),te()},onReplace:n=>{v=n,$e(v),me(),Rt(),te()},onDownload:()=>void _s(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(v={...v,ui:{...v.ui,sidebarOpen:!1}},$e(v)):Z=!1,me(),te()}}),Ce)}function Gn(e){if(La(),pe())v={...v,ui:{...v.ui,sidebarOpen:!v.ui.sidebarOpen}},$e(v);else{let t=e.getBoundingClientRect();us={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Fn),window.innerWidth-Fn-8))},Z=!Z}me(),te(),!N&&_a()&&jn().then(()=>te())}function hs(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function _a(){return/-\d+\.html$/.test(location.pathname)}function ot(){let e=window.innerWidth<Ht,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(it);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let a=document.createElement("li");a.id=it,a.dataset.heMine="1";let o=document.createElement("a");if(o.textContent=hs()?"\u589E\u5F3A":"enhance",o.setAttribute("role","button"),o.tabIndex=0,o.style.cursor="pointer",o.addEventListener("click",l=>{l.preventDefault(),Gn(o)}),a.appendChild(o),e){Kc(n);return}Sa(),t.appendChild(a),a.style.cssText="display:inline-block;",o.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;"}var fe=null,At=null;function Sa(){fe&&At&&(fe.removeEventListener("click",At,!0),fe.style.cursor="",delete fe.dataset.hePanel),fe=null,At=null}function Kc(e){fe!==e&&(Sa(),fe=e,At=t=>{t.preventDefault(),t.stopPropagation(),Gn(e)},e.dataset.hePanel="1",e.style.cursor="pointer",e.addEventListener("click",At,!0))}function fs(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Yc(){return hs()?"\u4E0B\u8F7D":"Download"}function ps(e,t){e.textContent!==t&&(e.textContent=t)}function wa(e){let t=document.querySelector("#dl-button");t&&ps(t.querySelector("h1")??t,e)}var ss=0,$t=!1,at="";function Ca(){return k?`${k.active?1:0}|${k.cancelled?1:0}|${k.total}|${k.done}|${k.failed}|${k.phase??""}`:""}function Jc(e){window.clearTimeout(ss),$t=!0,wa(e),ss=window.setTimeout(()=>{$t=!1,at=Ca(),Ma(),Aa()},3e3)}function Ma(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Ca();if(k?.active){at=t,wa("\u53D6\u6D88\u4E0B\u8F7D");return}if(!$t){if(k&&k.total>0&&t!==at){at=t,Jc(k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}at=t,wa(Yc())}}function Xc(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(o=>o.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let a=e.querySelector(":scope > .he-dlt");return a||(a=document.createElement("span"),a.className="he-dlt",e.appendChild(a)),{wrap:n,fill:r,text:a}}function ms(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let a=document.createElement("div");a.className="ui-progressbar-overlay",t.appendChild(a)}}else r&&r.remove()}function Vc(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Pa(){k?.active&&chrome.runtime.sendMessage({type:`${we}:cancel-download`}).catch(()=>{})}function bs(){return!!k?.active||$t}function vs(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function ls(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),Pa()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Zc(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Qc(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{k?.active&&(t.target?.closest?.(".he-dl-cancel")||Zc(t)&&(t.preventDefault(),Pa()))},!0))}function Aa(){let e=document.querySelector("#progressbar");if(!e)return;Qc();let t=!!k?.active;if(vs(bs()),!(!!k&&(t||$t))){e.style.display!=="none"&&(e.style.display="none"),ls(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=Xc(e);if(!r||!k)return;let a=k.total?Math.round(k.done/k.total*100):0,o=Vc(k),l=o||!k.active&&!k.cancelled?"100%":`${a}%`,c=`${k.done}/${k.total}`,u=k.active?k.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==l&&(r.fill.style.width=l),ms(r.wrap,r.fill,o),ls(e,t),ps(r.text,u),k.lastError?e.title!==k.lastError&&(e.title=k.lastError):e.title&&e.removeAttribute("title")}function ed(e){if(!(!v.enabled||!document.querySelector("#dl-button")?.dataset.heHooked)){if(e.preventDefault(),e.stopImmediatePropagation(),k?.active){Pa();return}_s()}}function ka(){let e=document.querySelector("#dl-button");if(!(!e||!v.enabled)){if(e.dataset.heHooked!=="1"){e.dataset.heHooked="1";let t=e.getAttribute("href");t&&(e.dataset.heHref=t),e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",ed,!0)}Ma(),vs(bs())}}function ys(){if(!v.adblock.enabled){va(!1,0);return}try{let t=is(document);va(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function td(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&ms(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function xs(){let e=document.documentElement;try{Do(),document.getElementById(ya)?.remove()}catch{}document.getElementById(it)?.remove(),V?.remove(),V=null,Ce=null,document.getElementById("hitomi-enhancer-worker")?.remove();try{Lt(!1)}catch{}try{ta(!1)}catch{}try{Go()}catch{}try{Io(document)}catch{}try{di(document)}catch{}try{td()}catch{}let t=document.querySelector("#dl-button");t&&(t.dataset.heHref&&(t.setAttribute("href",t.dataset.heHref),delete t.dataset.heHref),delete t.dataset.heHooked,t.style.cursor="",t.style.userSelect=""),document.querySelectorAll(".gallery-content > div").forEach(n=>{n.style.display&&(n.style.display="")}),Sa(),e.classList.remove("he-reading","he-compact-nav","he-fluid","he-nav-merged"),document.body.classList.remove("he-sidebar-on","he-sticky"),Mt=[],Ta=[],Z=!1,["heOff","heDup","heLayoutWarn","hePicking","heTr","heTrLog","heMt","heReaderHooked","heReaderPending","heSeamlessAdded","heSeamlessImg","heError"].forEach(n=>delete e.dataset[n]),e.dataset.heOff="1"}var St=!0;function Rt(){try{if(!v.enabled){St&&(St=!1,xs());return}St||(St=!0,delete document.documentElement.dataset.heOff,cn(),xa(),Cr(),fs(),La(),Pt(),ot(),ka(),me()),cn(),xa(),Pt()&&ot(),ys();let e=Lr(document,v);Ea=e.stats,ds=e.allHidden,ln(document,v.highlight),Wo(document,v.enhance),Mt=Ro(document).map(t=>({...t,label:bn(t.slug,t.kind,v.translate)})),ta(v.enhance.seamless,v.enhance.seamlessPages),Lt(v.enhance.readerOverlay),Wr(document,v.translate).then(()=>{Mt=Mt.map(t=>({...t,label:bn(t.slug,t.kind,v.translate)})),(pe()?v.ui.sidebarOpen:Z)&&te()}),No(),(pe()?v.ui.sidebarOpen:Z)&&te(),rd()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function nd(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function rd(){if(!v.filter.enabled||!v.filter.autoNext||!ds||!nd())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function _s(){if(N||(N=await jn(2e3)),!N)return;let t=(v.download.format==="avif"&&N.filesAvif.some(n=>n.url)?N.filesAvif:N.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:N.title,files:t,concurrency:v.download.concurrency,archive:v.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>{if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(_a()&&!N&&(N=await jn(2e3)),n({gallery:N,stats:Ea,isDetail:_a()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),a=ad(r);return a&&window.open(a,"_blank","noopener"),n({ok:!!a,url:a}),!1}return!1});function ad(e){let t=o=>{let l=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(o);if(!l)return null;try{return decodeURIComponent(l[2])}catch{return l[2]}},n=e?t(e):null;if(n)return vn(n,v.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),a=r?t(r.getAttribute("href")??""):null;return a?vn(a,v.translate):null}chrome.storage.onChanged.addListener((e,t)=>{if(t==="local"&&(e.downloadProgress&&(k=e.downloadProgress.newValue??null,Ma(),Aa()),e.settings&&(v=pt(e.settings.newValue),Rt(),me()),e["ui:openPanelAt"])){let n=document.getElementById(it);if(n)Gn(n);else if(v.enabled){ot();let r=document.getElementById(it);r&&Gn(r)}}});async function od(){v=await We(),k=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,at=Ca(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(u=>{Gc=u?.windowId??null}).catch(()=>{});let t=v.enabled;Lt(t&&v.enhance.readerOverlay),t?(cn(),xa(),Cr(),fs(),La(),Pt(),ot(),ka(),Aa(),me(),te()):(St=!1,xs()),Rt();let n=0,r=-1;new MutationObserver(()=>{n||v.enabled&&(n=window.setTimeout(()=>{if(n=0,!v.enabled)return;ot(),ka(),ys();let u=document.querySelector(".gallery-content");if(!u)return;let d=u.children.length;d!==r&&(r=d,Or(),Rt())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,l=pe(),c=window.innerWidth<Ht;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{if(!v.enabled)return;let u=pe(),d=window.innerWidth<Ht;u!==l&&(l=u,Z=!1),(d!==c||u!==c)&&(c=d,Pt(),ot()),Pt(),me(),te()},200)}),document.addEventListener("click",u=>{if(pe()||!Z)return;let d=u.composedPath();if(V&&d.includes(V))return;let f=document.getElementById(it);f&&d.includes(f)||fe&&d.includes(fe)||(Z=!1,me(),te())},!0)}ts(()=>jn(1500));as();Bo(()=>{try{ln(document,v.highlight),Wr(document,v.translate).then(()=>{(pe()?v.ui.sidebarOpen:Z)&&te()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});od();})();
