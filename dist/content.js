"use strict";(()=>{var Qt,P,oo,el,ke,to,io,so,cr,Kt,mt,lo,hr,dr,ur,tl,Xt={},Vt=[],nl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,en=Array.isArray;function de(e,t){for(var n in t)e[n]=t[n];return e}function gr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function rl(e,t,n){var r,a,o,l={};for(o in t)o=="key"?r=t[o]:o=="ref"?a=t[o]:l[o]=t[o];if(arguments.length>2&&(l.children=arguments.length>3?Qt.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)l[o]===void 0&&(l[o]=e.defaultProps[o]);return Yt(e,l,r,a,null)}function Yt(e,t,n,r,a){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++oo,__i:-1,__u:0};return a==null&&P.vnode!=null&&P.vnode(o),o}function X(e){return e.children}function Jt(e,t){this.props=e,this.context=t}function Re(e,t){if(t==null)return e.__?Re(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Re(e):null}function al(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],a=[],o=de({},t);o.__v=t.__v+1,P.vnode&&P.vnode(o),fr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??Re(t),!!(32&t.__u),a),o.__v=t.__v,o.__.__k[o.__i]=o,fo(r,o,a),t.__e=t.__=null,o.__e!=n&&co(o)}}function co(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),co(e)}function no(e){(!e.__d&&(e.__d=!0)&&ke.push(e)&&!Zt.__r++||to!=P.debounceRendering)&&((to=P.debounceRendering)||io)(Zt)}function Zt(){try{for(var e,t=1;ke.length;)ke.length>t&&ke.sort(so),e=ke.shift(),t=ke.length,al(e)}finally{ke.length=Zt.__r=0}}function uo(e,t,n,r,a,o,l,c,d,u,f){var y,h,m,E,M,$,R=r&&r.__k||Vt,C=t.length;for(d=ol(n,t,R,d,C),y=0;y<C;y++)(m=n.__k[y])!=null&&(h=m.__i!=-1&&R[m.__i]||Xt,m.__i=y,$=fr(e,m,h,a,o,l,c,d,u,f),E=m.__e,m.ref&&h.ref!=m.ref&&(h.ref&&pr(h.ref,null,m),f.push(m.ref,m.__c||E,m)),M==null&&E!=null&&(M=E),4&m.__u?(d=ho(m,d,e),h.__e&&(h.__e=null)):typeof m.type=="function"&&$!==void 0?d=$:E&&(d=E.nextSibling),m.__u&=-7);return n.__e=M,d}function ol(e,t,n,r,a){var o,l,c,d,u,f=n.length,y=f,h=0;for(e.__k=new Array(a),o=0;o<a;o++)(l=t[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[o]=Yt(null,l,null,null,null):en(l)?l=e.__k[o]=Yt(X,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[o]=Yt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[o]=l,d=o+h,l.__=e,l.__b=e.__b+1,c=null,(u=l.__i=il(l,n,d,y))!=-1&&(y--,(c=n[u])&&(c.__u|=2)),c==null||c.__v==null?(u==-1&&(a>f?h--:a<f&&h++),typeof l.type!="function"&&(l.__u|=4)):u!=d&&(u==d-1?h--:u==d+1?h++:(u>d?h--:h++,l.__u|=4))):e.__k[o]=null;if(y)for(o=0;o<f;o++)(c=n[o])!=null&&!(2&c.__u)&&(c.__e==r&&(r=Re(c)),mo(c,c));return r}function ho(e,t,n){var r,a;if(typeof e.type=="function"){for(r=e.__k,a=0;r&&a<r.length;a++)r[a]&&(r[a].__=e,t=ho(r[a],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Re(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function il(e,t,n,r){var a,o,l,c=e.key,d=e.type,u=t[n],f=u!=null&&(2&u.__u)==0;if(u===null&&c==null||f&&c==u.key&&d==u.type)return n;if(r>(f?1:0)){for(a=n-1,o=n+1;a>=0||o<t.length;)if((u=t[l=a>=0?a--:o++])!=null&&!(2&u.__u)&&c==u.key&&d==u.type)return l}return-1}function ro(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||nl.test(t)?n:n+"px"}function Wt(e,t,n,r,a){var o,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||ro(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||ro(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(lo,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[mt]=r[mt]:(n[mt]=hr,e.addEventListener(t,o?ur:dr,o)):e.removeEventListener(t,o?ur:dr,o);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function ao(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Kt]==null)t[Kt]=hr++;else if(t[Kt]<n[mt])return;return n(P.event?P.event(t):t)}}}function fr(e,t,n,r,a,o,l,c,d,u){var f,y,h,m,E,M,$,R,C,W,ye,ee,xe,ht,Ae,_e,Y=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),o=[c=t.__e=n.__e]),(f=P.__b)&&f(t);e:if(typeof Y=="function"){y=l.length;try{if(C=t.props,W=Y.prototype&&Y.prototype.render,ye=(f=Y.contextType)&&r[f.__c],ee=f?ye?ye.props.value:f.__:r,n.__c?R=(h=t.__c=n.__c).__=h.__E:(W?t.__c=h=new Y(C,ee):(t.__c=h=new Jt(C,ee),h.constructor=Y,h.render=ll),ye&&ye.sub(h),h.state||(h.state={}),h.__n=r,m=h.__d=!0,h.__h=[],h._sb=[]),W&&h.__s==null&&(h.__s=h.state),W&&Y.getDerivedStateFromProps!=null&&(h.__s==h.state&&(h.__s=de({},h.__s)),de(h.__s,Y.getDerivedStateFromProps(C,h.__s))),E=h.props,M=h.state,h.__v=t,m)W&&Y.getDerivedStateFromProps==null&&h.componentWillMount!=null&&h.componentWillMount(),W&&h.componentDidMount!=null&&h.__h.push(h.componentDidMount);else{if(W&&Y.getDerivedStateFromProps==null&&C!==E&&h.componentWillReceiveProps!=null&&h.componentWillReceiveProps(C,ee),t.__v==n.__v||!h.__e&&h.shouldComponentUpdate!=null&&h.shouldComponentUpdate(C,h.__s,ee)===!1){t.__v!=n.__v&&(h.props=C,h.state=h.__s,h.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(re){re&&(re.__=t)}),Vt.push.apply(h.__h,h._sb),h._sb=[],h.__h.length&&l.push(h),c=Re(n);break e}h.componentWillUpdate!=null&&h.componentWillUpdate(C,h.__s,ee),W&&h.componentDidUpdate!=null&&h.__h.push(function(){h.componentDidUpdate(E,M,$)})}if(h.context=ee,h.props=C,h.__P=e,h.__e=!1,xe=P.__r,ht=0,W)h.state=h.__s,h.__d=!1,xe&&xe(t),f=h.render(h.props,h.state,h.context),Vt.push.apply(h.__h,h._sb),h._sb=[];else do h.__d=!1,xe&&xe(t),f=h.render(h.props,h.state,h.context),h.state=h.__s;while(h.__d&&++ht<25);h.state=h.__s,h.getChildContext!=null&&(r=de(de({},r),h.getChildContext())),W&&!m&&h.getSnapshotBeforeUpdate!=null&&($=h.getSnapshotBeforeUpdate(E,M)),Ae=f!=null&&f.type===X&&f.key==null?po(f.props.children):f,c=uo(e,en(Ae)?Ae:[Ae],t,n,r,a,o,l,c,d,u),h.base=t.__e,t.__u&=-161,h.__h.length&&l.push(h),R&&(h.__E=h.__=null)}catch(re){if(l.length=y,t.__v=null,d||o!=null){if(re.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),t.__e=c}else if(o!=null)for(_e=o.length;_e--;)gr(o[_e])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),re.then||go(t),P.__e(re,t,n)}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=sl(n.__e,t,n,r,a,o,l,d,u);return(f=P.diffed)&&f(t),128&t.__u?void 0:c}function go(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(go))}function fo(e,t,n){for(var r=0;r<n.length;r++)pr(n[r],n[++r],n[++r]);P.__c&&P.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){P.__e(o,a.__v)}})}function po(e){return typeof e!="object"||e==null||e.__b>0?e:en(e)?e.map(po):e.constructor!==void 0?null:de({},e)}function sl(e,t,n,r,a,o,l,c,d){var u,f,y,h,m,E,M,$=n.props||Xt,R=t.props,C=t.type;if(C=="svg"?a="http://www.w3.org/2000/svg":C=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(u=0;u<o.length;u++)if((m=o[u])&&"setAttribute"in m==!!C&&(C?m.localName==C:m.nodeType==3)){e=m,o[u]=null;break}}if(e==null){if(C==null)return document.createTextNode(R);e=document.createElementNS(a,C,R.is&&R),c&&(P.__m&&P.__m(t,o),c=!1),o=null}if(C==null)$===R||c&&e.data==R||(e.data=R);else{if(o=C=="textarea"&&R.defaultValue!=null?null:o&&Qt.call(e.childNodes),!c&&o!=null)for($={},u=0;u<e.attributes.length;u++)$[(m=e.attributes[u]).name]=m.value;for(u in $)m=$[u],u=="dangerouslySetInnerHTML"?y=m:u=="children"||u in R||u=="value"&&"defaultValue"in R||u=="checked"&&"defaultChecked"in R||Wt(e,u,null,m,a);for(u in R)m=R[u],u=="children"?h=m:u=="dangerouslySetInnerHTML"?f=m:u=="value"?E=m:u=="checked"?M=m:c&&typeof m!="function"||$[u]===m||Wt(e,u,m,$[u],a);if(f)c||y&&(f.__html==y.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(y&&(e.innerHTML=""),uo(t.type=="template"?e.content:e,en(h)?h:[h],t,n,r,C=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,l,o?o[0]:n.__k&&Re(n,0),c,d),o!=null)for(u=o.length;u--;)gr(o[u]);c&&C!="textarea"||(u="value",C=="progress"&&E==null?e.removeAttribute("value"):E!=null&&(E!==e[u]||C=="progress"&&!E||C=="option"&&E!=$[u])&&Wt(e,u,E,$[u],a),u="checked",M!=null&&M!=e[u]&&Wt(e,u,M,$[u],a))}return e}function pr(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(a){P.__e(a,n)}}function mo(e,t,n){var r,a;if(P.unmount&&P.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||pr(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){P.__e(o,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(a=0;a<r.length;a++)r[a]&&mo(r[a],t,n||typeof e.type!="function");n||gr(e.__e),e.__c=e.__=e.__e=void 0}function ll(e,t,n){return this.constructor(e,n)}function mr(e,t,n){var r,a,o,l;t==document&&(t=document.documentElement),P.__&&P.__(e,t),a=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],l=[],fr(t,e=(!r&&n||t).__k=rl(X,null,[e]),a||Xt,Xt,t.namespaceURI,!r&&n?[n]:a?null:t.firstChild?Qt.call(t.childNodes):null,o,!r&&n?n:a?a.__e:t.firstChild,r,l),fo(o,e,l),e.props.children=null}Qt=Vt.slice,P={__e:function(e,t,n,r){for(var a,o,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,r||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},oo=0,el=function(e){return e!=null&&e.constructor===void 0},Jt.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=de({},this.state),typeof e=="function"&&(e=e(de({},n),this.props)),e&&de(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),no(this))},Jt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),no(this))},Jt.prototype.render=X,ke=[],io=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,so=function(e,t){return e.__v.__b-t.__v.__b},Zt.__r=0,cr=Math.random().toString(8),Kt="__d"+cr,mt="__a"+cr,lo=/(PointerCapture)$|Capture$/i,hr=0,dr=ao(!1),ur=ao(!0),tl=0;var bt,I,br,bo,nn=0,To=[],q=P,vo=q.__b,yo=q.__r,xo=q.diffed,_o=q.__c,wo=q.unmount,ko=q.__;function yr(e,t){q.__h&&q.__h(I,e,nn||t),nn=0;var n=I.__H||(I.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function D(e){return nn=1,cl(So,e)}function cl(e,t,n){var r=yr(bt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):So(void 0,t),function(c){var d=r.__N?r.__N[0]:r.__[0],u=r.t(d,c);d!==u&&(r.__N=[u,r.__[1]],r.__c.setState({}))}],r.__c=I,!I.__f)){var a=function(c,d,u){if(!r.__c.__H)return!0;var f=!1,y=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){f=!0;var E=m.__[0];m.__=m.__N,m.__N=void 0,E!==m.__[0]&&(y=!0)}}),o){var h=o.call(this,c,d,u);return f?h||y:h}return!f||y};I.__f=!0;var o=I.shouldComponentUpdate,l=I.componentWillUpdate;I.componentWillUpdate=function(c,d,u){if(this.__e){var f=o;o=void 0,a(c,d,u),o=f}l&&l.call(this,c,d,u)},I.shouldComponentUpdate=a}return r.__N||r.__}function vt(e,t){var n=yr(bt++,3);!q.__s&&Lo(n.__H,t)&&(n.__=e,n.u=t,I.__H.__h.push(n))}function yt(e){return nn=5,dl(function(){return{current:e}},[])}function dl(e,t){var n=yr(bt++,7);return Lo(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function ul(){for(var e;e=To.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(tn),t.__h.some(vr),t.__h=[]}catch(n){t.__h=[],q.__e(n,e.__v)}}}q.__b=function(e){I=null,vo&&vo(e)},q.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ko&&ko(e,t)},q.__r=function(e){yo&&yo(e),bt=0;var t=(I=e.__c).__H;t&&(br===I?(t.__h=[],I.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(tn),t.__h.some(vr),t.__h=[],bt=0)),br=I},q.diffed=function(e){xo&&xo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(To.push(t)!==1&&bo===q.requestAnimationFrame||((bo=q.requestAnimationFrame)||hl)(ul)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),br=I=null},q.__c=function(e,t){t.some(function(n){try{n.__h.some(tn),n.__h=n.__h.filter(function(r){return!r.__||vr(r)})}catch(r){t.some(function(a){a.__h&&(a.__h=[])}),t=[],q.__e(r,n.__v)}}),_o&&_o(e,t)},q.unmount=function(e){wo&&wo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{tn(r)}catch(a){t=a}}),n.__H=void 0,t&&q.__e(t,n.__v))};var Eo=typeof requestAnimationFrame=="function";function hl(e){var t,n=function(){clearTimeout(r),Eo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Eo&&(t=requestAnimationFrame(n))}function tn(e){var t=I,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),I=t}function vr(e){var t=I;e.__c=e.__(),I=t}function Lo(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function So(e,t){return typeof t=="function"?t(e):t}var ue="hitomi-enhancer",Co=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Mo=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],xr=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],U={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0,image:!1,imageMaxEdge:1568,imagePrefetch:6},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...xr],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0,navMerge:!0,showHints:!0},toolbar:{quick:["adblock","translateUi","translateTags","seamless","readerOverlay"]},bridge:{enabled:!0,inject:"detail",autoJump:!1,language:"chinese"}};var _r="dl:job:",rn="dl:history",Ee="ehtag:dict",wr="adblock:subs",an="tagAuto";function G(e,t,n){return Math.min(Math.max(e,t),n)}function Po(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,a]of Object.entries(t)){let o=e[r];Array.isArray(o)?n[r]=Array.isArray(a)?a:o:o&&typeof o=="object"?n[r]=Po(o,a):a!==void 0&&(n[r]=a)}return n}function gl(e){let t=e.filter??{};return{...structuredClone(U),filter:{...U.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...U.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...U.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:G(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function xt(e){if(!e||typeof e!="object")return structuredClone(U);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return gl(t);let n=Po(structuredClone(U),t);n.enabled=n.enabled!==!1,n.download.concurrency=G(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=G(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=G(Number(n.download.historyLimit)||0,0,100),n.reader.preload=G(Number(n.reader.preload)||10,1,50),n.translate.imageMaxEdge=G(Number(n.translate.imageMaxEdge)||1568,512,4096),n.translate.image=n.translate.image===!0,n.translate.imagePrefetch=G(Number(n.translate.imagePrefetch)||6,0,20),["auto","index","google","bing"].includes(n.translate.provider)||(n.translate.provider="auto"),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=G(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let a=n.highlight[r];n.highlight[r]=(Array.isArray(a)?a:[]).filter(o=>typeof o=="string"&&o.trim().length>0).map(o=>o.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...xr]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n.ui.navMerge=n.ui.navMerge!==!1,n.ui.showHints=n.ui.showHints!==!1,n.bridge.inject!=="detailList"&&(n.bridge.inject="detail"),n.bridge.autoJump=n.bridge.autoJump===!0,n.bridge.language!=="all"&&(n.bridge.language="chinese"),n.bridge.enabled=n.bridge.enabled!==!1,n.toolbar.quick=[...new Set((Array.isArray(n.toolbar.quick)?n.toolbar.quick:[]).filter(r=>typeof r=="string"&&r.trim().length>0))].slice(0,20),n.toolbar.quick.length===0&&(n.toolbar.quick=[...U.toolbar.quick]),n}var kr="readerScrollMigrated",Er="readerFitMigrated",Tr="highlightBlockedMigrated";async function Xe(){try{let e=await chrome.storage.local.get(["settings",kr,Er,Tr]),t=xt(e.settings),n=!1;if(e[kr]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Er]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[Tr]){let r=t.filter.blacklist??[],a=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:a}},n=!0}return n&&await chrome.storage.local.set({settings:t,[kr]:!0,[Er]:!0,[Tr]:!0}),t}catch{return structuredClone(U)}}async function Ie(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Lr="title:";function oe(e){return typeof e=="string"&&e.startsWith(Lr)}function on(e){return oe(e)?e.slice(Lr.length):e}function Sr(e){let t=(e??"").replace(/\s+/g," ").trim();return t?Lr+t:""}var fl=0,Td=Array.isArray;function i(e,t,n,r,a,o){t||(t={});var l,c,d=t;if("ref"in d)for(c in d={},t)c=="ref"?l=t[c]:d[c]=t[c];var u={type:e,props:d,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--fl,__i:-1,__u:0,__source:a,__self:o};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)d[c]===void 0&&(d[c]=l[c]);return P.vnode&&P.vnode(u),u}var pl=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],ml={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},Cr=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],he=null;function O({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function bl(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Ao(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function De(e){let[t,n]=D(String(e.value)),r=yt(!1),a=yt(!1),o=yt(!1);vt(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let d=c.trim(),u=d===""?NaN:Number(d);if(!Number.isFinite(u)){n(String(e.value));return}let f=bl(u,e.min,e.max);n(String(f)),f!==e.value&&e.onChange(f)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let d=c.target;if(c.isComposing)return;let u=Ao(d.value);/^-?\d*$/.test(u)?(u!==d.value&&(d.value=u),a.current=!0,n(u)):d.value=t},onCompositionEnd:c=>{let d=c.target,u=Ao(d.value).replace(/\D/g,"");d.value=u,a.current=!0,n(u)},onBlur:c=>{r.current=!1;let d=c.target,u=a.current;if(a.current=!1,o.current){o.current=!1,n(String(e.value));return}if(!u){n(String(e.value));return}l(d.value)},onKeyDown:c=>{let d=c.target;c.key==="Enter"?d.blur():c.key==="Escape"&&(o.current=!0,d.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Ho(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function $o(e){let[t,n]=D("filter"),[r,a]=D(""),[o,l]=D(!1),c=yt(null),[d,u]=D(""),[f,y]=D(!1),[h,m]=D(""),[E,M]=D("\u8BFB\u53D6\u4E2D\u2026"),[$,R]=D([]),[C,W]=D(null),[ye,ee]=D(""),[xe,ht]=D(!1),[Ae,_e]=D(""),[Y,re]=D("\u8BFB\u53D6\u4E2D\u2026"),Is=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",Ds=s=>s&&s.count?`${s.count} \u6761\u57DF\u540D \xB7 ${new Date(s.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";vt(()=>{(async()=>{try{let s=await chrome.storage.local.get(Ee);M(Is(s[Ee]))}catch{M("\u8BFB\u53D6\u5931\u8D25")}})()},[]),vt(()=>{(async()=>{try{let s=await chrome.storage.local.get(wr);re(Ds(s[wr]))}catch{re("\u8BFB\u53D6\u5931\u8D25")}})()},[]),vt(()=>{(async()=>{try{let s=[rn];e.gallery&&s.push(`${_r}${e.gallery.galleryid}`);let g=await chrome.storage.local.get(s),p=g[rn];R(Array.isArray(p)?p:[]);let _=e.gallery?g[`${_r}${e.gallery.galleryid}`]:void 0;W(_??null)}catch{R([]),W(null)}})()},[e.progress,e.gallery]);async function Ns(){if(e.gallery){ee("");try{await chrome.runtime.sendMessage({type:`${ue}:retry-failed`,galleryid:e.gallery.galleryid}),ee("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){ee(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function qs(){y(!0),m("");try{let s=await chrome.runtime.sendMessage({type:`${ue}:dict-update`});s?.ok?(m(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),M(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{y(!1)}}async function Os(){try{await chrome.storage.local.set({[rn]:[]}),R([])}catch{}}async function zs(){ht(!0),_e("");try{let s=await chrome.runtime.sendMessage({type:`${ue}:subs-update`});s?.ok?(_e(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u62E6\u622A\u57DF\u540D`),re(`${s.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):_e(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){_e(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{ht(!1)}}function Gs(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},g=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),p=URL.createObjectURL(g),_=document.createElement("a");_.href=p,_.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,_.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),u("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Fs(s){let g=s.target,p=g.files?.[0];if(g.value="",!!p)try{let _=JSON.parse(await p.text()),A=xt(_.settings??_);e.onReplace(A),u("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{u("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let b=e.settings,{stats:Ot,gallery:zt,progress:z}=e,Oa=z&&z.total>0?Math.round(z.done/z.total*100):0,Ke=(s,g)=>e.onPatch(p=>({...p,filter:{...p.filter,[s]:g}})),He=(s,g)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[s]:g}})),we=(s,g)=>e.onPatch(p=>({...p,reader:{...p.reader,[s]:g}})),za=(s,g)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[s]:g}})),Zn=(s,g)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[s]:g}})),Ga=(s,g)=>s.includes(g)?s.filter(p=>p!==g):[...s,g],js=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(g=>({ok:!1,error:String(g)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[ce,Gt]=D(null),[Fa,Qn]=D(""),[Ft,Bs]=D(!1),[Us,er]=D(!1),[ja,$e]=D(null),gt=e.pageTags,Ba=s=>oe(s)?on(s):e.labelTag(s),ft=s=>oe(s)?"":e.tagPath(s),Ua=s=>{let g=new Map;for(let p of s){let _=oe(p)?"title":e.kindOf(p)||"tag",A=g.get(_);A?A.push(p):g.set(_,[p])}return[...g.entries()].sort((p,_)=>Bt(p[0])-Bt(_[0])||_[1].length-p[1].length).map(([p,_])=>({kind:p,slugs:_}))},[tr,Wa]=D({}),Ws=new Set([...b.highlight.favorite,...b.highlight.disliked,...b.highlight.blocked]),jt=gt.filter(s=>!Ws.has(s.slug)),Ka=["tag","title","artist","series","character","type","language","group","circle"],Ya={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},Bt=s=>{let g=Ka.indexOf(s);return g<0?Ka.length:g},nr=[...jt].sort((s,g)=>Bt(s.kind)-Bt(g.kind)||g.count-s.count||s.slug.localeCompare(g.slug)).reduce((s,g)=>{let p=s[s.length-1];return p&&p.kind===g.kind?p.tags.push(g):s.push({kind:g.kind,tags:[g]}),s},[]),rr=nr.filter(s=>s.kind==="tag"),Ks=nr.length>rr.length,Ja=s=>!he&&!!s.dataTransfer&&[...s.dataTransfer.types].some(g=>g==="text/uri-list"||g==="application/x-he-title"||g==="text/plain"),Ys=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,Xa=s=>{let g=s.dataTransfer;if(!g)return null;let p=g.getData("application/x-he-title");if(p)return p.trim()||null;for(let J of["text/plain","text/uri-list"]){let ae=g.getData(J);if(ae&&oe(ae.trim()))return ae.trim()}let _=g.getData("text/uri-list")||g.getData("text/plain");if(!_)return null;let A=Ys.exec(_.trim());if(!A)return null;try{return decodeURIComponent(A[1])}catch{return A[1]}},Ut=(s,g,p)=>{e.onPatch(_=>{let A={..._.highlight};for(let J of["favorite","disliked","blocked"]){let ae=A[J].filter(sr=>sr!==g);A[J]=J===s&&p?[...ae,g]:ae}return{..._,highlight:A}})},ar=(s,g)=>Ut(s,g,!1),Va=(s,g)=>{let p=g||he?.slug||null;if(he=null,$e(null),!!p){if(s==="page"){e.onPatch(_=>{let A={..._.highlight};for(let J of["favorite","disliked","blocked"])A[J]=A[J].filter(ae=>ae!==p);return{..._,highlight:A}});return}Ut(s,p,!0)}},pt=b.highlight.picking,Za=gt.filter(s=>{let g=Fa.trim().toLowerCase();return g?s.slug.toLowerCase().includes(g)||s.label.toLowerCase().includes(g):!0}),Js=ce?Cr.find(s=>s.key===ce).title:"",Qa=s=>Zn("picking",pt===s?"off":s),Xs=s=>{let g=b.highlight[s].length;g!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${Cr.find(p=>p.key===s).title}\u5417\uFF1F\u5171 ${g} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&Zn(s,[])},or=r.trim().toLowerCase(),ir=Mo.filter(s=>!or||s.label.toLowerCase().includes(or)||s.key.includes(or)),Vs=o||r?ir:ir.slice(0,8);return i("div",{class:`${e.mode==="embedded"?"panel embedded":"panel drawer"}${b.ui.showHints?"":" no-hints"}`,style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:b.enabled?"master on":"master off",onClick:()=>e.onPatch(s=>({...s,enabled:!s.enabled})),title:"\u5DE5\u5177\u680F\u9762\u677F\uFF08\u70B9\u6269\u5C55\u56FE\u6807\uFF09\u91CC\u4E5F\u6709\u540C\u4E00\u4E2A\u603B\u5F00\u5173",children:b.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:pl.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),e.siteNav.length>0?i("div",{class:"sitenav",children:[i("div",{class:"sec",children:["\u7AD9\u5185\u5BFC\u822A",i("em",{children:"\u9876\u680F\u5DF2\u6536\u8FDB\u8FD9\u91CC"})]}),i("div",{class:"sitenav-links",children:e.siteNav.map(s=>s.href?i("a",{class:"sitenav-link",href:s.href,title:s.href,children:s.label},s.label):i("span",{class:"sitenav-link static",title:"\u7AD9\u70B9\u7528\u4E0B\u62C9\u83DC\u5355\u5C55\u793A\uFF0C\u8BF7\u5728\u5BBD\u5C4F\u4E0B\u4F7F\u7528",children:s.label},s.label))})]}):null,t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(O,{checked:b.filter.enabled,onChange:s=>Ke("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Ot.visible," / ",Ot.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Ho,{options:Co.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:b.filter.types,counts:Ot.types,onToggle:s=>Ke("types",Ga(b.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>a(s.target.value)}),i(Ho,{options:Vs.map(s=>({key:s.key,label:s.label,title:s.key})),selected:b.filter.languages,counts:Ot.languages,onToggle:s=>Ke("languages",Ga(b.filter.languages,s))}),!o&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",ir.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(De,{value:b.filter.minPages,min:0,max:9999,onChange:s=>Ke("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(De,{value:b.filter.maxPages,min:0,max:9999,onChange:s=>Ke("maxPages",s)})]}),i("div",{class:"hint hint-desc",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(O,{checked:b.filter.autoNext,onChange:s=>Ke("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:ja==="page"?"tagzone drop":"tagzone",onDragOver:s=>{!he&&!Ja(s)||(s.preventDefault(),$e("page"))},onDragLeave:()=>$e(s=>s==="page"?null:s),onDrop:s=>{s.preventDefault(),Va("page",Xa(s))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:jt.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),jt.length===0?i("div",{class:"hint",children:gt.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${gt.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(X,{children:[(Ft?nr:rr).map(s=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:Ya[s.kind]??s.kind}),i("div",{class:"chips",children:(Ft?s.tags:s.tags.slice(0,40)).map(g=>i("button",{class:"chip page",title:`${g.slug}${g.kind?` \xB7 ${g.kind}`:""}${g.count>1?` \xB7 \u51FA\u73B0 ${g.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{he={from:"page",slug:g.slug}},onDragEnd:()=>{he=null,$e(null)},onClick:()=>Ut("favorite",g.slug,!0),children:[g.label,g.count>1?i("em",{children:g.count}):null]},`${g.kind}:${g.slug}`))})]},s.kind)),Ft||Ks||rr.some(s=>s.tags.length>40)?i("button",{class:"more",onClick:()=>Bs(s=>!s),children:Ft?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${jt.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),Cr.map(s=>{let g=b.highlight[s.key];return i("div",{class:ja===s.key?`tagzone drop ${s.cls}`:"tagzone",onDragOver:p=>{!he&&!Ja(p)||(p.preventDefault(),$e(s.key))},onDragLeave:()=>$e(p=>p===s.key?null:p),onDrop:p=>{p.preventDefault(),Va(s.key,Xa(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[s.title,i("em",{children:g.length})]}),i("span",{class:"row-actions",children:[i("button",{class:pt===s.key?"mini on":"mini",onClick:()=>Qa(s.key),title:pt===s.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>Gt(s.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:g.length===0,onClick:()=>Xs(s.key),children:"\u6E05\u7A7A"})]})]}),g.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(tr[s.key]?Ua(g):Ua(g).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[Ya[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(_=>i("div",{class:`chip on ${s.cls}`,title:b.highlight.chipOpen?`${_} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${_} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{he={from:s.key,slug:_}},onDragEnd:()=>{he=null,$e(null)},onClick:()=>{b.highlight.chipOpen||ar(s.key,_)},onContextMenu:A=>{ft(_)&&(A.preventDefault(),A.stopPropagation(),window.open(ft(_),"_blank","noopener"))},onTouchStart:A=>{if(!ft(_))return;let J=A.touches[0];if(!J)return;let ae=J.clientX,sr=J.clientY,Ye=A.currentTarget,Je=()=>{window.clearTimeout(Zs),Ye.removeEventListener("touchmove",eo),Ye.removeEventListener("touchend",Je),Ye.removeEventListener("touchcancel",Je)},eo=Qs=>{let lr=Qs.touches[0];(!lr||Math.abs(lr.clientX-ae)>10||Math.abs(lr.clientY-sr)>10)&&Je()},Zs=window.setTimeout(()=>{Je(),window.open(ft(_),"_blank","noopener")},500);Ye.addEventListener("touchmove",eo,{passive:!0}),Ye.addEventListener("touchend",Je),Ye.addEventListener("touchcancel",Je)},children:b.highlight.chipOpen?i(X,{children:[i("a",{class:"chip-main",href:ft(_)||void 0,target:"_blank",rel:"noopener",onClick:A=>A.stopPropagation(),children:Ba(_)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:A=>{A.stopPropagation(),ar(s.key,_)},children:"\xD7"})]}):i(X,{children:[Ba(_),i("em",{children:"\xD7"})]})},_))})]},p.kind)),!tr[s.key]&&g.some(p=>!oe(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Wa(p=>({...p,[s.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",g.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,tr[s.key]&&g.some(p=>!oe(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Wa(p=>({...p,[s.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint hint-desc",children:[s.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},s.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(O,{checked:b.highlight.chipOpen,onChange:s=>Zn("chipOpen",s)})]}),i("div",{class:"hint hint-desc",children:[b.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(O,{checked:b.enhance.expandTags,onChange:s=>He("expandTags",s)})]}),i("div",{class:"hint hint-desc",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\u3002\u5173\u95ED\u65F6\u5728\u5361\u7247\u672B\u5C3E\u663E\u793A\u300C\u5C55\u5F00 +N\u300D\u6309\u94AE\uFF08\u53EA\u6709\u771F\u7684\u85CF\u4E86\u6807\u7B7E\u624D\u663E\u793A\uFF09\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\uFF0C\u4E0D\u518D\u9700\u8981\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(O,{checked:b.enhance.showPages,onChange:s=>He("showPages",s)})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00"}),i(O,{checked:b.enhance.openGalleryInNewTab,onChange:s=>He("openGalleryInNewTab",s)})]}),i("div",{class:"hint hint-desc",children:"\u5C01\u9762\u548C\u6807\u9898\u90FD\u7B97\u3002\u6253\u5F00\u540E\u5DE6\u952E\u70B9\u5361\u7247\u91CC\u7684\u4F5C\u54C1\u94FE\u63A5\u4F1A\u65B0\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\uFF0C\u4E0D\u518D\u9876\u6389\u5F53\u524D\u5217\u8868\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(O,{checked:b.enhance.pageJump,onChange:s=>He("pageJump",s)})]}),i("div",{class:"hint hint-desc",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(O,{checked:b.enhance.seamless,onChange:s=>He("seamless",s)})]}),i("div",{class:"hint hint-desc",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(De,{value:b.enhance.seamlessPages,min:1,max:50,onChange:s=>He("seamlessPages",s)})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(O,{checked:b.enhance.readerOverlay,onChange:s=>He("readerOverlay",s)})]}),i("div",{class:"hint hint-desc",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(O,{checked:b.adblock.enabled,onChange:s=>za("enabled",s)})]}),i("div",{class:"hint hint-desc",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(O,{checked:b.adblock.useSubscriptions,onChange:s=>za("useSubscriptions",s)})]}),i("div",{class:"hint hint-desc",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:Y})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:xe,onClick:zs,children:xe?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),Ae?i("div",{class:"hint",children:Ae}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:b.reader.mode==="paged"?"on":"",onClick:()=>we("mode","paged"),children:"\u5206\u9875"}),i("button",{class:b.reader.mode==="scroll"?"on":"",onClick:()=>we("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:b.reader.fit==="page"?"on":"",onClick:()=>we("fit","page"),children:"\u6574\u9875"}),i("button",{class:b.reader.fit==="width"?"on":"",onClick:()=>we("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:b.reader.fit==="height"?"on":"",onClick:()=>we("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:b.reader.fit==="original"?"on":"",onClick:()=>we("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint hint-desc",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(De,{value:b.reader.preload,min:1,max:50,onChange:s=>we("preload",s),suffix:"\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(O,{checked:b.reader.shortcuts,onChange:s=>we("shortcuts",s)})]}),i("div",{class:"hint hint-desc",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(O,{checked:b.translate.ui,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,ui:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(O,{checked:b.translate.tags,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,tags:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(O,{checked:b.translate.titles,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,titles:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:b.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:b.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:b.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:b.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:b.translate.provider==="index"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"index"}})),children:"Index"}),i("button",{class:b.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:b.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8 = Index \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Bing\u3001\u518D\u8F6C Google\u3002Index \u662F bilibili \u5B98\u65B9\u5F00\u653E\u7684\u514D\u8D39\u7AEF\u70B9\uFF0C\u514D Key \u4E14\u4E0D\u7528\u5148\u6293\u7F51\u9875\u62FF token\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(O,{checked:b.translate.offlineDict,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:E})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:f,onClick:qs,children:f?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),h?i("div",{class:"hint",children:h}):null,i("div",{class:"sec",children:["\u6F2B\u753B\u7FFB\u8BD1",i("em",{children:"vivo"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7FFB\u8BD1\u6F2B\u753B\u5185\u6587\u5B57"}),i(O,{checked:b.translate.image,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,image:s}}))})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4E0A\u4F20\u957F\u8FB9\u4E0A\u9650"}),i("span",{class:"meta",children:[b.translate.imageMaxEdge,"px"]})]}),i("div",{class:"row",children:i("input",{type:"range",min:"512",max:"2048",step:"64",value:b.translate.imageMaxEdge,onInput:s=>e.onPatch(g=>({...g,translate:{...g.translate,imageMaxEdge:Number(s.target.value)}}))})}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u53D6\u9875\u6570"}),i("span",{class:"meta",children:b.translate.imagePrefetch===0?"\u53EA\u7FFB\u5F53\u524D\u9875":`\u524D\u540E\u5404 ${b.translate.imagePrefetch} \u9875`})]}),i("div",{class:"row",children:i("input",{type:"range",min:"0",max:"20",step:"1",value:b.translate.imagePrefetch,onInput:s=>e.onPatch(g=>({...g,translate:{...g.translate,imagePrefetch:Number(s.target.value)}}))})}),i("div",{class:"hint",children:"\u6E90\u8BED\u8A00\u6309\u4F5C\u54C1\u7684\u300C\u8BED\u8A00\u300D\u6807\u7B7E\u81EA\u52A8\u51B3\u5B9A\uFF1A\u4E2D\u6587\u6216\u65E0\u6587\u5B57\u4F5C\u54C1\u76F4\u63A5\u8DF3\u8FC7\uFF08\u4E0D\u4E0A\u4F20\uFF09\uFF0C\u6CA1\u6709\u6807\u6CE8\u8BED\u8A00\u65F6\u4EA4\u7ED9 vivo \u81EA\u52A8\u8BC6\u522B\uFF0C\u6807\u7B7E\u8BED\u8A00 vivo \u4E0D\u652F\u6301\u65F6\u4E5F\u8DF3\u8FC7\u3002\u76EE\u6807\u8BED\u8A00\u6CBF\u7528\u4E0A\u9762\u7684\u300C\u8BD1\u6587\u8BED\u8A00\u300D\u3002"})]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:zt?`${zt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:b.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:b.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(O,{checked:b.download.archive==="zip",onChange:s=>e.onPatch(g=>({...g,download:{...g.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint hint-desc",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint hint-desc",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(De,{value:b.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,concurrency:s}}))})]}),i("div",{class:"hint hint-desc",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(De,{value:b.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:s}}))})]}),i("div",{class:"hint hint-desc",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:z?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!zt||zt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),z&&(z.active||z.done+z.failed>0)?i(X,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${Oa}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[z.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${z.done} \xB7 \u5931\u8D25 ${z.failed} \xB7 \u5171 ${z.total}`,z.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[Oa,"%"]})]}),z.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",z.effectiveConcurrency]}):null,z.lastError?i("div",{class:"hint err",children:z.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(O,{checked:b.download.resume,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,resume:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(C?.failedNames?.length??0)>0&&!z?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Ns,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",C?.failedNames?.length,"\uFF09"]})}):null,ye?i("div",{class:"hint",children:ye}):null,$.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:$.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",ml[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(De,{value:b.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:s}}))})]}),$.length>0?i("button",{class:"btn",onClick:Os,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Gs,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Fs}),i("div",{class:"hint hint-desc",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void js(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:["\u754C\u9762",i("em",{children:"\u770B\u677F"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u663E\u793A\u529F\u80FD\u8BF4\u660E"}),i(O,{checked:b.ui.showHints,onChange:s=>e.onPatch(g=>({...g,ui:{...g.ui,showHints:s}}))})]}),i("div",{class:"hint hint-desc",children:"\u5173\u95ED\u540E\u8BBE\u7F6E\u9762\u677F\u3001\u5DE5\u5177\u680F\u9762\u677F\u3001\u8BBE\u7F6E\u9875\u91CC\u6BCF\u9879\u529F\u80FD\u4E0B\u9762\u7684\u89E3\u91CA\u6587\u5B57\u90FD\u4F1A\u9690\u85CF\uFF0C\u53EA\u7559\u5F00\u5173\u672C\u8EAB\u3002 \u9519\u8BEF\u63D0\u793A\u3001\u7A7A\u72B6\u6001\u3001\u8FDB\u5EA6\u8FD9\u7C7B\u52A8\u6001\u6587\u6848\u4E0D\u53D7\u5F71\u54CD \u2014\u2014 \u5173\u8BF4\u660E\u4E0D\u8BE5\u8BA9\u4EBA\u770B\u4E0D\u5230\u300C\u540C\u6B65\u5931\u8D25\u300D\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),Us?i(X,{children:[i("div",{class:"resetwarn",children:[i("b",{children:"\u786E\u8BA4\u6062\u590D\u9ED8\u8BA4\uFF1F"}),"\u8FD9\u4E00\u6B65\u4E0D\u53EF\u64A4\u9500\u3002",i("br",{}),i("b",{children:"\u9AD8\u4EAE / \u559C\u6B22 / \u5C4F\u853D\u7684\u6807\u7B7E\u6E05\u5355\u4F1A\u88AB\u6E05\u7A7A"}),"\uFF0C\u7B5B\u9009\u9879\u3001\u9605\u8BFB\u5668\u504F\u597D\u3001\u754C\u9762\u5F00\u5173\u4E5F\u4E00\u5E76\u56DE\u5230\u51FA\u5382\u503C\u3002 \u7FFB\u8BD1\u7F13\u5B58\u3001\u4E0B\u8F7D\u8BB0\u5F55\u3001\u4E91\u540C\u6B65\u51ED\u636E\u4E0D\u53D7\u5F71\u54CD\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>{er(!1),e.onReplace(structuredClone(U))},children:"\u786E\u8BA4\u6062\u590D"}),i("button",{class:"btn",onClick:()=>er(!1),children:"\u53D6\u6D88"})]})]}):i("button",{class:"btn danger",onClick:()=>er(!0),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint hint-desc",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),d?i("div",{class:"hint",children:d}):null]}):null,ce?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&(Gt(null),Qn(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",Js,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{Gt(null),Qn("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:Fa,onInput:s=>Qn(s.target.value)}),gt.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):Za.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:Za.map(s=>{let g=b.highlight[ce].includes(s.slug);return i("button",{class:g?"chip on":"chip",title:s.slug,onClick:()=>{g?ar(ce,s.slug):Ut(ce,s.slug,!0)},children:s.label},`${s.kind}:${s.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:pt===ce?"btn":"mini",onClick:()=>{Qa(ce),Gt(null)},children:pt===ce?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint hint-desc",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var Ro=`:host {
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
`;var Do=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",yl=["dj","manga","acg","cg","imageset","anime"],dn=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function un(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function xl(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=dn.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=un(r[2]);t.add(o),t.add(`${a}:${o}`),a==="tag"&&o.includes(":")&&t.add(o.slice(o.indexOf(":")+1))}),[...t]}function _l(e){let t=yl.find(o=>e.classList.contains(o))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",a=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:xl(e),pages:a}}function No(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function sn(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(a=>a===r||a.endsWith(":"+r))))}function wl(e,t){return t.length===0?!1:kl(e.slugs,t)||t.some(n=>sn(n,e.slugs))}function kl(e,t){return e.some(n=>No(n,t))}function El(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>No(n,t.blacklist)))}function Rr(e,t){let n=[...e.querySelectorAll(Do)],r=t.filter,a=t.highlight?.blocked??[];Hr=t;let o={total:n.length,visible:0,types:{},languages:{}},l=0;return n.forEach(c=>{let d=_l(c);d.type&&(o.types[d.type]=(o.types[d.type]??0)+1),d.language&&(o.languages[d.language]=(o.languages[d.language]??0)+1);let u=!wl(d,a)&&!$l(c,a)&&(!r.enabled||El(d,r)),f=u?"":"none";c.style.display!==f&&(c.style.display=f),u?o.visible++:l++}),{stats:o,hidden:l,allHidden:n.length>0&&o.visible===0}}var Tl=250,Hr=null,Mr=0,qo=null;function Oo(e){qo=e}function zo(){let e=Hr?.filter;!e||e.minPages<=0&&e.maxPages<=0||Mr||(Mr=window.setTimeout(()=>{Mr=0;let t=Hr;if(!t)return;let n=Rr(document,t);try{qo?.(n),document.documentElement.dataset.heRefilter=String(Date.now())}catch{}},Tl))}var Go=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",Ir=".gallery-content > div > h1.lillie > a, #gallery-brand > a",cn=null,Io=!1,Pr=!1;function Ll(e){let t=dn.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=un(t[2]);return{slug:r,kind:n,name:r}}function Sl(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function Cl(e){let t=cn?.picking??"off";if(t==="off"||Pr)return;let n=e.target,r=n?.closest?.(Go),a=r?null:n?.closest?.(Ir);if(!r&&!a)return;let o=null;if(r){let c=Ll(r);c&&(o=c.slug)}else if(a){let c=a.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(u=>u.remove());let d=Sr(c.textContent??"");d&&(o=d)}if(!o)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let l=o;Pr=!0;try{let c=await Xe(),d=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",u=[...c.highlight[d]],f=u.indexOf(l);f>=0?u.splice(f,1):u.push(l);let y={...c,highlight:{...c.highlight,[d]:u}};await Ie(y),cn=y.highlight,hn(document,y.highlight),Sl(r??a)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{Pr=!1}}var Ml="application/x-he-title";function Dr(){Io||(Io=!0,document.addEventListener("click",e=>void Cl(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(Ir);if(!r)return;let a=Sr(qr(r));if(a)try{t.setData(Ml,a),t.setData("text/plain",a)}catch{}},!0))}function Pl(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(Go).forEach(n),document.querySelectorAll(Ir).forEach(n)}var $r=["he-fav","he-dis","he-blk"],Fo=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list, .dj-desc .he-chars",Al=Fo.split(", ").map(e=>`${e} a`).join(", "),Nr=".gallery-content > div > h1.lillie > a, #gallery-brand > a";function hn(e,t){cn=t;let n=e.querySelectorAll(Al);Pl(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...$r)),e.querySelectorAll(Nr).forEach(c=>c.classList.remove(...$r));return}let a=Ar(r),o=Ar(t.disliked??[]),l=Ar(t.favorite??[]);n.forEach(c=>{let d=dn.exec(c.getAttribute("href")??"");if(!d)return;let u=d[1].toLowerCase(),f=un(d[2]),y=[f,u==="tag"&&f.includes(":")?f.slice(f.indexOf(":")+1):f],h=a.some(M=>sn(M,y)),m=o.some(M=>sn(M,y)),E=l.some(M=>sn(M,y));c.classList.toggle("he-blk",h),c.classList.toggle("he-dis",!h&&m),c.classList.toggle("he-fav",!h&&!m&&E),(h||m||E)&&(c.title=c.title||c.textContent?.trim()||"")}),Hl(e,t)}function Ar(e){return e.filter(t=>!oe(t))}function ln(e){return e.map(on)}function Hl(e,t){let n=e.querySelectorAll(Nr);if(n.length===0)return;let r=ln(t.favorite??[]),a=ln(t.disliked??[]),o=ln(t.blocked??[]);n.forEach(l=>{let c=qr(l).toLowerCase();if(!c)return;let d=h=>h.some(m=>m.toLowerCase().split("|").map(M=>M.split("&").map($=>$.trim()).filter(Boolean)).some(M=>M.length>0&&M.every($=>c.includes($)))),u=d(o),f=!u&&d(a),y=!u&&!f&&d(r);l.classList.toggle("he-blk",u),l.classList.toggle("he-dis",f),l.classList.toggle("he-fav",y)})}function qr(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function $l(e,t){let n=ln(t);if(n.length===0)return!1;let r=e.querySelector(Nr),a=r?qr(r).toLowerCase():"";return a?n.some(o=>o.toLowerCase().split("|").map(l=>l.split("&").map(c=>c.trim()).filter(Boolean)).some(l=>l.length>0&&l.every(c=>a.includes(c)))):!1}function jo(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=dn.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=un(r[2]);if(!o||!n.closest(Fo))return;let l=t.get(o);l?l.count+=1:t.set(o,{slug:o,kind:a,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var Rl=`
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
`;function gn(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=Rl,document.head.appendChild(e)}function Bo(){document.getElementById("hitomi-enhancer-css")?.remove()}var Il=["he-pick","he-pick-fav","he-pick-dis","he-pick-blk","he-pick-flash"];function Uo(e=document){e.querySelectorAll(".he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash").forEach(t=>{t.classList.remove(...$r,...Il)}),cn=null,delete document.documentElement.dataset.hePicking}var Dl=40;function Wo(){try{let e=document.documentElement,t=[...document.querySelectorAll(Do)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,a)=>{let o=r.querySelector("h1.lillie");if(!o)return;let l=r.getBoundingClientRect(),c=o.getBoundingClientRect(),d=Math.round(c.left-l.left);d>Dl&&n.push(`#${a} h1\u504F\u79FB${d}px`);let u=r.querySelectorAll(".dj-img-cont").length;u>1&&n.push(`#${a} \u5C01\u9762\u5BB9\u5668${u}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var Nl=/-(\d+)\.html$/,ql=".relatedtags ul, .artist-list ul, .series-list ul";function Or(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function jr(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function Ol(e,t){e.querySelectorAll(ql).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(jr(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){Or(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],a=r.find(f=>(f.textContent??"").trim().replace(/\./g,"")===""&&(f.textContent??"").includes(".")),o=r.filter(f=>f.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",a&&a.classList.add("he-dots-hidden"),Or(n);return}if(n.dataset.heFold==="1"||o.length===0)return;n.dataset.heFold="1";let l=o.length;a&&a.classList.add("he-dots-hidden");let c=document.createElement("li");c.className="he-tag-toggle";let d=document.createElement("a");d.setAttribute("role","button"),d.tabIndex=0,d.textContent=`\u5C55\u5F00 +${l}`;let u=f=>{f?Or(n):jr(n),d.textContent=f?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};d.addEventListener("click",f=>{f.preventDefault(),f.stopPropagation();let y=n.dataset.heOpen!=="1";n.dataset.heOpen=y?"1":"0",u(y)}),c.appendChild(d),n.appendChild(c)})}var zl=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a";function Gl(e,t){e.querySelectorAll(zl).forEach(n=>{t?(n.target="_blank",n.rel="noopener"):(n.removeAttribute("target"),n.removeAttribute("rel"))})}function Fl(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let a=document.createElement("input");a.className="he-jump",a.type="number",a.min="1",a.placeholder="\u8DF3\u9875",a.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",a.addEventListener("keydown",o=>{if(o.key!=="Enter")return;let l=Number(a.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(a)}function jl(e){let t=e.querySelector('a[href$=".html"]'),n=t?Nl.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}var Br=!0;function Jo(e,t){if(e.dataset.hePages=String(t),zo(),!Br||e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var Ur=new Map,Ko=new Set,Wr=!1,Te=null,_t=[],zr=!1,Kr=new WeakSet;function Bl(e,t){if(t.length===0||Kr.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;Kr.add(e);let a=document.createElement("tr");a.className="he-chars-row";let o=document.createElement("td");o.textContent="\u89D2\u8272";let l=document.createElement("td");l.className="he-chars";let c=document.createElement("ul");for(let d of t){let u=document.createElement("li"),f=document.createElement("a");f.href=d.url,f.textContent=d.name,u.appendChild(f),c.appendChild(u)}l.appendChild(c),a.appendChild(o),a.appendChild(l),r.appendChild(a),fn=!0}var fn=!1;function Ul(){let e=fn;return fn=!1,e}async function Xo(){if(zr||_t.length===0)return;zr=!0;let e=_t.splice(0,30),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:Wr}),r=n?.pages??{},a=n?.chars??{};for(let{id:o,card:l}of e){let c=r[String(o)];c&&c>0&&(Ur.set(o,c),Jo(l,c),pn>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-pn))));let d=a[String(o)];d&&d.length>0&&Bl(l,d)}}catch{}finally{zr=!1,_t.length>0&&Xo()}}function Yo(e){let t=jl(e);if(!(!t||Ko.has(t))){if(Ur.has(t)){Jo(e,Ur.get(t));return}Ko.add(t),_t.push({id:t,card:e}),Xo()}}function Yr(){Te?.disconnect(),Te=null,_t=[]}function Vo(){Yr(),Wl(),document.querySelectorAll(".he-pages, .he-detail-pages, .he-tag-toggle, .he-jump").forEach(e=>e.remove()),document.querySelectorAll(".he-chars-row").forEach(e=>e.remove()),document.querySelectorAll(".relatedtags ul, .artist-list ul, .series-list ul").forEach(e=>{jr(e),delete e.dataset.heFold,delete e.dataset.heOpen}),document.querySelectorAll(".he-dots-hidden").forEach(e=>e.classList.remove("he-dots-hidden"))}function Wl(){Kr=new WeakSet,fn=!1}var pn=0;function Kl(e,t,n=!1){let r=Br!==t;if(Br=t,Wr=t,r&&!t&&e.querySelectorAll(".he-pages").forEach(l=>l.remove()),r&&t&&e.querySelectorAll("[data-he-pages]").forEach(l=>{let c=Number(l.dataset.hePages)||0;if(c>0&&!l.querySelector(".he-pages")){let d=l.querySelector("h1.lillie");if(!d)return;let u=document.createElement("em");u.className="he-pages",u.textContent=`(${c})`,d.insertBefore(u,d.firstChild)}}),!t&&!n){Te?.disconnect(),Te=null;return}Te||(Te=new IntersectionObserver(l=>{for(let c of l)c.isIntersecting&&(Yo(c.target),Te?.unobserve(c.target))},{rootMargin:"1200px"}));let a=[...e.querySelectorAll(".gallery-content > *")].filter(l=>l.querySelector('a[href$=".html"]'));a.forEach(l=>Te.observe(l)),!!document.querySelector("#gallery-brand")||(a.length>0&&pn===0&&(pn=performance.now()),a.forEach(l=>Yo(l)),Wr&&Yl())}var Gr=null,Fr=0;function Yl(){Gr||(Gr=new MutationObserver(()=>{Fr||(Fr=window.setTimeout(()=>{Fr=0,Ul()&&Zo?.()},120))}),Gr.observe(document.body,{childList:!0,subtree:!0}))}var Zo=null;function Qo(e){Zo=e}function ei(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function ti(e,t,n=!1){Ol(e,t.expandTags),Gl(e,t.openGalleryInNewTab),Fl(e,t.pageJump),Kl(e,t.showPages,n)}var Jl=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function Xl(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function ni(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let a=r[1].toLowerCase();if(a==="series")return"parody";if(Jl.has(a))return a}}function ri(e){let t=e;for(let n=0;n<2;n++)t=t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," "),t=t.replace(/<[^>]*>/g,"");return t.replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function mn(e){return e?e.includes("<")||e.includes("&lt;")?ri(e):e:""}function bn(e,t,n){if(!e?.map)return;let r=Xl(t);if(!r)return;let a=o=>o===void 0?void 0:o.includes("<")||o.includes("&lt;")?ri(o):o;if(n){let o=a(e.map[`${n.toLowerCase()}:${r}`]);if(o)return o}return a(e.map[r])}var Vl={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},oi=["female","male","mixed","other","language","type","parody","character","artist","group"];function ai(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function Jr(e,t){let n=(e??"").trim();if(!n)return"tag";let r=ii(n);if(r)return ai(r.ns);if(t){for(let a of oi)if(t[`${a}:${n.toLowerCase()}`]!==void 0)return ai(a)}return"tag"}function ii(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function Xr(e,t){let n=(e??"").trim();if(!n)return"";let r=ii(n),a,o;if(r)a=r.ns,o=r.name;else{o=n;let u="";if(t){for(let f of oi)if(t[`${f}:${o.toLowerCase()}`]!==void 0){u=f;break}}a=u||"tag"}let l=Vl[a]??"tag",d=l==="tag"&&(a==="female"||a==="male")?`${a}:${o}`:o;return`/${l}/${encodeURIComponent(d)}-all.html`}var Vr={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ve=(e,t)=>`${t}|${e}`,Zr="translateCache",fe={},si=!1,li=0;async function hi(){if(!si){try{fe=(await chrome.storage.local.get(Zr))[Zr]??{}}catch{fe={}}si=!0}}function Zl(){window.clearTimeout(li),li=window.setTimeout(()=>{chrome.storage.local.set({[Zr]:fe}).catch(()=>{})},1500)}var ge={},ci=!1,di=0,Qr=(e,t)=>`${t}|${e.toLowerCase()}`;async function Ql(){if(!ci){try{ge=(await chrome.storage.local.get(an))[an]??{}}catch{ge={}}ci=!0}}function gi(){window.clearTimeout(di),di=window.setTimeout(()=>{chrome.storage.local.set({[an]:ge}).catch(()=>{})},1200)}function ec(e){if(!e?.map)return;let t=0;for(let n of Object.keys(ge)){let r=n.indexOf("|"),a=r<0?"":n.slice(0,r),o=r<0?n:n.slice(r+1);o&&a==="zh-Hans"&&bn(e,o)&&(delete ge[n],t+=1)}t>0&&(gi(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var Ne=null,xn=null,ea=null;function fi(){return xn||(xn=(async()=>{try{Ne=(await chrome.storage.local.get(Ee))[Ee]??null}catch{Ne=null}})()),xn}fi();function pi(e){return e.offlineDict&&e.target==="zh-Hans"?Ne:null}function _n(e,t,n){let r=pi(n);if(r){let o=bn(r,e,t==="series"?"parody":t);if(o)return o}return mn(ge[Qr(e,n.target)])||e}function wn(e,t){return t.offlineDict?Xr(e,Ne?.map??null):Xr(e,null)}function mi(e,t){return t.offlineDict?Jr(e,Ne?.map??null):Jr(e,null)}async function bi(e,t){let n=[...new Set(e)].filter(a=>!fe[Ve(a,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${a?a.ok?"ok":"fail:"+(a.error??""):"undef"}`,a?.ok&&a.map){let o=Object.entries(a.map).filter(([,l])=>l);for(let[l,c]of o)fe[Ve(l,t.target)]=c;Zl(),o.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(a){r.dataset.heTrLog+=`|err:${a instanceof Error?a.message:String(a)}`}}function tc(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){let o=a.parentElement;if(!o)return NodeFilter.FILTER_REJECT;let l=o.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||o.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(a.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Vr[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let a of n){let o=a.nodeValue??"",l=o.trim(),c=Vr[l];if(!c)continue;let d=/^\s*/.exec(o)?.[0]??"",u=/\s*$/.exec(o)?.[0]??"";a.nodeValue=d+c+u}}var vi='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[Ee])){Ne=e[Ee].newValue??null,xn=Promise.resolve(),ec(Ne);for(let n of document.querySelectorAll(vi))delete n.dataset.heTr,delete n.dataset.hePending;ea?.tags&&xi(document,ea)}});function vn(e,t){e.dataset.heOrig||(e.dataset.heOrig=t)}function yi(e=document){e.querySelectorAll("a[data-he-orig]").forEach(o=>{let l=o.dataset.heOrig??"";l&&(o.textContent=l),delete o.dataset.heOrig,delete o.dataset.heTr,delete o.dataset.hePending,o.title&&o.removeAttribute("title")}),e.querySelectorAll(".he-tr-title").forEach(o=>o.remove()),e.querySelectorAll("[data-he-tr]").forEach(o=>{delete o.dataset.heTr,delete o.dataset.hePending});let t={};for(let[o,l]of Object.entries(Vr))l in t||(t[l]=o);let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let l=o.parentElement;if(!l)return NodeFilter.FILTER_REJECT;let c=l.tagName;return c==="SCRIPT"||c==="STYLE"||c==="TEXTAREA"||c==="INPUT"||l.closest("#hitomi-enhancer-sidebar, .he-reader")?NodeFilter.FILTER_REJECT:t[(o.nodeValue??"").trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),r=[],a;for(;a=n.nextNode();)r.push(a);for(let o of r){let l=o.nodeValue??"",c=t[l.trim()];if(!c)continue;let d=/^\s*/.exec(l)?.[0]??"",u=/\s*$/.exec(l)?.[0]??"";o.nodeValue=d+c+u}}function yn(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function xi(e,t){if(!t.tags)return;await hi(),await fi(),await Ql(),ea=t;let n=pi(t),r=[...e.querySelectorAll(vi)],a=[];for(let d of r){if(d.dataset.heTr||d.dataset.hePending)continue;let u=(d.textContent??"").trim();if(!u)continue;let f=u.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;d.dataset.hePending="1";let y=bn(n,f,ni(d.getAttribute("href")??""));if(y){vn(d,u),d.textContent=y+yn(u),d.title=u,d.dataset.heTr="dict",delete d.dataset.hePending;continue}let h=mn(ge[Qr(f,t.target)]);if(h){vn(d,u),d.textContent=h+yn(u),d.title=u,d.dataset.heTr="auto",delete d.dataset.hePending;continue}let m=fe[Ve(f,t.target)];m?(vn(d,u),d.textContent=m+yn(u),d.title=u,d.dataset.heTr="auto",delete d.dataset.hePending):a.push({el:d,text:f,mark:yn(u)})}let o=0,l=0;for(let d of r)d.dataset.heTr==="dict"?o+=1:d.dataset.heTr==="auto"&&(l+=1);if(document.documentElement.dataset.heDict=n?`hit:${o}`:"off",document.documentElement.dataset.heAutoTags=`hit:${l}`,a.length===0)return;chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{}),await bi(a.map(d=>d.text),t);let c=0;for(let{el:d,text:u,mark:f}of a){let y=mn(fe[Ve(u,t.target)]);if(y){vn(d,(d.textContent??"").trim()),d.textContent=y+f,d.title=u,d.dataset.heTr="auto";let h=Qr(u,t.target);ge[h]!==y&&(ge[h]=y,c+=1)}delete d.dataset.hePending}c>0&&(gi(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var nc=15;function rc(e){return!!e.querySelector(":scope > .he-tr-title")}function ac(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function ui(e,t){rc(e)||!e.isConnected||e.appendChild(ac(t))}async function oc(e,t){if(t.titles){await hi();for(let n=0;n<6;n++)if(!await ic(e,t))return}}async function ic(e,t){let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let c=r.cloneNode(!0);c.querySelector(".he-detail-pages")?.remove();let d=(c.textContent??"").trim();d.length>2&&(r.dataset.hePending="1",n.push({host:r,text:d}))}let a=[...e.querySelectorAll(".gallery-content h1.lillie")].filter(c=>!c.dataset.heTr&&!c.dataset.hePending),o=a.slice(0,nc);for(let c of o){let d=c.cloneNode(!0);d.querySelector(".he-pages")?.remove();let u=(d.textContent??"").trim();u.length<2||(c.dataset.hePending="1",n.push({host:c,text:u}))}if(n.length===0)return!1;let l=[];for(let c of n){let d=fe[Ve(c.text,t.target)];d?(ui(c.host,d),c.host.dataset.heTr="1",delete c.host.dataset.hePending):l.push(c)}if(l.length===0)return a.length>o.length;await bi(l.map(c=>c.text),t);for(let c of l){let d=fe[Ve(c.text,t.target)];d&&c.host.isConnected&&(ui(c.host,d),c.host.dataset.heTr="1"),delete c.host.dataset.hePending}return a.length>o.length}async function ta(e,t){tc(t.ui),await Promise.all([xi(e,t),oc(e,t)])}var _i=".nozomi",sc="galleryblock",lc=".html";var Qe=!1,ra=!1,Le=!1,Ti=0,j=0,kn=0,wi="",ki=0,te=10,na=-1,pe=!1,En=[],Ze=null,Tn=new Set,Ei=new Map;function sa(){for(let r of document.querySelectorAll("script[src]")){let a=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(a&&/gold-usergeneratedcontent\.net$/.test(a[1])&&!/^tn\./.test(a[1]))return a[1]}let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);return n?n[1]:"ltn.hitomi.la"}function cc(e){return e.replace(/\/\/tn\.hitomi\.la\//g,"//tn.gold-usergeneratedcontent.net/")}function aa(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",popular:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",popular:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let a=t.replace(/\.html$/i,"").split("-");if(a.length<2)return null;for(;a.length>2;)a[1]=`${a[0]}-${a[1]}`,a.shift();let o=a[0],l="",c="";if(o.includes("/")){let u=o.split("/");if(u[1]==="popular"&&(u.splice(1,1),c="popular"),u.length!==2||(l=u[0],!l||/[^A-Za-z0-9_]/.test(l)))return null;o=u[1]}let d=a[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:o,language:d,area:l,popular:c,page:n}}function dc(e,t){let n=sa(),r=[e.tag,e.language].join("-");if(!e.area)return`//${n}/${r}${_i}`;let a=[n,e.area];return e.popular&&a.push(e.popular),a.push(r),`//${a.join("/")}${_i}`}function uc(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let a=t.getInt32(r,!1);a>0&&n.push(String(a))}return n}async function hc(e,t){let n=(t-1)*25*4,r=n+25*4-1,a=await fetch(dc(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(a.status===416)return[];if(a.status!==200&&a.status!==206)throw new Error(`nozomi HTTP ${a.status}`);let o=await a.arrayBuffer(),l=uc(o);return a.status===200&&l.length>25?l.slice((t-1)*25,t*25):l}async function Li(e,t){let n=Ei.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${sc}/${t}${lc}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let a=cc(await r.text());return Ei.set(t,a),a}function gc(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&Tn.add(t[1])}}function An(){return document.querySelector(".gallery-content")}var oa=0;function Ln(){let e=oa;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let a=n.querySelector('a[href*="page="]'),o=a&&/[?&]page=(\d+)/.exec(a.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return oa=e,e}function fc(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function Si(){return document.querySelector(".page-container:not(.page-top) ul")}var Sn="",Cn="";function pc(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function ia(e,t){let n=Si();if(!n)return;Ze===null&&n.innerHTML!==Cn&&pc(n)&&(Ze=n.innerHTML);let r=l=>`<li><a href="${fc(l)}">${l}</a></li>`,a=[];e>1&&a.push(r(1)),e>4&&a.push("<li>...</li>"),e>3&&a.push(r(e-2)),e>2&&a.push(r(e-1)),a.push(`<li>${e}</li>`),t>0?(e+1<=t&&a.push(r(e+1)),e+2<=t&&a.push(r(e+2)),e+3<=t&&(e+4<=t&&a.push("<li>...</li>"),a.push(r(t)))):(a.push(r(e+1)),a.push(r(e+2)));let o=a.join("");o!==Sn&&(n.innerHTML=o,Sn=o,Cn=o),document.documentElement.dataset.heSeamlessPager=String(e)}function mc(){let e=Si();e&&Ze!==null&&(e.innerHTML=Ze),Ze=null,Sn="",Cn="",delete document.documentElement.dataset.heSeamlessPager}function Mn(){document.querySelector(".he-more")?.remove()}function bc(){if(En.length===0){j=0;return}for(let e of En.splice(0)){e.remove();let t=e.querySelector("a[href]"),n=t&&/-(\d+)\.html$/.exec(t.getAttribute("href")??"");n&&Tn.delete(n[1])}j=0,kn=0,pe=!1,delete document.documentElement.dataset.heSeamlessAdded,delete document.documentElement.dataset.heSeamlessImg,delete document.documentElement.dataset.heSeamless}function qe(e){let t=An();if(!t)return;let n=Ln(),r=e+j,a=n>0&&r>=n,o=j>=te;if(!a&&!o){Mn();return}let l=document.querySelector(".he-more");l||(l=document.createElement("div"),l.className="he-more",t.insertAdjacentElement("afterend",l));let c=t.children.length,d=a?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,u=pe?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":a?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,f=`${u}|${d}`;l.dataset.heSig!==f&&(l.dataset.heSig=f,l.innerHTML=`<button type="button" class="he-more-btn"${a?" disabled":""}>${u}</button><span class="he-more-meta">${d}</span>`)}function vc(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),te=j+1,document.documentElement.dataset.heSeamlessCap=String(te+1),pe=!1,et?Pi():la(!0))}function Ci(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++),n.loading!=="eager"&&(n.loading="eager")}),t}var ze=[],Oe=0,et=!1;function Mi(e){Qe&&(et=!0,ze=e,Oe=Math.min(e.length,document.querySelectorAll(".gallery-content > *").length),document.documentElement.dataset.heSeamlessTotal=String(e.length))}function Pn(){return et&&Oe<ze.length}async function Pi(){if(!Qe||Le||!Pn())return;let e=An();if(e){Le=!0;try{let t=ze.slice(Oe,Oe+25),n=sa(),r=await Promise.all(t.map(c=>Li(n,c).catch(()=>""))),a=document.createElement("div");a.innerHTML=r.join("");let o=[...a.children];for(let c of o)e.appendChild(c),c instanceof HTMLElement&&En.push(c);let l=o.reduce((c,d)=>c+Ci(d),0);Oe+=t.length,j++,pe=!1,document.documentElement.dataset.heSeamless=Pn()?"search:"+j:"end",document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+o.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+l),Ai()}catch(t){pe=!0,document.documentElement.dataset.heSeamless="error",console.warn("[hitomi-enhancer] \u641C\u7D22\u9875\u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",t)}finally{Le=!1}}}function Ai(){let e=An();if(!e)return;let t=!Pn(),n=j>=te;if(!t&&!n){Mn();return}let r=document.querySelector(".he-more");r||(r=document.createElement("div"),r.className="he-more",e.insertAdjacentElement("afterend",r));let a=t?`\u5DF2\u52A0\u8F7D ${Oe} / ${ze.length} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${Oe} / ${ze.length} \u4E2A\u4F5C\u54C1`,o=pe?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":t?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":"\u52A0\u8F7D\u66F4\u591A",l=o+"|"+a;r.dataset.heSig!==l&&(r.dataset.heSig=l,r.innerHTML=`<button type="button" class="he-more-btn"${t?" disabled":""}>${o}</button><span class="he-more-meta">${a}</span>`)}async function la(e=!1){if(!Qe||Le)return;let t=An();if(!t)return;let n=aa(location.href);if(!n)return;let r=Ln();if(r>0&&n.page+j>=r){document.documentElement.dataset.heSeamless="end",qe(n.page);return}if(!e&&j>=te){document.documentElement.dataset.heSeamless="cap",qe(n.page);return}Le=!0,Ti=Date.now();try{let o=n.page+j+1,l=await hc(n,o);if(l.length===0){document.documentElement.dataset.heSeamless="end",kn=o;return}let c=sa(),d=l.filter(m=>!Tn.has(m));if(d.length===0){j++,document.documentElement.dataset.heSeamless=j>=te?"cap":"dup",qe(n.page);return}let u=await Promise.all(d.map(m=>Li(c,m).catch(()=>""))),f=document.createElement("div");f.innerHTML=u.join("");let y=[...f.children];for(let m of y){t.appendChild(m),m instanceof HTMLElement&&En.push(m);let E=m.querySelector("a[href]"),M=E&&/-(\d+)\.html$/.exec(E.getAttribute("href")??"");M&&Tn.add(M[1])}let h=y.reduce((m,E)=>m+Ci(E),0);j++,kn=o,pe=!1,document.documentElement.dataset.heSeamless=j>=te?"cap":`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+y.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+h),ia(o,r),qe(n.page)}catch(o){pe=!0,document.documentElement.dataset.heSeamless="error",qe(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{Le=!1}}function Hi(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function yc(){!Qe||Le||Date.now()-Ti<700||Hi()&&(window.clearTimeout(ki),ki=window.setTimeout(()=>{et?Pi():la()},120))}function xc(){ra||(ra=!0,window.addEventListener("scroll",yc,{passive:!0}),document.addEventListener("click",vc,!0))}function ca(e,t=10){if(Qe=e,!e){document.documentElement.dataset.heSeamless="off",Mn(),mc(),bc();return}if(ra||xc(),gc(),/^\/search(\.html)?$/i.test(location.pathname)){et=Array.isArray(ze)&&ze.length>0,et&&(document.documentElement.dataset.heSeamless=Pn()?"search:"+j:"end",Ai());return}let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=a=>Math.max(0,a-1);if(n!==na&&(na=n,te=r(n)),document.documentElement.dataset.heSeamlessCap=String(te+1),wi!==location.href){wi=location.href;let a=aa(location.href);j=0,pe=!1,te=r(n),na=n,kn=a?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(te+1),Ze=null,Sn="",Cn="",oa=0,Mn(),a&&(ia(a.page,Ln()),qe(a.page));for(let o of[600,1600,3200])window.setTimeout(()=>{Qe&&!Le&&Hi()&&document.documentElement.dataset.heSeamless!=="cap"&&la()},o)}else{let a=document.documentElement.dataset.heSeamless;(!a||a==="off")&&(document.documentElement.dataset.heSeamless="on");let o=aa(location.href);o&&(ia(o.page+j,Ln()),qe(o.page))}}var $i=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function da(e){return e.closest(".simplePagerNav, .pagination, .pager")?!0:(e.getAttribute("href")??"").startsWith("#")&&e.querySelector("img")===null}function Ri(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var wt=new Map,ua=[],Ii="";function _c(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function wc(e){for(let t of e){if(wt.has(t))continue;let n=new Image;n.decoding="async",n.src=t,wt.set(t,n),ua.push(t)}for(;ua.length>12;){let t=ua.shift();t&&wt.delete(t)}try{document.documentElement.dataset.heWarm=String(wt.size)}catch{}}function Di(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=_c(e);if(r===Ii)return;Ii=r;let a=Math.max(1,Math.min(12,Math.floor(t)||6)),o=[];for(let c=0;c<a&&c<n.length;c++){let d=n[c]?.url;d&&o.push(d)}if(o.length===0)return;let l=()=>wc(o);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(l,{timeout:2e3}):window.setTimeout(l,200)}function Ni(e){return wt.has(e)}var kc={japanese:"ja",korean:"ko",english:"en",french:"fr",german:"de",spanish:"es",italian:"it",portuguese:"pt",russian:"ru",thai:"th",vietnamese:"vi",indonesian:"id",dutch:"nl",polish:"pl",hungarian:"hu",czech:"cs",slovak:"sk",turkish:"tr",swedish:"sv",danish:"da",finnish:"fi",norwegian:"no",tagalog:"tl",catalan:"ca",esperanto:"eo",latin:"la",icelandic:"is",albanian:"sq",estonian:"et",romanian:"ro",bulgarian:"bg",greek:"el",hebrew:"he",arabic:"ar",persian:"fa",hindi:"hi",ukrainian:"uk",mongolian:"mn",khmer:"km",burmese:"my",cebuano:"ceb",javanese:"jw",serbian:"sr-Latn"},qi={chinese:"\u8FD9\u672C\u6807\u6CE8\u4E3A\u4E2D\u6587\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1","textless narrative":"\u8FD9\u672C\u6807\u6CE8\u4E3A\u65E0\u6587\u5B57\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1"},Ec=new Set(["","not-applicable","unspecified","unknown","n/a"]);function zi(e){let t=String(e??"").trim().toLowerCase();if(qi[t])return{from:"",skip:qi[t],label:"\u8DF3\u8FC7"};if(Ec.has(t))return{from:"auto",skip:null,label:"\u81EA\u52A8\u8BC6\u522B"};let n=kc[t];return n?{from:n,skip:null,label:Oi(t)}:{from:"",skip:"vivo \u4E0D\u652F\u6301\u300C"+Oi(t)+"\u300D\uFF0C\u8DF3\u8FC7\u6F2B\u753B\u7FFB\u8BD1",label:"\u8DF3\u8FC7"}}var Tc={japanese:"\u65E5\u6587",korean:"\u97E9\u6587",english:"\u82F1\u6587",chinese:"\u4E2D\u6587",french:"\u6CD5\u6587",german:"\u5FB7\u6587",spanish:"\u897F\u73ED\u7259\u6587",italian:"\u610F\u5927\u5229\u6587",portuguese:"\u8461\u8404\u7259\u6587",russian:"\u4FC4\u6587",thai:"\u6CF0\u6587",vietnamese:"\u8D8A\u5357\u6587",indonesian:"\u5370\u5C3C\u6587",dutch:"\u8377\u5170\u6587",polish:"\u6CE2\u5170\u6587",hungarian:"\u5308\u7259\u5229\u6587",czech:"\u6377\u514B\u6587",slovak:"\u65AF\u6D1B\u4F10\u514B\u6587",turkish:"\u571F\u8033\u5176\u6587",swedish:"\u745E\u5178\u6587",danish:"\u4E39\u9EA6\u6587",finnish:"\u82AC\u5170\u6587",norwegian:"\u632A\u5A01\u6587",tagalog:"\u4ED6\u52A0\u7984\u6587",catalan:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u6587",esperanto:"\u4E16\u754C\u6587",latin:"\u62C9\u4E01\u6587",icelandic:"\u51B0\u5C9B\u6587",albanian:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u6587",estonian:"\u7231\u6C99\u5C3C\u4E9A\u6587",romanian:"\u7F57\u9A6C\u5C3C\u4E9A\u6587",bulgarian:"\u4FDD\u52A0\u5229\u4E9A\u6587",greek:"\u5E0C\u814A\u6587",hebrew:"\u5E0C\u4F2F\u6765\u6587",arabic:"\u963F\u62C9\u4F2F\u6587",persian:"\u6CE2\u65AF\u6587",hindi:"\u5370\u5730\u6587",ukrainian:"\u4E4C\u514B\u5170\u6587",mongolian:"\u8499\u53E4\u6587",khmer:"\u9AD8\u68C9\u6587",burmese:"\u7F05\u7538\u6587",cebuano:"\u5BBF\u52A1\u6587",javanese:"\u722A\u54C7\u6587",serbian:"\u585E\u5C14\u7EF4\u4E9A\u6587","textless narrative":"\u65E0\u6587\u5B57","not-applicable":"\u65E0\u8BED\u8A00",unspecified:"\u672A\u6307\u5B9A",auto:"\u81EA\u52A8\u8BC6\u522B"};function Oi(e){return Tc[String(e??"").toLowerCase()]||e||"\u672A\u77E5"}var Bi="hitomi-enhancer",ie=new Map,Ge=new Map,ha=new Set,Hn=new Set,B={enabled:!1,maxEdge:1568,prefetch:6,galleryLang:"",to:"zh-CHS"};function Dn(){return zi(B.galleryLang)}function Se(){return Dn().from}function $n(e){return Se()+"|"+B.to+"|"+e}function Ui(e){let t=B.enabled,n=Se(),r=B.to;B={...e,galleryLang:e.galleryLang??B.galleryLang};let a=B.to!==r||Se()!==n;return(t&&!e.enabled||t&&a)&&Nn(),a}function Wi(e){let t=String(e??"").trim().toLowerCase();if(t===B.galleryLang)return;let n=Se();B.galleryLang=t,B.enabled&&Se()!==n&&Nn()}function fa(){return B.enabled}var Gi=4,tt=1,Rn=0,In=[];function Ki(){for(;Rn<tt&&In.length>0;){let e=In.shift();e&&(Rn+=1,e())}}function Fi(e){Rn-=1,e?tt<Gi&&(tt=Math.min(Gi,tt*2)):tt=1,Ki()}function Lc(e){return new Promise((t,n)=>{In.push(()=>{e().then(r=>{Fi(!0),t(r)},r=>{Fi(!1),n(r)})}),Ki()})}var Yi="he-reader-trbadge";function Ji(e){return e.closest(".he-reader-plate")??e.parentElement}function Sc(e){if(e.dataset.trbadge==="1")return;let t=Ji(e);if(!t)return;let n=document.createElement("span");n.className=Yi,n.textContent="\u7FFB\u8BD1\u4E2D",t.appendChild(n),e.dataset.trbadge="1"}function ga(e){if(e.dataset.trbadge!=="1")return;delete e.dataset.trbadge,Ji(e)?.querySelector(":scope > ."+Yi)?.remove()}function Nn(){Ge.clear(),In.length=0,tt=1,Rn=0;for(let e of ha){let t=e.dataset.orig;t&&(e.src=t),delete e.dataset.orig,delete e.dataset.trans}for(let e of document.querySelectorAll('[data-trbadge="1"]'))ga(e);ha.clear();for(let e of ie.values())URL.revokeObjectURL(e);ie.clear(),Hn.clear(),chrome.runtime.sendMessage({type:Bi+":translate-image-clear"}).catch(()=>{})}function Cc(e,t){let n=ie.get(e);if(n)return n;let r=URL.createObjectURL(t);for(ie.set(e,r);ie.size>200;){let a=ie.keys().next();if(a.done)break;let o=ie.get(a.value);ie.delete(a.value),Hn.delete(o??""),o&&URL.revokeObjectURL(o)}return r}function Mc(e){return Hn.has(e)?Promise.resolve(!0):new Promise(t=>{let n=new Image;n.decoding="sync",n.onload=()=>{Hn.add(e),t(!0)},n.onerror=()=>t(!1),n.src=e})}async function Xi(e){let t;try{t=await Lc(()=>chrome.runtime.sendMessage({type:Bi+":translate-image",url:e,maxEdge:B.maxEdge,from:Se(),to:B.to}))}catch{return null}if(!t||!t.ok||!t.data)return null;let n=atob(t.data),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);return Cc($n(e),new Blob([r],{type:"image/jpeg"}))}async function nt(e,t){if(!B.enabled||!e||!t||!Se()||e.dataset.trans==="1")return;let n=ie.get($n(t));if(n){await ji(e,t,n);return}Sc(e);let r=$n(t),a=Ge.get(r);a||(a=Xi(t).finally(()=>Ge.delete(r)),Ge.set(r,a));let o=await a;if(!o||!e.isConnected){ga(e);return}B.enabled&&(await ji(e,t,o),ga(e))}async function ji(e,t,n){e.dataset.trans!=="1"&&(await Mc(n),!(!e.isConnected||!B.enabled)&&Pc(e,t,n))}function Pc(e,t,n){e.dataset.orig||(e.dataset.orig=t),e.dataset.trans="1",e.src=n,ha.add(e)}function qn(e,t){if(!B.enabled||!Se())return;let n=Math.max(0,B.prefetch);for(let r=0;r<=n;r++)for(let a of[t+r,t-r]){if(a<0||a>=e.length)continue;let o=e[a],l=o?$n(o):"";if(!o||ie.has(l)||Ge.has(l))continue;let c=Xi(o).finally(()=>Ge.delete(l));Ge.set(l,c),c.catch(()=>{})}}var x="he-reader",Vi="hitomi-enhancer-reader-css",Zi=.5,Qi=4,zn=.1,Ac=380,Hc=40,Gn=[300,600,1200,2400,5e3],rs=5e3,Ue=new Map,Me=new Map;function xa(e){let t=Me.get(e);t&&window.clearTimeout(t),Me.delete(e)}function as(){for(let e of Me.values())window.clearTimeout(e);Me.clear(),Ue.clear()}function os(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}var L=null,se=null,w=null,F=null,ne=null,at=null,H=[],lt=[],Ct="",T=0,V=1,S={...U.reader},ot=null,je=null,Be=null,Et=null,Tt=0,On=0,We=null,Fn=0,ba=0,Fe=!1,it=0,is=0,rt=new Map,$c=`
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
`;function Rc(){if(document.getElementById(Vi))return;let e=document.createElement("style");e.id=Vi,e.textContent=$c,(document.head||document.documentElement).appendChild(e)}function Ic(){if(Rc(),L)return L;let e=document.createElement("div");return e.className=x,e.dataset.mode=S.mode,e.dataset.fit=S.fit,e.style.setProperty("--he-zoom",String(V)),e.innerHTML=`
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
  `,document.body.appendChild(e),L=e,se=e.querySelector(".he-reader-stage"),w=e.querySelector(".he-reader-stream"),F=e.querySelector(".he-reader-img"),ne=e.querySelector(".he-reader-state"),at=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),wa()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),Ce(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),Ce(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),jn(V+zn)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),jn(V-zn)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),us()}),F&&Dc(F),se&&Nc(se),w&&qc(w),e}function Dc(e){e.addEventListener("load",()=>{!L||e.dataset.want!==String(T)||(e.style.visibility="",st("none"),e.dataset.trans!=="1"&&ls(),nt(e,H[T]??""),qn(H,T))}),e.addEventListener("error",()=>{if(!L||e.dataset.want!==String(T))return;e.style.visibility="hidden";let t=H[T]??"";if(!t){st("error");return}let n=Ue.get(t)??0;Ue.set(t,n+1);let r=Gn[Math.min(n,Gn.length-1)]??rs;st("loading"),ne&&n>0&&(ne.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${T+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),xa(t),Me.set(t,window.setTimeout(()=>{Me.delete(t),!(!L||t!==H[T])&&(e.dataset.want="",e.dataset.want=String(T),e.src=os(t,n+1))},r))})}function Nc(e){let t=0,n=0,r=0,a=!1,o=!1,l=0,c=0,d=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",u=>{Fe=!1,!(u.pointerType==="mouse"&&u.button!==0)&&(u.target?.closest?.("button")||(o=!0,a=!1,t=u.clientX,n=u.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",u=>{if(!o||u.pointerType!=="mouse"||!d())return;let f=u.clientX-t,y=u.clientY-n;!a&&Math.abs(f)+Math.abs(y)>6&&(a=!0),a&&(e.scrollLeft=l-f,e.scrollTop=c-y)}),e.addEventListener("pointercancel",()=>{o=!1,a=!1}),e.addEventListener("pointerup",u=>{let f=o;if(o=!1,!f)return;let y=u.clientX-t,h=u.clientY-n,m=Date.now()-r<600;if(u.pointerType==="mouse"){a&&(Fe=!0);return}if(S.mode==="paged"){if(Math.abs(y)>Math.abs(h)*1.2&&Math.abs(y)>40&&m){Fe=!0,Ce(y<0?1:-1);return}if(!a&&m){Fe=!0;let E=e.getBoundingClientRect();Ce(u.clientX-E.left<E.width/2?-1:1)}}}),e.addEventListener("click",u=>{if(Fe){Fe=!1;return}if(u.target?.closest?.("button"))return;if(ne?.classList.contains("err")){Bc();return}if(S.mode!=="paged")return;let f=e.getBoundingClientRect();Ce(u.clientX-f.left<f.width/2?-1:1)}),e.addEventListener("wheel",u=>{if(S.mode!=="paged")return;let f=Math.abs(u.deltaY)>=Math.abs(u.deltaX)?u.deltaY:u.deltaX;if(!f)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,E=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(f>0&&!E||f<0&&!m)return}u.preventDefault();let h=Date.now();h-ba<Ac||(ba=h,Ce(f>0?1:-1))},{passive:!1})}function qc(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Wn(n)}),e.addEventListener("scroll",()=>{it||(it=window.requestAnimationFrame(()=>{it=0,jc()}))})}function es(){if(!w)return;We?.disconnect();let e=Math.round(600*G(S.preload,1,50));We=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Wn(n.target)},{root:w,rootMargin:`${e}px 0px`,threshold:0});for(let t of w.querySelectorAll(".he-reader-page"))We.observe(t)}function Wn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=H[n];if(!r)return;e.dataset.state="loading";let a=e.querySelector(".he-reader-ph");a&&!Ni(r)&&(a.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`),e.querySelectorAll(".he-reader-plate").forEach(d=>d.remove());let o=document.createElement("div");o.className="he-reader-plate",_a(o,n);let l=document.createElement("img");l.alt=`${Ct} ${n+1}`,l.decoding="async",o.appendChild(l),l.addEventListener("load",()=>{if(e.dataset.state="loaded",zc(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),l.dataset.trans!=="1"){if(e.dataset.ar)delete e.dataset.ar,e.style.removeProperty("aspect-ratio");else if(S.fit!=="original"){let d=l.naturalWidth||0,u=l.naturalHeight||0;d>0&&u>0&&(lt[n]={w:d,h:u})}if(S.fit==="original"){let d=l.naturalWidth||0;d>0&&o.style.setProperty("--he-nat-w",`${d}px`)}}}),l.addEventListener("error",()=>{l.dataset.trbadge="0",o.querySelector(":scope > .he-reader-trbadge")?.remove(),l.remove();let d=Ue.get(r)??0;Ue.set(r,d+1);let u=Gn[Math.min(d,Gn.length-1)]??rs;e.dataset.state="loading",e.classList.remove("err");let f=e.querySelector(".he-reader-ph");f||(f=document.createElement("span"),f.className="he-reader-ph",e.appendChild(f)),f.textContent=d===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(u/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${d} \u6B21\uFF0C${Math.round(u/100)/10}s \u540E\u518D\u8BD5\u2026`,xa(r),Me.set(r,window.setTimeout(()=>{Me.delete(r),e.dataset.state="",Wn(e)},u))});let c=Ue.get(r)??0;l.src=os(r,c),e.insertBefore(o,e.firstChild),nt(l,r),qn(H,n)}var Oc=120,me=[];function zc(e){let t=me.indexOf(e);if(t>=0&&me.splice(t,1),me.push(e),me.length<=Oc)return;let n=Math.max(4,S.preload*3),r=-1,a=-1;for(let l=0;l<me.length;l++){let c=Math.abs(me[l]-T);c<=n||c>a&&(a=c,r=l)}if(r<0)return;let o=me.splice(r,1)[0];Gc(o)}function Gc(e){let t=w?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(Lt(t,e),t.querySelector(".he-reader-plate")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function va(e){if(!w)return;let t=Math.max(1,Math.round(G(S.preload,1,50)));for(let n=-t;n<=t;n++){let r=w.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&Wn(r)}}function Fc(){if(!w)return;let e=T;if(We?.disconnect(),We=null,H.length>0&&w.children.length===H.length){for(let r of w.querySelectorAll(".he-reader-page"))Lt(r,Number(r.dataset.index));es();let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),va(e);return}w.innerHTML="",me.length=0;let t=document.createDocumentFragment();for(let n=0;n<H.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n),Lt(r,n);let a=document.createElement("span");a.className="he-reader-ph",a.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(a),t.appendChild(r)}w.appendChild(t),es(),window.requestAnimationFrame(()=>{if(!w)return;let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),va(e)})}function jc(){if(!w||S.mode!=="scroll"||Date.now()<is)return;let e=w.children,t=e.length;if(t===0)return;let n=w.scrollTop+w.clientHeight/2,r=0,a=t-1,o=0;for(;r<=a;){let l=r+a>>1;e[l].offsetTop<=n?(o=l,r=l+1):a=l-1}o!==T&&(T=o,Mt())}function ss(e=0){if(!w)return;let t=w.querySelector(`.he-reader-page[data-index="${T}"]`);if(!t)return;is=Date.now()+160;let n=e>0?t.offsetTop+e*t.offsetHeight:Math.max(0,t.offsetTop-8);Math.abs(w.scrollTop-n)>4&&(w.scrollTop=n)}function st(e){ne&&(ne.classList.toggle("on",e!=="none"),ne.classList.toggle("err",e==="error"),e==="loading"?ne.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?ne.innerHTML=`<div>\u7B2C ${T+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:ne.innerHTML="")}function ls(){if(!L||!F||S.fit!=="original")return;let e=F.naturalWidth||0;e>0&&L.style.setProperty("--he-nat-w",`${e}px`)}function cs(){if(!L)return;let e=w?.clientHeight||se?.clientHeight||window.innerHeight;e>0&&L.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function ts(){return Math.round(window.visualViewport?.width||window.innerWidth||0)}function _a(e,t){let n=lt[t];n&&n.w>0&&n.h>0?e.style.setProperty("--he-ar",String(n.w/n.h)):e.style.removeProperty("--he-ar")}function Lt(e,t){let n=lt[t];if(S.fit!=="width"||!n||n.w<=0||n.h<=0){e.dataset.ar&&(delete e.dataset.ar,e.style.removeProperty("aspect-ratio"));return}e.dataset.ar="1",e.style.aspectRatio=`${n.w} / ${n.h*V}`;let r=e.querySelector(".he-reader-plate");r&&_a(r,t)}function ds(){if(!L||!F||T<0||T>=H.length)return;let e=H[T];F.dataset.want=String(T),F.alt=`${Ct} ${T+1}`,L.style.setProperty("--he-nat-w","100%");let t=F.getAttribute("src")===e&&F.complete&&F.naturalWidth>0;t?(st("none"),ls()):(st("loading"),F.src=e);let n=se?.querySelector(".he-reader-plate");n&&(_a(n,T),t&&nt(F,e)),se&&(se.scrollTop=0,se.scrollLeft=0),Mt(),Uc(T)}function Bc(){if(!F)return;let e=H[T]??"";Ue.delete(e),xa(e),F.removeAttribute("src"),F.dataset.want="",st("loading"),F.dataset.want=String(T),F.src=e}function Uc(e){if(!L)return;let t=G(S.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=H.length)continue;let a=H[r];if(!a||rt.has(a))continue;let o=new Image;o.decoding="async",o.src=a,rt.set(a,o)}for(;rt.size>Hc;){let n=rt.keys().next();if(n.done)break;rt.delete(n.value)}}function Mt(){if(!L)return;let e=L.querySelector(".he-reader-count");e&&(e.textContent=`${T+1} / ${H.length}`);let t=L.querySelector(".he-reader-title");t&&(t.textContent=Ct);let n=L.querySelector(".he-reader-badge");if(n){let o=S.fit==="page"?"\u6574\u9875":S.fit==="width"?"\u5BBD\u5EA6":S.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB",l=`${S.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${o} \xB7 ${Math.round(V*100)}%`;if(fa()){let c=Dn();l+=" \xB7 \u6F2B\u753B "+(c.skip?"\u8DF3\u8FC7":c.label)}n.textContent=l}let r=L.querySelector(".he-reader-nav.prev"),a=L.querySelector(".he-reader-nav.next");r&&(r.disabled=T<=0),a&&(a.disabled=T>=H.length-1)}function St(e){at&&(at.textContent=e,at.classList.add("on"),window.clearTimeout(Fn),Fn=window.setTimeout(()=>at?.classList.remove("on"),1200))}function ya(e,t=!1){if(H.length===0)return!1;let n=G(e,0,H.length-1);return n===T?(t||St(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(T=n,S.mode==="scroll"?(ss(),Mt(),va(T)):ds(),!0)}function Ce(e){ya(T+e)}function jn(e){let t=G(Math.round(e*10)/10,Zi,Qi);if(t===V){e>Qi?St("\u6700\u5927 4 \u500D"):e<Zi&&St("\u6700\u5C0F 0.5 \u500D");return}if(V=t,L?.style.setProperty("--he-zoom",String(V)),S.mode==="scroll"&&S.fit==="width"&&w)for(let n of w.querySelectorAll(".he-reader-page"))Lt(n,Number(n.dataset.index));if(S.mode==="scroll"&&S.fit==="original"&&w)for(let n of w.querySelectorAll(".he-reader-page")){let r=n.querySelector(".he-reader-plate");if(!r)continue;let a=lt[Number(n.dataset.index)]?.w??0;a>0&&r.style.setProperty("--he-nat-w",`${Math.round(a*V)}px`)}Mt()}async function us(){let e=L;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{St("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}var pa="";function hs(){if(L){if(L.dataset.mode=S.mode,L.dataset.fit=S.fit,L.style.setProperty("--he-zoom",String(V)),S.mode==="scroll"?Fc():ds(),cs(),S.mode==="scroll"&&w)for(let e of w.querySelectorAll(".he-reader-page"))Lt(e,Number(e.dataset.index));Mt()}}async function Bn(){try{let e=await Xe();S={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:G(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts};let t=fa(),n=e.translate.target==="zh-Hant"?"zh-CHT":e.translate.target==="en"?"en":"zh-CHS",r=Ui({enabled:e.translate.image===!0,maxEdge:G(Number(e.translate.imageMaxEdge)||1568,512,4096),prefetch:G(Number(e.translate.imagePrefetch)||6,0,20),to:n});if((!t&&e.translate.image===!0||t&&r)&&Wc(),e.translate.image===!0){let a=Dn();a.skip&&pa!==a.skip&&(pa=a.skip,St(a.skip)),a.skip||(pa="")}}catch{}L&&hs()}function Wc(){if(!L)return;for(let t of L.querySelectorAll(".he-reader-page")){let n=Number(t.dataset.index),r=t.querySelector(".he-reader-plate img");r&&H[n]&&nt(r,H[n])}let e=se?.querySelector(".he-reader-plate img");e&&H[T]&&nt(e,H[T]),qn(H,T)}function wa(){if(ot&&(window.removeEventListener("keydown",ot,!0),ot=null),je){try{chrome.storage.onChanged.removeListener(je)}catch{}je=null}We?.disconnect(),We=null,window.clearTimeout(Fn),Fn=0,it&&(window.cancelAnimationFrame(it),it=0),Be&&(window.removeEventListener("resize",Be),Be=null),Et&&(window.visualViewport?.removeEventListener("resize",Et),Et=null),window.clearTimeout(Tt),Tt=0,rt.clear(),me.length=0,as(),Nn(),L?.remove(),L=null,se=null,w=null,F=null,ne=null,at=null,H=[],lt=[],T=0,Ct="",On=0,Fe=!1,ba=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Kc(e,t=0){let n=e.files.filter(o=>o.url),r=n.map(o=>o.url);if(r.length===0)return;if(H=r,lt=n.map(o=>o.width&&o.height&&o.width>0&&o.height>0?{w:o.width,h:o.height}:void 0),Ct=e.title,Wi(e.language),T=G(t,0,r.length-1),as(),Ic().classList.add("on"),document.documentElement.classList.add("he-reading"),On=ts(),hs(),Bn(),ot||(ot=o=>{if(!L)return;let l=o.target;if(!(l&&(l.tagName==="INPUT"||l.tagName==="TEXTAREA"||l.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),wa();return}if(S.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),S.mode==="scroll"?w?.scrollBy({top:window.innerHeight*.9}):Ce(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),S.mode==="scroll"?w?.scrollBy({top:-window.innerHeight*.9}):Ce(-1);break;case"Home":o.preventDefault(),ya(0);break;case"End":o.preventDefault(),ya(H.length-1);break;case"+":case"=":o.preventDefault(),jn(V+zn);break;case"-":case"_":o.preventDefault(),jn(V-zn);break;case"f":case"F":o.preventDefault(),us();break;default:break}}},window.addEventListener("keydown",ot,!0)),!je){je=(o,l)=>{l!=="local"||!o.settings||!L||Bn()};try{chrome.storage.onChanged.addListener(je)}catch{je=null}}Be||(Be=()=>{L&&(window.clearTimeout(Tt),Tt=window.setTimeout(()=>{if(Tt=0,!L)return;let o=ts(),l=Math.abs(o-On)>1;if(On=o,!l)return;let c=w?.querySelector(`.he-reader-page[data-index="${T}"]`),d=c&&c.offsetHeight>0?G((w.scrollTop-c.offsetTop)/c.offsetHeight,0,1):0;cs(),S.mode==="scroll"&&ss(d)},150))},window.addEventListener("resize",Be),window.visualViewport&&(Et=Be,window.visualViewport.addEventListener("resize",Et)))}var gs=$i,Un=!1,kt=null;function fs(e){kt=e}var ma=!1;async function ps(e){if(!ma){ma=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(kt?t=await kt():t=await new Promise(r=>{let a=Date.now(),o=window.setInterval(()=>{let l=window.__heGallery;l&&l.files.length>0?(window.clearInterval(o),r(l)):kt?(window.clearInterval(o),r(null),kt().then(r)):Date.now()-a>1500&&(window.clearInterval(o),r(null))},50)})),t&&t.files.length>0){Kc(t,Ri(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{ma=!1}}}function ns(e){try{document.documentElement.dataset.heReaderLast=e}catch{}try{sessionStorage.setItem("heReaderLast",e)}catch{}}function ms(e){if(!ka||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(gs);if(n){if(da(n)){ns("pager:"+(n.closest(".simplePagerNav")?"nav":"other"));return}ns("hit:"+(n.getAttribute("href")??"")),e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),ps(n)}}var ka=!1;function Yc(){let e=window.__heGallery;return!!e&&e.files.length>0}function bs(){ka=U.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&ps(t.el)}Un||(document.addEventListener("click",ms,!0),Un=!0,Bn())}function Pt(e){ka=e,Un||(document.addEventListener("click",ms,!0),Un=!0,Bn()),!e&&L&&wa();let t=e&&Yc();for(let n of document.querySelectorAll(gs))da(n)||(t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending)}var Jc=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,Xc=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,Ea=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,Vc=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function vs(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!Jc.test(t.hostname)}catch{return!1}}function Kn(e){return e.id&&Vc.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function Zc(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?Xc.test(r)?!0:vs(r):!1}if(t==="IFRAME"){let r=e;if(Kn(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let a=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(a&&vs(a))return!0;let o=r.getBoundingClientRect();return!a&&(o.width<=1||o.height<=1)||!a&&o.width===0&&o.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(Ea.test(n)||Ea.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function Qc(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||Kn(t))return;let r=t.parentElement;t.remove(),t=r}}function ys(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{Kn(r)||Zc(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(Kn(r))return;let a=typeof r.className=="string"?r.className:"";a&&Ea.test(a)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let a=r.parentElement;r.remove(),n+=1,a&&Qc(a)}return{removed:n}}function Ta(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var Ht="hitomi-enhancer-sidebar",ut="hitomi-enh-btn",La="hitomi-enhancer-page-css",ks=1460,Yn=360,Dt=960,v=structuredClone(U),N=null,k=null,Jn={total:0,visible:0,types:{},languages:{}},Sa=!1,Z=null,Pe=null,K=!1,Es={top:0,left:0},ed=null,$t=[],Ha=[],Ts=[],le=()=>window.innerWidth>=ks,td=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;if(t?.channel===ue&&t?.type==="hitomi-enhancer:searchids"){Mi(Array.isArray(t.ids)?t.ids:[]);return}t?.channel!==ue||t?.type!=="hitomi-enhancer:gallery"||(N=t,window.__heGallery=N,Ts.splice(0).forEach(n=>n(N)),ei(document,N),Pt(v.enhance.readerOverlay),v.enabled&&Di(N,Math.min(12,v.reader.preload+3)))});function Vn(e=1500){return N&&N.fileCount>0?Promise.resolve(N):(window.postMessage({channel:ue,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(N),e);Ts.push(r=>{window.clearTimeout(n),t(r)})}))}function Ca(){if(document.getElementById(La))return;let e=document.createElement("style");e.id=La,e.textContent=`
#${Ht}{position:fixed;z-index:1000;display:none;background:#fff}
#${Ht}.he-embedded{display:block;top:0;right:0;width:${Yn}px;height:100vh}
#${Ht}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Yn}px}
@media (max-width:${ks-1}px){body.he-sidebar-on{padding-right:0}}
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
`,document.head.appendChild(e)}function nd(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function rd(){for(let e of document.querySelectorAll(`#${Ht}`))if(e!==Z)return e;return null}function $a(){if(Z?.isConnected&&Pe)return;if(rd()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}Z=document.createElement("aside"),Z.id=Ht,document.body.appendChild(Z);let t=Z.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Ro),t.adoptedStyleSheets=[n],nd(t),Pe=document.createElement("div"),Pe.style.height="100%",t.appendChild(Pe)}function ve(){if(!Z)return;let e=le(),t=e?v.ui.sidebarOpen:K;Z.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!td())}function ad(){let e=[];for(let t of document.querySelectorAll(".navbar nav > ul > li")){let n=t.querySelector(":scope > a");if(!n)continue;let r=(n.textContent??"").trim();r&&e.push({label:r,href:n.getAttribute("href")??""})}return e}function Rt(){let e=document.documentElement,t=window.innerWidth<Dt,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-nav-merged",t&&v.ui.navMerge),Ha=t&&v.ui.navMerge?ad():[],e.classList.toggle("he-fluid",window.innerWidth>=Dt),n}function Q(){if(!Pe)return;let e=le();if(!(e?v.ui.sidebarOpen:K)){mr(null,Pe);return}mr(i($o,{settings:v,stats:Jn,gallery:N,pageTags:$t,siteNav:Ha,labelTag:n=>_n(n,"tag",v.translate),tagPath:n=>wn(n,v.translate),kindOf:n=>mi(n,v.translate),progress:k,mode:e?"embedded":"drawer",position:Es,onPatch:n=>{v=n(v),Ie(v),ve(),qt(),Q()},onReplace:n=>{v=n,Ie(v),ve(),qt(),Q()},onDownload:()=>void Rs(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(v={...v,ui:{...v.ui,sidebarOpen:!1}},Ie(v)):K=!1,ve(),Q()}}),Pe)}function Xn(e){if($a(),le())v={...v,ui:{...v.ui,sidebarOpen:!v.ui.sidebarOpen}},Ie(v);else{let t=e.getBoundingClientRect();Es={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Yn),window.innerWidth-Yn-8))},K=!K}ve(),Q(),!N&&Ma()&&Vn().then(()=>Q())}function Ls(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Ma(){return/-\d+\.html$/.test(location.pathname)}function dt(){let e=window.innerWidth<Dt,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(ut);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let a=document.createElement("li");a.id=ut,a.dataset.heMine="1";let o=document.createElement("a");if(o.textContent=Ls()?"\u589E\u5F3A":"enhance",o.setAttribute("role","button"),o.tabIndex=0,o.style.cursor="pointer",o.addEventListener("click",l=>{l.preventDefault(),Xn(o)}),a.appendChild(o),e){od(n);return}Ra(),t.appendChild(a),a.style.cssText="display:inline-block;",o.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;"}var be=null,It=null;function Ra(){be&&It&&(be.removeEventListener("click",It,!0),be.style.cursor="",delete be.dataset.hePanel),be=null,It=null}function od(e){be!==e&&(Ra(),be=e,It=t=>{t.preventDefault(),t.stopPropagation(),Xn(e)},e.dataset.hePanel="1",e.style.cursor="pointer",e.addEventListener("click",It,!0))}function Ss(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function id(){return Ls()?"\u4E0B\u8F7D":"Download"}function Cs(e,t){e.textContent!==t&&(e.textContent=t)}function Pa(e){let t=document.querySelector("#dl-button");t&&Cs(t.querySelector("h1")??t,e)}var xs=0,Nt=!1,ct="";function Ia(){return k?`${k.active?1:0}|${k.cancelled?1:0}|${k.total}|${k.done}|${k.failed}|${k.phase??""}`:""}function sd(e){window.clearTimeout(xs),Nt=!0,Pa(e),xs=window.setTimeout(()=>{Nt=!1,ct=Ia(),Da(),qa()},3e3)}function Da(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Ia();if(k?.active){ct=t,Pa("\u53D6\u6D88\u4E0B\u8F7D");return}if(!Nt){if(k&&k.total>0&&t!==ct){ct=t,sd(k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}ct=t,Pa(id())}}function ld(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(o=>o.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let a=e.querySelector(":scope > .he-dlt");return a||(a=document.createElement("span"),a.className="he-dlt",e.appendChild(a)),{wrap:n,fill:r,text:a}}function Ms(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let a=document.createElement("div");a.className="ui-progressbar-overlay",t.appendChild(a)}}else r&&r.remove()}function cd(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Na(){k?.active&&chrome.runtime.sendMessage({type:`${ue}:cancel-download`}).catch(()=>{})}function Ps(){return!!k?.active||Nt}function As(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function _s(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),Na()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function dd(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function ud(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{k?.active&&(t.target?.closest?.(".he-dl-cancel")||dd(t)&&(t.preventDefault(),Na()))},!0))}function qa(){let e=document.querySelector("#progressbar");if(!e)return;ud();let t=!!k?.active;if(As(Ps()),!(!!k&&(t||Nt))){e.style.display!=="none"&&(e.style.display="none"),_s(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=ld(e);if(!r||!k)return;let a=k.total?Math.round(k.done/k.total*100):0,o=cd(k),l=o||!k.active&&!k.cancelled?"100%":`${a}%`,c=`${k.done}/${k.total}`,d=k.active?k.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==l&&(r.fill.style.width=l),Ms(r.wrap,r.fill,o),_s(e,t),Cs(r.text,d),k.lastError?e.title!==k.lastError&&(e.title=k.lastError):e.title&&e.removeAttribute("title")}function hd(e){if(!(!v.enabled||!document.querySelector("#dl-button")?.dataset.heHooked)){if(e.preventDefault(),e.stopImmediatePropagation(),k?.active){Na();return}Rs()}}function Aa(){let e=document.querySelector("#dl-button");if(!(!e||!v.enabled)){if(e.dataset.heHooked!=="1"){e.dataset.heHooked="1";let t=e.getAttribute("href");t&&(e.dataset.heHref=t),e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",hd,!0)}Da(),As(Ps())}}function Hs(){if(!v.adblock.enabled){Ta(!1,0);return}try{let t=ys(document);Ta(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function gd(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&Ms(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function $s(){let e=document.documentElement;try{Bo(),document.getElementById(La)?.remove()}catch{}document.getElementById(ut)?.remove(),Z?.remove(),Z=null,Pe=null,document.getElementById("hitomi-enhancer-worker")?.remove();try{Pt(!1)}catch{}try{ca(!1)}catch{}try{Vo()}catch{}try{Uo(document)}catch{}try{yi(document)}catch{}try{gd()}catch{}let t=document.querySelector("#dl-button");t&&(t.dataset.heHref&&(t.setAttribute("href",t.dataset.heHref),delete t.dataset.heHref),delete t.dataset.heHooked,t.style.cursor="",t.style.userSelect=""),document.querySelectorAll(".gallery-content > div").forEach(n=>{n.style.display&&(n.style.display="")}),Ra(),e.classList.remove("he-reading","he-compact-nav","he-fluid","he-nav-merged"),document.body.classList.remove("he-sidebar-on","he-sticky"),$t=[],Ha=[],K=!1,["heOff","heDup","heLayoutWarn","hePicking","heTr","heTrLog","heMt","heReaderHooked","heReaderPending","heSeamlessAdded","heSeamlessImg","heError"].forEach(n=>delete e.dataset[n]),e.dataset.heOff="1"}var At=!0;function qt(){try{if(!v.enabled){At&&(At=!1,$s());return}At||(At=!0,delete document.documentElement.dataset.heOff,gn(),Ca(),Dr(),Ss(),$a(),Rt(),dt(),Aa(),ve()),gn(),Ca(),Rt()&&dt(),Hs();let e=Rr(document,v);Jn=e.stats,Sa=e.allHidden,Oo(t=>{Jn=t.stats,Sa=t.allHidden,(le()?v.ui.sidebarOpen:K)&&Q(),ws()}),hn(document,v.highlight),ti(document,v.enhance,v.filter.minPages>0||v.filter.maxPages>0),$t=jo(document).map(t=>({...t,label:_n(t.slug,t.kind,v.translate)})),ca(v.enhance.seamless,v.enhance.seamlessPages),Pt(v.enhance.readerOverlay),ta(document,v.translate).then(()=>{$t=$t.map(t=>({...t,label:_n(t.slug,t.kind,v.translate)})),(le()?v.ui.sidebarOpen:K)&&Q()}),Wo(),(le()?v.ui.sidebarOpen:K)&&Q(),ws()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function fd(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function ws(){if(!v.filter.enabled||!v.filter.autoNext||!Sa||!fd())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function Rs(){if(N||(N=await Vn(2e3)),!N)return;let t=(v.download.format==="avif"&&N.filesAvif.some(n=>n.url)?N.filesAvif:N.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:N.title,files:t,concurrency:v.download.concurrency,archive:v.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>{if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(Ma()&&!N&&(N=await Vn(2e3)),n({gallery:N,stats:Jn,isDetail:Ma()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),a=pd(r);return a&&window.open(a,"_blank","noopener"),n({ok:!!a,url:a}),!1}return!1});function pd(e){let t=o=>{let l=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(o);if(!l)return null;try{return decodeURIComponent(l[2])}catch{return l[2]}},n=e?t(e):null;if(n)return wn(n,v.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),a=r?t(r.getAttribute("href")??""):null;return a?wn(a,v.translate):null}chrome.storage.onChanged.addListener((e,t)=>{if(t==="local"&&(e.downloadProgress&&(k=e.downloadProgress.newValue??null,Da(),qa()),e.settings&&(v=xt(e.settings.newValue),qt(),ve()),e["ui:openPanelAt"])){let n=document.getElementById(ut);if(n)Xn(n);else if(v.enabled){dt();let r=document.getElementById(ut);r&&Xn(r)}}});async function md(){v=await Xe(),k=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,ct=Ia(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(d=>{ed=d?.windowId??null}).catch(()=>{});let t=v.enabled;Pt(t&&v.enhance.readerOverlay),t?(gn(),Ca(),Dr(),Ss(),$a(),Rt(),dt(),Aa(),qa(),ve(),Q()):(At=!1,$s()),qt();let n=0,r=-1;new MutationObserver(()=>{n||v.enabled&&(n=window.setTimeout(()=>{if(n=0,!v.enabled)return;dt(),Aa(),Hs();let d=document.querySelector(".gallery-content");if(!d)return;let u=d.children.length;u!==r&&(r=u,Yr(),qt())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,l=le(),c=window.innerWidth<Dt;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{if(!v.enabled)return;let d=le(),u=window.innerWidth<Dt;d!==l&&(l=d,K=!1),(u!==c||d!==c)&&(c=u,Rt(),dt()),Rt(),ve(),Q()},200)}),document.addEventListener("click",d=>{if(le()||!K)return;let u=d.composedPath();if(Z&&u.includes(Z))return;let f=document.getElementById(ut);f&&u.includes(f)||be&&u.includes(be)||(K=!1,ve(),Q())},!0)}fs(()=>Vn(1500));bs();Qo(()=>{try{hn(document,v.highlight),ta(document,v.translate).then(()=>{(le()?v.ui.sidebarOpen:K)&&Q()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});md();})();
