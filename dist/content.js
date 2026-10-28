"use strict";(()=>{var Mt,C,uo,Oi,me,io,fo,go,Sn,Et,et,ho,Pn,Ln,Cn,zi,Lt={},Ct=[],qi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,At=Array.isArray;function ie(e,t){for(var n in t)e[n]=t[n];return e}function Mn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Gi(e,t,n){var r,o,a,s={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:s[a]=t[a];if(arguments.length>2&&(s.children=arguments.length>3?Mt.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)s[a]===void 0&&(s[a]=e.defaultProps[a]);return Tt(e,s,r,o,null)}function Tt(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++uo,__i:-1,__u:0};return o==null&&C.vnode!=null&&C.vnode(a),a}function V(e){return e.children}function St(e,t){this.props=e,this.context=t}function Ce(e,t){if(t==null)return e.__?Ce(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Ce(e):null}function Fi(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=ie({},t);a.__v=t.__v+1,C.vnode&&C.vnode(a),An(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??Ce(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,yo(r,a,o),t.__e=t.__=null,a.__e!=n&&po(a)}}function po(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),po(e)}function lo(e){(!e.__d&&(e.__d=!0)&&me.push(e)&&!Pt.__r++||io!=C.debounceRendering)&&((io=C.debounceRendering)||fo)(Pt)}function Pt(){try{for(var e,t=1;me.length;)me.length>t&&me.sort(go),e=me.shift(),t=me.length,Fi(e)}finally{me.length=Pt.__r=0}}function mo(e,t,n,r,o,a,s,c,u,d,g){var b,f,m,k,L,H,$=r&&r.__k||Ct,T=t.length;for(u=Bi(n,t,$,u,T),b=0;b<T;b++)(m=n.__k[b])!=null&&(f=m.__i!=-1&&$[m.__i]||Lt,m.__i=b,H=An(e,m,f,o,a,s,c,u,d,g),k=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&Hn(f.ref,null,m),g.push(m.ref,m.__c||k,m)),L==null&&k!=null&&(L=k),4&m.__u?(u=bo(m,u,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&H!==void 0?u=H:k&&(u=k.nextSibling),m.__u&=-7);return n.__e=L,u}function Bi(e,t,n,r,o){var a,s,c,u,d,g=n.length,b=g,f=0;for(e.__k=new Array(o),a=0;a<o;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[a]=Tt(null,s,null,null,null):At(s)?s=e.__k[a]=Tt(V,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[a]=Tt(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[a]=s,u=a+f,s.__=e,s.__b=e.__b+1,c=null,(d=s.__i=ji(s,n,u,b))!=-1&&(b--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>g?f--:o<g&&f++),typeof s.type!="function"&&(s.__u|=4)):d!=u&&(d==u-1?f--:d==u+1?f++:(d>u?f--:f++,s.__u|=4))):e.__k[a]=null;if(b)for(a=0;a<g;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=Ce(c)),xo(c,c));return r}function bo(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=bo(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Ce(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ji(e,t,n,r){var o,a,s,c=e.key,u=e.type,d=t[n],g=d!=null&&(2&d.__u)==0;if(d===null&&c==null||g&&c==d.key&&u==d.type)return n;if(r>(g?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[s=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&u==d.type)return s}return-1}function so(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||qi.test(t)?n:n+"px"}function kt(e,t,n,r,o){var a,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||so(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||so(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(ho,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[et]=r[et]:(n[et]=Pn,e.addEventListener(t,a?Cn:Ln,a)):e.removeEventListener(t,a?Cn:Ln,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function co(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Et]==null)t[Et]=Pn++;else if(t[Et]<n[et])return;return n(C.event?C.event(t):t)}}}function An(e,t,n,r,o,a,s,c,u,d){var g,b,f,m,k,L,H,$,T,j,fe,J,ge,Je,Te,he,U=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),a=[c=t.__e=n.__e]),(g=C.__b)&&g(t);e:if(typeof U=="function"){b=s.length;try{if(T=t.props,j=U.prototype&&U.prototype.render,fe=(g=U.contextType)&&r[g.__c],J=g?fe?fe.props.value:g.__:r,n.__c?$=(f=t.__c=n.__c).__=f.__E:(j?t.__c=f=new U(T,J):(t.__c=f=new St(T,J),f.constructor=U,f.render=Ki),fe&&fe.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),j&&f.__s==null&&(f.__s=f.state),j&&U.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=ie({},f.__s)),ie(f.__s,U.getDerivedStateFromProps(T,f.__s))),k=f.props,L=f.state,f.__v=t,m)j&&U.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),j&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(j&&U.getDerivedStateFromProps==null&&T!==k&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(T,J),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(T,f.__s,J)===!1){t.__v!=n.__v&&(f.props=T,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(te){te&&(te.__=t)}),Ct.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f),c=Ce(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(T,f.__s,J),j&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(k,L,H)})}if(f.context=J,f.props=T,f.__P=e,f.__e=!1,ge=C.__r,Je=0,j)f.state=f.__s,f.__d=!1,ge&&ge(t),g=f.render(f.props,f.state,f.context),Ct.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,ge&&ge(t),g=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++Je<25);f.state=f.__s,f.getChildContext!=null&&(r=ie(ie({},r),f.getChildContext())),j&&!m&&f.getSnapshotBeforeUpdate!=null&&(H=f.getSnapshotBeforeUpdate(k,L)),Te=g!=null&&g.type===V&&g.key==null?_o(g.props.children):g,c=mo(e,At(Te)?Te:[Te],t,n,r,o,a,s,c,u,d),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),$&&(f.__E=f.__=null)}catch(te){if(s.length=b,t.__v=null,u||a!=null){if(te.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(he=a.length;he--;)Mn(a[he])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),te.then||vo(t),C.__e(te,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Ui(n.__e,t,n,r,o,a,s,u,d);return(g=C.diffed)&&g(t),128&t.__u?void 0:c}function vo(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(vo))}function yo(e,t,n){for(var r=0;r<n.length;r++)Hn(n[r],n[++r],n[++r]);C.__c&&C.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){C.__e(a,o.__v)}})}function _o(e){return typeof e!="object"||e==null||e.__b>0?e:At(e)?e.map(_o):e.constructor!==void 0?null:ie({},e)}function Ui(e,t,n,r,o,a,s,c,u){var d,g,b,f,m,k,L,H=n.props||Lt,$=t.props,T=t.type;if(T=="svg"?o="http://www.w3.org/2000/svg":T=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((m=a[d])&&"setAttribute"in m==!!T&&(T?m.localName==T:m.nodeType==3)){e=m,a[d]=null;break}}if(e==null){if(T==null)return document.createTextNode($);e=document.createElementNS(o,T,$.is&&$),c&&(C.__m&&C.__m(t,a),c=!1),a=null}if(T==null)H===$||c&&e.data==$||(e.data=$);else{if(a=T=="textarea"&&$.defaultValue!=null?null:a&&Mt.call(e.childNodes),!c&&a!=null)for(H={},d=0;d<e.attributes.length;d++)H[(m=e.attributes[d]).name]=m.value;for(d in H)m=H[d],d=="dangerouslySetInnerHTML"?b=m:d=="children"||d in $||d=="value"&&"defaultValue"in $||d=="checked"&&"defaultChecked"in $||kt(e,d,null,m,o);for(d in $)m=$[d],d=="children"?f=m:d=="dangerouslySetInnerHTML"?g=m:d=="value"?k=m:d=="checked"?L=m:c&&typeof m!="function"||H[d]===m||kt(e,d,m,H[d],o);if(g)c||b&&(g.__html==b.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[];else if(b&&(e.innerHTML=""),mo(t.type=="template"?e.content:e,At(f)?f:[f],t,n,r,T=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,s,a?a[0]:n.__k&&Ce(n,0),c,u),a!=null)for(d=a.length;d--;)Mn(a[d]);c&&T!="textarea"||(d="value",T=="progress"&&k==null?e.removeAttribute("value"):k!=null&&(k!==e[d]||T=="progress"&&!k||T=="option"&&k!=H[d])&&kt(e,d,k,H[d],o),d="checked",L!=null&&L!=e[d]&&kt(e,d,L,H[d],o))}return e}function Hn(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){C.__e(o,n)}}function xo(e,t,n){var r,o;if(C.unmount&&C.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Hn(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){C.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&xo(r[o],t,n||typeof e.type!="function");n||Mn(e.__e),e.__c=e.__=e.__e=void 0}function Ki(e,t,n){return this.constructor(e,n)}function $n(e,t,n){var r,o,a,s;t==document&&(t=document.documentElement),C.__&&C.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],s=[],An(t,e=(!r&&n||t).__k=Gi(V,null,[e]),o||Lt,Lt,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?Mt.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,s),yo(a,e,s),e.props.children=null}Mt=Ct.slice,C={__e:function(e,t,n,r){for(var o,a,s;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),s=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),s=o.__d),s)return o.__E=o}catch(c){e=c}throw e}},uo=0,Oi=function(e){return e!=null&&e.constructor===void 0},St.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ie({},this.state),typeof e=="function"&&(e=e(ie({},n),this.props)),e&&ie(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),lo(this))},St.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),lo(this))},St.prototype.render=V,me=[],fo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,go=function(e,t){return e.__v.__b-t.__v.__b},Pt.__r=0,Sn=Math.random().toString(8),Et="__d"+Sn,et="__a"+Sn,ho=/(PointerCapture)$|Capture$/i,Pn=0,Ln=co(!1),Cn=co(!0),zi=0;var tt,D,Dn,wo,$t=0,Mo=[],I=C,ko=I.__b,Eo=I.__r,To=I.diffed,So=I.__c,Lo=I.unmount,Co=I.__;function In(e,t){I.__h&&I.__h(D,e,$t||t),$t=0;var n=D.__H||(D.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function N(e){return $t=1,Wi(Ho,e)}function Wi(e,t,n){var r=In(tt++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Ho(void 0,t),function(c){var u=r.__N?r.__N[0]:r.__[0],d=r.t(u,c);u!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=D,!D.__f)){var o=function(c,u,d){if(!r.__c.__H)return!0;var g=!1,b=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){g=!0;var k=m.__[0];m.__=m.__N,m.__N=void 0,k!==m.__[0]&&(b=!0)}}),a){var f=a.call(this,c,u,d);return g?f||b:f}return!g||b};D.__f=!0;var a=D.shouldComponentUpdate,s=D.componentWillUpdate;D.componentWillUpdate=function(c,u,d){if(this.__e){var g=a;a=void 0,o(c,u,d),a=g}s&&s.call(this,c,u,d)},D.shouldComponentUpdate=o}return r.__N||r.__}function nt(e,t){var n=In(tt++,3);!I.__s&&Ao(n.__H,t)&&(n.__=e,n.u=t,D.__H.__h.push(n))}function rt(e){return $t=5,Yi(function(){return{current:e}},[])}function Yi(e,t){var n=In(tt++,7);return Ao(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Xi(){for(var e;e=Mo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ht),t.__h.some(Rn),t.__h=[]}catch(n){t.__h=[],I.__e(n,e.__v)}}}I.__b=function(e){D=null,ko&&ko(e)},I.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Co&&Co(e,t)},I.__r=function(e){Eo&&Eo(e),tt=0;var t=(D=e.__c).__H;t&&(Dn===D?(t.__h=[],D.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Ht),t.__h.some(Rn),t.__h=[],tt=0)),Dn=D},I.diffed=function(e){To&&To(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Mo.push(t)!==1&&wo===I.requestAnimationFrame||((wo=I.requestAnimationFrame)||Ji)(Xi)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Dn=D=null},I.__c=function(e,t){t.some(function(n){try{n.__h.some(Ht),n.__h=n.__h.filter(function(r){return!r.__||Rn(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],I.__e(r,n.__v)}}),So&&So(e,t)},I.unmount=function(e){Lo&&Lo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Ht(r)}catch(o){t=o}}),n.__H=void 0,t&&I.__e(t,n.__v))};var Po=typeof requestAnimationFrame=="function";function Ji(e){var t,n=function(){clearTimeout(r),Po&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Po&&(t=requestAnimationFrame(n))}function Ht(e){var t=D,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),D=t}function Rn(e){var t=D;e.__c=e.__(),D=t}function Ao(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Ho(e,t){return typeof t=="function"?t(e):t}var be="hitomi-enhancer",$o=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Do=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],Nn=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],F={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...Nn],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0}},On="dl:job:",Dt="dl:history",ve="ehtag:dict",zn="adblock:subs",Rt="tagAuto";function B(e,t,n){return Math.min(Math.max(e,t),n)}function Ro(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=Ro(a,o):o!==void 0&&(n[r]=o)}return n}function Vi(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...F.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:B(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function ot(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return Vi(t);let n=Ro(structuredClone(F),t);n.enabled=n.enabled!==!1,n.download.concurrency=B(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=B(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=B(Number(n.download.historyLimit)||0,0,100),n.reader.preload=B(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=B(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let o=n.highlight[r];n.highlight[r]=(Array.isArray(o)?o:[]).filter(a=>typeof a=="string"&&a.trim().length>0).map(a=>a.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...Nn]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n}var qn="readerScrollMigrated",Gn="readerFitMigrated",Fn="highlightBlockedMigrated";async function qe(){try{let e=await chrome.storage.local.get(["settings",qn,Gn,Fn]),t=ot(e.settings),n=!1;if(e[qn]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Gn]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[Fn]){let r=t.filter.blacklist??[],o=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:o}},n=!0}return n&&await chrome.storage.local.set({settings:t,[qn]:!0,[Gn]:!0,[Fn]:!0}),t}catch{return structuredClone(F)}}async function Pe(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Bn="title:";function re(e){return typeof e=="string"&&e.startsWith(Bn)}function It(e){return re(e)?e.slice(Bn.length):e}function jn(e){let t=(e??"").replace(/\s+/g," ").trim();return t?Bn+t:""}var Zi=0,ec=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var s,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?s=t[c]:u[c]=t[c];var d={type:e,props:u,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Zi,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(s=e.defaultProps))for(c in s)u[c]===void 0&&(u[c]=s[c]);return C.vnode&&C.vnode(d),d}var Qi=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],el={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},Un=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],le=null;function z({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function tl(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Io(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Me(e){let[t,n]=N(String(e.value)),r=rt(!1),o=rt(!1),a=rt(!1);nt(()=>{r.current||n(String(e.value))},[e.value]);let s=c=>{let u=c.trim(),d=u===""?NaN:Number(u);if(!Number.isFinite(d)){n(String(e.value));return}let g=tl(d,e.min,e.max);n(String(g)),g!==e.value&&e.onChange(g)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let u=c.target;if(c.isComposing)return;let d=Io(u.value);/^-?\d*$/.test(d)?(d!==u.value&&(u.value=d),o.current=!0,n(d)):u.value=t},onCompositionEnd:c=>{let u=c.target,d=Io(u.value).replace(/\D/g,"");u.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let u=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}s(u.value)},onKeyDown:c=>{let u=c.target;c.key==="Enter"?u.blur():c.key==="Escape"&&(a.current=!0,u.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function No(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function Oo(e){let[t,n]=N("filter"),[r,o]=N(""),[a,s]=N(!1),c=rt(null),[u,d]=N(""),[g,b]=N(!1),[f,m]=N(""),[k,L]=N("\u8BFB\u53D6\u4E2D\u2026"),[H,$]=N([]),[T,j]=N(null),[fe,J]=N(""),[ge,Je]=N(!1),[Te,he]=N(""),[U,te]=N("\u8BFB\u53D6\u4E2D\u2026"),_i=l=>l?`${l.count} \u6761 \xB7 ${new Date(l.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",xi=l=>l&&l.count?`${l.count} \u6761\u57DF\u540D \xB7 ${new Date(l.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";nt(()=>{(async()=>{try{let l=await chrome.storage.local.get(ve);L(_i(l[ve]))}catch{L("\u8BFB\u53D6\u5931\u8D25")}})()},[]),nt(()=>{(async()=>{try{let l=await chrome.storage.local.get(zn);te(xi(l[zn]))}catch{te("\u8BFB\u53D6\u5931\u8D25")}})()},[]),nt(()=>{(async()=>{try{let l=[Dt];e.gallery&&l.push(`${On}${e.gallery.galleryid}`);let h=await chrome.storage.local.get(l),p=h[Dt];$(Array.isArray(p)?p:[]);let x=e.gallery?h[`${On}${e.gallery.galleryid}`]:void 0;j(x??null)}catch{$([]),j(null)}})()},[e.progress,e.gallery]);async function wi(){if(e.gallery){J("");try{await chrome.runtime.sendMessage({type:`${be}:retry-failed`,galleryid:e.gallery.galleryid}),J("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(l){J(`\u91CD\u8BD5\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}}async function ki(){b(!0),m("");try{let l=await chrome.runtime.sendMessage({type:`${be}:dict-update`});l?.ok?(m(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u8BCD\u6761`),L(`${l.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{b(!1)}}async function Ei(){try{await chrome.storage.local.set({[Dt]:[]}),$([])}catch{}}async function Ti(){Je(!0),he("");try{let l=await chrome.runtime.sendMessage({type:`${be}:subs-update`});l?.ok?(he(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u62E6\u622A\u57DF\u540D`),te(`${l.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):he(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){he(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{Je(!1)}}function Si(){let l={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},h=new Blob([JSON.stringify(l,null,2)],{type:"application/json"}),p=URL.createObjectURL(h),x=document.createElement("a");x.href=p,x.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,x.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Li(l){let h=l.target,p=h.files?.[0];if(h.value="",!!p)try{let x=JSON.parse(await p.text()),M=ot(x.settings??x);e.onReplace(M),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let v=e.settings,{stats:mt,gallery:bt,progress:O}=e,jr=O&&O.total>0?Math.round(O.done/O.total*100):0,Ne=(l,h)=>e.onPatch(p=>({...p,filter:{...p.filter,[l]:h}})),Se=(l,h)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[l]:h}})),pe=(l,h)=>e.onPatch(p=>({...p,reader:{...p.reader,[l]:h}})),Ur=(l,h)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[l]:h}})),mn=(l,h)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[l]:h}})),Kr=(l,h)=>l.includes(h)?l.filter(p=>p!==h):[...l,h],Ci=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(h=>({ok:!1,error:String(h)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[ae,vt]=N(null),[Wr,bn]=N(""),[yt,Pi]=N(!1),[Yr,Le]=N(null),Ve=e.pageTags,Xr=l=>re(l)?It(l):e.labelTag(l),Ze=l=>re(l)?"":e.tagPath(l),Jr=l=>{let h=new Map;for(let p of l){let x=re(p)?"title":e.kindOf(p)||"tag",M=h.get(x);M?M.push(p):h.set(x,[p])}return[...h.entries()].sort((p,x)=>xt(p[0])-xt(x[0])||x[1].length-p[1].length).map(([p,x])=>({kind:p,slugs:x}))},[vn,Vr]=N({}),Mi=new Set([...v.highlight.favorite,...v.highlight.disliked,...v.highlight.blocked]),_t=Ve.filter(l=>!Mi.has(l.slug)),Zr=["tag","title","artist","series","character","type","language","group","circle"],Qr={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},xt=l=>{let h=Zr.indexOf(l);return h<0?Zr.length:h},yn=[..._t].sort((l,h)=>xt(l.kind)-xt(h.kind)||h.count-l.count||l.slug.localeCompare(h.slug)).reduce((l,h)=>{let p=l[l.length-1];return p&&p.kind===h.kind?p.tags.push(h):l.push({kind:h.kind,tags:[h]}),l},[]),_n=yn.filter(l=>l.kind==="tag"),Ai=yn.length>_n.length,eo=l=>!le&&!!l.dataTransfer&&[...l.dataTransfer.types].some(h=>h==="text/uri-list"||h==="application/x-he-title"||h==="text/plain"),Hi=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,to=l=>{let h=l.dataTransfer;if(!h)return null;let p=h.getData("application/x-he-title");if(p)return p.trim()||null;for(let K of["text/plain","text/uri-list"]){let ne=h.getData(K);if(ne&&re(ne.trim()))return ne.trim()}let x=h.getData("text/uri-list")||h.getData("text/plain");if(!x)return null;let M=Hi.exec(x.trim());if(!M)return null;try{return decodeURIComponent(M[1])}catch{return M[1]}},wt=(l,h,p)=>{e.onPatch(x=>{let M={...x.highlight};for(let K of["favorite","disliked","blocked"]){let ne=M[K].filter(En=>En!==h);M[K]=K===l&&p?[...ne,h]:ne}return{...x,highlight:M}})},xn=(l,h)=>wt(l,h,!1),no=(l,h)=>{let p=h||le?.slug||null;if(le=null,Le(null),!!p){if(l==="page"){e.onPatch(x=>{let M={...x.highlight};for(let K of["favorite","disliked","blocked"])M[K]=M[K].filter(ne=>ne!==p);return{...x,highlight:M}});return}wt(l,p,!0)}},Qe=v.highlight.picking,ro=Ve.filter(l=>{let h=Wr.trim().toLowerCase();return h?l.slug.toLowerCase().includes(h)||l.label.toLowerCase().includes(h):!0}),$i=ae?Un.find(l=>l.key===ae).title:"",oo=l=>mn("picking",Qe===l?"off":l),Di=l=>{let h=v.highlight[l].length;h!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${Un.find(p=>p.key===l).title}\u5417\uFF1F\u5171 ${h} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&mn(l,[])},wn=r.trim().toLowerCase(),kn=Do.filter(l=>!wn||l.label.toLowerCase().includes(wn)||l.key.includes(wn)),Ri=a||r?kn:kn.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:v.enabled?"master on":"master off",onClick:()=>e.onPatch(l=>({...l,enabled:!l.enabled})),title:"\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u5DE5\u5177\u680F\u4E0A\u7684\u6269\u5C55\u56FE\u6807\u5207\u6362\u603B\u5F00\u5173",children:v.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:Qi.map(l=>i("button",{class:t===l.id?"tab on":"tab",onClick:()=>n(l.id),children:l.label},l.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(z,{checked:v.filter.enabled,onChange:l=>Ne("enabled",l)})]}),i("div",{class:"stat",children:["\u663E\u793A ",mt.visible," / ",mt.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(No,{options:$o.map(l=>({key:l.key,label:l.label,title:`${l.key} \xB7 ${l.en}`})),selected:v.filter.types,counts:mt.types,onToggle:l=>Ne("types",Kr(v.filter.types,l))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:l=>o(l.target.value)}),i(No,{options:Ri.map(l=>({key:l.key,label:l.label,title:l.key})),selected:v.filter.languages,counts:mt.languages,onToggle:l=>Ne("languages",Kr(v.filter.languages,l))}),!a&&!r?i("button",{class:"more",onClick:()=>s(!0),children:["\u5C55\u5F00\u5168\u90E8 ",kn.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Me,{value:v.filter.minPages,min:0,max:9999,onChange:l=>Ne("minPages",l)}),i("span",{class:"dash",children:"\u2014"}),i(Me,{value:v.filter.maxPages,min:0,max:9999,onChange:l=>Ne("maxPages",l)})]}),i("div",{class:"hint",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(z,{checked:v.filter.autoNext,onChange:l=>Ne("autoNext",l)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:Yr==="page"?"tagzone drop":"tagzone",onDragOver:l=>{!le&&!eo(l)||(l.preventDefault(),Le("page"))},onDragLeave:()=>Le(l=>l==="page"?null:l),onDrop:l=>{l.preventDefault(),no("page",to(l))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:_t.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),_t.length===0?i("div",{class:"hint",children:Ve.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${Ve.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(V,{children:[(yt?yn:_n).map(l=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:Qr[l.kind]??l.kind}),i("div",{class:"chips",children:(yt?l.tags:l.tags.slice(0,40)).map(h=>i("button",{class:"chip page",title:`${h.slug}${h.kind?` \xB7 ${h.kind}`:""}${h.count>1?` \xB7 \u51FA\u73B0 ${h.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{le={from:"page",slug:h.slug}},onDragEnd:()=>{le=null,Le(null)},onClick:()=>wt("favorite",h.slug,!0),children:[h.label,h.count>1?i("em",{children:h.count}):null]},`${h.kind}:${h.slug}`))})]},l.kind)),yt||Ai||_n.some(l=>l.tags.length>40)?i("button",{class:"more",onClick:()=>Pi(l=>!l),children:yt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${_t.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),Un.map(l=>{let h=v.highlight[l.key];return i("div",{class:Yr===l.key?`tagzone drop ${l.cls}`:"tagzone",onDragOver:p=>{!le&&!eo(p)||(p.preventDefault(),Le(l.key))},onDragLeave:()=>Le(p=>p===l.key?null:p),onDrop:p=>{p.preventDefault(),no(l.key,to(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[l.title,i("em",{children:h.length})]}),i("span",{class:"row-actions",children:[i("button",{class:Qe===l.key?"mini on":"mini",onClick:()=>oo(l.key),title:Qe===l.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>vt(l.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:h.length===0,onClick:()=>Di(l.key),children:"\u6E05\u7A7A"})]})]}),h.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(vn[l.key]?Jr(h):Jr(h).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[Qr[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(x=>i("div",{class:`chip on ${l.cls}`,title:v.highlight.chipOpen?`${x} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${x} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{le={from:l.key,slug:x}},onDragEnd:()=>{le=null,Le(null)},onClick:()=>{v.highlight.chipOpen||xn(l.key,x)},onContextMenu:M=>{Ze(x)&&(M.preventDefault(),M.stopPropagation(),window.open(Ze(x),"_blank","noopener"))},onTouchStart:M=>{if(!Ze(x))return;let K=M.touches[0];if(!K)return;let ne=K.clientX,En=K.clientY,Oe=M.currentTarget,ze=()=>{window.clearTimeout(Ii),Oe.removeEventListener("touchmove",ao),Oe.removeEventListener("touchend",ze),Oe.removeEventListener("touchcancel",ze)},ao=Ni=>{let Tn=Ni.touches[0];(!Tn||Math.abs(Tn.clientX-ne)>10||Math.abs(Tn.clientY-En)>10)&&ze()},Ii=window.setTimeout(()=>{ze(),window.open(Ze(x),"_blank","noopener")},500);Oe.addEventListener("touchmove",ao,{passive:!0}),Oe.addEventListener("touchend",ze),Oe.addEventListener("touchcancel",ze)},children:v.highlight.chipOpen?i(V,{children:[i("a",{class:"chip-main",href:Ze(x)||void 0,target:"_blank",rel:"noopener",onClick:M=>M.stopPropagation(),children:Xr(x)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:M=>{M.stopPropagation(),xn(l.key,x)},children:"\xD7"})]}):i(V,{children:[Xr(x),i("em",{children:"\xD7"})]})},x))})]},p.kind)),!vn[l.key]&&h.some(p=>!re(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Vr(p=>({...p,[l.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",h.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,vn[l.key]&&h.some(p=>!re(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>Vr(p=>({...p,[l.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint",children:[l.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},l.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(z,{checked:v.highlight.chipOpen,onChange:l=>mn("chipOpen",l)})]}),i("div",{class:"hint",children:[v.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(z,{checked:v.enhance.expandTags,onChange:l=>Se("expandTags",l)})]}),i("div",{class:"hint",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\u3002\u5173\u95ED\u65F6\u5728\u5361\u7247\u672B\u5C3E\u663E\u793A\u300C\u5C55\u5F00 +N\u300D\u6309\u94AE\uFF08\u53EA\u6709\u771F\u7684\u85CF\u4E86\u6807\u7B7E\u624D\u663E\u793A\uFF09\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\uFF0C\u4E0D\u518D\u9700\u8981\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(z,{checked:v.enhance.showPages,onChange:l=>Se("showPages",l)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00"}),i(z,{checked:v.enhance.openGalleryInNewTab,onChange:l=>Se("openGalleryInNewTab",l)})]}),i("div",{class:"hint",children:"\u5C01\u9762\u548C\u6807\u9898\u90FD\u7B97\u3002\u6253\u5F00\u540E\u5DE6\u952E\u70B9\u5361\u7247\u91CC\u7684\u4F5C\u54C1\u94FE\u63A5\u4F1A\u65B0\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\uFF0C\u4E0D\u518D\u9876\u6389\u5F53\u524D\u5217\u8868\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(z,{checked:v.enhance.pageJump,onChange:l=>Se("pageJump",l)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(z,{checked:v.enhance.seamless,onChange:l=>Se("seamless",l)})]}),i("div",{class:"hint",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Me,{value:v.enhance.seamlessPages,min:1,max:50,onChange:l=>Se("seamlessPages",l)})]}),i("div",{class:"hint",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(z,{checked:v.enhance.readerOverlay,onChange:l=>Se("readerOverlay",l)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(z,{checked:v.adblock.enabled,onChange:l=>Ur("enabled",l)})]}),i("div",{class:"hint",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(z,{checked:v.adblock.useSubscriptions,onChange:l=>Ur("useSubscriptions",l)})]}),i("div",{class:"hint",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:U})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:ge,onClick:Ti,children:ge?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),Te?i("div",{class:"hint",children:Te}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:v.reader.mode==="paged"?"on":"",onClick:()=>pe("mode","paged"),children:"\u5206\u9875"}),i("button",{class:v.reader.mode==="scroll"?"on":"",onClick:()=>pe("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:v.reader.fit==="page"?"on":"",onClick:()=>pe("fit","page"),children:"\u6574\u9875"}),i("button",{class:v.reader.fit==="width"?"on":"",onClick:()=>pe("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:v.reader.fit==="height"?"on":"",onClick:()=>pe("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:v.reader.fit==="original"?"on":"",onClick:()=>pe("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Me,{value:v.reader.preload,min:1,max:50,onChange:l=>pe("preload",l),suffix:"\u9875"})]}),i("div",{class:"hint",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(z,{checked:v.reader.shortcuts,onChange:l=>pe("shortcuts",l)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(z,{checked:v.translate.ui,onChange:l=>e.onPatch(h=>({...h,translate:{...h.translate,ui:l}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(z,{checked:v.translate.tags,onChange:l=>e.onPatch(h=>({...h,translate:{...h.translate,tags:l}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(z,{checked:v.translate.titles,onChange:l=>e.onPatch(h=>({...h,translate:{...h.translate,titles:l}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:v.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:v.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:v.translate.target==="en"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:v.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:v.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:v.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(z,{checked:v.translate.offlineDict,onChange:l=>e.onPatch(h=>({...h,translate:{...h.translate,offlineDict:l}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:k})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:g,onClick:ki,children:g?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),f?i("div",{class:"hint",children:f}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:bt?`${bt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:v.download.format==="webp"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"webp"}})),children:"webp"}),i("button",{class:v.download.format==="avif"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(z,{checked:v.download.archive==="zip",onChange:l=>e.onPatch(h=>({...h,download:{...h.download,archive:l?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Me,{value:v.download.concurrency,min:1,max:512,onChange:l=>e.onPatch(h=>({...h,download:{...h.download,concurrency:l}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Me,{value:v.download.volumeMB,min:0,max:4096,onChange:l=>e.onPatch(h=>({...h,download:{...h.download,volumeMB:l}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:O?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!bt||bt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),O&&(O.active||O.done+O.failed>0)?i(V,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${jr}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[O.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${O.done} \xB7 \u5931\u8D25 ${O.failed} \xB7 \u5171 ${O.total}`,O.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[jr,"%"]})]}),O.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",O.effectiveConcurrency]}):null,O.lastError?i("div",{class:"hint err",children:O.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(z,{checked:v.download.resume,onChange:l=>e.onPatch(h=>({...h,download:{...h.download,resume:l}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(T?.failedNames?.length??0)>0&&!O?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:wi,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",T?.failedNames?.length,"\uFF09"]})}):null,fe?i("div",{class:"hint",children:fe}):null,H.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:H.map(l=>i("li",{children:[i("span",{class:"t",title:l.title,children:l.title}),i("span",{class:"m",children:[l.done,"/",l.total,l.failed>0?` \xB7 \u5931\u8D25 ${l.failed}`:""," \xB7 ",el[l.status]]})]},`${l.galleryid}-${l.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Me,{value:v.download.historyLimit,min:0,max:100,onChange:l=>e.onPatch(h=>({...h,download:{...h.download,historyLimit:l}}))})]}),H.length>0?i("button",{class:"btn",onClick:Ei,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Si,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Li}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void Ci(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),u?i("div",{class:"hint",children:u}):null]}):null,ae?i("div",{class:"addmask",onClick:l=>{l.target===l.currentTarget&&(vt(null),bn(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",$i,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{vt(null),bn("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:Wr,onInput:l=>bn(l.target.value)}),Ve.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):ro.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:ro.map(l=>{let h=v.highlight[ae].includes(l.slug);return i("button",{class:h?"chip on":"chip",title:l.slug,onClick:()=>{h?xn(ae,l.slug):wt(ae,l.slug,!0)},children:l.label},`${l.kind}:${l.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:Qe===ae?"btn":"mini",onClick:()=>{oo(ae),vt(null)},children:Qe===ae?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var zo=`:host {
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
`;var Fo=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",rl=["dj","manga","acg","cg","imageset","anime"],zt=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function qt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function ol(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=zt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=qt(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function al(e){let t=rl.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:ol(e),pages:o}}function Bo(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Nt(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function il(e,t){return t.length===0?!1:ll(e.slugs,t)||t.some(n=>Nt(n,e.slugs))}function ll(e,t){return e.some(n=>Bo(n,t))}function sl(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>Bo(n,t.blacklist)))}function Vn(e,t){let n=[...e.querySelectorAll(Fo)],r=t.filter,o=t.highlight?.blocked??[];Xn=t;let a={total:n.length,visible:0,types:{},languages:{}},s=0;return n.forEach(c=>{let u=al(c);u.type&&(a.types[u.type]=(a.types[u.type]??0)+1),u.language&&(a.languages[u.language]=(a.languages[u.language]??0)+1);let d=!il(u,o)&&!bl(c,o)&&(!r.enabled||sl(u,r)),g=d?"":"none";c.style.display!==g&&(c.style.display=g),d?a.visible++:s++}),{stats:a,hidden:s,allHidden:n.length>0&&a.visible===0}}var cl=250,Xn=null,Kn=0;function jo(){let e=Xn?.filter;!e||e.minPages<=0&&e.maxPages<=0||Kn||(Kn=window.setTimeout(()=>{Kn=0;let t=Xn;if(t){Vn(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},cl))}var Uo=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",Zn=".gallery-content > div > h1.lillie > a, #gallery-brand > a",Jn=null,qo=!1,Wn=!1;function dl(e){let t=zt.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=qt(t[2]);return{slug:r,kind:n,name:r}}function ul(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function fl(e){let t=Jn?.picking??"off";if(t==="off"||Wn)return;let n=e.target,r=n?.closest?.(Uo),o=r?null:n?.closest?.(Zn);if(!r&&!o)return;let a=null;if(r){let c=dl(r);c&&(a=c.slug)}else if(o){let c=o.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(d=>d.remove());let u=jn(c.textContent??"");u&&(a=u)}if(!a)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let s=a;Wn=!0;try{let c=await qe(),u=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",d=[...c.highlight[u]],g=d.indexOf(s);g>=0?d.splice(g,1):d.push(s);let b={...c,highlight:{...c.highlight,[u]:d}};await Pe(b),Jn=b.highlight,Gt(document,b.highlight),ul(r??o)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{Wn=!1}}var gl="application/x-he-title";function Ko(){qo||(qo=!0,document.addEventListener("click",e=>void fl(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(Zn);if(!r)return;let o=jn(er(r));if(o)try{t.setData(gl,o),t.setData("text/plain",o)}catch{}},!0))}function hl(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(Uo).forEach(n),document.querySelectorAll(Zn).forEach(n)}var Go=["he-fav","he-dis","he-blk"],Wo=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list, .dj-desc .he-chars",pl=Wo.split(", ").map(e=>`${e} a`).join(", "),Qn=".gallery-content > div > h1.lillie > a, #gallery-brand > a";function Gt(e,t){Jn=t;let n=e.querySelectorAll(pl);hl(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...Go)),e.querySelectorAll(Qn).forEach(c=>c.classList.remove(...Go));return}let o=Yn(r),a=Yn(t.disliked??[]),s=Yn(t.favorite??[]);n.forEach(c=>{let u=zt.exec(c.getAttribute("href")??"");if(!u)return;let d=u[1].toLowerCase(),g=qt(u[2]),b=[g,d==="tag"&&g.includes(":")?g.slice(g.indexOf(":")+1):g],f=o.some(L=>Nt(L,b)),m=a.some(L=>Nt(L,b)),k=s.some(L=>Nt(L,b));c.classList.toggle("he-blk",f),c.classList.toggle("he-dis",!f&&m),c.classList.toggle("he-fav",!f&&!m&&k),(f||m||k)&&(c.title=c.title||c.textContent?.trim()||"")}),ml(e,t)}function Yn(e){return e.filter(t=>!re(t))}function Ot(e){return e.map(It)}function ml(e,t){let n=e.querySelectorAll(Qn);if(n.length===0)return;let r=Ot(t.favorite??[]),o=Ot(t.disliked??[]),a=Ot(t.blocked??[]);n.forEach(s=>{let c=er(s).toLowerCase();if(!c)return;let u=f=>f.some(m=>m.toLowerCase().split("|").map(L=>L.split("&").map(H=>H.trim()).filter(Boolean)).some(L=>L.length>0&&L.every(H=>c.includes(H)))),d=u(a),g=!d&&u(o),b=!d&&!g&&u(r);s.classList.toggle("he-blk",d),s.classList.toggle("he-dis",g),s.classList.toggle("he-fav",b)})}function er(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function bl(e,t){let n=Ot(t);if(n.length===0)return!1;let r=e.querySelector(Qn),o=r?er(r).toLowerCase():"";return o?n.some(a=>a.toLowerCase().split("|").map(s=>s.split("&").map(c=>c.trim()).filter(Boolean)).some(s=>s.length>0&&s.every(c=>o.includes(c)))):!1}function Yo(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=zt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=qt(r[2]);if(!a||!n.closest(Wo))return;let s=t.get(a);s?s.count+=1:t.set(a,{slug:a,kind:o,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var vl=`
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
`;function tr(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=vl,document.head.appendChild(e)}var yl=40;function Xo(){try{let e=document.documentElement,t=[...document.querySelectorAll(Fo)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,o)=>{let a=r.querySelector("h1.lillie");if(!a)return;let s=r.getBoundingClientRect(),c=a.getBoundingClientRect(),u=Math.round(c.left-s.left);u>yl&&n.push(`#${o} h1\u504F\u79FB${u}px`);let d=r.querySelectorAll(".dj-img-cont").length;d>1&&n.push(`#${o} \u5C01\u9762\u5BB9\u5668${d}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var _l=/-(\d+)\.html$/,xl=".relatedtags ul, .artist-list ul, .series-list ul";function nr(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function Jo(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function wl(e,t){e.querySelectorAll(xl).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(Jo(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){nr(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],o=r.find(g=>(g.textContent??"").trim().replace(/\./g,"")===""&&(g.textContent??"").includes(".")),a=r.filter(g=>g.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",o&&(o.style.display="none"),nr(n);return}if(n.dataset.heFold==="1"||a.length===0)return;n.dataset.heFold="1";let s=a.length;o&&(o.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let u=document.createElement("a");u.setAttribute("role","button"),u.tabIndex=0,u.textContent=`\u5C55\u5F00 +${s}`;let d=g=>{g?nr(n):Jo(n),u.textContent=g?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${s}`};u.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation();let b=n.dataset.heOpen!=="1";n.dataset.heOpen=b?"1":"0",d(b)}),c.appendChild(u),n.appendChild(c)})}var kl=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a";function El(e,t){e.querySelectorAll(kl).forEach(n=>{t?(n.target="_blank",n.rel="noopener"):(n.removeAttribute("target"),n.removeAttribute("rel"))})}function Tl(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let s=Number(o.value);if(!s||s<1)return;let c=new URL(location.href);c.searchParams.set("page",String(s)),location.href=c.toString()}),r.appendChild(o)}function Sl(e){let t=e.querySelector('a[href$=".html"]'),n=t?_l.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function ea(e,t){if(e.dataset.hePages=String(t),jo(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var ir=new Map,Vo=new Set,lr=!1,ye=null,at=[],rr=!1,Zo=new WeakSet;function Ll(e,t){if(t.length===0||Zo.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;Zo.add(e);let o=document.createElement("tr");o.className="he-chars-row";let a=document.createElement("td");a.textContent="\u89D2\u8272";let s=document.createElement("td");s.className="he-chars";let c=document.createElement("ul");for(let u of t){let d=document.createElement("li"),g=document.createElement("a");g.href=u.url,g.textContent=u.name,d.appendChild(g),c.appendChild(d)}s.appendChild(c),o.appendChild(a),o.appendChild(s),r.appendChild(o),sr=!0}var sr=!1;function Cl(){let e=sr;return sr=!1,e}async function ta(){if(rr||at.length===0)return;rr=!0;let e=at.splice(0,30),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:lr}),r=n?.pages??{},o=n?.chars??{};for(let{id:a,card:s}of e){let c=r[String(a)];c&&c>0&&(ir.set(a,c),ea(s,c),Ft>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-Ft))));let u=o[String(a)];u&&u.length>0&&Ll(s,u)}}catch{}finally{rr=!1,at.length>0&&ta()}}function Qo(e){let t=Sl(e);if(!(!t||Vo.has(t))){if(ir.has(t)){ea(e,ir.get(t));return}Vo.add(t),at.push({id:t,card:e}),ta()}}function na(){ye?.disconnect(),ye=null,at=[]}var Ft=0;function Pl(e,t){if(lr=t,!t){ye?.disconnect(),ye=null;return}ye||(ye=new IntersectionObserver(o=>{for(let a of o)a.isIntersecting&&(Qo(a.target),ye?.unobserve(a.target))},{rootMargin:"1200px"}));let n=[...e.querySelectorAll(".gallery-content > *")].filter(o=>o.querySelector('a[href$=".html"]'));n.forEach(o=>ye.observe(o)),!!document.querySelector("#gallery-brand")||(n.length>0&&Ft===0&&(Ft=performance.now()),n.forEach(o=>Qo(o)),lr&&Ml())}var or=null,ar=0;function Ml(){or||(or=new MutationObserver(()=>{ar||(ar=window.setTimeout(()=>{ar=0,Cl()&&ra?.()},120))}),or.observe(document.body,{childList:!0,subtree:!0}))}var ra=null;function oa(e){ra=e}function aa(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function ia(e,t){wl(e,t.expandTags),El(e,t.openGalleryInNewTab),Tl(e,t.pageJump),Pl(e,t.showPages)}var Al=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function Hl(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function la(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(Al.has(o))return o}}function $l(e){return e.replace(/<[^>]*>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function Bt(e,t,n){if(!e?.map)return;let r=Hl(t);if(!r)return;let o=a=>a===void 0?void 0:a.includes("<")||a.includes("&lt;")?$l(a):a;if(n){let a=o(e.map[`${n.toLowerCase()}:${r}`]);if(a)return a}return o(e.map[r])}var Dl={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},ca=["female","male","mixed","other","language","type","parody","character","artist","group"];function sa(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function cr(e,t){let n=(e??"").trim();if(!n)return"tag";let r=da(n);if(r)return sa(r.ns);if(t){for(let o of ca)if(t[`${o}:${n.toLowerCase()}`]!==void 0)return sa(o)}return"tag"}function da(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function dr(e,t){let n=(e??"").trim();if(!n)return"";let r=da(n),o,a;if(r)o=r.ns,a=r.name;else{a=n;let d="";if(t){for(let g of ca)if(t[`${g}:${a.toLowerCase()}`]!==void 0){d=g;break}}o=d||"tag"}let s=Dl[o]??"tag",u=s==="tag"&&(o==="female"||o==="male")?`${o}:${a}`:a;return`/${s}/${encodeURIComponent(u)}-all.html`}var ua={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ge=(e,t)=>`${t}|${e}`,ur="translateCache",ce={},fa=!1,ga=0;async function ba(){if(!fa){try{ce=(await chrome.storage.local.get(ur))[ur]??{}}catch{ce={}}fa=!0}}function Rl(){window.clearTimeout(ga),ga=window.setTimeout(()=>{chrome.storage.local.set({[ur]:ce}).catch(()=>{})},1500)}var se={},ha=!1,pa=0,fr=(e,t)=>`${t}|${e.toLowerCase()}`;async function Il(){if(!ha){try{se=(await chrome.storage.local.get(Rt))[Rt]??{}}catch{se={}}ha=!0}}function va(){window.clearTimeout(pa),pa=window.setTimeout(()=>{chrome.storage.local.set({[Rt]:se}).catch(()=>{})},1200)}function Nl(e){if(!e?.map)return;let t=0;for(let n of Object.keys(se)){let r=n.indexOf("|"),o=r<0?"":n.slice(0,r),a=r<0?n:n.slice(r+1);a&&o==="zh-Hans"&&Bt(e,a)&&(delete se[n],t+=1)}t>0&&(va(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var Ae=null,Ut=null,gr=null;function ya(){return Ut||(Ut=(async()=>{try{Ae=(await chrome.storage.local.get(ve))[ve]??null}catch{Ae=null}})()),Ut}ya();function _a(e){return e.offlineDict&&e.target==="zh-Hans"?Ae:null}function Kt(e,t,n){let r=_a(n);if(r){let a=Bt(r,e,t==="series"?"parody":t);if(a)return a}return se[fr(e,n.target)]??e}function Wt(e,t){return t.offlineDict?dr(e,Ae?.map??null):dr(e,null)}function xa(e,t){return t.offlineDict?cr(e,Ae?.map??null):cr(e,null)}async function wa(e,t){let n=[...new Set(e)].filter(o=>!ce[Ge(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,s])=>s);for(let[s,c]of a)ce[Ge(s,t.target)]=c;Rl(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function Ol(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let s=a.tagName;if(s==="SCRIPT"||s==="STYLE"||s==="TEXTAREA"||s==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:ua[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",s=a.trim(),c=ua[s];if(!c)continue;let u=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=u+c+d}}var ka='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[ve])){Ae=e[ve].newValue??null,Ut=Promise.resolve(),Nl(Ae);for(let n of document.querySelectorAll(ka))delete n.dataset.heTr,delete n.dataset.hePending;gr?.tags&&Ea(document,gr)}});function jt(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Ea(e,t){if(!t.tags)return;await ba(),await ya(),await Il(),gr=t;let n=_a(t),r=[...e.querySelectorAll(ka)],o=[];for(let u of r){if(u.dataset.heTr||u.dataset.hePending)continue;let d=(u.textContent??"").trim();if(!d)continue;let g=d.replace(/[♂♀]/g,"").trim();if(!g||!/[a-zA-Z]/.test(g))continue;u.dataset.hePending="1";let b=Bt(n,g,la(u.getAttribute("href")??""));if(b){u.textContent=b+jt(d),u.title=d,u.dataset.heTr="dict",delete u.dataset.hePending;continue}let f=se[fr(g,t.target)];if(f){u.textContent=f+jt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending;continue}let m=ce[Ge(g,t.target)];m?(u.textContent=m+jt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending):o.push({el:u,text:g,mark:jt(d)})}let a=0,s=0;for(let u of r)u.dataset.heTr==="dict"?a+=1:u.dataset.heTr==="auto"&&(s+=1);if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",document.documentElement.dataset.heAutoTags=`hit:${s}`,o.length===0)return;chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{}),await wa(o.map(u=>u.text),t);let c=0;for(let{el:u,text:d,mark:g}of o){let b=ce[Ge(d,t.target)];if(b){u.textContent=b+g,u.title=d,u.dataset.heTr="auto";let f=fr(d,t.target);se[f]!==b&&(se[f]=b,c+=1)}delete u.dataset.hePending}c>0&&(va(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var zl=15;function ql(e){return!!e.querySelector(":scope > .he-tr-title")}function Gl(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function ma(e,t){ql(e)||!e.isConnected||e.appendChild(Gl(t))}async function Fl(e,t){if(!t.titles)return;await ba();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let s=r.cloneNode(!0);s.querySelector(".he-detail-pages")?.remove();let c=(s.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,zl);for(let s of o){if(s.dataset.heTr||s.dataset.hePending)continue;let c=s.cloneNode(!0);c.querySelector(".he-pages")?.remove();let u=(c.textContent??"").trim();u.length<2||(s.dataset.hePending="1",n.push({host:s,text:u}))}if(n.length===0)return;let a=[];for(let s of n){let c=ce[Ge(s.text,t.target)];c?(ma(s.host,c),s.host.dataset.heTr="1",delete s.host.dataset.hePending):a.push(s)}if(a.length!==0){await wa(a.map(s=>s.text),t);for(let s of a){let c=ce[Ge(s.text,t.target)];c&&s.host.isConnected&&(ma(s.host,c),s.host.dataset.heTr="1"),delete s.host.dataset.hePending}}}async function hr(e,t){Ol(t.ui),await Promise.all([Ea(e,t),Fl(e,t)])}var pr=".nozomi",Bl="galleryblock",jl=".html";var Xt=!1,br=!1,Yt=!1,Ca=0,W=0,vr=0,Ta="",Sa=0,oe=10,mr=-1,it=!1,Fe=null,yr=new Set,La=new Map;function Pa(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let o=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(o&&/gold-usergeneratedcontent\.net$/.test(o[1]))return o[1]}return"ltn.hitomi.la"}function _r(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let o=t.replace(/\.html$/i,"").split("-");if(o.length<2)return null;for(;o.length>2;)o[1]=`${o[0]}-${o[1]}`,o.shift();let a=o[0],s="",c="",u="";if(a.includes("/")){let g=a.split("/");if(["popular","date"].includes(g[1]??"")?(c=g[1],u=g[2]??"",g.splice(1,2)):["popular","date"].includes(g[0]??"")&&(c=g[0],u=g[1]??""),g.length!==2||(s=g[0],!s||/[^A-Za-z0-9_]/.test(s)))return null;a=g[1]}let d=o[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:a,language:d,area:s,orderby:c,orderbykey:u,page:n}}function Ul(e,t){let n=Pa(),r=[e.tag,e.language].join("-");return e.orderby&&e.orderbykey?`//${n}/${e.area}/${e.orderby}/${e.orderbykey}/${r}${pr}`:e.area?`//${n}/${e.area}/${r}${pr}`:`//${n}/${r}${pr}`}function Kl(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let o=t.getInt32(r,!1);o>0&&n.push(String(o))}return n}async function Wl(e,t){let n=(t-1)*25*4,r=n+25*4-1,o=await fetch(Ul(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(o.status!==200&&o.status!==206)throw new Error(`nozomi HTTP ${o.status}`);let a=await o.arrayBuffer(),s=Kl(a);return o.status===200&&s.length>25?s.slice((t-1)*25,t*25):s}async function Yl(e,t){let n=La.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${Bl}/${t}${jl}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let o=await r.text();return La.set(t,o),o}function Xl(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&yr.add(t[1])}}function Ma(){return document.querySelector(".gallery-content")}var xr=0;function Jt(){let e=xr;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let o=n.querySelector('a[href*="page="]'),a=o&&/[?&]page=(\d+)/.exec(o.getAttribute("href")??"");a&&Number(a[1])>e&&(e=Number(a[1]))}return xr=e,e}function Jl(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function Aa(){return document.querySelector(".page-container:not(.page-top) ul")}var Vt="",Zt="";function Vl(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function wr(e,t){let n=Aa();if(!n)return;Fe===null&&n.innerHTML!==Zt&&Vl(n)&&(Fe=n.innerHTML);let r=s=>`<li><a href="${Jl(s)}">${s}</a></li>`,o=[];e>1&&o.push(r(1)),e>4&&o.push("<li>...</li>"),e>3&&o.push(r(e-2)),e>2&&o.push(r(e-1)),o.push(`<li>${e}</li>`),t>0?(e+1<=t&&o.push(r(e+1)),e+2<=t&&o.push(r(e+2)),e+3<=t&&(e+4<=t&&o.push("<li>...</li>"),o.push(r(t)))):(o.push(r(e+1)),o.push(r(e+2)));let a=o.join("");a!==Vt&&(n.innerHTML=a,Vt=a,Zt=a),document.documentElement.dataset.heSeamlessPager=String(e)}function Zl(){let e=Aa();e&&Fe!==null&&(e.innerHTML=Fe),Fe=null,Vt="",Zt="",delete document.documentElement.dataset.heSeamlessPager}function kr(){document.querySelector(".he-more")?.remove()}function He(e){let t=Ma();if(!t)return;let n=Jt(),r=e+W,o=n>0&&r>=n,a=W>=oe;if(!o&&!a){kr();return}let s=document.querySelector(".he-more");s||(s=document.createElement("div"),s.className="he-more",t.insertAdjacentElement("afterend",s));let c=t.children.length,u=o?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,d=it?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":o?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,g=`${d}|${u}`;s.dataset.heSig!==g&&(s.dataset.heSig=g,s.innerHTML=`<button type="button" class="he-more-btn"${o?" disabled":""}>${d}</button><span class="he-more-meta">${u}</span>`)}function Ql(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),oe=W+1,document.documentElement.dataset.heSeamlessCap=String(oe+1),it=!1,Er(!0))}function es(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++)}),t}async function Er(e=!1){if(!Xt||Yt)return;let t=Ma();if(!t)return;let n=_r(location.href);if(!n)return;let r=Jt();if(r>0&&n.page+W>=r){document.documentElement.dataset.heSeamless="end",He(n.page);return}if(!e&&W>=oe){document.documentElement.dataset.heSeamless="cap",He(n.page);return}Yt=!0,Ca=Date.now();try{let a=n.page+W+1,s=await Wl(n,a);if(s.length===0){document.documentElement.dataset.heSeamless="end",vr=a;return}let c=Pa(),u=s.filter(m=>!yr.has(m));if(u.length===0){W++,document.documentElement.dataset.heSeamless=W>=oe?"cap":"dup",He(n.page);return}let d=await Promise.all(u.map(m=>Yl(c,m).catch(()=>""))),g=document.createElement("div");g.innerHTML=d.join("");let b=[...g.children];for(let m of b){t.appendChild(m);let k=m.querySelector("a[href]"),L=k&&/-(\d+)\.html$/.exec(k.getAttribute("href")??"");L&&yr.add(L[1])}let f=b.reduce((m,k)=>m+es(k),0);W++,vr=a,it=!1,document.documentElement.dataset.heSeamless=W>=oe?"cap":`page:${a}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+b.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+f),wr(a,r),He(n.page)}catch(a){it=!0,document.documentElement.dataset.heSeamless="error",He(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",a)}finally{Yt=!1}}function Ha(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function ts(){!Xt||Yt||Date.now()-Ca<700||Ha()&&(window.clearTimeout(Sa),Sa=window.setTimeout(()=>void Er(),120))}function ns(){br||(br=!0,window.addEventListener("scroll",ts,{passive:!0}),document.addEventListener("click",Ql,!0))}function Tr(e,t=10){if(Xt=e,!e){document.documentElement.dataset.heSeamless="off",kr(),Zl();return}br||ns(),Xl();let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=o=>Math.max(0,o-1);if(n!==mr&&(mr=n,oe=r(n)),document.documentElement.dataset.heSeamlessCap=String(oe+1),Ta!==location.href){Ta=location.href;let o=_r(location.href);W=0,it=!1,oe=r(n),mr=n,vr=o?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(oe+1),Fe=null,Vt="",Zt="",xr=0,kr(),o&&(wr(o.page,Jt()),He(o.page)),window.setTimeout(()=>{Xt&&Ha()&&Er()},600)}else{let o=document.documentElement.dataset.heSeamless;(!o||o==="off")&&(document.documentElement.dataset.heSeamless="on");let a=_r(location.href);a&&(wr(a.page+W,Jt()),He(a.page))}}var $a=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function Da(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var lt=new Map,Sr=[],Ra="";function rs(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function os(e){for(let t of e){if(lt.has(t))continue;let n=new Image;n.decoding="async",n.src=t,lt.set(t,n),Sr.push(t)}for(;Sr.length>12;){let t=Sr.shift();t&&lt.delete(t)}try{document.documentElement.dataset.heWarm=String(lt.size)}catch{}}function Ia(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=rs(e);if(r===Ra)return;Ra=r;let o=Math.max(1,Math.min(12,Math.floor(t)||6)),a=[];for(let c=0;c<o&&c<n.length;c++){let u=n[c]?.url;u&&a.push(u)}if(a.length===0)return;let s=()=>os(a);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(s,{timeout:2e3}):window.setTimeout(s,200)}function Na(e){return lt.has(e)}var _="he-reader",Oa="hitomi-enhancer-reader-css",za=.5,qa=4,Qt=.1,as=380,is=40,en=[300,600,1200,2400,5e3],Fa=5e3,Re=new Map,we=new Map;function Ar(e){let t=we.get(e);t&&window.clearTimeout(t),we.delete(e)}function Ba(){for(let e of we.values())window.clearTimeout(e);we.clear(),Re.clear()}function ja(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}var S=null,xe=null,E=null,q=null,Z=null,je=null,G=[],ct="",P=0,Y=1,A={...F.reader},Ue=null,De=null,Ke=null,Ie=null,tn=0,Cr=0,$e=!1,We=0,Ua=0,Be=new Map,ls=`
.${_}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${_}.on{display:flex}
.he-reading{overflow:hidden !important}
.${_} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${_} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${_} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${_} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${_} .he-reader-btn,.${_} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${_} .he-reader-btn:hover,.${_} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${_} .he-reader-x{font-size:22px;line-height:1}

/* \u821E\u53F0\uFF1A\u5206\u9875\u6A21\u5F0F\u4E0B\u662F\u552F\u4E00\u53EF\u89C1\u533A\u57DF\uFF0C\u56FE\u7247\u8D85\u5C3A\u5BF8\u65F6\u5185\u90E8\u6EDA\u52A8 + \u62D6\u62FD\u5E73\u79FB */
.${_} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y}
.${_} .he-reader-img{display:block;margin:auto;max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.${_}[data-fit="width"] .he-reader-img{max-width:none;max-height:none;width:calc(100% * var(--he-zoom));height:auto}
.${_}[data-fit="height"] .he-reader-img{max-width:none;max-height:none;width:auto;height:calc(100% * var(--he-zoom))}
.${_}[data-fit="original"] .he-reader-img{max-width:none;max-height:none;width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto}
/* \u6574\u9875\u9002\u914D\uFF1A\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u7F29\u653E\u901A\u8FC7 max-width/max-height \u7684\u500D\u6570\u8868\u8FBE\uFF0C\u56FE\u7247\u6C38\u8FDC\u5B8C\u6574\u53EF\u89C1 */
.${_}[data-fit="page"] .he-reader-img{max-width:calc(100% * var(--he-zoom));max-height:calc(100% * var(--he-zoom));width:auto;height:auto}

/* \u52A0\u8F7D\u4E2D / \u5931\u8D25\u5360\u4F4D\uFF1A\u4EFB\u4F55\u60C5\u51B5\u4E0B\u90FD\u4E0D\u4F1A\u767D\u5C4F */
.${_} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${_} .he-reader-state.on{display:flex}
.${_} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${_} .he-reader-tip{font-size:12px;opacity:.8}
.${_} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* \u6EDA\u52A8\u6A21\u5F0F\u7684\u957F\u56FE\u6D41 */
.${_} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${_}[data-mode="scroll"] .he-reader-stream{display:block}
.${_}[data-mode="scroll"] .he-reader-stage{display:none}
.${_}[data-mode="scroll"] .he-reader-nav{display:none}
.${_} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
.${_} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${_} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${_} .he-reader-simg{display:block;max-width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.${_}[data-mode="scroll"][data-fit="width"] .he-reader-simg{width:calc(100% * var(--he-zoom));max-width:none}
.${_}[data-mode="scroll"][data-fit="height"] .he-reader-simg{height:calc(100vh * var(--he-zoom));width:auto;max-width:none}
.${_}[data-mode="scroll"][data-fit="original"] .he-reader-simg{width:auto;max-width:none}
/* \u6574\u9875\u9002\u914D\uFF08\u6EDA\u52A8\u6A21\u5F0F\uFF09\uFF1A\u6BCF\u9875\u5360\u6EE1\u4E00\u5C4F\uFF08--he-page-h \u7531 JS \u6309\u6D41\u5BB9\u5668\u5B9E\u6D4B\u9AD8\u5EA6\u5199\u5165\uFF09\uFF0C
   \u56FE\u7247\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u4E00\u5C4F\u6B63\u597D\u770B\u5B8C\u6574\u4E00\u9875\uFF1B\u653E\u5927\u540E\u5355\u9875\u9AD8\u5EA6\u8DDF\u7740\u957F\uFF0C\u4E0D\u4F1A\u88C1\u5207\u3002 */
.${_}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh);content-visibility:auto;contain-intrinsic-size:auto var(--he-page-h,100vh)}
.${_}[data-mode="scroll"][data-fit="page"] .he-reader-simg{width:auto;height:auto;max-width:calc(100% * var(--he-zoom));max-height:calc(var(--he-page-h,100vh) * var(--he-zoom));object-fit:contain}

/* \u7FFB\u9875\u6309\u94AE */
.${_} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${_}:hover .he-reader-nav{opacity:1}
.${_} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${_} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${_} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${_} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* \u8FB9\u754C\u63D0\u793A */
.${_} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${_} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

/* \u88AB\u63A5\u7BA1\u7684\u7AD9\u70B9\u5165\u53E3\uFF08\u5C01\u9762 <a> \u539F\u672C\u6CA1\u6709 href\uFF0C\u9ED8\u8BA4\u4E0D\u53EF\u70B9\uFF0C\u8FD9\u91CC\u8865\u4E0A\u6307\u9488\u6837\u5F0F\uFF09 */
a[data-he-reader-hooked="1"]{cursor:pointer}

@media (max-width:768px){
  .${_} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${_} .he-reader-badge{display:none}
}
`;function ss(){if(document.getElementById(Oa))return;let e=document.createElement("style");e.id=Oa,e.textContent=ls,(document.head||document.documentElement).appendChild(e)}function cs(){if(ss(),S)return S;let e=document.createElement("div");return e.className=_,e.dataset.mode=A.mode,e.dataset.fit=A.fit,e.style.setProperty("--he-zoom",String(Y)),e.innerHTML=`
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
  `,document.body.appendChild(e),S=e,xe=e.querySelector(".he-reader-stage"),E=e.querySelector(".he-reader-stream"),q=e.querySelector(".he-reader-img"),Z=e.querySelector(".he-reader-state"),je=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Hr()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),_e(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),_e(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),rn(Y+Qt)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),rn(Y-Qt)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),Xa()}),q&&ds(q),xe&&us(xe),E&&fs(E),e}function ds(e){e.addEventListener("load",()=>{!S||e.dataset.want!==String(P)||(e.style.visibility="",Ye("none"),Ka())}),e.addEventListener("error",()=>{if(!S||e.dataset.want!==String(P))return;e.style.visibility="hidden";let t=G[P]??"";if(!t){Ye("error");return}let n=Re.get(t)??0;Re.set(t,n+1);let r=en[Math.min(n,en.length-1)]??Fa;Ye("loading"),Z&&n>0&&(Z.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${P+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),Ar(t),we.set(t,window.setTimeout(()=>{we.delete(t),!(!S||t!==G[P])&&(e.dataset.want="",e.dataset.want=String(P),e.src=ja(t,n+1))},r))})}function us(e){let t=0,n=0,r=0,o=!1,a=!1,s=0,c=0,u=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{$e=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),s=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!u())return;let g=d.clientX-t,b=d.clientY-n;!o&&Math.abs(g)+Math.abs(b)>6&&(o=!0),o&&(e.scrollLeft=s-g,e.scrollTop=c-b)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let g=a;if(a=!1,!g)return;let b=d.clientX-t,f=d.clientY-n,m=Date.now()-r<600;if(d.pointerType==="mouse"){o&&($e=!0);return}if(A.mode==="paged"){if(Math.abs(b)>Math.abs(f)*1.2&&Math.abs(b)>40&&m){$e=!0,_e(b<0?1:-1);return}if(!o&&m){$e=!0;let k=e.getBoundingClientRect();_e(d.clientX-k.left<k.width/2?-1:1)}}}),e.addEventListener("click",d=>{if($e){$e=!1;return}if(d.target?.closest?.("button"))return;if(Z?.classList.contains("err")){ys();return}if(A.mode!=="paged")return;let g=e.getBoundingClientRect();_e(d.clientX-g.left<g.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(A.mode!=="paged")return;let g=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!g)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,k=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(g>0&&!k||g<0&&!m)return}d.preventDefault();let f=Date.now();f-Cr<as||(Cr=f,_e(g>0?1:-1))},{passive:!1})}function fs(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),ln(n)}),e.addEventListener("scroll",()=>{We||(We=window.requestAnimationFrame(()=>{We=0,bs()}))})}function Ga(){if(!E)return;Ie?.disconnect();let e=Math.round(600*B(A.preload,1,50));Ie=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&ln(n.target)},{root:E,rootMargin:`${e}px 0px`,threshold:0});for(let t of E.querySelectorAll(".he-reader-page"))Ie.observe(t)}function ln(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=G[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&!Na(r)&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${ct} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",hs(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),A.fit==="original"){let c=a.naturalWidth||0;c>0&&(a.dataset.natw=String(c),a.style.width=`${Math.round(c*Y)}px`)}}),a.addEventListener("error",()=>{a.remove();let c=Re.get(r)??0;Re.set(r,c+1);let u=en[Math.min(c,en.length-1)]??Fa;e.dataset.state="loading",e.classList.remove("err");let d=e.querySelector(".he-reader-ph");d||(d=document.createElement("span"),d.className="he-reader-ph",e.appendChild(d)),d.textContent=c===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(u/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${c} \u6B21\uFF0C${Math.round(u/100)/10}s \u540E\u518D\u8BD5\u2026`,Ar(r),we.set(r,window.setTimeout(()=>{we.delete(r),e.dataset.state="",ln(e)},u))});let s=Re.get(r)??0;a.src=ja(r,s),e.insertBefore(a,e.firstChild)}var gs=120,de=[];function hs(e){let t=de.indexOf(e);if(t>=0&&de.splice(t,1),de.push(e),de.length<=gs)return;let n=Math.max(4,A.preload*3),r=-1,o=-1;for(let s=0;s<de.length;s++){let c=Math.abs(de[s]-P);c<=n||c>o&&(o=c,r=s)}if(r<0)return;let a=de.splice(r,1)[0];ps(a)}function ps(e){let t=E?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function Pr(e){if(!E)return;let t=Math.max(1,Math.round(B(A.preload,1,50)));for(let n=-t;n<=t;n++){let r=E.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&ln(r)}}function ms(){if(!E)return;let e=P;if(Ie?.disconnect(),Ie=null,G.length>0&&E.children.length===G.length){Ga();let n=E.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(E.scrollTop=Math.max(0,n.offsetTop-8)),Pr(e);return}E.innerHTML="",de.length=0;let t=document.createDocumentFragment();for(let n=0;n<G.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}E.appendChild(t),Ga(),window.requestAnimationFrame(()=>{if(!E)return;let n=E.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(E.scrollTop=Math.max(0,n.offsetTop-8)),Pr(e)})}function bs(){if(!E||A.mode!=="scroll"||Date.now()<Ua)return;let e=E.children,t=e.length;if(t===0)return;let n=E.scrollTop+E.clientHeight/2,r=0,o=t-1,a=0;for(;r<=o;){let s=r+o>>1;e[s].offsetTop<=n?(a=s,r=s+1):o=s-1}a!==P&&(P=a,dt())}function vs(){if(!E)return;let e=E.querySelector(`.he-reader-page[data-index="${P}"]`);if(!e)return;Ua=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(E.scrollTop-t)>4&&(E.scrollTop=t)}function Ye(e){Z&&(Z.classList.toggle("on",e!=="none"),Z.classList.toggle("err",e==="error"),e==="loading"?Z.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?Z.innerHTML=`<div>\u7B2C ${P+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:Z.innerHTML="")}function Ka(){if(!S||!q||A.fit!=="original")return;let e=q.naturalWidth||0;e>0&&S.style.setProperty("--he-nat-w",`${e}px`)}function Wa(){if(!S)return;let e=E?.clientHeight||xe?.clientHeight||window.innerHeight;e>0&&S.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function Ya(){if(!S||!q||P<0||P>=G.length)return;let e=G[P];q.dataset.want=String(P),q.alt=`${ct} ${P+1}`,S.style.setProperty("--he-nat-w","100%"),q.getAttribute("src")===e&&q.complete&&q.naturalWidth>0?(Ye("none"),Ka()):(Ye("loading"),q.src=e),xe&&(xe.scrollTop=0,xe.scrollLeft=0),dt(),_s(P)}function ys(){if(!q)return;let e=G[P]??"";Re.delete(e),Ar(e),q.removeAttribute("src"),q.dataset.want="",Ye("loading"),q.dataset.want=String(P),q.src=e}function _s(e){if(!S)return;let t=B(A.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=G.length)continue;let o=G[r];if(!o||Be.has(o))continue;let a=new Image;a.decoding="async",a.src=o,Be.set(o,a)}for(;Be.size>is;){let n=Be.keys().next();if(n.done)break;Be.delete(n.value)}}function dt(){if(!S)return;let e=S.querySelector(".he-reader-count");e&&(e.textContent=`${P+1} / ${G.length}`);let t=S.querySelector(".he-reader-title");t&&(t.textContent=ct);let n=S.querySelector(".he-reader-badge");if(n){let a=A.fit==="page"?"\u6574\u9875":A.fit==="width"?"\u5BBD\u5EA6":A.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${A.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(Y*100)}%`}let r=S.querySelector(".he-reader-nav.prev"),o=S.querySelector(".he-reader-nav.next");r&&(r.disabled=P<=0),o&&(o.disabled=P>=G.length-1)}function nn(e){je&&(je.textContent=e,je.classList.add("on"),window.clearTimeout(tn),tn=window.setTimeout(()=>je?.classList.remove("on"),1200))}function Mr(e,t=!1){if(G.length===0)return!1;let n=B(e,0,G.length-1);return n===P?(t||nn(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(P=n,A.mode==="scroll"?(vs(),dt(),Pr(P)):Ya(),!0)}function _e(e){Mr(P+e)}function rn(e){let t=B(Math.round(e*10)/10,za,qa);if(t===Y){e>qa?nn("\u6700\u5927 4 \u500D"):e<za&&nn("\u6700\u5C0F 0.5 \u500D");return}if(Y=t,S?.style.setProperty("--he-zoom",String(Y)),A.mode==="scroll"&&A.fit==="original"&&E)for(let n of E.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*Y)}px`)}dt()}async function Xa(){let e=S;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{nn("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function Ja(){S&&(S.dataset.mode=A.mode,S.dataset.fit=A.fit,S.style.setProperty("--he-zoom",String(Y)),A.mode==="scroll"?ms():Ya(),Wa(),dt())}async function on(){try{let e=await qe();A={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:B(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}S&&Ja()}function Hr(){if(Ue&&(window.removeEventListener("keydown",Ue,!0),Ue=null),De){try{chrome.storage.onChanged.removeListener(De)}catch{}De=null}Ie?.disconnect(),Ie=null,window.clearTimeout(tn),tn=0,We&&(window.cancelAnimationFrame(We),We=0),Ke&&(window.removeEventListener("resize",Ke),Ke=null),Be.clear(),de.length=0,Ba(),S?.remove(),S=null,xe=null,E=null,q=null,Z=null,je=null,G=[],P=0,ct="",$e=!1,Cr=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function xs(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(G=n,ct=e.title,P=B(t,0,n.length-1),Ba(),cs().classList.add("on"),document.documentElement.classList.add("he-reading"),Ja(),on(),Ue||(Ue=o=>{if(!S)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),Hr();return}if(A.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),A.mode==="scroll"?E?.scrollBy({top:window.innerHeight*.9}):_e(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),A.mode==="scroll"?E?.scrollBy({top:-window.innerHeight*.9}):_e(-1);break;case"Home":o.preventDefault(),Mr(0);break;case"End":o.preventDefault(),Mr(G.length-1);break;case"+":case"=":o.preventDefault(),rn(Y+Qt);break;case"-":case"_":o.preventDefault(),rn(Y-Qt);break;case"f":case"F":o.preventDefault(),Xa();break;default:break}}},window.addEventListener("keydown",Ue,!0)),!De){De=(o,a)=>{a!=="local"||!o.settings||!S||on()};try{chrome.storage.onChanged.addListener(De)}catch{De=null}}Ke||(Ke=()=>Wa(),window.addEventListener("resize",Ke))}var Va=$a,an=!1,st=null;function Za(e){st=e}var Lr=!1;async function Qa(e){if(!Lr){Lr=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(st?t=await st():t=await new Promise(r=>{let o=Date.now(),a=window.setInterval(()=>{let s=window.__heGallery;s&&s.files.length>0?(window.clearInterval(a),r(s)):st?(window.clearInterval(a),r(null),st().then(r)):Date.now()-o>1500&&(window.clearInterval(a),r(null))},50)})),t&&t.files.length>0){xs(t,Da(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{Lr=!1}}}function ei(e){if(!$r||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(Va);n&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Qa(n))}var $r=!1;function ws(){let e=window.__heGallery;return!!e&&e.files.length>0}function ti(){$r=F.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&Qa(t.el)}an||(document.addEventListener("click",ei,!0),an=!0,on())}function sn(e){$r=e,an||(document.addEventListener("click",ei,!0),an=!0,on()),!e&&S&&Hr();let t=e&&ws();for(let n of document.querySelectorAll(Va))t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending}var ks=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,Es=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,Dr=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,Ts=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function ni(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!ks.test(t.hostname)}catch{return!1}}function cn(e){return e.id&&Ts.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function Ss(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?Es.test(r)?!0:ni(r):!1}if(t==="IFRAME"){let r=e;if(cn(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let o=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(o&&ni(o))return!0;let a=r.getBoundingClientRect();return!o&&(a.width<=1||a.height<=1)||!o&&a.width===0&&a.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(Dr.test(n)||Dr.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function Ls(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||cn(t))return;let r=t.parentElement;t.remove(),t=r}}function ri(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{cn(r)||Ss(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(cn(r))return;let o=typeof r.className=="string"?r.className:"";o&&Dr.test(o)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let o=r.parentElement;r.remove(),n+=1,o&&Ls(o)}return{removed:n}}function Rr(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var ut="hitomi-enhancer-sidebar",gn="hitomi-enh-btn",oi="hitomi-enhancer-page-css",si=1460,hn=360,gt=960,y=structuredClone(F),R=null,w=null,Or={total:0,visible:0,types:{},languages:{}},ci=!1,X=null,ke=null,Q=!1,di={top:0,left:0},Cs=null,un=[],ui=[],ue=()=>window.innerWidth>=si,Ps=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==be||t?.type!=="hitomi-enhancer:gallery"||(R=t,window.__heGallery=R,ui.splice(0).forEach(n=>n(R)),aa(document,R),sn(y.enhance.readerOverlay),y.enabled&&Ia(R,Math.min(12,y.reader.preload+3)))});function pn(e=1500){return R&&R.fileCount>0?Promise.resolve(R):(window.postMessage({channel:be,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(R),e);ui.push(r=>{window.clearTimeout(n),t(r)})}))}function fi(){if(document.getElementById(oi))return;let e=document.createElement("style");e.id=oi,e.textContent=`
#${ut}{position:fixed;z-index:1000;display:none;background:#fff}
#${ut}.he-embedded{display:block;top:0;right:0;width:${hn}px;height:100vh}
#${ut}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${hn}px}
@media (max-width:${si-1}px){body.he-sidebar-on{padding-right:0}}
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
/* \u65E0\u7F1D\u52A0\u8F7D\u672B\u9875\u7684\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u5757\uFF1A\u63D2\u5728 .gallery-content \u4E4B\u540E\u3001\u5E95\u90E8\u9875\u7801\u6761\u4E4B\u524D\u3002
   \u5916\u89C2\u8DDF\u7740\u7AD9\u70B9\u8D70 \u2014\u2014 \u767D\u5E95\u30011px #cfd6e2 \u8FB9\u6846\uFF08\u4E0E .page-container \u540C\u8272\u7CFB\uFF09\u3001
   \u6587\u5B57 #30425f\uFF08\u9876\u680F\u5BFC\u822A\u8272\uFF09\uFF0Chover \u53CD\u8FC7\u6765\u7528 #29313e \u767D\u5B57\uFF08\u4E0E .cover-column h1:hover \u540C\u6B3E\uFF09\u3002 */
.he-more{margin:0 auto 16px;padding:14px 10px;border:1px solid #cfd6e2;border-radius:3px;background:#fff;text-align:center;clear:both}
.he-more-btn{display:inline-block;margin:0;padding:7px 22px;border:1px solid #29313e;background:#53617b;color:#fff;font:14px Arial,Helvetica,"Microsoft YaHei",sans-serif;border-radius:2px;cursor:pointer;-webkit-appearance:none;appearance:none}
.he-more-btn:hover:not(:disabled){background:#29313e}
.he-more-btn:disabled{background:#e8e8e8;border-color:#cfd6e2;color:#8a8a8a;cursor:default}
.he-more-meta{display:block;margin-top:6px;color:#696969;font-size:12px;font-variant-numeric:tabular-nums}
`,document.head.appendChild(e)}function Ms(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function As(){for(let e of document.querySelectorAll(`#${ut}`))if(e!==X)return e;return null}function zr(){if(X?.isConnected&&ke)return;if(As()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}X=document.createElement("aside"),X.id=ut,document.body.appendChild(X);let t=X.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(zo),t.adoptedStyleSheets=[n],Ms(t),ke=document.createElement("div"),ke.style.height="100%",t.appendChild(ke)}function Ee(){if(!X)return;let e=ue(),t=e?y.ui.sidebarOpen:Q;X.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!Ps())}function fn(){let e=document.documentElement,t=window.innerWidth<gt,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-fluid",window.innerWidth>=gt),n}function ee(){if(!ke)return;let e=ue();if(!(e?y.ui.sidebarOpen:Q)){$n(null,ke);return}$n(i(Oo,{settings:y,stats:Or,gallery:R,pageTags:un,labelTag:n=>Kt(n,"tag",y.translate),tagPath:n=>Wt(n,y.translate),kindOf:n=>xa(n,y.translate),progress:w,mode:e?"embedded":"drawer",position:di,onPatch:n=>{y=n(y),Pe(y),Ee(),pt(),ee()},onReplace:n=>{y=n,Pe(y),Ee(),pt(),ee()},onDownload:()=>void yi(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(y={...y,ui:{...y.ui,sidebarOpen:!1}},Pe(y)):Q=!1,Ee(),ee()}}),ke)}function Hs(e){if(zr(),ue())y={...y,ui:{...y.ui,sidebarOpen:!y.ui.sidebarOpen}},Pe(y);else{let t=e.getBoundingClientRect();di={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-hn),window.innerWidth-hn-8))},Q=!Q}Ee(),ee(),!R&&Ir()&&pn().then(()=>ee())}function gi(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Ir(){return/-\d+\.html$/.test(location.pathname)}function ft(){let e=window.innerWidth<gt,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(gn);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let o=document.createElement("li");o.id=gn,o.dataset.heMine="1";let a=document.createElement("a");a.textContent=gi()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",s=>{s.preventDefault(),Hs(a)}),o.appendChild(a),e?(o.style.cssText="display:block;margin:0 0 0 4px;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function $s(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Ds(){return gi()?"\u4E0B\u8F7D":"Download"}function hi(e,t){e.textContent!==t&&(e.textContent=t)}function Nr(e){let t=document.querySelector("#dl-button");t&&hi(t.querySelector("h1")??t,e)}var ai=0,ht=!1,Xe="";function qr(){return w?`${w.active?1:0}|${w.cancelled?1:0}|${w.total}|${w.done}|${w.failed}|${w.phase??""}`:""}function Rs(e){window.clearTimeout(ai),ht=!0,Nr(e),ai=window.setTimeout(()=>{ht=!1,Xe=qr(),Gr(),Br()},3e3)}function Gr(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=qr();if(w?.active){Xe=t,Nr("\u53D6\u6D88\u4E0B\u8F7D");return}if(!ht){if(w&&w.total>0&&t!==Xe){Xe=t,Rs(w.cancelled?"\u5DF2\u53D6\u6D88":w.failed>0?`\u5931\u8D25 ${w.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Xe=t,Nr(Ds())}}function Is(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{wrap:n,fill:r,text:o}}function pi(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let o=document.createElement("div");o.className="ui-progressbar-overlay",t.appendChild(o)}}else r&&r.remove()}function Ns(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Fr(){w?.active&&chrome.runtime.sendMessage({type:`${be}:cancel-download`}).catch(()=>{})}function mi(){return!!w?.active||ht}function bi(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function ii(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),Fr()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Os(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function zs(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{w?.active&&(t.target?.closest?.(".he-dl-cancel")||Os(t)&&(t.preventDefault(),Fr()))},!0))}function Br(){let e=document.querySelector("#progressbar");if(!e)return;zs();let t=!!w?.active;if(bi(mi()),!(!!w&&(t||ht))){e.style.display!=="none"&&(e.style.display="none"),ii(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=Is(e);if(!r||!w)return;let o=w.total?Math.round(w.done/w.total*100):0,a=Ns(w),s=a||!w.active&&!w.cancelled?"100%":`${o}%`,c=`${w.done}/${w.total}`,u=w.active?w.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:w.cancelled?"\u5DF2\u53D6\u6D88":w.failed>0?`\u5931\u8D25 ${w.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==s&&(r.fill.style.width=s),pi(r.wrap,r.fill,a),ii(e,t),hi(r.text,u),w.lastError?e.title!==w.lastError&&(e.title=w.lastError):e.title&&e.removeAttribute("title")}function li(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),w?.active){Fr();return}yi()},!0)),Gr(),bi(mi()))}function vi(){if(!y.adblock.enabled){Rr(!1,0);return}try{let t=ri(document);Rr(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function qs(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&pi(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Gs(){document.getElementById(gn)?.remove(),X?.remove(),X=null,ke=null;try{sn(!1),Tr(!1),qs()}catch{}document.documentElement.classList.remove("he-reading"),document.documentElement.dataset.heOff="1"}var dn=!0;function pt(){try{if(!y.enabled){dn&&(dn=!1,Gs());return}dn||(dn=!0,delete document.documentElement.dataset.heOff,zr(),ft()),tr(),fi(),fn()&&ft(),vi();let e=Vn(document,y);Or=e.stats,ci=e.allHidden,Gt(document,y.highlight),ia(document,y.enhance),un=Yo(document).map(t=>({...t,label:Kt(t.slug,t.kind,y.translate)})),Tr(y.enhance.seamless,y.enhance.seamlessPages),sn(y.enhance.readerOverlay),hr(document,y.translate).then(()=>{un=un.map(t=>({...t,label:Kt(t.slug,t.kind,y.translate)})),(ue()?y.ui.sidebarOpen:Q)&&ee()}),Xo(),(ue()?y.ui.sidebarOpen:Q)&&ee(),Bs()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Fs(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Bs(){if(!y.filter.enabled||!y.filter.autoNext||!ci||!Fs())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function yi(){if(R||(R=await pn(2e3)),!R)return;let t=(y.download.format==="avif"&&R.filesAvif.some(n=>n.url)?R.filesAvif:R.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:R.title,files:t,concurrency:y.download.concurrency,archive:y.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>{if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(Ir()&&!R&&(R=await pn(2e3)),n({gallery:R,stats:Or,isDetail:Ir()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),o=js(r);return o&&window.open(o,"_blank","noopener"),n({ok:!!o,url:o}),!1}return!1});function js(e){let t=a=>{let s=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(a);if(!s)return null;try{return decodeURIComponent(s[2])}catch{return s[2]}},n=e?t(e):null;if(n)return Wt(n,y.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),o=r?t(r.getAttribute("href")??""):null;return o?Wt(o,y.translate):null}chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(w=e.downloadProgress.newValue??null,Gr(),Br()),e.settings&&(y=ot(e.settings.newValue),pt(),Ee()))});async function Us(){y=await qe(),w=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Xe=qr(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(c=>{Cs=c?.windowId??null}).catch(()=>{}),tr(),fi(),Ko(),$s(),zr(),fn(),ft(),li(),Br(),Ee(),ee(),pt();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{if(t=0,!y.enabled)return;ft(),li(),vi();let c=document.querySelector(".gallery-content");if(!c)return;let u=c.children.length;u!==n&&(n=u,na(),pt())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,a=ue(),s=window.innerWidth<gt;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{let c=ue(),u=window.innerWidth<gt;c!==a&&(a=c,Q=!1),(u!==s||c!==s)&&(s=u,fn(),ft()),fn(),Ee(),ee()},200)}),document.addEventListener("click",c=>{if(ue()||!Q)return;let u=c.composedPath();if(X&&u.includes(X))return;let d=document.getElementById(gn);d&&u.includes(d)||(Q=!1,Ee(),ee())},!0)}Za(()=>pn(1500));ti();oa(()=>{try{Gt(document,y.highlight),hr(document,y.translate).then(()=>{(ue()?y.ui.sidebarOpen:Q)&&ee()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});Us();})();
