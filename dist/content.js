"use strict";(()=>{var tn,P,ho,cl,ke,so,go,fo,gr,Jt,vt,po,mr,fr,pr,dl,Zt={},Qt=[],ul=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,nn=Array.isArray;function ce(e,t){for(var n in t)e[n]=t[n];return e}function br(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function hl(e,t,n){var r,a,o,l={};for(o in t)o=="key"?r=t[o]:o=="ref"?a=t[o]:l[o]=t[o];if(arguments.length>2&&(l.children=arguments.length>3?tn.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)l[o]===void 0&&(l[o]=e.defaultProps[o]);return Vt(e,l,r,a,null)}function Vt(e,t,n,r,a){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++ho,__i:-1,__u:0};return a==null&&P.vnode!=null&&P.vnode(o),o}function K(e){return e.children}function Xt(e,t){this.props=e,this.context=t}function Ie(e,t){if(t==null)return e.__?Ie(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Ie(e):null}function gl(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],a=[],o=ce({},t);o.__v=t.__v+1,P.vnode&&P.vnode(o),vr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??Ie(t),!!(32&t.__u),a),o.__v=t.__v,o.__.__k[o.__i]=o,xo(r,o,a),t.__e=t.__=null,o.__e!=n&&mo(o)}}function mo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),mo(e)}function lo(e){(!e.__d&&(e.__d=!0)&&ke.push(e)&&!en.__r++||so!=P.debounceRendering)&&((so=P.debounceRendering)||go)(en)}function en(){try{for(var e,t=1;ke.length;)ke.length>t&&ke.sort(fo),e=ke.shift(),t=ke.length,gl(e)}finally{ke.length=en.__r=0}}function bo(e,t,n,r,a,o,l,c,d,u,f){var y,g,m,E,M,R,I=r&&r.__k||Qt,C=t.length;for(d=fl(n,t,I,d,C),y=0;y<C;y++)(m=n.__k[y])!=null&&(g=m.__i!=-1&&I[m.__i]||Zt,m.__i=y,R=vr(e,m,g,a,o,l,c,d,u,f),E=m.__e,m.ref&&g.ref!=m.ref&&(g.ref&&yr(g.ref,null,m),f.push(m.ref,m.__c||E,m)),M==null&&E!=null&&(M=E),4&m.__u?(d=vo(m,d,e),g.__e&&(g.__e=null)):typeof m.type=="function"&&R!==void 0?d=R:E&&(d=E.nextSibling),m.__u&=-7);return n.__e=M,d}function fl(e,t,n,r,a){var o,l,c,d,u,f=n.length,y=f,g=0;for(e.__k=new Array(a),o=0;o<a;o++)(l=t[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[o]=Vt(null,l,null,null,null):nn(l)?l=e.__k[o]=Vt(K,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[o]=Vt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[o]=l,d=o+g,l.__=e,l.__b=e.__b+1,c=null,(u=l.__i=pl(l,n,d,y))!=-1&&(y--,(c=n[u])&&(c.__u|=2)),c==null||c.__v==null?(u==-1&&(a>f?g--:a<f&&g++),typeof l.type!="function"&&(l.__u|=4)):u!=d&&(u==d-1?g--:u==d+1?g++:(u>d?g--:g++,l.__u|=4))):e.__k[o]=null;if(y)for(o=0;o<f;o++)(c=n[o])!=null&&!(2&c.__u)&&(c.__e==r&&(r=Ie(c)),_o(c,c));return r}function vo(e,t,n){var r,a;if(typeof e.type=="function"){for(r=e.__k,a=0;r&&a<r.length;a++)r[a]&&(r[a].__=e,t=vo(r[a],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Ie(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function pl(e,t,n,r){var a,o,l,c=e.key,d=e.type,u=t[n],f=u!=null&&(2&u.__u)==0;if(u===null&&c==null||f&&c==u.key&&d==u.type)return n;if(r>(f?1:0)){for(a=n-1,o=n+1;a>=0||o<t.length;)if((u=t[l=a>=0?a--:o++])!=null&&!(2&u.__u)&&c==u.key&&d==u.type)return l}return-1}function co(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||ul.test(t)?n:n+"px"}function Yt(e,t,n,r,a){var o,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||co(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||co(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(po,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[vt]=r[vt]:(n[vt]=mr,e.addEventListener(t,o?pr:fr,o)):e.removeEventListener(t,o?pr:fr,o);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function uo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Jt]==null)t[Jt]=mr++;else if(t[Jt]<n[vt])return;return n(P.event?P.event(t):t)}}}function vr(e,t,n,r,a,o,l,c,d,u){var f,y,g,m,E,M,R,I,C,W,ye,ee,xe,ft,Ae,we,J=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),o=[c=t.__e=n.__e]),(f=P.__b)&&f(t);e:if(typeof J=="function"){y=l.length;try{if(C=t.props,W=J.prototype&&J.prototype.render,ye=(f=J.contextType)&&r[f.__c],ee=f?ye?ye.props.value:f.__:r,n.__c?I=(g=t.__c=n.__c).__=g.__E:(W?t.__c=g=new J(C,ee):(t.__c=g=new Xt(C,ee),g.constructor=J,g.render=bl),ye&&ye.sub(g),g.state||(g.state={}),g.__n=r,m=g.__d=!0,g.__h=[],g._sb=[]),W&&g.__s==null&&(g.__s=g.state),W&&J.getDerivedStateFromProps!=null&&(g.__s==g.state&&(g.__s=ce({},g.__s)),ce(g.__s,J.getDerivedStateFromProps(C,g.__s))),E=g.props,M=g.state,g.__v=t,m)W&&J.getDerivedStateFromProps==null&&g.componentWillMount!=null&&g.componentWillMount(),W&&g.componentDidMount!=null&&g.__h.push(g.componentDidMount);else{if(W&&J.getDerivedStateFromProps==null&&C!==E&&g.componentWillReceiveProps!=null&&g.componentWillReceiveProps(C,ee),t.__v==n.__v||!g.__e&&g.shouldComponentUpdate!=null&&g.shouldComponentUpdate(C,g.__s,ee)===!1){t.__v!=n.__v&&(g.props=C,g.state=g.__s,g.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(re){re&&(re.__=t)}),Qt.push.apply(g.__h,g._sb),g._sb=[],g.__h.length&&l.push(g),c=Ie(n);break e}g.componentWillUpdate!=null&&g.componentWillUpdate(C,g.__s,ee),W&&g.componentDidUpdate!=null&&g.__h.push(function(){g.componentDidUpdate(E,M,R)})}if(g.context=ee,g.props=C,g.__P=e,g.__e=!1,xe=P.__r,ft=0,W)g.state=g.__s,g.__d=!1,xe&&xe(t),f=g.render(g.props,g.state,g.context),Qt.push.apply(g.__h,g._sb),g._sb=[];else do g.__d=!1,xe&&xe(t),f=g.render(g.props,g.state,g.context),g.state=g.__s;while(g.__d&&++ft<25);g.state=g.__s,g.getChildContext!=null&&(r=ce(ce({},r),g.getChildContext())),W&&!m&&g.getSnapshotBeforeUpdate!=null&&(R=g.getSnapshotBeforeUpdate(E,M)),Ae=f!=null&&f.type===K&&f.key==null?wo(f.props.children):f,c=bo(e,nn(Ae)?Ae:[Ae],t,n,r,a,o,l,c,d,u),g.base=t.__e,t.__u&=-161,g.__h.length&&l.push(g),I&&(g.__E=g.__=null)}catch(re){if(l.length=y,t.__v=null,d||o!=null){if(re.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),t.__e=c}else if(o!=null)for(we=o.length;we--;)br(o[we])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),re.then||yo(t),P.__e(re,t,n)}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=ml(n.__e,t,n,r,a,o,l,d,u);return(f=P.diffed)&&f(t),128&t.__u?void 0:c}function yo(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(yo))}function xo(e,t,n){for(var r=0;r<n.length;r++)yr(n[r],n[++r],n[++r]);P.__c&&P.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){P.__e(o,a.__v)}})}function wo(e){return typeof e!="object"||e==null||e.__b>0?e:nn(e)?e.map(wo):e.constructor!==void 0?null:ce({},e)}function ml(e,t,n,r,a,o,l,c,d){var u,f,y,g,m,E,M,R=n.props||Zt,I=t.props,C=t.type;if(C=="svg"?a="http://www.w3.org/2000/svg":C=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!C&&(C?m.localName==C:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(C==null)return document.createTextNode(I);e=document.createElementNS(a,C,I.is&&I),c&&(P.__m&&P.__m(t,o),c=!1),o=null}if(C==null)R===I||c&&e.data==I||(e.data=I);else{if(o=C=="textarea"&&I.defaultValue!=null?null:o&&tn.call(e.childNodes),!c&&o!=null)for(R={},u=0;u<e.attributes.length;u++)R[(m=e.attributes[u]).name]=m.value;for(u in R)m=R[u],u=="dangerouslySetInnerHTML"?y=m:u=="children"||u in I||u=="value"&&"defaultValue"in I||u=="checked"&&"defaultChecked"in I||Yt(e,u,null,m,a);for(u in I)m=I[u],u=="children"?g=m:u=="dangerouslySetInnerHTML"?f=m:u=="value"?E=m:u=="checked"?M=m:c&&typeof m!="function"||R[u]===m||Yt(e,u,m,R[u],a);if(f)c||y&&(f.__html==y.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(y&&(e.innerHTML=""),bo(t.type=="template"?e.content:e,nn(g)?g:[g],t,n,r,C=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,l,o?o[0]:n.__k&&Ie(n,0),c,d),o!=null)for(u=o.length;u--;)br(o[u]);c&&C!="textarea"||(u="value",C=="progress"&&E==null?e.removeAttribute("value"):E!=null&&(E!==e[u]||C=="progress"&&!E||C=="option"&&E!=R[u])&&Yt(e,u,E,R[u],a),u="checked",M!=null&&M!=e[u]&&Yt(e,u,M,R[u],a))}return e}function yr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(a){P.__e(a,n)}}function _o(e,t,n){var r,a;if(P.unmount&&P.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||yr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){P.__e(o,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(a=0;a<r.length;a++)r[a]&&_o(r[a],t,n||typeof e.type!="function");n||br(e.__e),e.__c=e.__=e.__e=void 0}function bl(e,t,n){return this.constructor(e,n)}function xr(e,t,n){var r,a,o,l;t==document&&(t=document.documentElement),P.__&&P.__(e,t),a=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],l=[],vr(t,e=(!r&&n||t).__k=hl(K,null,[e]),a||Zt,Zt,t.namespaceURI,!r&&n?[n]:a?null:t.firstChild?tn.call(t.childNodes):null,o,!r&&n?n:a?a.__e:t.firstChild,r,l),xo(o,e,l),e.props.children=null}tn=Qt.slice,P={__e:function(e,t,n,r){for(var a,o,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,r||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},ho=0,cl=function(e){return e!=null&&e.constructor===void 0},Xt.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ce({},this.state),typeof e=="function"&&(e=e(ce({},n),this.props)),e&&ce(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),lo(this))},Xt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),lo(this))},Xt.prototype.render=K,ke=[],go=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,fo=function(e,t){return e.__v.__b-t.__v.__b},en.__r=0,gr=Math.random().toString(8),Jt="__d"+gr,vt="__a"+gr,po=/(PointerCapture)$|Capture$/i,mr=0,fr=uo(!1),pr=uo(!0),dl=0;var yt,D,wr,ko,an=0,Ao=[],q=P,Eo=q.__b,To=q.__r,So=q.diffed,Lo=q.__c,Co=q.unmount,Mo=q.__;function kr(e,t){q.__h&&q.__h(D,e,an||t),an=0;var n=D.__H||(D.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function $(e){return an=1,vl(Ro,e)}function vl(e,t,n){var r=kr(yt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Ro(void 0,t),function(c){var d=r.__N?r.__N[0]:r.__[0],u=r.t(d,c);d!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}))}],r.__c=D,!D.__f)){var a=function(c,d,u){if(!r.__c.__H)return!0;var f=!1,y=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){f=!0;var E=m.__[0];m.__=m.__N,m.__N=void 0,E!==m.__[0]&&(y=!0)}}),o){var g=o.call(this,c,d,u);return f?g||y:g}return!f||y};D.__f=!0;var o=D.shouldComponentUpdate,l=D.componentWillUpdate;D.componentWillUpdate=function(c,d,u){if(this.__e){var f=o;o=void 0,a(c,d,u),o=f}l&&l.call(this,c,d,u)},D.shouldComponentUpdate=a}return r.__N||r.__}function xt(e,t){var n=kr(yt++,3);!q.__s&&Ho(n.__H,t)&&(n.__=e,n.u=t,D.__H.__h.push(n))}function wt(e){return an=5,yl(function(){return{current:e}},[])}function yl(e,t){var n=kr(yt++,7);return Ho(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function xl(){for(var e;e=Ao.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(rn),t.__h.some(_r),t.__h=[]}catch(n){t.__h=[],q.__e(n,e.__v)}}}q.__b=function(e){D=null,Eo&&Eo(e)},q.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Mo&&Mo(e,t)},q.__r=function(e){To&&To(e),yt=0;var t=(D=e.__c).__H;t&&(wr===D?(t.__h=[],D.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(rn),t.__h.some(_r),t.__h=[],yt=0)),wr=D},q.diffed=function(e){So&&So(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Ao.push(t)!==1&&ko===q.requestAnimationFrame||((ko=q.requestAnimationFrame)||wl)(xl)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),wr=D=null},q.__c=function(e,t){t.some(function(n){try{n.__h.some(rn),n.__h=n.__h.filter(function(r){return!r.__||_r(r)})}catch(r){t.some(function(a){a.__h&&(a.__h=[])}),t=[],q.__e(r,n.__v)}}),Lo&&Lo(e,t)},q.unmount=function(e){Co&&Co(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{rn(r)}catch(a){t=a}}),n.__H=void 0,t&&q.__e(t,n.__v))};var Po=typeof requestAnimationFrame=="function";function wl(e){var t,n=function(){clearTimeout(r),Po&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Po&&(t=requestAnimationFrame(n))}function rn(e){var t=D,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),D=t}function _r(e){var t=D;e.__c=e.__(),D=t}function Ho(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Ro(e,t){return typeof t=="function"?t(e):t}var de="hitomi-enhancer",_t=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],$o=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],Er=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],U={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,pagesByType:{},blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0,image:!1,imageMaxEdge:1568,imagePrefetch:6},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...Er],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0,navMerge:!0,showHints:!0},toolbar:{quick:["adblock","translateUi","translateTags","seamless","readerOverlay"]},bridge:{enabled:!0,inject:"detail",autoJump:!1,language:"chinese"}};var Tr="dl:job:",on="dl:history",Ee="ehtag:dict",Sr="adblock:subs",sn="tagAuto";function G(e,t,n){return Math.min(Math.max(e,t),n)}function Io(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,a]of Object.entries(t)){let o=e[r];Array.isArray(o)?n[r]=Array.isArray(a)?a:o:o&&typeof o=="object"?n[r]=Io(o,a):a!==void 0&&(n[r]=a)}return n}function _l(e){let t=e.filter??{};return{...structuredClone(U),filter:{...U.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...U.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...U.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:G(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function kt(e){if(!e||typeof e!="object")return structuredClone(U);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return _l(t);let n=Io(structuredClone(U),t);n.enabled=n.enabled!==!1,n.download.concurrency=G(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=G(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=G(Number(n.download.historyLimit)||0,0,100),n.reader.preload=G(Number(n.reader.preload)||10,1,50),n.translate.imageMaxEdge=G(Number(n.translate.imageMaxEdge)||1568,512,4096),n.translate.image=n.translate.image===!0,n.translate.imagePrefetch=G(Number(n.translate.imagePrefetch)||6,0,20),["auto","index","google","bing"].includes(n.translate.provider)||(n.translate.provider="auto"),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=G(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let a=n.highlight[r];n.highlight[r]=(Array.isArray(a)?a:[]).filter(o=>typeof o=="string"&&o.trim().length>0).map(o=>o.trim())}n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0);{let r=n.filter.pagesByType??{},a={};for(let o of _t){let l=r[o.key];if(!l||typeof l!="object")continue;let c=Math.min(9999,Math.max(0,Number(l.min)||0)),d=Math.min(9999,Math.max(0,Number(l.max)||0));(c>0||d>0)&&(a[o.key]={min:c,max:d})}n.filter.pagesByType=a}return n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...Er]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n.ui.navMerge=n.ui.navMerge!==!1,n.ui.showHints=n.ui.showHints!==!1,n.bridge.inject!=="detailList"&&(n.bridge.inject="detail"),n.bridge.autoJump=n.bridge.autoJump===!0,n.bridge.language!=="all"&&(n.bridge.language="chinese"),n.bridge.enabled=n.bridge.enabled!==!1,n.toolbar.quick=[...new Set((Array.isArray(n.toolbar.quick)?n.toolbar.quick:[]).filter(r=>typeof r=="string"&&r.trim().length>0))].slice(0,20),n.toolbar.quick.length===0&&(n.toolbar.quick=[...U.toolbar.quick]),n}var Lr="readerScrollMigrated",Cr="readerFitMigrated",Mr="highlightBlockedMigrated";async function Xe(){try{let e=await chrome.storage.local.get(["settings",Lr,Cr,Mr]),t=kt(e.settings),n=!1;if(e[Lr]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Cr]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[Mr]){let r=t.filter.blacklist??[],a=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:a}},n=!0}return n&&await chrome.storage.local.set({settings:t,[Lr]:!0,[Cr]:!0,[Mr]:!0}),t}catch{return structuredClone(U)}}async function De(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Pr="title:";function oe(e){return typeof e=="string"&&e.startsWith(Pr)}function ln(e){return oe(e)?e.slice(Pr.length):e}function Ar(e){let t=(e??"").replace(/\s+/g," ").trim();return t?Pr+t:""}var kl=0,Gd=Array.isArray;function i(e,t,n,r,a,o){t||(t={});var l,c,d=t;if("ref"in d)for(c in d={},t)c=="ref"?l=t[c]:d[c]=t[c];var u={type:e,props:d,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--kl,__i:-1,__u:0,__source:a,__self:o};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)d[c]===void 0&&(d[c]=l[c]);return P.vnode&&P.vnode(u),u}var El=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Tl={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},Hr=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],ue=null;function O({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function Sl(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Do(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function he(e){let[t,n]=$(String(e.value)),r=wt(!1),a=wt(!1),o=wt(!1);xt(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let d=c.trim(),u=d===""?NaN:Number(d);if(!Number.isFinite(u)){n(String(e.value));return}let f=Sl(u,e.min,e.max);n(String(f)),f!==e.value&&e.onChange(f)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let d=c.target;if(c.isComposing)return;let u=Do(d.value);/^-?\d*$/.test(u)?(u!==d.value&&(d.value=u),a.current=!0,n(u)):d.value=t},onCompositionEnd:c=>{let d=c.target,u=Do(d.value).replace(/\D/g,"");d.value=u,a.current=!0,n(u)},onBlur:c=>{r.current=!1;let d=c.target,u=a.current;if(a.current=!1,o.current){o.current=!1,n(String(e.value));return}if(!u){n(String(e.value));return}l(d.value)},onKeyDown:c=>{let d=c.target;c.key==="Enter"?d.blur():c.key==="Escape"&&(o.current=!0,d.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function No(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function qo(e){let[t,n]=$("filter"),[r,a]=$(""),[o,l]=$(!1),c=wt(null),[d,u]=$(""),[f,y]=$(!1),[g,m]=$(""),[E,M]=$("\u8BFB\u53D6\u4E2D\u2026"),[R,I]=$([]),[C,W]=$(null),[ye,ee]=$(""),[xe,ft]=$(!1),[Ae,we]=$(""),[J,re]=$("\u8BFB\u53D6\u4E2D\u2026"),Gs=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",Bs=s=>s&&s.count?`${s.count} \u6761\u57DF\u540D \xB7 ${new Date(s.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";xt(()=>{(async()=>{try{let s=await chrome.storage.local.get(Ee);M(Gs(s[Ee]))}catch{M("\u8BFB\u53D6\u5931\u8D25")}})()},[]),xt(()=>{(async()=>{try{let s=await chrome.storage.local.get(Sr);re(Bs(s[Sr]))}catch{re("\u8BFB\u53D6\u5931\u8D25")}})()},[]),xt(()=>{(async()=>{try{let s=[on];e.gallery&&s.push(`${Tr}${e.gallery.galleryid}`);let h=await chrome.storage.local.get(s),p=h[on];I(Array.isArray(p)?p:[]);let w=e.gallery?h[`${Tr}${e.gallery.galleryid}`]:void 0;W(w??null)}catch{I([]),W(null)}})()},[e.progress,e.gallery]);async function Fs(){if(e.gallery){ee("");try{await chrome.runtime.sendMessage({type:`${de}:retry-failed`,galleryid:e.gallery.galleryid}),ee("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){ee(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function js(){y(!0),m("");try{let s=await chrome.runtime.sendMessage({type:`${de}:dict-update`});s?.ok?(m(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),M(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{y(!1)}}async function Us(){try{await chrome.storage.local.set({[on]:[]}),I([])}catch{}}async function Ws(){ft(!0),we("");try{let s=await chrome.runtime.sendMessage({type:`${de}:subs-update`});s?.ok?(we(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u62E6\u622A\u57DF\u540D`),re(`${s.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):we(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){we(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{ft(!1)}}function Ks(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},h=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),p=URL.createObjectURL(h),w=document.createElement("a");w.href=p,w.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,w.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),u("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Ys(s){let h=s.target,p=h.files?.[0];if(h.value="",!!p)try{let w=JSON.parse(await p.text()),A=kt(w.settings??w);e.onReplace(A),u("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{u("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let b=e.settings,{stats:Gt,gallery:Bt,progress:z}=e,Fa=z&&z.total>0?Math.round(z.done/z.total*100):0,Ke=(s,h)=>e.onPatch(p=>({...p,filter:{...p.filter,[s]:h}})),ja=(s,h)=>{e.onPatch(p=>{let w={...p.filter.pagesByType??{}};return h.min<=0&&h.max<=0?delete w[s]:w[s]=h,{...p,filter:{...p.filter,pagesByType:w}}})},He=(s,h)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[s]:h}})),_e=(s,h)=>e.onPatch(p=>({...p,reader:{...p.reader,[s]:h}})),Ua=(s,h)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[s]:h}})),er=(s,h)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[s]:h}})),Wa=(s,h)=>s.includes(h)?s.filter(p=>p!==h):[...s,h],Js=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(h=>({ok:!1,error:String(h)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[Re,Ft]=$(null),[Ka,tr]=$(""),[jt,Vs]=$(!1),[Xs,nr]=$(!1),[rr,Ut]=$(null),[Ya,ar]=$(null),[Ja,$e]=$(null),Wt=e.pageTags,Va=s=>oe(s)?ln(s):e.labelTag(s),pt=s=>oe(s)?"":e.tagPath(s),Xa=s=>{let h=new Map;for(let p of s){let w=oe(p)?"title":e.kindOf(p)||"tag",A=h.get(w);A?A.push(p):h.set(w,[p])}return[...h.entries()].sort((p,w)=>Ye(p[0])-Ye(w[0])||w[1].length-p[1].length).map(([p,w])=>({kind:p,slugs:w}))},[or,Za]=$({}),Zs=new Set([...b.highlight.favorite,...b.highlight.disliked,...b.highlight.blocked]),mt=Wt.filter(s=>!Zs.has(s.slug)),Qa=["tag","title","artist","series","character","type","language","group","circle"],ir={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},Ye=s=>{let h=Qa.indexOf(s);return h<0?Qa.length:h},sr=[...mt].sort((s,h)=>Ye(s.kind)-Ye(h.kind)||h.count-s.count||s.slug.localeCompare(h.slug)).reduce((s,h)=>{let p=s[s.length-1];return p&&p.kind===h.kind?p.tags.push(h):s.push({kind:h.kind,tags:[h]}),s},[]),lr=sr.filter(s=>s.kind==="tag"),Qs=sr.length>lr.length,eo=s=>!ue&&!!s.dataTransfer&&[...s.dataTransfer.types].some(h=>h==="text/uri-list"||h==="application/x-he-title"||h==="text/plain"),el=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,to=s=>{let h=s.dataTransfer;if(!h)return null;let p=h.getData("application/x-he-title");if(p)return p.trim()||null;for(let V of["text/plain","text/uri-list"]){let ae=h.getData(V);if(ae&&oe(ae.trim()))return ae.trim()}let w=h.getData("text/uri-list")||h.getData("text/plain");if(!w)return null;let A=el.exec(w.trim());if(!A)return null;try{return decodeURIComponent(A[1])}catch{return A[1]}},Kt=(s,h,p)=>{e.onPatch(w=>{let A={...w.highlight};for(let V of["favorite","disliked","blocked"]){let ae=A[V].filter(ur=>ur!==h);A[V]=V===s&&p?[...ae,h]:ae}return{...w,highlight:A}})},no=(s,h)=>Kt(s,h,!1),ro=(s,h)=>{let p=h||ue?.slug||null;if(ue=null,$e(null),!!p){if(s==="page"){e.onPatch(w=>{let A={...w.highlight};for(let V of["favorite","disliked","blocked"])A[V]=A[V].filter(ae=>ae!==p);return{...w,highlight:A}});return}Kt(s,p,!0)}},bt=b.highlight.picking,ao=mt.filter(s=>{let h=Ka.trim().toLowerCase();return h?s.slug.toLowerCase().includes(h)||s.label.toLowerCase().includes(h):!0}),tl=[...ao].sort((s,h)=>Ye(s.kind)-Ye(h.kind)||s.slug.localeCompare(h.slug)).reduce((s,h)=>{let p=s[s.length-1];return p&&p.kind===h.kind?p.tags.push(h):s.push({kind:h.kind,tags:[h]}),s},[]),[nl,rl]=$({}),al=Re?Hr.find(s=>s.key===Re).title:"",oo=s=>er("picking",bt===s?"off":s),ol=s=>{b.highlight[s].length!==0&&(er(s,[]),ar(null))},cr=r.trim().toLowerCase(),dr=$o.filter(s=>!cr||s.label.toLowerCase().includes(cr)||s.key.includes(cr)),il=o||r?dr:dr.slice(0,8);return i("div",{class:`${e.mode==="embedded"?"panel embedded":"panel drawer"}${b.ui.showHints?"":" no-hints"}`,style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:b.enabled?"master on":"master off",onClick:()=>e.onPatch(s=>({...s,enabled:!s.enabled})),title:"\u5DE5\u5177\u680F\u9762\u677F\uFF08\u70B9\u6269\u5C55\u56FE\u6807\uFF09\u91CC\u4E5F\u6709\u540C\u4E00\u4E2A\u603B\u5F00\u5173",children:b.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:El.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),e.siteNav.length>0?i("div",{class:"sitenav",children:[i("div",{class:"sec",children:["\u7AD9\u5185\u5BFC\u822A",i("em",{children:"\u9876\u680F\u5DF2\u6536\u8FDB\u8FD9\u91CC"})]}),i("div",{class:"sitenav-links",children:e.siteNav.map(s=>s.href?i("a",{class:"sitenav-link",href:s.href,title:s.href,children:s.label},s.label):i("span",{class:"sitenav-link static",title:"\u7AD9\u70B9\u7528\u4E0B\u62C9\u83DC\u5355\u5C55\u793A\uFF0C\u8BF7\u5728\u5BBD\u5C4F\u4E0B\u4F7F\u7528",children:s.label},s.label))})]}):null,t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(O,{checked:b.filter.enabled,onChange:s=>Ke("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Gt.visible," / ",Gt.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(No,{options:_t.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:b.filter.types,counts:Gt.types,onToggle:s=>Ke("types",Wa(b.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>a(s.target.value)}),i(No,{options:il.map(s=>({key:s.key,label:s.label,title:s.key})),selected:b.filter.languages,counts:Gt.languages,onToggle:s=>Ke("languages",Wa(b.filter.languages,s))}),!o&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",dr.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(he,{value:b.filter.minPages,min:0,max:9999,onChange:s=>Ke("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(he,{value:b.filter.maxPages,min:0,max:9999,onChange:s=>Ke("maxPages",s)})]}),i("div",{class:"sec",children:["\u6309\u7C7B\u578B\u8986\u76D6",i("em",{children:"\u7559\u7A7A\u6CBF\u7528\u4E0A\u9762"})]}),_t.map(s=>{let h=b.filter.pagesByType?.[s.key];return i("div",{class:"row pages-by-type",children:[i("span",{class:"lbl",children:s.label}),i(he,{value:h?.min??0,min:0,max:9999,onChange:p=>ja(s.key,{min:p,max:h?.max??0})}),i("span",{class:"dash",children:"\u2014"}),i(he,{value:h?.max??0,min:0,max:9999,onChange:p=>ja(s.key,{min:h?.min??0,max:p})})]},s.key)}),i("div",{class:"hint hint-desc",children:"\u4F8B\uFF1A\u540C\u4EBA\u5FD7 0\u201410\u3001\u753B\u5E08CG 0\u2014100\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(O,{checked:b.filter.autoNext,onChange:s=>Ke("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:Ja==="page"?"tagzone drop":"tagzone",onDragOver:s=>{!ue&&!eo(s)||(s.preventDefault(),$e("page"))},onDragLeave:()=>$e(s=>s==="page"?null:s),onDrop:s=>{s.preventDefault(),ro("page",to(s))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:mt.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),mt.length===0?i("div",{class:"hint",children:Wt.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${Wt.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(K,{children:[(jt?sr:lr).map(s=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:ir[s.kind]??s.kind}),i("div",{class:"chips",children:(jt?s.tags:s.tags.slice(0,40)).map(h=>i("button",{class:"chip page",title:`${h.slug}${h.kind?` \xB7 ${h.kind}`:""}${h.count>1?` \xB7 \u51FA\u73B0 ${h.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{ue={from:"page",slug:h.slug}},onDragEnd:()=>{ue=null,$e(null)},onClick:()=>Ut({slug:h.slug,label:h.label,kind:h.kind}),children:[h.label,h.count>1?i("em",{children:h.count}):null]},`${h.kind}:${h.slug}`))})]},s.kind)),jt||Qs||lr.some(s=>s.tags.length>40)?i("button",{class:"more",onClick:()=>Vs(s=>!s),children:jt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${mt.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),Hr.map(s=>{let h=b.highlight[s.key];return i("div",{class:Ja===s.key?`tagzone drop ${s.cls}`:"tagzone",onDragOver:p=>{!ue&&!eo(p)||(p.preventDefault(),$e(s.key))},onDragLeave:()=>$e(p=>p===s.key?null:p),onDrop:p=>{p.preventDefault(),ro(s.key,to(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[s.title,i("em",{children:h.length})]}),i("span",{class:"row-actions",children:[i("button",{class:bt===s.key?"mini on":"mini",onClick:()=>oo(s.key),title:bt===s.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>Ft(s.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:h.length===0,onClick:()=>ar(Ya===s.key?null:s.key),children:"\u6E05\u7A7A"})]})]}),Ya===s.key?i(K,{children:[i("div",{class:"resetwarn",children:[i("b",{children:["\u786E\u8BA4\u6E05\u7A7A",s.title,"\uFF1F"]}),"\u5171 ",h.length," \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>ol(s.key),children:"\u786E\u8BA4\u6E05\u7A7A"}),i("button",{class:"btn",onClick:()=>ar(null),children:"\u53D6\u6D88"})]})]}):null,h.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(or[s.key]?Xa(h):Xa(h).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[ir[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(w=>i("div",{class:`chip on ${s.cls}`,title:b.highlight.chipOpen?`${w} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${w} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{ue={from:s.key,slug:w}},onDragEnd:()=>{ue=null,$e(null)},onClick:()=>{b.highlight.chipOpen||no(s.key,w)},onContextMenu:A=>{pt(w)&&(A.preventDefault(),A.stopPropagation(),window.open(pt(w),"_blank","noopener"))},onTouchStart:A=>{if(!pt(w))return;let V=A.touches[0];if(!V)return;let ae=V.clientX,ur=V.clientY,Je=A.currentTarget,Ve=()=>{window.clearTimeout(sl),Je.removeEventListener("touchmove",io),Je.removeEventListener("touchend",Ve),Je.removeEventListener("touchcancel",Ve)},io=ll=>{let hr=ll.touches[0];(!hr||Math.abs(hr.clientX-ae)>10||Math.abs(hr.clientY-ur)>10)&&Ve()},sl=window.setTimeout(()=>{Ve(),window.open(pt(w),"_blank","noopener")},500);Je.addEventListener("touchmove",io,{passive:!0}),Je.addEventListener("touchend",Ve),Je.addEventListener("touchcancel",Ve)},children:b.highlight.chipOpen?i(K,{children:[i("a",{class:"chip-main",href:pt(w)||void 0,target:"_blank",rel:"noopener",onClick:A=>A.stopPropagation(),children:Va(w)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:A=>{A.stopPropagation(),no(s.key,w)},children:"\xD7"})]}):i(K,{children:[Va(w),i("em",{children:"\xD7"})]})},w))})]},p.kind)),!or[s.key]&&h.some(p=>!oe(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Za(p=>({...p,[s.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",h.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,or[s.key]&&h.some(p=>!oe(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Za(p=>({...p,[s.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint hint-desc",children:[s.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},s.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(O,{checked:b.highlight.chipOpen,onChange:s=>er("chipOpen",s)})]}),i("div",{class:"hint hint-desc",children:[b.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(O,{checked:b.enhance.expandTags,onChange:s=>He("expandTags",s)})]}),i("div",{class:"hint hint-desc",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(O,{checked:b.enhance.showPages,onChange:s=>He("showPages",s)})]}),i("div",{class:"hint hint-desc",children:"\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u8BF7\u6C42\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00"}),i(O,{checked:b.enhance.openGalleryInNewTab,onChange:s=>He("openGalleryInNewTab",s)})]}),i("div",{class:"hint hint-desc",children:"\u5C01\u9762\u4E0E\u6807\u9898\u90FD\u7B97\uFF0C\u65B0\u5F00\u6807\u7B7E\u9875\u6253\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(O,{checked:b.enhance.pageJump,onChange:s=>He("pageJump",s)})]}),i("div",{class:"hint hint-desc",children:"\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(O,{checked:b.enhance.seamless,onChange:s=>He("seamless",s)})]}),i("div",{class:"hint hint-desc",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(he,{value:b.enhance.seamlessPages,min:1,max:50,onChange:s=>He("seamlessPages",s)})]}),i("div",{class:"hint hint-desc",children:"\u6EDA\u5230\u5E95\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C N \u9875\uFF08\u542B\u5F53\u524D\u9875\uFF09\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(O,{checked:b.enhance.readerOverlay,onChange:s=>He("readerOverlay",s)})]}),i("div",{class:"hint hint-desc",children:"\u7528\u6269\u5C55\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u9605\u8BFB\u9875\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(O,{checked:b.adblock.enabled,onChange:s=>Ua("enabled",s)})]}),i("div",{class:"hint hint-desc",children:"\u62E6\u6389\u7B2C\u4E09\u65B9\u811A\u672C\u4E0E\u5E7F\u544A\u4F4D\uFF0C\u7AD9\u5185\u8D44\u6E90\u4E0D\u53D7\u5F71\u54CD\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(O,{checked:b.adblock.useSubscriptions,onChange:s=>Ua("useSubscriptions",s)})]}),i("div",{class:"hint hint-desc",children:"\u590D\u7528 EasyList / AdGuard \u7B49\u8BA2\u9605\u7684\u57DF\u540D\u89C4\u5219\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:J})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:xe,onClick:Ws,children:xe?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),Ae?i("div",{class:"hint",children:Ae}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:b.reader.mode==="paged"?"on":"",onClick:()=>_e("mode","paged"),children:"\u5206\u9875"}),i("button",{class:b.reader.mode==="scroll"?"on":"",onClick:()=>_e("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:b.reader.fit==="page"?"on":"",onClick:()=>_e("fit","page"),children:"\u6574\u9875"}),i("button",{class:b.reader.fit==="width"?"on":"",onClick:()=>_e("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:b.reader.fit==="height"?"on":"",onClick:()=>_e("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:b.reader.fit==="original"?"on":"",onClick:()=>_e("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint hint-desc",children:"\u6574\u9875 = \u4E00\u5C4F\u4E00\u9875\uFF1B\u5BBD\u5EA6 = \u6309\u680F\u5BBD\u94FA\u6EE1\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(he,{value:b.reader.preload,min:1,max:50,onChange:s=>_e("preload",s),suffix:"\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u524D\u540E\u5404\u9884\u52A0\u8F7D N \u9875\uFF0C\u8D8A\u5927\u8D8A\u6D41\u7545\u4E5F\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(O,{checked:b.reader.shortcuts,onChange:s=>_e("shortcuts",s)})]}),i("div",{class:"hint hint-desc",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(O,{checked:b.translate.ui,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,ui:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u5185\u7F6E\u5B57\u5178\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(O,{checked:b.translate.tags,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,tags:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u7F13\u5B58\uFF0C\u60AC\u505C\u770B\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(O,{checked:b.translate.titles,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,titles:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u663E\u793A\u5728\u539F\u6807\u9898\u4E0B\u65B9\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:b.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:b.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:b.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:b.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:b.translate.provider==="index"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"index"}})),children:"Index"}),i("button",{class:b.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:b.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8 = Index \u2192 Bing \u2192 Google\uFF1BIndex \u514D Key\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(O,{checked:b.translate.offlineDict,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,offlineDict:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u547D\u4E2D\u8BCD\u5E93\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u672A\u547D\u4E2D\u624D\u8D70\u673A\u7FFB\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:E})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:f,onClick:js,children:f?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),g?i("div",{class:"hint",children:g}):null,i("div",{class:"sec",children:["\u6F2B\u753B\u7FFB\u8BD1",i("em",{children:"vivo"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7FFB\u8BD1\u6F2B\u753B\u5185\u6587\u5B57"}),i(O,{checked:b.translate.image,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,image:s}}))})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4E0A\u4F20\u957F\u8FB9\u4E0A\u9650"}),i("span",{class:"meta",children:[b.translate.imageMaxEdge,"px"]})]}),i("div",{class:"row",children:i("input",{type:"range",min:"512",max:"2048",step:"64",value:b.translate.imageMaxEdge,onInput:s=>e.onPatch(h=>({...h,translate:{...h.translate,imageMaxEdge:Number(s.target.value)}}))})}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u53D6\u9875\u6570"}),i("span",{class:"meta",children:b.translate.imagePrefetch===0?"\u53EA\u7FFB\u5F53\u524D\u9875":`\u524D\u540E\u5404 ${b.translate.imagePrefetch} \u9875`})]}),i("div",{class:"row",children:i("input",{type:"range",min:"0",max:"20",step:"1",value:b.translate.imagePrefetch,onInput:s=>e.onPatch(h=>({...h,translate:{...h.translate,imagePrefetch:Number(s.target.value)}}))})}),i("div",{class:"hint",children:"\u6E90\u8BED\u8A00\u6309\u4F5C\u54C1\u7684\u300C\u8BED\u8A00\u300D\u6807\u7B7E\u81EA\u52A8\u51B3\u5B9A\uFF1A\u4E2D\u6587\u6216\u65E0\u6587\u5B57\u4F5C\u54C1\u76F4\u63A5\u8DF3\u8FC7\uFF08\u4E0D\u4E0A\u4F20\uFF09\uFF0C\u6CA1\u6709\u6807\u6CE8\u8BED\u8A00\u65F6\u4EA4\u7ED9 vivo \u81EA\u52A8\u8BC6\u522B\uFF0C\u6807\u7B7E\u8BED\u8A00 vivo \u4E0D\u652F\u6301\u65F6\u4E5F\u8DF3\u8FC7\u3002\u76EE\u6807\u8BED\u8A00\u6CBF\u7528\u4E0A\u9762\u7684\u300C\u8BD1\u6587\u8BED\u8A00\u300D\u3002"})]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:Bt?`${Bt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:b.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:b.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(O,{checked:b.download.archive==="zip",onChange:s=>e.onPatch(h=>({...h,download:{...h.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint hint-desc",children:["\u6253\u5305\u6210\u5355\u4E2A ",i("code",{children:"\u4F5C\u54C1\u540D.zip"}),"\uFF1B\u5185\u5B58\u5360\u7528\u2248\u4F5C\u54C1\u4F53\u79EF\u3002"]}),i("div",{class:"hint hint-desc",children:["\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(he,{value:b.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,concurrency:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u4ECE 4 \u5F20\u722C\u5761\uFF0C\u9047 503 \u81EA\u52A8\u9000\u907F\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(he,{value:b.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,volumeMB:s}}))})]}),i("div",{class:"hint hint-desc",children:["0 = \u4E0D\u5206\u5377\uFF1B\u6309\u4F53\u79EF\u5207 ",i("code",{children:".part1.zip"}),"\u2026"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:z?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!Bt||Bt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),z&&(z.active||z.done+z.failed>0)?i(K,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${Fa}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[z.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${z.done} \xB7 \u5931\u8D25 ${z.failed} \xB7 \u5171 ${z.total}`,z.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[Fa,"%"]})]}),z.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",z.effectiveConcurrency]}):null,z.lastError?i("div",{class:"hint err",children:z.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(O,{checked:b.download.resume,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,resume:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u91CD\u8DD1\u65F6\u8DF3\u8FC7\u5DF2\u6210\u529F\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u9875\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(C?.failedNames?.length??0)>0&&!z?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Fs,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",C?.failedNames?.length,"\uFF09"]})}):null,ye?i("div",{class:"hint",children:ye}):null,R.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:R.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",Tl[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(he,{value:b.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,historyLimit:s}}))})]}),R.length>0?i("button",{class:"btn",onClick:Us,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Ks,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Ys}),i("div",{class:"hint hint-desc",children:"\u5BFC\u51FA\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void Js(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:["\u754C\u9762",i("em",{children:"\u770B\u677F"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u663E\u793A\u529F\u80FD\u8BF4\u660E"}),i(O,{checked:b.ui.showHints,onChange:s=>e.onPatch(h=>({...h,ui:{...h.ui,showHints:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u5173\u95ED\u540E\u53EA\u7559\u5F00\u5173\uFF1B\u9519\u8BEF\u4E0E\u8FDB\u5EA6\u4ECD\u663E\u793A\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),Xs?i(K,{children:[i("div",{class:"resetwarn",children:[i("b",{children:"\u786E\u8BA4\u6062\u590D\u9ED8\u8BA4\uFF1F"}),"\u8FD9\u4E00\u6B65\u4E0D\u53EF\u64A4\u9500\u3002",i("br",{}),i("b",{children:"\u9AD8\u4EAE / \u559C\u6B22 / \u5C4F\u853D\u7684\u6807\u7B7E\u6E05\u5355\u4F1A\u88AB\u6E05\u7A7A"}),"\uFF0C\u7B5B\u9009\u9879\u3001\u9605\u8BFB\u5668\u504F\u597D\u3001\u754C\u9762\u5F00\u5173\u4E5F\u4E00\u5E76\u56DE\u5230\u51FA\u5382\u503C\u3002 \u7FFB\u8BD1\u7F13\u5B58\u3001\u4E0B\u8F7D\u8BB0\u5F55\u3001\u4E91\u540C\u6B65\u51ED\u636E\u4E0D\u53D7\u5F71\u54CD\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>{nr(!1),e.onReplace(structuredClone(U))},children:"\u786E\u8BA4\u6062\u590D"}),i("button",{class:"btn",onClick:()=>nr(!1),children:"\u53D6\u6D88"})]})]}):i("button",{class:"btn danger",onClick:()=>nr(!0),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint hint-desc",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7FFB\u8BD1\u7F13\u5B58\u3002"}),d?i("div",{class:"hint",children:d}):null]}):null,rr?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&Ut(null)},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u628A\u300C",rr.label,"\u300D\u653E\u5230"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>Ut(null),children:"\xD7"})]}),i("div",{class:"pickcats",children:Hr.map(s=>i("button",{class:`btn ${s.cls}`,onClick:()=>{Kt(s.key,rr.slug,!0),Ut(null)},children:[s.title,i("em",{children:s.note})]},s.key))}),i("div",{class:"hint hint-desc",children:"\u540C\u4E00\u4E2A\u6807\u7B7E\u53EA\u5B58\u4E00\u680F\uFF1B\u60F3\u6362\u680F\u5C31\u518D\u9009\u4E00\u6B21\u3002"})]})}):null,Re?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&(Ft(null),tr(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",al,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{Ft(null),tr("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:Ka,onInput:s=>tr(s.target.value)}),Wt.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):ao.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"addchips",children:tl.map(s=>{let p=!!nl[s.kind]?s.tags:s.tags.slice(0,24);return i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:[ir[s.kind]??s.kind,i("em",{children:s.tags.length})]}),i("div",{class:"chips",children:[p.map(w=>i("button",{class:"chip",title:w.slug,onClick:()=>Kt(Re,w.slug,!0),children:w.label},`${w.kind}:${w.slug}`)),s.tags.length>p.length?i("button",{class:"more",onClick:()=>rl(w=>({...w,[s.kind]:!0})),children:["\u5C55\u5F00\u5176\u4F59 ",s.tags.length-p.length," \u4E2A"]}):null]})]},s.kind)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:bt===Re?"btn":"mini",onClick:()=>{oo(Re),Ft(null)},children:bt===Re?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint hint-desc",children:"\u70B9\u4E00\u4E0B\u52A0\u5165\u3001\u518D\u70B9\u79FB\u9664\uFF1B\u540C\u4E00\u6807\u7B7E\u53EA\u5B58\u4E00\u680F\u3002"})]})}):null]})}var Oo=`:host {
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
`;var Bo=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Cl=["dj","manga","acg","cg","imageset","anime"],zo="he-filtered",hn=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function gn(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Ml(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=hn.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=gn(r[2]);t.add(o),t.add(`${a}:${o}`),a==="tag"&&o.includes(":")&&t.add(o.slice(o.indexOf(":")+1))}),[...t]}function Pl(e){let t=Cl.find(o=>e.classList.contains(o))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",a=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Ml(e),pages:a}}function Fo(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function cn(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(a=>a===r||a.endsWith(":"+r))))}function Al(e,t){return t.length===0?!1:Hl(e.slugs,t)||t.some(n=>cn(n,e.slugs))}function Hl(e,t){return e.some(n=>Fo(n,t))}function Rl(e,t){let n=t?e.pagesByType?.[t]:void 0;return n&&(n.min>0||n.max>0)?n:{min:e.minPages,max:e.maxPages}}function $l(e,t){if(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language))return!1;if(e.pages>0){let{min:n,max:r}=Rl(t,e.type);if(n>0&&e.pages<n||r>0&&e.pages>r)return!1}return!(t.blacklist.length>0&&e.slugs.some(n=>Fo(n,t.blacklist)))}function qr(e,t){let n=[...e.querySelectorAll(Bo)],r=t.filter,a=t.highlight?.blocked??[];Dr=t;let o={total:n.length,visible:0,types:{},languages:{}},l=0;return n.forEach(c=>{let d=Pl(c);d.type&&(o.types[d.type]=(o.types[d.type]??0)+1),d.language&&(o.languages[d.language]=(o.languages[d.language]??0)+1);let u=!Al(d,a)&&!Fl(c,a)&&(!r.enabled||$l(d,r));u?c.classList.remove(zo):c.classList.add(zo);let f=u?"":"none";c.style.display!==f&&(c.style.display=f),u?o.visible++:l++}),{stats:o,hidden:l,allHidden:n.length>0&&o.visible===0}}var Il=250,Dr=null,Rr=0,jo=null;function Uo(e){jo=e}function Wo(){let e=Dr?.filter;if(!e)return;let t=Object.values(e.pagesByType??{}).some(n=>n&&(n.min>0||n.max>0));e.minPages<=0&&e.maxPages<=0&&!t||Rr||(Rr=window.setTimeout(()=>{Rr=0;let n=Dr;if(!n)return;let r=qr(document,n);try{jo?.(r),document.documentElement.dataset.heRefilter=String(Date.now())}catch{}},Il))}var Ko=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",Or=".gallery-content > div > h1.lillie > a, #gallery-brand > a",un=null,Go=!1,$r=!1;function Dl(e){let t=hn.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=gn(t[2]);return{slug:r,kind:n,name:r}}function Nl(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function ql(e){let t=un?.picking??"off";if(t==="off"||$r)return;let n=e.target,r=n?.closest?.(Ko),a=r?null:n?.closest?.(Or);if(!r&&!a)return;let o=null;if(r){let c=Dl(r);c&&(o=c.slug)}else if(a){let c=a.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(u=>u.remove());let d=Ar(c.textContent??"");d&&(o=d)}if(!o)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let l=o;$r=!0;try{let c=await Xe(),d=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",u=[...c.highlight[d]],f=u.indexOf(l);f>=0?u.splice(f,1):u.push(l);let y={...c,highlight:{...c.highlight,[d]:u}};await De(y),un=y.highlight,fn(document,y.highlight),Nl(r??a)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{$r=!1}}var Ol="application/x-he-title";function zr(){Go||(Go=!0,document.addEventListener("click",e=>void ql(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(Or);if(!r)return;let a=Ar(Br(r));if(a)try{t.setData(Ol,a),t.setData("text/plain",a)}catch{}},!0))}function zl(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(Ko).forEach(n),document.querySelectorAll(Or).forEach(n)}var Nr=["he-fav","he-dis","he-blk"],Yo=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list, .dj-desc .he-chars",Gl=Yo.split(", ").map(e=>`${e} a`).join(", "),Gr=".gallery-content > div > h1.lillie > a, #gallery-brand > a";function fn(e,t){un=t;let n=e.querySelectorAll(Gl);zl(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...Nr)),e.querySelectorAll(Gr).forEach(c=>c.classList.remove(...Nr));return}let a=Ir(r),o=Ir(t.disliked??[]),l=Ir(t.favorite??[]);n.forEach(c=>{let d=hn.exec(c.getAttribute("href")??"");if(!d)return;let u=d[1].toLowerCase(),f=gn(d[2]),y=[f,u==="tag"&&f.includes(":")?f.slice(f.indexOf(":")+1):f],g=a.some(M=>cn(M,y)),m=o.some(M=>cn(M,y)),E=l.some(M=>cn(M,y));c.classList.toggle("he-blk",g),c.classList.toggle("he-dis",!g&&m),c.classList.toggle("he-fav",!g&&!m&&E),(g||m||E)&&(c.title=c.title||c.textContent?.trim()||"")}),Bl(e,t)}function Ir(e){return e.filter(t=>!oe(t))}function dn(e){return e.map(ln)}function Bl(e,t){let n=e.querySelectorAll(Gr);if(n.length===0)return;let r=dn(t.favorite??[]),a=dn(t.disliked??[]),o=dn(t.blocked??[]);n.forEach(l=>{let c=Br(l).toLowerCase();if(!c)return;let d=g=>g.some(m=>m.toLowerCase().split("|").map(M=>M.split("&").map(R=>R.trim()).filter(Boolean)).some(M=>M.length>0&&M.every(R=>c.includes(R)))),u=d(o),f=!u&&d(a),y=!u&&!f&&d(r);l.classList.toggle("he-blk",u),l.classList.toggle("he-dis",f),l.classList.toggle("he-fav",y)})}function Br(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function Fl(e,t){let n=dn(t);if(n.length===0)return!1;let r=e.querySelector(Gr),a=r?Br(r).toLowerCase():"";return a?n.some(o=>o.toLowerCase().split("|").map(l=>l.split("&").map(c=>c.trim()).filter(Boolean)).some(l=>l.length>0&&l.every(c=>a.includes(c)))):!1}function Jo(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=hn.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=gn(r[2]);if(!o||!n.closest(Yo))return;let l=t.get(o);l?l.count+=1:t.set(o,{slug:o,kind:a,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var jl=`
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
/* \u6807\u9898\u680F\u5FC5\u987B\u7EB5\u5411\u6392\uFF1A\u9875\u6570\u5FBD\u7AE0 \u2192 \u539F\u6587 \u2192 \u8BD1\u6587\u3002
   \u7AD9\u70B9\u67D0\u4E2A\u5206\u652F\uFF08\u6216\u624B\u673A\u6D4F\u89C8\u5668\uFF09\u4F1A\u628A #gallery-brand \u53D8\u6210 flex row\uFF0C\u5B50\u9879\u88AB\u538B\u5230\u300C\u6700\u5C0F\u5185\u5BB9\u5BBD\u5EA6\u300D\uFF0C
   \u5B9E\u6D4B\u624B\u673A\u4E0A\u6574\u5757\u6807\u9898\u7AD6\u6210\u4E00\u6761\u4E00\u6761\u7684\u7A84\u5217\u3001\u8BD1\u6587\u5E76\u6392\u5728\u539F\u6587\u53F3\u4FA7\uFF08v0.8.2 \u7528\u6237\u622A\u56FE\uFF09\u3002
   \u8FD9\u91CC\u76F4\u63A5\u628A\u663E\u793A\u7C7B\u578B\u9489\u6210 block\uFF0C\u4E0D\u4F9D\u8D56\u7AD9\u70B9 h1 \u7684 display\u3002 */
#gallery-brand{display:block !important}
#gallery-brand > a,#gallery-brand > .he-detail-pages{display:inline}
#gallery-brand > .he-tr-title{display:block !important;margin:2px 0 0}
/* \u5217\u8868\u5361\u7684\u8BD1\u6587\u6539\u6210**\u72EC\u7ACB\u884C**\uFF0C\u4E0D\u518D\u585E\u8FDB h1.lillie \u5185\u90E8\uFF08v0.9.0\uFF09\u3002
   \u4E3A\u4EC0\u4E48\uFF1Ah1 \u662F\u7AD9\u70B9\u7684\u300C\u8272\u5E26\u300D\uFF08padding-left:300px\uFF0C\u684C\u9762 300 / \u624B\u673A 10\uFF09\uFF0C\u8BD1\u6587\u6302\u8FDB\u53BB\u4F1A\u628A
   \u8272\u5E26\u6491\u9AD8 \u2014\u2014 \u5B9E\u6D4B\u624B\u673A\u7AEF h1 \u4ECE 32px \u6DA8\u5230 73~143px\uFF0C\u800C\u5C01\u9762 .dj-img-cont \u662F\u7EDD\u5BF9\u5B9A\u4F4D\u5728
   top:60px \u7684\uFF0C\u8272\u5E26\u4E00\u6DA8\u5C31\u538B\u4F4F\u5C01\u9762\u3002\u8BD1\u6587\u642C\u51FA\u6765\u540E h1 \u56DE\u5230\u53EA\u627F\u8F7D\u539F\u6587\uFF0C\u9AD8\u5EA6\u7531\u539F\u6587\u81EA\u5DF1\u51B3\u5B9A\u3002 */
.gallery-content > div > .he-tr-row{margin:2px 0 0;padding:0 4px 0 300px;font-size:13px;line-height:1.5;font-weight:400;color:#486581;word-break:break-word;text-transform:none;letter-spacing:0}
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
  .gallery-content > div > .artist-list{order:2 !important}
  .gallery-content > div > .he-tr-row{order:3 !important;padding:0 10px 0 10px !important}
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
`;function pn(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=jl,document.head.appendChild(e)}function Vo(){document.getElementById("hitomi-enhancer-css")?.remove()}var Ul=["he-pick","he-pick-fav","he-pick-dis","he-pick-blk","he-pick-flash"];function Xo(e=document){e.querySelectorAll(".he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash").forEach(t=>{t.classList.remove(...Nr,...Ul)}),un=null,delete document.documentElement.dataset.hePicking}var Wl=40;function Zo(){try{let e=document.documentElement,t=[...document.querySelectorAll(Bo)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,a)=>{let o=r.querySelector("h1.lillie");if(!o)return;let l=r.getBoundingClientRect(),c=o.getBoundingClientRect(),d=Math.round(c.left-l.left);d>Wl&&n.push(`#${a} h1\u504F\u79FB${d}px`);let u=r.querySelectorAll(".dj-img-cont").length;u>1&&n.push(`#${a} \u5C01\u9762\u5BB9\u5668${u}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var Kl=/-(\d+)\.html$/,Yl=".relatedtags ul, .artist-list ul, .series-list ul";function Fr(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function Kr(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function Jl(e,t){e.querySelectorAll(Yl).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(Kr(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){Fr(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],a=r.find(f=>(f.textContent??"").trim().replace(/\./g,"")===""&&(f.textContent??"").includes(".")),o=r.filter(f=>f.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",a&&a.classList.add("he-dots-hidden"),Fr(n);return}if(n.dataset.heFold==="1"||o.length===0)return;n.dataset.heFold="1";let l=o.length;a&&a.classList.add("he-dots-hidden");let c=document.createElement("li");c.className="he-tag-toggle";let d=document.createElement("a");d.setAttribute("role","button"),d.tabIndex=0,d.textContent=`\u5C55\u5F00 +${l}`;let u=f=>{f?Fr(n):Kr(n),d.textContent=f?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};d.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation();let y=n.dataset.heOpen!=="1";n.dataset.heOpen=y?"1":"0",u(y)}),c.appendChild(d),n.appendChild(c)})}var Vl=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a";function Xl(e,t){e.querySelectorAll(Vl).forEach(n=>{t?(n.target="_blank",n.rel="noopener"):(n.removeAttribute("target"),n.removeAttribute("rel"))})}function Zl(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let a=document.createElement("input");a.className="he-jump",a.type="number",a.min="1",a.placeholder="\u8DF3\u9875",a.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",a.addEventListener("keydown",o=>{if(o.key!=="Enter")return;let l=Number(a.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(a)}function Ql(e){let t=e.querySelector('a[href$=".html"]'),n=t?Kl.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}var Yr=!0;function ti(e,t){if(e.dataset.hePages=String(t),Wo(),!Yr||e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var Jr=new Map,Qo=new Set,Vr=!1,Te=null,Et=[],jr=!1,Xr=new WeakSet;function ec(e,t){if(t.length===0||Xr.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;Xr.add(e);let a=document.createElement("tr");a.className="he-chars-row";let o=document.createElement("td");o.textContent="\u89D2\u8272";let l=document.createElement("td");l.className="he-chars";let c=document.createElement("ul");for(let d of t){let u=document.createElement("li"),f=document.createElement("a");f.href=d.url,f.textContent=d.name,u.appendChild(f),c.appendChild(u)}l.appendChild(c),a.appendChild(o),a.appendChild(l),r.appendChild(a),mn=!0}var mn=!1;function tc(){let e=mn;return mn=!1,e}async function ni(){if(jr||Et.length===0)return;jr=!0;let e=Et.splice(0,30),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:Vr}),r=n?.pages??{},a=n?.chars??{};for(let{id:o,card:l}of e){let c=r[String(o)];c&&c>0&&(Jr.set(o,c),ti(l,c),bn>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-bn))));let d=a[String(o)];d&&d.length>0&&ec(l,d)}}catch{}finally{jr=!1,Et.length>0&&ni()}}function ei(e){let t=Ql(e);if(!(!t||Qo.has(t))){if(Jr.has(t)){ti(e,Jr.get(t));return}Qo.add(t),Et.push({id:t,card:e}),ni()}}function Zr(){Te?.disconnect(),Te=null,Et=[]}function ri(){Zr(),nc(),document.querySelectorAll(".he-pages, .he-detail-pages, .he-tag-toggle, .he-jump").forEach(e=>e.remove()),document.querySelectorAll(".he-chars-row").forEach(e=>e.remove()),document.querySelectorAll(".relatedtags ul, .artist-list ul, .series-list ul").forEach(e=>{Kr(e),delete e.dataset.heFold,delete e.dataset.heOpen}),document.querySelectorAll(".he-dots-hidden").forEach(e=>e.classList.remove("he-dots-hidden"))}function nc(){Xr=new WeakSet,mn=!1}var bn=0;function rc(e,t,n=!1){let r=Yr!==t;if(Yr=t,Vr=t,r&&!t&&e.querySelectorAll(".he-pages").forEach(l=>l.remove()),r&&t&&e.querySelectorAll("[data-he-pages]").forEach(l=>{let c=Number(l.dataset.hePages)||0;if(c>0&&!l.querySelector(".he-pages")){let d=l.querySelector("h1.lillie");if(!d)return;let u=document.createElement("em");u.className="he-pages",u.textContent=`(${c})`,d.insertBefore(u,d.firstChild)}}),!t&&!n){Te?.disconnect(),Te=null;return}Te||(Te=new IntersectionObserver(l=>{for(let c of l)c.isIntersecting&&(ei(c.target),Te?.unobserve(c.target))},{rootMargin:"1200px"}));let a=[...e.querySelectorAll(".gallery-content > *")].filter(l=>l.querySelector('a[href$=".html"]'));a.forEach(l=>Te.observe(l)),!!document.querySelector("#gallery-brand")||(a.length>0&&bn===0&&(bn=performance.now()),a.forEach(l=>ei(l)),Vr&&ac())}var Ur=null,Wr=0;function ac(){Ur||(Ur=new MutationObserver(()=>{Wr||(Wr=window.setTimeout(()=>{Wr=0,tc()&&ai?.()},120))}),Ur.observe(document.body,{childList:!0,subtree:!0}))}var ai=null;function oi(e){ai=e}function ii(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function si(e,t,n=!1){Jl(e,t.expandTags),Xl(e,t.openGalleryInNewTab),Zl(e,t.pageJump),rc(e,t.showPages,n)}var oc=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function ic(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function li(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let a=r[1].toLowerCase();if(a==="series")return"parody";if(oc.has(a))return a}}function ci(e){let t=e;for(let n=0;n<2;n++)t=t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," "),t=t.replace(/<[^>]*>/g,"");return t.replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function vn(e){return e?e.includes("<")||e.includes("&lt;")?ci(e):e:""}function yn(e,t,n){if(!e?.map)return;let r=ic(t);if(!r)return;let a=o=>o===void 0?void 0:o.includes("<")||o.includes("&lt;")?ci(o):o;if(n){let o=a(e.map[`${n.toLowerCase()}:${r}`]);if(o)return o}return a(e.map[r])}var sc={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},ui=["female","male","mixed","other","language","type","parody","character","artist","group"];function di(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function Qr(e,t){let n=(e??"").trim();if(!n)return"tag";let r=hi(n);if(r)return di(r.ns);if(t){for(let a of ui)if(t[`${a}:${n.toLowerCase()}`]!==void 0)return di(a)}return"tag"}function hi(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function ea(e,t){let n=(e??"").trim();if(!n)return"";let r=hi(n),a,o;if(r)a=r.ns,o=r.name;else{o=n;let u="";if(t){for(let f of ui)if(t[`${f}:${o.toLowerCase()}`]!==void 0){u=f;break}}a=u||"tag"}let l=sc[a]??"tag",d=l==="tag"&&(a==="female"||a==="male")?`${a}:${o}`:o;return`/${l}/${encodeURIComponent(d)}-all.html`}var ta={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ze=(e,t)=>`${t}|${e}`,na="translateCache",fe={},gi=!1,fi=0;async function vi(){if(!gi){try{fe=(await chrome.storage.local.get(na))[na]??{}}catch{fe={}}gi=!0}}function lc(){window.clearTimeout(fi),fi=window.setTimeout(()=>{chrome.storage.local.set({[na]:fe}).catch(()=>{})},1500)}var ge={},pi=!1,mi=0,ra=(e,t)=>`${t}|${e.toLowerCase()}`;async function cc(){if(!pi){try{ge=(await chrome.storage.local.get(sn))[sn]??{}}catch{ge={}}pi=!0}}function yi(){window.clearTimeout(mi),mi=window.setTimeout(()=>{chrome.storage.local.set({[sn]:ge}).catch(()=>{})},1200)}function dc(e){if(!e?.map)return;let t=0;for(let n of Object.keys(ge)){let r=n.indexOf("|"),a=r<0?"":n.slice(0,r),o=r<0?n:n.slice(r+1);o&&a==="zh-Hans"&&yn(e,o)&&(delete ge[n],t+=1)}t>0&&(yi(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var Ne=null,_n=null,aa=null;function xi(){return _n||(_n=(async()=>{try{Ne=(await chrome.storage.local.get(Ee))[Ee]??null}catch{Ne=null}})()),_n}xi();function wi(e){return e.offlineDict&&e.target==="zh-Hans"?Ne:null}function kn(e,t,n){let r=wi(n);if(r){let o=yn(r,e,t==="series"?"parody":t);if(o)return o}return vn(ge[ra(e,n.target)])||e}function En(e,t){return t.offlineDict?ea(e,Ne?.map??null):ea(e,null)}function _i(e,t){return t.offlineDict?Qr(e,Ne?.map??null):Qr(e,null)}async function ki(e,t){let n=[...new Set(e)].filter(a=>!fe[Ze(a,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${a?a.ok?"ok":"fail:"+(a.error??""):"undef"}`,a?.ok&&a.map){let o=Object.entries(a.map).filter(([,l])=>l);for(let[l,c]of o)fe[Ze(l,t.target)]=c;lc(),o.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(a){r.dataset.heTrLog+=`|err:${a instanceof Error?a.message:String(a)}`}}function uc(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){let o=a.parentElement;if(!o)return NodeFilter.FILTER_REJECT;let l=o.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||o.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(a.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:ta[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let a of n){let o=a.nodeValue??"",l=o.trim(),c=ta[l];if(!c)continue;let d=/^\s*/.exec(o)?.[0]??"",u=/\s*$/.exec(o)?.[0]??"";a.nodeValue=d+c+u}}var Ei='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[Ee])){Ne=e[Ee].newValue??null,_n=Promise.resolve(),dc(Ne);for(let n of document.querySelectorAll(Ei))delete n.dataset.heTr,delete n.dataset.hePending;aa?.tags&&Si(document,aa)}});function xn(e,t){e.dataset.heOrig||(e.dataset.heOrig=t)}function Ti(e=document){e.querySelectorAll("a[data-he-orig]").forEach(o=>{let l=o.dataset.heOrig??"";l&&(o.textContent=l),delete o.dataset.heOrig,delete o.dataset.heTr,delete o.dataset.hePending,o.title&&o.removeAttribute("title")}),e.querySelectorAll(".he-tr-title, .he-tr-row").forEach(o=>o.remove()),e.querySelectorAll("[data-he-tr]").forEach(o=>{delete o.dataset.heTr,delete o.dataset.hePending});let t={};for(let[o,l]of Object.entries(ta))l in t||(t[l]=o);let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let l=o.parentElement;if(!l)return NodeFilter.FILTER_REJECT;let c=l.tagName;return c==="SCRIPT"||c==="STYLE"||c==="TEXTAREA"||c==="INPUT"||l.closest("#hitomi-enhancer-sidebar, .he-reader")?NodeFilter.FILTER_REJECT:t[(o.nodeValue??"").trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),r=[],a;for(;a=n.nextNode();)r.push(a);for(let o of r){let l=o.nodeValue??"",c=t[l.trim()];if(!c)continue;let d=/^\s*/.exec(l)?.[0]??"",u=/\s*$/.exec(l)?.[0]??"";o.nodeValue=d+c+u}}function wn(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Si(e,t){if(!t.tags)return;await vi(),await xi(),await cc(),aa=t;let n=wi(t),r=[...e.querySelectorAll(Ei)],a=[];for(let d of r){if(d.dataset.heTr||d.dataset.hePending)continue;let u=(d.textContent??"").trim();if(!u)continue;let f=u.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;d.dataset.hePending="1";let y=yn(n,f,li(d.getAttribute("href")??""));if(y){xn(d,u),d.textContent=y+wn(u),d.title=u,d.dataset.heTr="dict",delete d.dataset.hePending;continue}let g=vn(ge[ra(f,t.target)]);if(g){xn(d,u),d.textContent=g+wn(u),d.title=u,d.dataset.heTr="auto",delete d.dataset.hePending;continue}let m=fe[Ze(f,t.target)];m?(xn(d,u),d.textContent=m+wn(u),d.title=u,d.dataset.heTr="auto",delete d.dataset.hePending):a.push({el:d,text:f,mark:wn(u)})}let o=0,l=0;for(let d of r)d.dataset.heTr==="dict"?o+=1:d.dataset.heTr==="auto"&&(l+=1);if(document.documentElement.dataset.heDict=n?`hit:${o}`:"off",document.documentElement.dataset.heAutoTags=`hit:${l}`,a.length===0)return;chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{}),await ki(a.map(d=>d.text),t);let c=0;for(let{el:d,text:u,mark:f}of a){let y=vn(fe[Ze(u,t.target)]);if(y){xn(d,(d.textContent??"").trim()),d.textContent=y+f,d.title=u,d.dataset.heTr="auto";let g=ra(u,t.target);ge[g]!==y&&(ge[g]=y,c+=1)}delete d.dataset.hePending}c>0&&(yi(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var hc=15;function gc(e){return!!e.querySelector(":scope > .he-tr-title")}function fc(e){return e.tagName==="H1"&&!!e.closest(".gallery-content")}function pc(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function mc(e){let t=document.createElement("div");return t.className="he-tr-row",t.textContent=e,t}function bc(e){return!!e.querySelector(":scope > .he-tr-row")}function vc(e,t){let n=e.parentElement;if(!n||!e.isConnected||bc(n))return;let r=mc(t);(n.querySelector(":scope > .artist-list")??e).insertAdjacentElement("afterend",r)}function bi(e,t){if(e.isConnected){if(fc(e)){vc(e,t);return}gc(e)||e.appendChild(pc(t))}}async function yc(e,t){if(t.titles){await vi();for(let n=0;n<6;n++)if(!await xc(e,t))return}}async function xc(e,t){let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let c=r.cloneNode(!0);c.querySelector(".he-detail-pages")?.remove();let d=(c.textContent??"").trim();d.length>2&&(r.dataset.hePending="1",n.push({host:r,text:d}))}let a=[...e.querySelectorAll(".gallery-content h1.lillie")].filter(c=>!c.dataset.heTr&&!c.dataset.hePending),o=a.slice(0,hc);for(let c of o){let d=c.cloneNode(!0);d.querySelector(".he-pages")?.remove();let u=(d.textContent??"").trim();u.length<2||(c.dataset.hePending="1",n.push({host:c,text:u}))}if(n.length===0)return!1;let l=[];for(let c of n){let d=fe[Ze(c.text,t.target)];d?(bi(c.host,d),c.host.dataset.heTr="1",delete c.host.dataset.hePending):l.push(c)}if(l.length===0)return a.length>o.length;await ki(l.map(c=>c.text),t);for(let c of l){let d=fe[Ze(c.text,t.target)];d&&c.host.isConnected&&(bi(c.host,d),c.host.dataset.heTr="1"),delete c.host.dataset.hePending}return a.length>o.length}async function oa(e,t){uc(t.ui),await Promise.all([Si(e,t),yc(e,t)])}var Li=".nozomi",wc="galleryblock",_c=".html";var et=!1,sa=!1,Se=!1,Ai=0,F=0,Tn=0,Ci="",Mi=0,te=10,ia=-1,pe=!1,Sn=[],Qe=null,Ln=new Set,Pi=new Map;function ua(){for(let r of document.querySelectorAll("script[src]")){let a=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(a&&/gold-usergeneratedcontent\.net$/.test(a[1])&&!/^tn\./.test(a[1]))return a[1]}let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);return n?n[1]:"ltn.hitomi.la"}function kc(e){return e.replace(/\/\/tn\.hitomi\.la\//g,"//tn.gold-usergeneratedcontent.net/")}function la(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",popular:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",popular:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let a=t.replace(/\.html$/i,"").split("-");if(a.length<2)return null;for(;a.length>2;)a[1]=`${a[0]}-${a[1]}`,a.shift();let o=a[0],l="",c="";if(o.includes("/")){let u=o.split("/");if(u[1]==="popular"&&(u.splice(1,1),c="popular"),u.length!==2||(l=u[0],!l||/[^A-Za-z0-9_]/.test(l)))return null;o=u[1]}let d=a[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:o,language:d,area:l,popular:c,page:n}}function Ec(e,t){let n=ua(),r=[e.tag,e.language].join("-");if(!e.area)return`//${n}/${r}${Li}`;let a=[n,e.area];return e.popular&&a.push(e.popular),a.push(r),`//${a.join("/")}${Li}`}function Tc(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let a=t.getInt32(r,!1);a>0&&n.push(String(a))}return n}async function Sc(e,t){let n=(t-1)*25*4,r=n+25*4-1,a=await fetch(Ec(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(a.status===416)return[];if(a.status!==200&&a.status!==206)throw new Error(`nozomi HTTP ${a.status}`);let o=await a.arrayBuffer(),l=Tc(o);return a.status===200&&l.length>25?l.slice((t-1)*25,t*25):l}async function Hi(e,t){let n=Pi.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${wc}/${t}${_c}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let a=kc(await r.text());return Pi.set(t,a),a}function Lc(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&Ln.add(t[1])}}function Rn(){return document.querySelector(".gallery-content")}var ca=0;function Cn(){let e=ca;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let a=n.querySelector('a[href*="page="]'),o=a&&/[?&]page=(\d+)/.exec(a.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return ca=e,e}function Cc(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function Ri(){return document.querySelector(".page-container:not(.page-top) ul")}var Mn="",Pn="";function Mc(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function da(e,t){let n=Ri();if(!n)return;Qe===null&&n.innerHTML!==Pn&&Mc(n)&&(Qe=n.innerHTML);let r=l=>`<li><a href="${Cc(l)}">${l}</a></li>`,a=[];e>1&&a.push(r(1)),e>4&&a.push("<li>...</li>"),e>3&&a.push(r(e-2)),e>2&&a.push(r(e-1)),a.push(`<li>${e}</li>`),t>0?(e+1<=t&&a.push(r(e+1)),e+2<=t&&a.push(r(e+2)),e+3<=t&&(e+4<=t&&a.push("<li>...</li>"),a.push(r(t)))):(a.push(r(e+1)),a.push(r(e+2)));let o=a.join("");o!==Mn&&(n.innerHTML=o,Mn=o,Pn=o),document.documentElement.dataset.heSeamlessPager=String(e)}function Pc(){let e=Ri();e&&Qe!==null&&(e.innerHTML=Qe),Qe=null,Mn="",Pn="",delete document.documentElement.dataset.heSeamlessPager}function An(){document.querySelector(".he-more")?.remove()}function Ac(){if(Sn.length===0){F=0;return}for(let e of Sn.splice(0)){e.remove();let t=e.querySelector("a[href]"),n=t&&/-(\d+)\.html$/.exec(t.getAttribute("href")??"");n&&Ln.delete(n[1])}F=0,Tn=0,pe=!1,delete document.documentElement.dataset.heSeamlessAdded,delete document.documentElement.dataset.heSeamlessImg,delete document.documentElement.dataset.heSeamless}function qe(e){let t=Rn();if(!t)return;let n=Cn(),r=e+F,a=n>0&&r>=n,o=F>=te;if(!a&&!o){An();return}let l=document.querySelector(".he-more");l||(l=document.createElement("div"),l.className="he-more",t.insertAdjacentElement("afterend",l));let c=t.children.length,d=a?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,u=pe?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":a?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,f=`${u}|${d}`;l.dataset.heSig!==f&&(l.dataset.heSig=f,l.innerHTML=`<button type="button" class="he-more-btn"${a?" disabled":""}>${u}</button><span class="he-more-meta">${d}</span>`)}function Hc(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),te=F+1,document.documentElement.dataset.heSeamlessCap=String(te+1),pe=!1,tt?Di():ha(!0))}function $i(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++),n.loading!=="eager"&&(n.loading="eager")}),t}var ze=[],Oe=0,tt=!1;function Ii(e){et&&(tt=!0,ze=e,Oe=Math.min(e.length,document.querySelectorAll(".gallery-content > *").length),document.documentElement.dataset.heSeamlessTotal=String(e.length))}function Hn(){return tt&&Oe<ze.length}async function Di(){if(!et||Se||!Hn())return;let e=Rn();if(e){Se=!0;try{let t=ze.slice(Oe,Oe+25),n=ua(),r=await Promise.all(t.map(c=>Hi(n,c).catch(()=>""))),a=document.createElement("div");a.innerHTML=r.join("");let o=[...a.children];for(let c of o)e.appendChild(c),c instanceof HTMLElement&&Sn.push(c);let l=o.reduce((c,d)=>c+$i(d),0);Oe+=t.length,F++,pe=!1,document.documentElement.dataset.heSeamless=Hn()?"search:"+F:"end",document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+o.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+l),Ni()}catch(t){pe=!0,document.documentElement.dataset.heSeamless="error",console.warn("[hitomi-enhancer] \u641C\u7D22\u9875\u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",t)}finally{Se=!1}}}function Ni(){let e=Rn();if(!e)return;let t=!Hn(),n=F>=te;if(!t&&!n){An();return}let r=document.querySelector(".he-more");r||(r=document.createElement("div"),r.className="he-more",e.insertAdjacentElement("afterend",r));let a=t?`\u5DF2\u52A0\u8F7D ${Oe} / ${ze.length} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${Oe} / ${ze.length} \u4E2A\u4F5C\u54C1`,o=pe?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":t?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":"\u52A0\u8F7D\u66F4\u591A",l=o+"|"+a;r.dataset.heSig!==l&&(r.dataset.heSig=l,r.innerHTML=`<button type="button" class="he-more-btn"${t?" disabled":""}>${o}</button><span class="he-more-meta">${a}</span>`)}async function ha(e=!1){if(!et||Se)return;let t=Rn();if(!t)return;let n=la(location.href);if(!n)return;let r=Cn();if(r>0&&n.page+F>=r){document.documentElement.dataset.heSeamless="end",qe(n.page);return}if(!e&&F>=te){document.documentElement.dataset.heSeamless="cap",qe(n.page);return}Se=!0,Ai=Date.now();try{let o=n.page+F+1,l=await Sc(n,o);if(l.length===0){document.documentElement.dataset.heSeamless="end",Tn=o;return}let c=ua(),d=l.filter(m=>!Ln.has(m));if(d.length===0){F++,document.documentElement.dataset.heSeamless=F>=te?"cap":"dup",qe(n.page);return}let u=await Promise.all(d.map(m=>Hi(c,m).catch(()=>""))),f=document.createElement("div");f.innerHTML=u.join("");let y=[...f.children];for(let m of y){t.appendChild(m),m instanceof HTMLElement&&Sn.push(m);let E=m.querySelector("a[href]"),M=E&&/-(\d+)\.html$/.exec(E.getAttribute("href")??"");M&&Ln.add(M[1])}let g=y.reduce((m,E)=>m+$i(E),0);F++,Tn=o,pe=!1,document.documentElement.dataset.heSeamless=F>=te?"cap":`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+y.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+g),da(o,r),qe(n.page)}catch(o){pe=!0,document.documentElement.dataset.heSeamless="error",qe(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{Se=!1}}function qi(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Rc(){!et||Se||Date.now()-Ai<700||qi()&&(window.clearTimeout(Mi),Mi=window.setTimeout(()=>{tt?Di():ha()},120))}function $c(){sa||(sa=!0,window.addEventListener("scroll",Rc,{passive:!0}),document.addEventListener("click",Hc,!0))}function ga(e,t=10){if(et=e,!e){document.documentElement.dataset.heSeamless="off",An(),Pc(),Ac();return}if(sa||$c(),Lc(),/^\/search(\.html)?$/i.test(location.pathname)){tt=Array.isArray(ze)&&ze.length>0,tt&&(document.documentElement.dataset.heSeamless=Hn()?"search:"+F:"end",Ni());return}let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=a=>Math.max(0,a-1);if(n!==ia&&(ia=n,te=r(n)),document.documentElement.dataset.heSeamlessCap=String(te+1),Ci!==location.href){Ci=location.href;let a=la(location.href);F=0,pe=!1,te=r(n),ia=n,Tn=a?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(te+1),Qe=null,Mn="",Pn="",ca=0,An(),a&&(da(a.page,Cn()),qe(a.page));for(let o of[600,1600,3200])window.setTimeout(()=>{et&&!Se&&qi()&&document.documentElement.dataset.heSeamless!=="cap"&&ha()},o)}else{let a=document.documentElement.dataset.heSeamless;(!a||a==="off")&&(document.documentElement.dataset.heSeamless="on");let o=la(location.href);o&&(da(o.page+F,Cn()),qe(o.page))}}var Oi=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function fa(e){return e.closest(".simplePagerNav, .pagination, .pager")?!0:(e.getAttribute("href")??"").startsWith("#")&&e.querySelector("img")===null}function zi(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var Tt=new Map,pa=[],Gi="";function Ic(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function Dc(e){for(let t of e){if(Tt.has(t))continue;let n=new Image;n.decoding="async",n.src=t,Tt.set(t,n),pa.push(t)}for(;pa.length>12;){let t=pa.shift();t&&Tt.delete(t)}try{document.documentElement.dataset.heWarm=String(Tt.size)}catch{}}function Bi(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=Ic(e);if(r===Gi)return;Gi=r;let a=Math.max(1,Math.min(12,Math.floor(t)||6)),o=[];for(let c=0;c<a&&c<n.length;c++){let d=n[c]?.url;d&&o.push(d)}if(o.length===0)return;let l=()=>Dc(o);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(l,{timeout:2e3}):window.setTimeout(l,200)}function Fi(e){return Tt.has(e)}var Nc={japanese:"ja",korean:"ko",english:"en",french:"fr",german:"de",spanish:"es",italian:"it",portuguese:"pt",russian:"ru",thai:"th",vietnamese:"vi",indonesian:"id",dutch:"nl",polish:"pl",hungarian:"hu",czech:"cs",slovak:"sk",turkish:"tr",swedish:"sv",danish:"da",finnish:"fi",norwegian:"no",tagalog:"tl",catalan:"ca",esperanto:"eo",latin:"la",icelandic:"is",albanian:"sq",estonian:"et",romanian:"ro",bulgarian:"bg",greek:"el",hebrew:"he",arabic:"ar",persian:"fa",hindi:"hi",ukrainian:"uk",mongolian:"mn",khmer:"km",burmese:"my",cebuano:"ceb",javanese:"jw",serbian:"sr-Latn"},ji={chinese:"\u8FD9\u672C\u6807\u6CE8\u4E3A\u4E2D\u6587\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1","textless narrative":"\u8FD9\u672C\u6807\u6CE8\u4E3A\u65E0\u6587\u5B57\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1"},qc=new Set(["","not-applicable","unspecified","unknown","n/a"]);function Wi(e){let t=String(e??"").trim().toLowerCase();if(ji[t])return{from:"",skip:ji[t],label:"\u8DF3\u8FC7"};if(qc.has(t))return{from:"auto",skip:null,label:"\u81EA\u52A8\u8BC6\u522B"};let n=Nc[t];return n?{from:n,skip:null,label:Ui(t)}:{from:"",skip:"vivo \u4E0D\u652F\u6301\u300C"+Ui(t)+"\u300D\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1",label:"\u8DF3\u8FC7"}}var Oc={japanese:"\u65E5\u6587",korean:"\u97E9\u6587",english:"\u82F1\u6587",chinese:"\u4E2D\u6587",french:"\u6CD5\u6587",german:"\u5FB7\u6587",spanish:"\u897F\u73ED\u7259\u6587",italian:"\u610F\u5927\u5229\u6587",portuguese:"\u8461\u8404\u7259\u6587",russian:"\u4FC4\u6587",thai:"\u6CF0\u6587",vietnamese:"\u8D8A\u5357\u6587",indonesian:"\u5370\u5C3C\u6587",dutch:"\u8377\u5170\u6587",polish:"\u6CE2\u5170\u6587",hungarian:"\u5308\u7259\u5229\u6587",czech:"\u6377\u514B\u6587",slovak:"\u65AF\u6D1B\u4F10\u514B\u6587",turkish:"\u571F\u8033\u5176\u6587",swedish:"\u745E\u5178\u6587",danish:"\u4E39\u9EA6\u6587",finnish:"\u82AC\u5170\u6587",norwegian:"\u632A\u5A01\u6587",tagalog:"\u4ED6\u52A0\u7984\u6587",catalan:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u6587",esperanto:"\u4E16\u754C\u6587",latin:"\u62C9\u4E01\u6587",icelandic:"\u51B0\u5C9B\u6587",albanian:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u6587",estonian:"\u7231\u6C99\u5C3C\u4E9A\u6587",romanian:"\u7F57\u9A6C\u5C3C\u4E9A\u6587",bulgarian:"\u4FDD\u52A0\u5229\u4E9A\u6587",greek:"\u5E0C\u814A\u6587",hebrew:"\u5E0C\u4F2F\u6765\u6587",arabic:"\u963F\u62C9\u4F2F\u6587",persian:"\u6CE2\u65AF\u6587",hindi:"\u5370\u5730\u6587",ukrainian:"\u4E4C\u514B\u5170\u6587",mongolian:"\u8499\u53E4\u6587",khmer:"\u9AD8\u68C9\u6587",burmese:"\u7F05\u7538\u6587",cebuano:"\u5BBF\u52A1\u6587",javanese:"\u722A\u54C7\u6587",serbian:"\u585E\u5C14\u7EF4\u4E9A\u6587","textless narrative":"\u65E0\u6587\u5B57","not-applicable":"\u65E0\u8BED\u8A00",unspecified:"\u672A\u6307\u5B9A",auto:"\u81EA\u52A8\u8BC6\u522B"};function Ui(e){return Oc[String(e??"").toLowerCase()]||e||"\u672A\u77E5"}var Vi="hitomi-enhancer",ie=new Map,Ge=new Map,ma=new Set,$n=new Set,j={enabled:!1,maxEdge:1568,prefetch:6,galleryLang:"",to:"zh-CHS"};function qn(){return Wi(j.galleryLang)}function Le(){return qn().from}function In(e){return Le()+"|"+j.to+"|"+e}function Xi(e){let t=j.enabled,n=Le(),r=j.to;j={...e,galleryLang:e.galleryLang??j.galleryLang};let a=j.to!==r||Le()!==n;return(t&&!e.enabled||t&&a)&&On(),a}function Zi(e){let t=String(e??"").trim().toLowerCase();if(t===j.galleryLang)return;let n=Le();j.galleryLang=t,j.enabled&&Le()!==n&&On()}function va(){return j.enabled}var Ki=4,nt=1,Dn=0,Nn=[];function Qi(){for(;Dn<nt&&Nn.length>0;){let e=Nn.shift();e&&(Dn+=1,e())}}function Yi(e){Dn-=1,e?nt<Ki&&(nt=Math.min(Ki,nt*2)):nt=1,Qi()}function zc(e){return new Promise((t,n)=>{Nn.push(()=>{e().then(r=>{Yi(!0),t(r)},r=>{Yi(!1),n(r)})}),Qi()})}var es="he-reader-trbadge";function ts(e){return e.closest(".he-reader-plate")??e.parentElement}function Gc(e){if(e.dataset.trbadge==="1")return;let t=ts(e);if(!t)return;let n=document.createElement("span");n.className=es,n.textContent="\u7FFB\u8BD1\u4E2D",t.appendChild(n),e.dataset.trbadge="1"}function ba(e){if(e.dataset.trbadge!=="1")return;delete e.dataset.trbadge,ts(e)?.querySelector(":scope > ."+es)?.remove()}function On(){Ge.clear(),Nn.length=0,nt=1,Dn=0;for(let e of ma){let t=e.dataset.orig;t&&(e.src=t),delete e.dataset.orig,delete e.dataset.trans}for(let e of document.querySelectorAll('[data-trbadge="1"]'))ba(e);ma.clear();for(let e of ie.values())URL.revokeObjectURL(e);ie.clear(),$n.clear(),chrome.runtime.sendMessage({type:Vi+":translate-image-clear"}).catch(()=>{})}function Bc(e,t){let n=ie.get(e);if(n)return n;let r=URL.createObjectURL(t);for(ie.set(e,r);ie.size>200;){let a=ie.keys().next();if(a.done)break;let o=ie.get(a.value);ie.delete(a.value),$n.delete(o??""),o&&URL.revokeObjectURL(o)}return r}function Fc(e){return $n.has(e)?Promise.resolve(!0):new Promise(t=>{let n=new Image;n.decoding="sync",n.onload=()=>{$n.add(e),t(!0)},n.onerror=()=>t(!1),n.src=e})}async function ns(e){let t;try{t=await zc(()=>chrome.runtime.sendMessage({type:Vi+":translate-image",url:e,maxEdge:j.maxEdge,from:Le(),to:j.to}))}catch{return null}if(!t||!t.ok||!t.data)return null;let n=atob(t.data),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return Bc(In(e),new Blob([r],{type:"image/jpeg"}))}async function rt(e,t){if(!j.enabled||!e||!t||!Le()||e.dataset.trans==="1")return;let n=ie.get(In(t));if(n){await Ji(e,t,n);return}Gc(e);let r=In(t),a=Ge.get(r);a||(a=ns(t).finally(()=>Ge.delete(r)),Ge.set(r,a));let o=await a;if(!o||!e.isConnected){ba(e);return}j.enabled&&(await Ji(e,t,o),ba(e))}async function Ji(e,t,n){e.dataset.trans!=="1"&&(await Fc(n),!(!e.isConnected||!j.enabled)&&jc(e,t,n))}function jc(e,t,n){e.dataset.orig||(e.dataset.orig=t),e.dataset.trans="1",e.src=n,ma.add(e)}function zn(e,t){if(!j.enabled||!Le())return;let n=Math.max(0,j.prefetch);for(let r=0;r<=n;r++)for(let a of[t+r,t-r]){if(a<0||a>=e.length)continue;let o=e[a],l=o?In(o):"";if(!o||ie.has(l)||Ge.has(l))continue;let c=ns(o).finally(()=>Ge.delete(l));Ge.set(l,c),c.catch(()=>{})}}var x="he-reader",rs="hitomi-enhancer-reader-css",as=.5,os=4,Bn=.1,Uc=380,Wc=40,Fn=[300,600,1200,2400,5e3],cs=5e3,Ue=new Map,Me=new Map;function Ea(e){let t=Me.get(e);t&&window.clearTimeout(t),Me.delete(e)}function ds(){for(let e of Me.values())window.clearTimeout(e);Me.clear(),Ue.clear()}function us(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}var S=null,se=null,_=null,B=null,ne=null,ot=null,H=[],ct=[],At="",T=0,X=1,L={...U.reader},it=null,Fe=null,je=null,Lt=null,Ct=0,Gn=0,We=null,jn=0,wa=0,Be=!1,st=0,hs=0,at=new Map,Kc=`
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
`;function Yc(){if(document.getElementById(rs))return;let e=document.createElement("style");e.id=rs,e.textContent=Kc,(document.head||document.documentElement).appendChild(e)}function Jc(){if(Yc(),S)return S;let e=document.createElement("div");return e.className=x,e.dataset.mode=L.mode,e.dataset.fit=L.fit,e.style.setProperty("--he-zoom",String(X)),e.innerHTML=`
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
  `,document.body.appendChild(e),S=e,se=e.querySelector(".he-reader-stage"),_=e.querySelector(".he-reader-stream"),B=e.querySelector(".he-reader-img"),ne=e.querySelector(".he-reader-state"),ot=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Sa()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),Ce(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),Ce(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),Un(X+Bn)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),Un(X-Bn)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),bs()}),B&&Vc(B),se&&Xc(se),_&&Zc(_),e}function Vc(e){e.addEventListener("load",()=>{!S||e.dataset.want!==String(T)||(e.style.visibility="",lt("none"),e.dataset.trans!=="1"&&fs(),rt(e,H[T]??""),zn(H,T))}),e.addEventListener("error",()=>{if(!S||e.dataset.want!==String(T))return;e.style.visibility="hidden";let t=H[T]??"";if(!t){lt("error");return}let n=Ue.get(t)??0;Ue.set(t,n+1);let r=Fn[Math.min(n,Fn.length-1)]??cs;lt("loading"),ne&&n>0&&(ne.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${T+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),Ea(t),Me.set(t,window.setTimeout(()=>{Me.delete(t),!(!S||t!==H[T])&&(e.dataset.want="",e.dataset.want=String(T),e.src=us(t,n+1))},r))})}function Xc(e){let t=0,n=0,r=0,a=!1,o=!1,l=0,c=0,d=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",u=>{Be=!1,!(u.pointerType==="mouse"&&u.button!==0)&&(u.target?.closest?.("button")||(o=!0,a=!1,t=u.clientX,n=u.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",u=>{if(!o||u.pointerType!=="mouse"||!d())return;let f=u.clientX-t,y=u.clientY-n;!a&&Math.abs(f)+Math.abs(y)>6&&(a=!0),a&&(e.scrollLeft=l-f,e.scrollTop=c-y)}),e.addEventListener("pointercancel",()=>{o=!1,a=!1}),e.addEventListener("pointerup",u=>{let f=o;if(o=!1,!f)return;let y=u.clientX-t,g=u.clientY-n,m=Date.now()-r<600;if(u.pointerType==="mouse"){a&&(Be=!0);return}if(L.mode==="paged"){if(Math.abs(y)>Math.abs(g)*1.2&&Math.abs(y)>40&&m){Be=!0,Ce(y<0?1:-1);return}if(!a&&m){Be=!0;let E=e.getBoundingClientRect();Ce(u.clientX-E.left<E.width/2?-1:1)}}}),e.addEventListener("click",u=>{if(Be){Be=!1;return}if(u.target?.closest?.("button"))return;if(ne?.classList.contains("err")){ad();return}if(L.mode!=="paged")return;let f=e.getBoundingClientRect();Ce(u.clientX-f.left<f.width/2?-1:1)}),e.addEventListener("wheel",u=>{if(L.mode!=="paged")return;let f=Math.abs(u.deltaY)>=Math.abs(u.deltaX)?u.deltaY:u.deltaX;if(!f)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,E=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(f>0&&!E||f<0&&!m)return}u.preventDefault();let g=Date.now();g-wa<Uc||(wa=g,Ce(f>0?1:-1))},{passive:!1})}function Zc(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Yn(n)}),e.addEventListener("scroll",()=>{st||(st=window.requestAnimationFrame(()=>{st=0,rd()}))})}function is(){if(!_)return;We?.disconnect();let e=Math.round(600*G(L.preload,1,50));We=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Yn(n.target)},{root:_,rootMargin:`${e}px 0px`,threshold:0});for(let t of _.querySelectorAll(".he-reader-page"))We.observe(t)}function Yn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=H[n];if(!r)return;e.dataset.state="loading";let a=e.querySelector(".he-reader-ph");a&&!Fi(r)&&(a.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`),e.querySelectorAll(".he-reader-plate").forEach(d=>d.remove());let o=document.createElement("div");o.className="he-reader-plate",Ta(o,n);let l=document.createElement("img");l.alt=`${At} ${n+1}`,l.decoding="async",o.appendChild(l),l.addEventListener("load",()=>{if(e.dataset.state="loaded",ed(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),l.dataset.trans!=="1"){if(e.dataset.ar)delete e.dataset.ar,e.style.removeProperty("aspect-ratio");else if(L.fit!=="original"){let d=l.naturalWidth||0,u=l.naturalHeight||0;d>0&&u>0&&(ct[n]={w:d,h:u})}if(L.fit==="original"){let d=l.naturalWidth||0;d>0&&o.style.setProperty("--he-nat-w",`${d}px`)}}}),l.addEventListener("error",()=>{l.dataset.trbadge="0",o.querySelector(":scope > .he-reader-trbadge")?.remove(),l.remove();let d=Ue.get(r)??0;Ue.set(r,d+1);let u=Fn[Math.min(d,Fn.length-1)]??cs;e.dataset.state="loading",e.classList.remove("err");let f=e.querySelector(".he-reader-ph");f||(f=document.createElement("span"),f.className="he-reader-ph",e.appendChild(f)),f.textContent=d===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(u/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${d} \u6B21\uFF0C${Math.round(u/100)/10}s \u540E\u518D\u8BD5\u2026`,Ea(r),Me.set(r,window.setTimeout(()=>{Me.delete(r),e.dataset.state="",Yn(e)},u))});let c=Ue.get(r)??0;l.src=us(r,c),e.insertBefore(o,e.firstChild),rt(l,r),zn(H,n)}var Qc=120,me=[];function ed(e){let t=me.indexOf(e);if(t>=0&&me.splice(t,1),me.push(e),me.length<=Qc)return;let n=Math.max(4,L.preload*3),r=-1,a=-1;for(let l=0;l<me.length;l++){let c=Math.abs(me[l]-T);c<=n||c>a&&(a=c,r=l)}if(r<0)return;let o=me.splice(r,1)[0];td(o)}function td(e){let t=_?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(Mt(t,e),t.querySelector(".he-reader-plate")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function _a(e){if(!_)return;let t=Math.max(1,Math.round(G(L.preload,1,50)));for(let n=-t;n<=t;n++){let r=_.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&Yn(r)}}function nd(){if(!_)return;let e=T;if(We?.disconnect(),We=null,H.length>0&&_.children.length===H.length){for(let r of _.querySelectorAll(".he-reader-page"))Mt(r,Number(r.dataset.index));is();let n=_.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(_.scrollTop=Math.max(0,n.offsetTop-8)),_a(e);return}_.innerHTML="",me.length=0;let t=document.createDocumentFragment();for(let n=0;n<H.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n),Mt(r,n);let a=document.createElement("span");a.className="he-reader-ph",a.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(a),t.appendChild(r)}_.appendChild(t),is(),window.requestAnimationFrame(()=>{if(!_)return;let n=_.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(_.scrollTop=Math.max(0,n.offsetTop-8)),_a(e)})}function rd(){if(!_||L.mode!=="scroll"||Date.now()<hs)return;let e=_.children,t=e.length;if(t===0)return;let n=_.scrollTop+_.clientHeight/2,r=0,a=t-1,o=0;for(;r<=a;){let l=r+a>>1;e[l].offsetTop<=n?(o=l,r=l+1):a=l-1}o!==T&&(T=o,Ht())}function gs(e=0){if(!_)return;let t=_.querySelector(`.he-reader-page[data-index="${T}"]`);if(!t)return;hs=Date.now()+160;let n=e>0?t.offsetTop+e*t.offsetHeight:Math.max(0,t.offsetTop-8);Math.abs(_.scrollTop-n)>4&&(_.scrollTop=n)}function lt(e){ne&&(ne.classList.toggle("on",e!=="none"),ne.classList.toggle("err",e==="error"),e==="loading"?ne.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?ne.innerHTML=`<div>\u7B2C ${T+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:ne.innerHTML="")}function fs(){if(!S||!B||L.fit!=="original")return;let e=B.naturalWidth||0;e>0&&S.style.setProperty("--he-nat-w",`${e}px`)}function ps(){if(!S)return;let e=_?.clientHeight||se?.clientHeight||window.innerHeight;e>0&&S.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function ss(){return Math.round(window.visualViewport?.width||window.innerWidth||0)}function Ta(e,t){let n=ct[t];n&&n.w>0&&n.h>0?e.style.setProperty("--he-ar",String(n.w/n.h)):e.style.removeProperty("--he-ar")}function Mt(e,t){let n=ct[t];if(L.fit!=="width"||!n||n.w<=0||n.h<=0){e.dataset.ar&&(delete e.dataset.ar,e.style.removeProperty("aspect-ratio"));return}e.dataset.ar="1",e.style.aspectRatio=`${n.w} / ${n.h*X}`;let r=e.querySelector(".he-reader-plate");r&&Ta(r,t)}function ms(){if(!S||!B||T<0||T>=H.length)return;let e=H[T];B.dataset.want=String(T),B.alt=`${At} ${T+1}`,S.style.setProperty("--he-nat-w","100%");let t=B.getAttribute("src")===e&&B.complete&&B.naturalWidth>0;t?(lt("none"),fs()):(lt("loading"),B.src=e);let n=se?.querySelector(".he-reader-plate");n&&(Ta(n,T),t&&rt(B,e)),se&&(se.scrollTop=0,se.scrollLeft=0),Ht(),od(T)}function ad(){if(!B)return;let e=H[T]??"";Ue.delete(e),Ea(e),B.removeAttribute("src"),B.dataset.want="",lt("loading"),B.dataset.want=String(T),B.src=e}function od(e){if(!S)return;let t=G(L.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=H.length)continue;let a=H[r];if(!a||at.has(a))continue;let o=new Image;o.decoding="async",o.src=a,at.set(a,o)}for(;at.size>Wc;){let n=at.keys().next();if(n.done)break;at.delete(n.value)}}function Ht(){if(!S)return;let e=S.querySelector(".he-reader-count");e&&(e.textContent=`${T+1} / ${H.length}`);let t=S.querySelector(".he-reader-title");t&&(t.textContent=At);let n=S.querySelector(".he-reader-badge");if(n){let o=L.fit==="page"?"\u6574\u9875":L.fit==="width"?"\u5BBD\u5EA6":L.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB",l=`${L.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${o} \xB7 ${Math.round(X*100)}%`;if(va()){let c=qn();l+=" \xB7 \u6F2B\u753B "+(c.skip?"\u8DF3\u8FC7":c.label)}n.textContent=l}let r=S.querySelector(".he-reader-nav.prev"),a=S.querySelector(".he-reader-nav.next");r&&(r.disabled=T<=0),a&&(a.disabled=T>=H.length-1)}function Pt(e){ot&&(ot.textContent=e,ot.classList.add("on"),window.clearTimeout(jn),jn=window.setTimeout(()=>ot?.classList.remove("on"),1200))}function ka(e,t=!1){if(H.length===0)return!1;let n=G(e,0,H.length-1);return n===T?(t||Pt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(T=n,L.mode==="scroll"?(gs(),Ht(),_a(T)):ms(),!0)}function Ce(e){ka(T+e)}function Un(e){let t=G(Math.round(e*10)/10,as,os);if(t===X){e>os?Pt("\u6700\u5927 4 \u500D"):e<as&&Pt("\u6700\u5C0F 0.5 \u500D");return}if(X=t,S?.style.setProperty("--he-zoom",String(X)),L.mode==="scroll"&&L.fit==="width"&&_)for(let n of _.querySelectorAll(".he-reader-page"))Mt(n,Number(n.dataset.index));if(L.mode==="scroll"&&L.fit==="original"&&_)for(let n of _.querySelectorAll(".he-reader-page")){let r=n.querySelector(".he-reader-plate");if(!r)continue;let a=ct[Number(n.dataset.index)]?.w??0;a>0&&r.style.setProperty("--he-nat-w",`${Math.round(a*X)}px`)}Ht()}async function bs(){let e=S;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{Pt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}var ya="";function vs(){if(S){if(S.dataset.mode=L.mode,S.dataset.fit=L.fit,S.style.setProperty("--he-zoom",String(X)),L.mode==="scroll"?nd():ms(),ps(),L.mode==="scroll"&&_)for(let e of _.querySelectorAll(".he-reader-page"))Mt(e,Number(e.dataset.index));Ht()}}async function Wn(){try{let e=await Xe();L={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:G(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts};let t=va(),n=e.translate.target==="zh-Hant"?"zh-CHT":e.translate.target==="en"?"en":"zh-CHS",r=Xi({enabled:e.translate.image===!0,maxEdge:G(Number(e.translate.imageMaxEdge)||1568,512,4096),prefetch:G(Number(e.translate.imagePrefetch)||6,0,20),to:n});if((!t&&e.translate.image===!0||t&&r)&&id(),e.translate.image===!0){let a=qn();a.skip&&ya!==a.skip&&(ya=a.skip,Pt(a.skip)),a.skip||(ya="")}}catch{}S&&vs()}function id(){if(!S)return;for(let t of S.querySelectorAll(".he-reader-page")){let n=Number(t.dataset.index),r=t.querySelector(".he-reader-plate img");r&&H[n]&&rt(r,H[n])}let e=se?.querySelector(".he-reader-plate img");e&&H[T]&&rt(e,H[T]),zn(H,T)}function Sa(){if(it&&(window.removeEventListener("keydown",it,!0),it=null),Fe){try{chrome.storage.onChanged.removeListener(Fe)}catch{}Fe=null}We?.disconnect(),We=null,window.clearTimeout(jn),jn=0,st&&(window.cancelAnimationFrame(st),st=0),je&&(window.removeEventListener("resize",je),je=null),Lt&&(window.visualViewport?.removeEventListener("resize",Lt),Lt=null),window.clearTimeout(Ct),Ct=0,at.clear(),me.length=0,ds(),On(),S?.remove(),S=null,se=null,_=null,B=null,ne=null,ot=null,H=[],ct=[],T=0,At="",Gn=0,Be=!1,wa=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function sd(e,t=0){let n=e.files.filter(o=>o.url),r=n.map(o=>o.url);if(r.length===0)return;if(H=r,ct=n.map(o=>o.width&&o.height&&o.width>0&&o.height>0?{w:o.width,h:o.height}:void 0),At=e.title,Zi(e.language),T=G(t,0,r.length-1),ds(),Jc().classList.add("on"),document.documentElement.classList.add("he-reading"),Gn=ss(),vs(),Wn(),it||(it=o=>{if(!S)return;let l=o.target;if(!(l&&(l.tagName==="INPUT"||l.tagName==="TEXTAREA"||l.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),Sa();return}if(L.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),L.mode==="scroll"?_?.scrollBy({top:window.innerHeight*.9}):Ce(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),L.mode==="scroll"?_?.scrollBy({top:-window.innerHeight*.9}):Ce(-1);break;case"Home":o.preventDefault(),ka(0);break;case"End":o.preventDefault(),ka(H.length-1);break;case"+":case"=":o.preventDefault(),Un(X+Bn);break;case"-":case"_":o.preventDefault(),Un(X-Bn);break;case"f":case"F":o.preventDefault(),bs();break;default:break}}},window.addEventListener("keydown",it,!0)),!Fe){Fe=(o,l)=>{l!=="local"||!o.settings||!S||Wn()};try{chrome.storage.onChanged.addListener(Fe)}catch{Fe=null}}je||(je=()=>{S&&(window.clearTimeout(Ct),Ct=window.setTimeout(()=>{if(Ct=0,!S)return;let o=ss(),l=Math.abs(o-Gn)>1;if(Gn=o,!l)return;let c=_?.querySelector(`.he-reader-page[data-index="${T}"]`),d=c&&c.offsetHeight>0?G((_.scrollTop-c.offsetTop)/c.offsetHeight,0,1):0;ps(),L.mode==="scroll"&&gs(d)},150))},window.addEventListener("resize",je),window.visualViewport&&(Lt=je,window.visualViewport.addEventListener("resize",Lt)))}var ys=Oi,Kn=!1,St=null;function xs(e){St=e}var xa=!1;async function ws(e){if(!xa){xa=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(St?t=await St():t=await new Promise(r=>{let a=Date.now(),o=window.setInterval(()=>{let l=window.__heGallery;l&&l.files.length>0?(window.clearInterval(o),r(l)):St?(window.clearInterval(o),r(null),St().then(r)):Date.now()-a>1500&&(window.clearInterval(o),r(null))},50)})),t&&t.files.length>0){sd(t,zi(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{xa=!1}}}function ls(e){try{document.documentElement.dataset.heReaderLast=e}catch{}try{sessionStorage.setItem("heReaderLast",e)}catch{}}function _s(e){if(!La||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(ys);if(n){if(fa(n)){ls("pager:"+(n.closest(".simplePagerNav")?"nav":"other"));return}ls("hit:"+(n.getAttribute("href")??"")),e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),ws(n)}}var La=!1;function ld(){let e=window.__heGallery;return!!e&&e.files.length>0}function ks(){La=U.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&ws(t.el)}Kn||(document.addEventListener("click",_s,!0),Kn=!0,Wn())}function Rt(e){La=e,Kn||(document.addEventListener("click",_s,!0),Kn=!0,Wn()),!e&&S&&Sa();let t=e&&ld();for(let n of document.querySelectorAll(ys))fa(n)||(t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending)}var cd=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,dd=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,Ca=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,ud=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function Es(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!cd.test(t.hostname)}catch{return!1}}function Jn(e){return e.id&&ud.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function hd(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?dd.test(r)?!0:Es(r):!1}if(t==="IFRAME"){let r=e;if(Jn(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let a=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(a&&Es(a))return!0;let o=r.getBoundingClientRect();return!a&&(o.width<=1||o.height<=1)||!a&&o.width===0&&o.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(Ca.test(n)||Ca.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function gd(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||Jn(t))return;let r=t.parentElement;t.remove(),t=r}}function Ts(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{Jn(r)||hd(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(Jn(r))return;let a=typeof r.className=="string"?r.className:"";a&&Ca.test(a)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let a=r.parentElement;r.remove(),n+=1,a&&gd(a)}return{removed:n}}function Ma(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var It="hitomi-enhancer-sidebar",ht="hitomi-enh-btn",Pa="hitomi-enhancer-page-css",Ms=1460,Vn=360,gt=960,v=structuredClone(U),N=null,k=null,Xn={total:0,visible:0,types:{},languages:{}},Aa=!1,Z=null,Pe=null,Y=!1,Ps={top:0,left:0},fd=null,Dt=[],Da=[],As=[],le=()=>window.innerWidth>=Ms,pd=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;if(t?.channel===de&&t?.type==="hitomi-enhancer:searchids"){Ii(Array.isArray(t.ids)?t.ids:[]);return}t?.channel!==de||t?.type!=="hitomi-enhancer:gallery"||(N=t,window.__heGallery=N,As.splice(0).forEach(n=>n(N)),ii(document,N),Rt(v.enhance.readerOverlay),v.enabled&&Bi(N,Math.min(12,v.reader.preload+3)))});function Qn(e=1500){return N&&N.fileCount>0?Promise.resolve(N):(window.postMessage({channel:de,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(N),e);As.push(r=>{window.clearTimeout(n),t(r)})}))}function Ha(){if(document.getElementById(Pa))return;let e=document.createElement("style");e.id=Pa,e.textContent=`
#${It}{position:fixed;z-index:1000;display:none;background:#fff}
#${It}.he-embedded{display:block;top:0;right:0;width:${Vn}px;height:100vh}
#${It}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Vn}px}
@media (max-width:${Ms-1}px){body.he-sidebar-on{padding-right:0}}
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
/* \u56FE\u6807\u672C\u4F53\uFF1A\u767D\u5E95\u6309\u94AE\u914D\u6DF1\u8272\u56FE\u6807\uFF1B\u6DF1\u8272\u5757\u53D8\u4F53\u4E0B\u7531\u4E0B\u9762\u7684\u89C4\u5219\u53CD\u8272\u6210\u767D\u56FE\u6807\u3002 */
html.he-compact-nav .navbar .header-table #search-button .he-search-icon{display:block;width:15px;height:15px;fill:currentColor;color:#F5F5F5;pointer-events:none}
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
`,document.head.appendChild(e)}function md(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function bd(){for(let e of document.querySelectorAll(`#${It}`))if(e!==Z)return e;return null}function Na(){if(Z?.isConnected&&Pe)return;if(bd()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}Z=document.createElement("aside"),Z.id=It,document.body.appendChild(Z);let t=Z.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Oo),t.adoptedStyleSheets=[n],md(t),Pe=document.createElement("div"),Pe.style.height="100%",t.appendChild(Pe)}function ve(){if(!Z)return;let e=le(),t=e?v.ui.sidebarOpen:Y;Z.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!pd())}function vd(){let e=[];for(let t of document.querySelectorAll(".navbar nav > ul > li")){let n=t.querySelector(":scope > a");if(!n)continue;let r=(n.textContent??"").trim();r&&e.push({label:r,href:n.getAttribute("href")??""})}return e}function Nt(){let e=document.documentElement,t=window.innerWidth<gt,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-nav-merged",t&&v.ui.navMerge),Da=t&&v.ui.navMerge?vd():[],e.classList.toggle("he-fluid",window.innerWidth>=gt),n}function Q(){if(!Pe)return;let e=le();if(!(e?v.ui.sidebarOpen:Y)){xr(null,Pe);return}xr(i(qo,{settings:v,stats:Xn,gallery:N,pageTags:Dt,siteNav:Da,labelTag:n=>kn(n,"tag",v.translate),tagPath:n=>En(n,v.translate),kindOf:n=>_i(n,v.translate),progress:k,mode:e?"embedded":"drawer",position:Ps,onPatch:n=>{v=n(v),De(v),ve(),zt(),Q()},onReplace:n=>{v=n,De(v),ve(),zt(),Q()},onDownload:()=>void zs(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(v={...v,ui:{...v.ui,sidebarOpen:!1}},De(v)):Y=!1,ve(),Q()}}),Pe)}function Zn(e){if(Na(),le())v={...v,ui:{...v.ui,sidebarOpen:!v.ui.sidebarOpen}},De(v);else{let t=e.getBoundingClientRect();Ps={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Vn),window.innerWidth-Vn-8))},Y=!Y}ve(),Q(),!N&&Ra()&&Qn().then(()=>Q())}function Hs(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Ra(){return/-\d+\.html$/.test(location.pathname)}var yd='<svg class="he-search-icon" viewBox="0 0 1029 1024" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M942.616856 1024c-21.994245 0-43.986785-8.393708-60.775908-25.182831L623.876019 740.939247c-33.578245-33.494649-33.578245-87.97357 0-121.551815 33.579951-33.579951 87.97357-33.579951 121.553521 0l257.961518 257.877922c33.578245 33.492943 33.578245 87.97357 0 121.551815C986.603641 1015.606292 964.609396 1024 942.616856 1024z" fill="currentColor"></path><path d="M429.797105 859.971244c-236.975541 0-429.797105-192.819858-429.797105-429.83805 0-236.975541 192.819858-429.75616 429.797105-429.75616S859.594209 193.157654 859.594209 430.133194C859.594209 667.151386 666.772645 859.971244 429.797105 859.971244zM429.797105 172.296218c-142.203408 0-257.877922 115.676219-257.877922 257.836977 0 142.159051 115.676219 257.920573 257.877922 257.920573s257.877922-115.761521 257.877922-257.920573C687.675026 287.972437 571.998807 172.296218 429.797105 172.296218z" fill="currentColor"></path></svg>';function xd(){let e=document.querySelector(".navbar .header-table #search-button");if(!e)return;let t=window.innerWidth<gt,n=!!e.querySelector(".he-search-icon");t&&!n?(e.dataset.heOrigText=(e.textContent??"").trim(),e.innerHTML=yd):!t&&n&&(e.textContent=e.dataset.heOrigText||"Search",delete e.dataset.heOrigText)}function ut(){let e=window.innerWidth<gt,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(xd(),e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(ht);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let a=document.createElement("li");a.id=ht,a.dataset.heMine="1";let o=document.createElement("a");if(o.textContent=Hs()?"\u589E\u5F3A":"enhance",o.setAttribute("role","button"),o.tabIndex=0,o.style.cursor="pointer",o.addEventListener("click",l=>{l.preventDefault(),Zn(o)}),a.appendChild(o),e){wd(n);return}qa(),t.appendChild(a),a.style.cssText="display:inline-block;",o.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;"}var be=null,qt=null;function qa(){be&&qt&&(be.removeEventListener("click",qt,!0),be.style.cursor="",delete be.dataset.hePanel),be=null,qt=null}function wd(e){be!==e&&(qa(),be=e,qt=t=>{t.preventDefault(),t.stopPropagation(),Zn(e)},e.dataset.hePanel="1",e.style.cursor="pointer",e.addEventListener("click",qt,!0))}function Rs(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function _d(){return Hs()?"\u4E0B\u8F7D":"Download"}function $s(e,t){e.textContent!==t&&(e.textContent=t)}function $a(e){let t=document.querySelector("#dl-button");t&&$s(t.querySelector("h1")??t,e)}var Ss=0,Ot=!1,dt="";function Oa(){return k?`${k.active?1:0}|${k.cancelled?1:0}|${k.total}|${k.done}|${k.failed}|${k.phase??""}`:""}function kd(e){window.clearTimeout(Ss),Ot=!0,$a(e),Ss=window.setTimeout(()=>{Ot=!1,dt=Oa(),za(),Ba()},3e3)}function za(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Oa();if(k?.active){dt=t,$a("\u53D6\u6D88\u4E0B\u8F7D");return}if(!Ot){if(k&&k.total>0&&t!==dt){dt=t,kd(k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}dt=t,$a(_d())}}function Ed(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(o=>o.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let a=e.querySelector(":scope > .he-dlt");return a||(a=document.createElement("span"),a.className="he-dlt",e.appendChild(a)),{wrap:n,fill:r,text:a}}function Is(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let a=document.createElement("div");a.className="ui-progressbar-overlay",t.appendChild(a)}}else r&&r.remove()}function Td(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Ga(){k?.active&&chrome.runtime.sendMessage({type:`${de}:cancel-download`}).catch(()=>{})}function Ds(){return!!k?.active||Ot}function Ns(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function Ls(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),Ga()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Sd(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Ld(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{k?.active&&(t.target?.closest?.(".he-dl-cancel")||Sd(t)&&(t.preventDefault(),Ga()))},!0))}function Ba(){let e=document.querySelector("#progressbar");if(!e)return;Ld();let t=!!k?.active;if(Ns(Ds()),!(!!k&&(t||Ot))){e.style.display!=="none"&&(e.style.display="none"),Ls(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=Ed(e);if(!r||!k)return;let a=k.total?Math.round(k.done/k.total*100):0,o=Td(k),l=o||!k.active&&!k.cancelled?"100%":`${a}%`,c=`${k.done}/${k.total}`,d=k.active?k.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==l&&(r.fill.style.width=l),Is(r.wrap,r.fill,o),Ls(e,t),$s(r.text,d),k.lastError?e.title!==k.lastError&&(e.title=k.lastError):e.title&&e.removeAttribute("title")}function Cd(e){if(!(!v.enabled||!document.querySelector("#dl-button")?.dataset.heHooked)){if(e.preventDefault(),e.stopImmediatePropagation(),k?.active){Ga();return}zs()}}function Ia(){let e=document.querySelector("#dl-button");if(!(!e||!v.enabled)){if(e.dataset.heHooked!=="1"){e.dataset.heHooked="1";let t=e.getAttribute("href");t&&(e.dataset.heHref=t),e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",Cd,!0)}za(),Ns(Ds())}}function qs(){if(!v.adblock.enabled){Ma(!1,0);return}try{let t=Ts(document);Ma(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function Md(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&Is(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Os(){let e=document.documentElement;try{Vo(),document.getElementById(Pa)?.remove()}catch{}document.getElementById(ht)?.remove(),Z?.remove(),Z=null,Pe=null,document.getElementById("hitomi-enhancer-worker")?.remove();try{Rt(!1)}catch{}try{ga(!1)}catch{}try{ri()}catch{}try{Xo(document)}catch{}try{Ti(document)}catch{}try{Md()}catch{}let t=document.querySelector("#dl-button");t&&(t.dataset.heHref&&(t.setAttribute("href",t.dataset.heHref),delete t.dataset.heHref),delete t.dataset.heHooked,t.style.cursor="",t.style.userSelect=""),document.querySelectorAll(".gallery-content > div").forEach(n=>{n.style.display&&(n.style.display=""),n.classList.remove("he-filtered")}),qa(),e.classList.remove("he-reading","he-compact-nav","he-fluid","he-nav-merged"),document.body.classList.remove("he-sidebar-on","he-sticky"),Dt=[],Da=[],Y=!1,["heOff","heDup","heLayoutWarn","hePicking","heTr","heTrLog","heMt","heReaderHooked","heReaderPending","heSeamlessAdded","heSeamlessImg","heError"].forEach(n=>delete e.dataset[n]),e.dataset.heOff="1"}var $t=!0;function zt(){try{if(!v.enabled){$t&&($t=!1,Os());return}$t||($t=!0,delete document.documentElement.dataset.heOff,pn(),Ha(),zr(),Rs(),Na(),Nt(),ut(),Ia(),ve()),pn(),Ha(),Nt()&&ut(),qs();let e=qr(document,v);Xn=e.stats,Aa=e.allHidden,Uo(n=>{Xn=n.stats,Aa=n.allHidden,(le()?v.ui.sidebarOpen:Y)&&Q(),Cs()}),fn(document,v.highlight);let t=Object.values(v.filter.pagesByType??{}).some(n=>n&&(n.min>0||n.max>0));si(document,v.enhance,v.filter.minPages>0||v.filter.maxPages>0||t),Dt=Jo(document).map(n=>({...n,label:kn(n.slug,n.kind,v.translate)})),ga(v.enhance.seamless,v.enhance.seamlessPages),Rt(v.enhance.readerOverlay),oa(document,v.translate).then(()=>{Dt=Dt.map(n=>({...n,label:kn(n.slug,n.kind,v.translate)})),(le()?v.ui.sidebarOpen:Y)&&Q()}),Zo(),(le()?v.ui.sidebarOpen:Y)&&Q(),Cs()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Pd(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Cs(){if(!v.filter.enabled||!v.filter.autoNext||!Aa||!Pd())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function zs(){if(N||(N=await Qn(2e3)),!N)return;let t=(v.download.format==="avif"&&N.filesAvif.some(n=>n.url)?N.filesAvif:N.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:N.title,files:t,concurrency:v.download.concurrency,archive:v.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>{if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(Ra()&&!N&&(N=await Qn(2e3)),n({gallery:N,stats:Xn,isDetail:Ra()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),a=Ad(r);return a&&window.open(a,"_blank","noopener"),n({ok:!!a,url:a}),!1}return!1});function Ad(e){let t=o=>{let l=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(o);if(!l)return null;try{return decodeURIComponent(l[2])}catch{return l[2]}},n=e?t(e):null;if(n)return En(n,v.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),a=r?t(r.getAttribute("href")??""):null;return a?En(a,v.translate):null}chrome.storage.onChanged.addListener((e,t)=>{if(t==="local"&&(e.downloadProgress&&(k=e.downloadProgress.newValue??null,za(),Ba()),e.settings&&(v=kt(e.settings.newValue),zt(),ve()),e["ui:openPanelAt"])){let n=document.getElementById(ht);if(n)Zn(n);else if(v.enabled){ut();let r=document.getElementById(ht);r&&Zn(r)}}});async function Hd(){v=await Xe(),k=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,dt=Oa(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(d=>{fd=d?.windowId??null}).catch(()=>{});let t=v.enabled;Rt(t&&v.enhance.readerOverlay),t?(pn(),Ha(),zr(),Rs(),Na(),Nt(),ut(),Ia(),Ba(),ve(),Q()):($t=!1,Os()),zt();let n=0,r=-1;new MutationObserver(()=>{n||v.enabled&&(n=window.setTimeout(()=>{if(n=0,!v.enabled)return;ut(),Ia(),qs();let d=document.querySelector(".gallery-content");if(!d)return;let u=d.children.length;u!==r&&(r=u,Zr(),zt())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,l=le(),c=window.innerWidth<gt;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{if(!v.enabled)return;let d=le(),u=window.innerWidth<gt;d!==l&&(l=d,Y=!1),(u!==c||d!==c)&&(c=u,Nt(),ut()),Nt(),ve(),Q()},200)}),document.addEventListener("click",d=>{if(le()||!Y)return;let u=d.composedPath();if(Z&&u.includes(Z))return;let f=document.getElementById(ht);f&&u.includes(f)||be&&u.includes(be)||(Y=!1,ve(),Q())},!0)}xs(()=>Qn(1500));ks();oi(()=>{try{fn(document,v.highlight),oa(document,v.translate).then(()=>{(le()?v.ui.sidebarOpen:Y)&&Q()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});Hd();})();
