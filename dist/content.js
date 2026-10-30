"use strict";(()=>{var It,C,Eo,Yi,be,_o,To,So,Hn,At,rt,Lo,Rn,$n,Dn,Ji,$t={},Dt=[],Xi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Nt=Array.isArray;function ie(e,t){for(var n in t)e[n]=t[n];return e}function In(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Vi(e,t,n){var r,o,a,s={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:s[a]=t[a];if(arguments.length>2&&(s.children=arguments.length>3?It.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)s[a]===void 0&&(s[a]=e.defaultProps[a]);return Pt(e,s,r,o,null)}function Pt(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Eo,__i:-1,__u:0};return o==null&&C.vnode!=null&&C.vnode(a),a}function Z(e){return e.children}function Ht(e,t){this.props=e,this.context=t}function Ce(e,t){if(t==null)return e.__?Ce(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Ce(e):null}function Zi(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=ie({},t);a.__v=t.__v+1,C.vnode&&C.vnode(a),Nn(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??Ce(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,Ho(r,a,o),t.__e=t.__=null,a.__e!=n&&Co(a)}}function Co(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Co(e)}function xo(e){(!e.__d&&(e.__d=!0)&&be.push(e)&&!Rt.__r++||_o!=C.debounceRendering)&&((_o=C.debounceRendering)||To)(Rt)}function Rt(){try{for(var e,t=1;be.length;)be.length>t&&be.sort(So),e=be.shift(),t=be.length,Zi(e)}finally{be.length=Rt.__r=0}}function Mo(e,t,n,r,o,a,s,c,u,d,h){var v,f,m,k,L,H,$=r&&r.__k||Dt,T=t.length;for(u=Qi(n,t,$,u,T),v=0;v<T;v++)(m=n.__k[v])!=null&&(f=m.__i!=-1&&$[m.__i]||$t,m.__i=v,H=Nn(e,m,f,o,a,s,c,u,d,h),k=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&On(f.ref,null,m),h.push(m.ref,m.__c||k,m)),L==null&&k!=null&&(L=k),4&m.__u?(u=Ao(m,u,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&H!==void 0?u=H:k&&(u=k.nextSibling),m.__u&=-7);return n.__e=L,u}function Qi(e,t,n,r,o){var a,s,c,u,d,h=n.length,v=h,f=0;for(e.__k=new Array(o),a=0;a<o;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[a]=Pt(null,s,null,null,null):Nt(s)?s=e.__k[a]=Pt(Z,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[a]=Pt(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[a]=s,u=a+f,s.__=e,s.__b=e.__b+1,c=null,(d=s.__i=el(s,n,u,v))!=-1&&(v--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>h?f--:o<h&&f++),typeof s.type!="function"&&(s.__u|=4)):d!=u&&(d==u-1?f--:d==u+1?f++:(d>u?f--:f++,s.__u|=4))):e.__k[a]=null;if(v)for(a=0;a<h;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=Ce(c)),Do(c,c));return r}function Ao(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=Ao(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Ce(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function el(e,t,n,r){var o,a,s,c=e.key,u=e.type,d=t[n],h=d!=null&&(2&d.__u)==0;if(d===null&&c==null||h&&c==d.key&&u==d.type)return n;if(r>(h?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[s=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&u==d.type)return s}return-1}function wo(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Xi.test(t)?n:n+"px"}function Mt(e,t,n,r,o){var a,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||wo(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||wo(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Lo,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[rt]=r[rt]:(n[rt]=Rn,e.addEventListener(t,a?Dn:$n,a)):e.removeEventListener(t,a?Dn:$n,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function ko(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[At]==null)t[At]=Rn++;else if(t[At]<n[rt])return;return n(C.event?C.event(t):t)}}}function Nn(e,t,n,r,o,a,s,c,u,d){var h,v,f,m,k,L,H,$,T,U,he,V,ge,Qe,Te,pe,W=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),a=[c=t.__e=n.__e]),(h=C.__b)&&h(t);e:if(typeof W=="function"){v=s.length;try{if(T=t.props,U=W.prototype&&W.prototype.render,he=(h=W.contextType)&&r[h.__c],V=h?he?he.props.value:h.__:r,n.__c?$=(f=t.__c=n.__c).__=f.__E:(U?t.__c=f=new W(T,V):(t.__c=f=new Ht(T,V),f.constructor=W,f.render=nl),he&&he.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),U&&f.__s==null&&(f.__s=f.state),U&&W.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=ie({},f.__s)),ie(f.__s,W.getDerivedStateFromProps(T,f.__s))),k=f.props,L=f.state,f.__v=t,m)U&&W.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),U&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(U&&W.getDerivedStateFromProps==null&&T!==k&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(T,V),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(T,f.__s,V)===!1){t.__v!=n.__v&&(f.props=T,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(te){te&&(te.__=t)}),Dt.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f),c=Ce(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(T,f.__s,V),U&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(k,L,H)})}if(f.context=V,f.props=T,f.__P=e,f.__e=!1,ge=C.__r,Qe=0,U)f.state=f.__s,f.__d=!1,ge&&ge(t),h=f.render(f.props,f.state,f.context),Dt.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,ge&&ge(t),h=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++Qe<25);f.state=f.__s,f.getChildContext!=null&&(r=ie(ie({},r),f.getChildContext())),U&&!m&&f.getSnapshotBeforeUpdate!=null&&(H=f.getSnapshotBeforeUpdate(k,L)),Te=h!=null&&h.type===Z&&h.key==null?$o(h.props.children):h,c=Mo(e,Nt(Te)?Te:[Te],t,n,r,o,a,s,c,u,d),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),$&&(f.__E=f.__=null)}catch(te){if(s.length=v,t.__v=null,u||a!=null){if(te.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(pe=a.length;pe--;)In(a[pe])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),te.then||Po(t),C.__e(te,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=tl(n.__e,t,n,r,o,a,s,u,d);return(h=C.diffed)&&h(t),128&t.__u?void 0:c}function Po(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Po))}function Ho(e,t,n){for(var r=0;r<n.length;r++)On(n[r],n[++r],n[++r]);C.__c&&C.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){C.__e(a,o.__v)}})}function $o(e){return typeof e!="object"||e==null||e.__b>0?e:Nt(e)?e.map($o):e.constructor!==void 0?null:ie({},e)}function tl(e,t,n,r,o,a,s,c,u){var d,h,v,f,m,k,L,H=n.props||$t,$=t.props,T=t.type;if(T=="svg"?o="http://www.w3.org/2000/svg":T=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((m=a[d])&&"setAttribute"in m==!!T&&(T?m.localName==T:m.nodeType==3)){e=m,a[d]=null;break}}if(e==null){if(T==null)return document.createTextNode($);e=document.createElementNS(o,T,$.is&&$),c&&(C.__m&&C.__m(t,a),c=!1),a=null}if(T==null)H===$||c&&e.data==$||(e.data=$);else{if(a=T=="textarea"&&$.defaultValue!=null?null:a&&It.call(e.childNodes),!c&&a!=null)for(H={},d=0;d<e.attributes.length;d++)H[(m=e.attributes[d]).name]=m.value;for(d in H)m=H[d],d=="dangerouslySetInnerHTML"?v=m:d=="children"||d in $||d=="value"&&"defaultValue"in $||d=="checked"&&"defaultChecked"in $||Mt(e,d,null,m,o);for(d in $)m=$[d],d=="children"?f=m:d=="dangerouslySetInnerHTML"?h=m:d=="value"?k=m:d=="checked"?L=m:c&&typeof m!="function"||H[d]===m||Mt(e,d,m,H[d],o);if(h)c||v&&(h.__html==v.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(v&&(e.innerHTML=""),Mo(t.type=="template"?e.content:e,Nt(f)?f:[f],t,n,r,T=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,s,a?a[0]:n.__k&&Ce(n,0),c,u),a!=null)for(d=a.length;d--;)In(a[d]);c&&T!="textarea"||(d="value",T=="progress"&&k==null?e.removeAttribute("value"):k!=null&&(k!==e[d]||T=="progress"&&!k||T=="option"&&k!=H[d])&&Mt(e,d,k,H[d],o),d="checked",L!=null&&L!=e[d]&&Mt(e,d,L,H[d],o))}return e}function On(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){C.__e(o,n)}}function Do(e,t,n){var r,o;if(C.unmount&&C.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||On(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){C.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Do(r[o],t,n||typeof e.type!="function");n||In(e.__e),e.__c=e.__=e.__e=void 0}function nl(e,t,n){return this.constructor(e,n)}function qn(e,t,n){var r,o,a,s;t==document&&(t=document.documentElement),C.__&&C.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],s=[],Nn(t,e=(!r&&n||t).__k=Vi(Z,null,[e]),o||$t,$t,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?It.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,s),Ho(a,e,s),e.props.children=null}It=Dt.slice,C={__e:function(e,t,n,r){for(var o,a,s;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),s=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),s=o.__d),s)return o.__E=o}catch(c){e=c}throw e}},Eo=0,Yi=function(e){return e!=null&&e.constructor===void 0},Ht.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ie({},this.state),typeof e=="function"&&(e=e(ie({},n),this.props)),e&&ie(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),xo(this))},Ht.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),xo(this))},Ht.prototype.render=Z,be=[],To=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,So=function(e,t){return e.__v.__b-t.__v.__b},Rt.__r=0,Hn=Math.random().toString(8),At="__d"+Hn,rt="__a"+Hn,Lo=/(PointerCapture)$|Capture$/i,Rn=0,$n=ko(!1),Dn=ko(!0),Ji=0;var ot,D,zn,Ro,qt=0,Bo=[],I=C,Io=I.__b,No=I.__r,Oo=I.diffed,qo=I.__c,zo=I.unmount,Go=I.__;function Fn(e,t){I.__h&&I.__h(D,e,qt||t),qt=0;var n=D.__H||(D.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function N(e){return qt=1,rl(Uo,e)}function rl(e,t,n){var r=Fn(ot++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Uo(void 0,t),function(c){var u=r.__N?r.__N[0]:r.__[0],d=r.t(u,c);u!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=D,!D.__f)){var o=function(c,u,d){if(!r.__c.__H)return!0;var h=!1,v=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){h=!0;var k=m.__[0];m.__=m.__N,m.__N=void 0,k!==m.__[0]&&(v=!0)}}),a){var f=a.call(this,c,u,d);return h?f||v:f}return!h||v};D.__f=!0;var a=D.shouldComponentUpdate,s=D.componentWillUpdate;D.componentWillUpdate=function(c,u,d){if(this.__e){var h=a;a=void 0,o(c,u,d),a=h}s&&s.call(this,c,u,d)},D.shouldComponentUpdate=o}return r.__N||r.__}function at(e,t){var n=Fn(ot++,3);!I.__s&&jo(n.__H,t)&&(n.__=e,n.u=t,D.__H.__h.push(n))}function it(e){return qt=5,ol(function(){return{current:e}},[])}function ol(e,t){var n=Fn(ot++,7);return jo(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function al(){for(var e;e=Bo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ot),t.__h.some(Gn),t.__h=[]}catch(n){t.__h=[],I.__e(n,e.__v)}}}I.__b=function(e){D=null,Io&&Io(e)},I.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Go&&Go(e,t)},I.__r=function(e){No&&No(e),ot=0;var t=(D=e.__c).__H;t&&(zn===D?(t.__h=[],D.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Ot),t.__h.some(Gn),t.__h=[],ot=0)),zn=D},I.diffed=function(e){Oo&&Oo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Bo.push(t)!==1&&Ro===I.requestAnimationFrame||((Ro=I.requestAnimationFrame)||il)(al)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),zn=D=null},I.__c=function(e,t){t.some(function(n){try{n.__h.some(Ot),n.__h=n.__h.filter(function(r){return!r.__||Gn(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],I.__e(r,n.__v)}}),qo&&qo(e,t)},I.unmount=function(e){zo&&zo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Ot(r)}catch(o){t=o}}),n.__H=void 0,t&&I.__e(t,n.__v))};var Fo=typeof requestAnimationFrame=="function";function il(e){var t,n=function(){clearTimeout(r),Fo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Fo&&(t=requestAnimationFrame(n))}function Ot(e){var t=D,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),D=t}function Gn(e){var t=D;e.__c=e.__(),D=t}function jo(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Uo(e,t){return typeof t=="function"?t(e):t}var ve="hitomi-enhancer",Wo=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Ko=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],Bn=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],F={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...Bn],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0,navMerge:!0},toolbar:{quick:["adblock","translateUi","translateTags","seamless","readerOverlay"]},bridge:{enabled:!0,inject:"detail",autoJump:!1,language:"chinese"}};var jn="dl:job:",zt="dl:history",ye="ehtag:dict",Un="adblock:subs",Gt="tagAuto";function B(e,t,n){return Math.min(Math.max(e,t),n)}function Yo(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=Yo(a,o):o!==void 0&&(n[r]=o)}return n}function ll(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...F.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:B(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function lt(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return ll(t);let n=Yo(structuredClone(F),t);n.enabled=n.enabled!==!1,n.download.concurrency=B(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=B(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=B(Number(n.download.historyLimit)||0,0,100),n.reader.preload=B(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=B(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let o=n.highlight[r];n.highlight[r]=(Array.isArray(o)?o:[]).filter(a=>typeof a=="string"&&a.trim().length>0).map(a=>a.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...Bn]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n.ui.navMerge=n.ui.navMerge!==!1,n.bridge.inject!=="detailList"&&(n.bridge.inject="detail"),n.bridge.autoJump=n.bridge.autoJump===!0,n.bridge.language!=="all"&&(n.bridge.language="chinese"),n.bridge.enabled=n.bridge.enabled!==!1,n.toolbar.quick=[...new Set((Array.isArray(n.toolbar.quick)?n.toolbar.quick:[]).filter(r=>typeof r=="string"&&r.trim().length>0))].slice(0,20),n.toolbar.quick.length===0&&(n.toolbar.quick=[...F.toolbar.quick]),n}var Wn="readerScrollMigrated",Kn="readerFitMigrated",Yn="highlightBlockedMigrated";async function ze(){try{let e=await chrome.storage.local.get(["settings",Wn,Kn,Yn]),t=lt(e.settings),n=!1;if(e[Wn]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Kn]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[Yn]){let r=t.filter.blacklist??[],o=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:o}},n=!0}return n&&await chrome.storage.local.set({settings:t,[Wn]:!0,[Kn]:!0,[Yn]:!0}),t}catch{return structuredClone(F)}}async function Me(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Jn="title:";function re(e){return typeof e=="string"&&e.startsWith(Jn)}function Ft(e){return re(e)?e.slice(Jn.length):e}function Xn(e){let t=(e??"").replace(/\s+/g," ").trim();return t?Jn+t:""}var sl=0,fc=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var s,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?s=t[c]:u[c]=t[c];var d={type:e,props:u,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--sl,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(s=e.defaultProps))for(c in s)u[c]===void 0&&(u[c]=s[c]);return C.vnode&&C.vnode(d),d}var cl=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],dl={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},Vn=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],le=null;function q({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function ul(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Jo(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Ae(e){let[t,n]=N(String(e.value)),r=it(!1),o=it(!1),a=it(!1);at(()=>{r.current||n(String(e.value))},[e.value]);let s=c=>{let u=c.trim(),d=u===""?NaN:Number(u);if(!Number.isFinite(d)){n(String(e.value));return}let h=ul(d,e.min,e.max);n(String(h)),h!==e.value&&e.onChange(h)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let u=c.target;if(c.isComposing)return;let d=Jo(u.value);/^-?\d*$/.test(d)?(d!==u.value&&(u.value=d),o.current=!0,n(d)):u.value=t},onCompositionEnd:c=>{let u=c.target,d=Jo(u.value).replace(/\D/g,"");u.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let u=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}s(u.value)},onKeyDown:c=>{let u=c.target;c.key==="Enter"?u.blur():c.key==="Escape"&&(a.current=!0,u.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Xo(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function Vo(e){let[t,n]=N("filter"),[r,o]=N(""),[a,s]=N(!1),c=it(null),[u,d]=N(""),[h,v]=N(!1),[f,m]=N(""),[k,L]=N("\u8BFB\u53D6\u4E2D\u2026"),[H,$]=N([]),[T,U]=N(null),[he,V]=N(""),[ge,Qe]=N(!1),[Te,pe]=N(""),[W,te]=N("\u8BFB\u53D6\u4E2D\u2026"),Ai=l=>l?`${l.count} \u6761 \xB7 ${new Date(l.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",Pi=l=>l&&l.count?`${l.count} \u6761\u57DF\u540D \xB7 ${new Date(l.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";at(()=>{(async()=>{try{let l=await chrome.storage.local.get(ye);L(Ai(l[ye]))}catch{L("\u8BFB\u53D6\u5931\u8D25")}})()},[]),at(()=>{(async()=>{try{let l=await chrome.storage.local.get(Un);te(Pi(l[Un]))}catch{te("\u8BFB\u53D6\u5931\u8D25")}})()},[]),at(()=>{(async()=>{try{let l=[zt];e.gallery&&l.push(`${jn}${e.gallery.galleryid}`);let g=await chrome.storage.local.get(l),p=g[zt];$(Array.isArray(p)?p:[]);let x=e.gallery?g[`${jn}${e.gallery.galleryid}`]:void 0;U(x??null)}catch{$([]),U(null)}})()},[e.progress,e.gallery]);async function Hi(){if(e.gallery){V("");try{await chrome.runtime.sendMessage({type:`${ve}:retry-failed`,galleryid:e.gallery.galleryid}),V("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(l){V(`\u91CD\u8BD5\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}}async function $i(){v(!0),m("");try{let l=await chrome.runtime.sendMessage({type:`${ve}:dict-update`});l?.ok?(m(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u8BCD\u6761`),L(`${l.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{v(!1)}}async function Di(){try{await chrome.storage.local.set({[zt]:[]}),$([])}catch{}}async function Ri(){Qe(!0),pe("");try{let l=await chrome.runtime.sendMessage({type:`${ve}:subs-update`});l?.ok?(pe(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u62E6\u622A\u57DF\u540D`),te(`${l.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):pe(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){pe(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{Qe(!1)}}function Ii(){let l={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},g=new Blob([JSON.stringify(l,null,2)],{type:"application/json"}),p=URL.createObjectURL(g),x=document.createElement("a");x.href=p,x.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,x.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Ni(l){let g=l.target,p=g.files?.[0];if(g.value="",!!p)try{let x=JSON.parse(await p.text()),A=lt(x.settings??x);e.onReplace(A),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let y=e.settings,{stats:wt,gallery:kt,progress:O}=e,ro=O&&O.total>0?Math.round(O.done/O.total*100):0,Ne=(l,g)=>e.onPatch(p=>({...p,filter:{...p.filter,[l]:g}})),Se=(l,g)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[l]:g}})),me=(l,g)=>e.onPatch(p=>({...p,reader:{...p.reader,[l]:g}})),oo=(l,g)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[l]:g}})),wn=(l,g)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[l]:g}})),ao=(l,g)=>l.includes(g)?l.filter(p=>p!==g):[...l,g],Oi=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(g=>({ok:!1,error:String(g)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[ae,Et]=N(null),[io,kn]=N(""),[Tt,qi]=N(!1),[lo,Le]=N(null),et=e.pageTags,so=l=>re(l)?Ft(l):e.labelTag(l),tt=l=>re(l)?"":e.tagPath(l),co=l=>{let g=new Map;for(let p of l){let x=re(p)?"title":e.kindOf(p)||"tag",A=g.get(x);A?A.push(p):g.set(x,[p])}return[...g.entries()].sort((p,x)=>Lt(p[0])-Lt(x[0])||x[1].length-p[1].length).map(([p,x])=>({kind:p,slugs:x}))},[En,uo]=N({}),zi=new Set([...y.highlight.favorite,...y.highlight.disliked,...y.highlight.blocked]),St=et.filter(l=>!zi.has(l.slug)),fo=["tag","title","artist","series","character","type","language","group","circle"],ho={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},Lt=l=>{let g=fo.indexOf(l);return g<0?fo.length:g},Tn=[...St].sort((l,g)=>Lt(l.kind)-Lt(g.kind)||g.count-l.count||l.slug.localeCompare(g.slug)).reduce((l,g)=>{let p=l[l.length-1];return p&&p.kind===g.kind?p.tags.push(g):l.push({kind:g.kind,tags:[g]}),l},[]),Sn=Tn.filter(l=>l.kind==="tag"),Gi=Tn.length>Sn.length,go=l=>!le&&!!l.dataTransfer&&[...l.dataTransfer.types].some(g=>g==="text/uri-list"||g==="application/x-he-title"||g==="text/plain"),Fi=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,po=l=>{let g=l.dataTransfer;if(!g)return null;let p=g.getData("application/x-he-title");if(p)return p.trim()||null;for(let K of["text/plain","text/uri-list"]){let ne=g.getData(K);if(ne&&re(ne.trim()))return ne.trim()}let x=g.getData("text/uri-list")||g.getData("text/plain");if(!x)return null;let A=Fi.exec(x.trim());if(!A)return null;try{return decodeURIComponent(A[1])}catch{return A[1]}},Ct=(l,g,p)=>{e.onPatch(x=>{let A={...x.highlight};for(let K of["favorite","disliked","blocked"]){let ne=A[K].filter(An=>An!==g);A[K]=K===l&&p?[...ne,g]:ne}return{...x,highlight:A}})},Ln=(l,g)=>Ct(l,g,!1),mo=(l,g)=>{let p=g||le?.slug||null;if(le=null,Le(null),!!p){if(l==="page"){e.onPatch(x=>{let A={...x.highlight};for(let K of["favorite","disliked","blocked"])A[K]=A[K].filter(ne=>ne!==p);return{...x,highlight:A}});return}Ct(l,p,!0)}},nt=y.highlight.picking,bo=et.filter(l=>{let g=io.trim().toLowerCase();return g?l.slug.toLowerCase().includes(g)||l.label.toLowerCase().includes(g):!0}),Bi=ae?Vn.find(l=>l.key===ae).title:"",vo=l=>wn("picking",nt===l?"off":l),ji=l=>{let g=y.highlight[l].length;g!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${Vn.find(p=>p.key===l).title}\u5417\uFF1F\u5171 ${g} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&wn(l,[])},Cn=r.trim().toLowerCase(),Mn=Ko.filter(l=>!Cn||l.label.toLowerCase().includes(Cn)||l.key.includes(Cn)),Ui=a||r?Mn:Mn.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:y.enabled?"master on":"master off",onClick:()=>e.onPatch(l=>({...l,enabled:!l.enabled})),title:"\u5DE5\u5177\u680F\u9762\u677F\uFF08\u70B9\u6269\u5C55\u56FE\u6807\uFF09\u91CC\u4E5F\u6709\u540C\u4E00\u4E2A\u603B\u5F00\u5173",children:y.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:cl.map(l=>i("button",{class:t===l.id?"tab on":"tab",onClick:()=>n(l.id),children:l.label},l.id))}),e.siteNav.length>0?i("div",{class:"sitenav",children:[i("div",{class:"sec",children:["\u7AD9\u5185\u5BFC\u822A",i("em",{children:"\u9876\u680F\u5DF2\u6536\u8FDB\u8FD9\u91CC"})]}),i("div",{class:"sitenav-links",children:e.siteNav.map(l=>l.href?i("a",{class:"sitenav-link",href:l.href,title:l.href,children:l.label},l.label):i("span",{class:"sitenav-link static",title:"\u7AD9\u70B9\u7528\u4E0B\u62C9\u83DC\u5355\u5C55\u793A\uFF0C\u8BF7\u5728\u5BBD\u5C4F\u4E0B\u4F7F\u7528",children:l.label},l.label))})]}):null,t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(q,{checked:y.filter.enabled,onChange:l=>Ne("enabled",l)})]}),i("div",{class:"stat",children:["\u663E\u793A ",wt.visible," / ",wt.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Xo,{options:Wo.map(l=>({key:l.key,label:l.label,title:`${l.key} \xB7 ${l.en}`})),selected:y.filter.types,counts:wt.types,onToggle:l=>Ne("types",ao(y.filter.types,l))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:l=>o(l.target.value)}),i(Xo,{options:Ui.map(l=>({key:l.key,label:l.label,title:l.key})),selected:y.filter.languages,counts:wt.languages,onToggle:l=>Ne("languages",ao(y.filter.languages,l))}),!a&&!r?i("button",{class:"more",onClick:()=>s(!0),children:["\u5C55\u5F00\u5168\u90E8 ",Mn.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Ae,{value:y.filter.minPages,min:0,max:9999,onChange:l=>Ne("minPages",l)}),i("span",{class:"dash",children:"\u2014"}),i(Ae,{value:y.filter.maxPages,min:0,max:9999,onChange:l=>Ne("maxPages",l)})]}),i("div",{class:"hint",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(q,{checked:y.filter.autoNext,onChange:l=>Ne("autoNext",l)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:lo==="page"?"tagzone drop":"tagzone",onDragOver:l=>{!le&&!go(l)||(l.preventDefault(),Le("page"))},onDragLeave:()=>Le(l=>l==="page"?null:l),onDrop:l=>{l.preventDefault(),mo("page",po(l))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:St.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),St.length===0?i("div",{class:"hint",children:et.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${et.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(Z,{children:[(Tt?Tn:Sn).map(l=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:ho[l.kind]??l.kind}),i("div",{class:"chips",children:(Tt?l.tags:l.tags.slice(0,40)).map(g=>i("button",{class:"chip page",title:`${g.slug}${g.kind?` \xB7 ${g.kind}`:""}${g.count>1?` \xB7 \u51FA\u73B0 ${g.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{le={from:"page",slug:g.slug}},onDragEnd:()=>{le=null,Le(null)},onClick:()=>Ct("favorite",g.slug,!0),children:[g.label,g.count>1?i("em",{children:g.count}):null]},`${g.kind}:${g.slug}`))})]},l.kind)),Tt||Gi||Sn.some(l=>l.tags.length>40)?i("button",{class:"more",onClick:()=>qi(l=>!l),children:Tt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${St.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),Vn.map(l=>{let g=y.highlight[l.key];return i("div",{class:lo===l.key?`tagzone drop ${l.cls}`:"tagzone",onDragOver:p=>{!le&&!go(p)||(p.preventDefault(),Le(l.key))},onDragLeave:()=>Le(p=>p===l.key?null:p),onDrop:p=>{p.preventDefault(),mo(l.key,po(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[l.title,i("em",{children:g.length})]}),i("span",{class:"row-actions",children:[i("button",{class:nt===l.key?"mini on":"mini",onClick:()=>vo(l.key),title:nt===l.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>Et(l.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:g.length===0,onClick:()=>ji(l.key),children:"\u6E05\u7A7A"})]})]}),g.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(En[l.key]?co(g):co(g).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[ho[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(x=>i("div",{class:`chip on ${l.cls}`,title:y.highlight.chipOpen?`${x} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${x} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{le={from:l.key,slug:x}},onDragEnd:()=>{le=null,Le(null)},onClick:()=>{y.highlight.chipOpen||Ln(l.key,x)},onContextMenu:A=>{tt(x)&&(A.preventDefault(),A.stopPropagation(),window.open(tt(x),"_blank","noopener"))},onTouchStart:A=>{if(!tt(x))return;let K=A.touches[0];if(!K)return;let ne=K.clientX,An=K.clientY,Oe=A.currentTarget,qe=()=>{window.clearTimeout(Wi),Oe.removeEventListener("touchmove",yo),Oe.removeEventListener("touchend",qe),Oe.removeEventListener("touchcancel",qe)},yo=Ki=>{let Pn=Ki.touches[0];(!Pn||Math.abs(Pn.clientX-ne)>10||Math.abs(Pn.clientY-An)>10)&&qe()},Wi=window.setTimeout(()=>{qe(),window.open(tt(x),"_blank","noopener")},500);Oe.addEventListener("touchmove",yo,{passive:!0}),Oe.addEventListener("touchend",qe),Oe.addEventListener("touchcancel",qe)},children:y.highlight.chipOpen?i(Z,{children:[i("a",{class:"chip-main",href:tt(x)||void 0,target:"_blank",rel:"noopener",onClick:A=>A.stopPropagation(),children:so(x)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:A=>{A.stopPropagation(),Ln(l.key,x)},children:"\xD7"})]}):i(Z,{children:[so(x),i("em",{children:"\xD7"})]})},x))})]},p.kind)),!En[l.key]&&g.some(p=>!re(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>uo(p=>({...p,[l.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",g.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,En[l.key]&&g.some(p=>!re(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>uo(p=>({...p,[l.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint",children:[l.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},l.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(q,{checked:y.highlight.chipOpen,onChange:l=>wn("chipOpen",l)})]}),i("div",{class:"hint",children:[y.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(q,{checked:y.enhance.expandTags,onChange:l=>Se("expandTags",l)})]}),i("div",{class:"hint",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\u3002\u5173\u95ED\u65F6\u5728\u5361\u7247\u672B\u5C3E\u663E\u793A\u300C\u5C55\u5F00 +N\u300D\u6309\u94AE\uFF08\u53EA\u6709\u771F\u7684\u85CF\u4E86\u6807\u7B7E\u624D\u663E\u793A\uFF09\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\uFF0C\u4E0D\u518D\u9700\u8981\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(q,{checked:y.enhance.showPages,onChange:l=>Se("showPages",l)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00"}),i(q,{checked:y.enhance.openGalleryInNewTab,onChange:l=>Se("openGalleryInNewTab",l)})]}),i("div",{class:"hint",children:"\u5C01\u9762\u548C\u6807\u9898\u90FD\u7B97\u3002\u6253\u5F00\u540E\u5DE6\u952E\u70B9\u5361\u7247\u91CC\u7684\u4F5C\u54C1\u94FE\u63A5\u4F1A\u65B0\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\uFF0C\u4E0D\u518D\u9876\u6389\u5F53\u524D\u5217\u8868\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(q,{checked:y.enhance.pageJump,onChange:l=>Se("pageJump",l)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(q,{checked:y.enhance.seamless,onChange:l=>Se("seamless",l)})]}),i("div",{class:"hint",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Ae,{value:y.enhance.seamlessPages,min:1,max:50,onChange:l=>Se("seamlessPages",l)})]}),i("div",{class:"hint",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(q,{checked:y.enhance.readerOverlay,onChange:l=>Se("readerOverlay",l)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(q,{checked:y.adblock.enabled,onChange:l=>oo("enabled",l)})]}),i("div",{class:"hint",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(q,{checked:y.adblock.useSubscriptions,onChange:l=>oo("useSubscriptions",l)})]}),i("div",{class:"hint",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:W})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:ge,onClick:Ri,children:ge?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),Te?i("div",{class:"hint",children:Te}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:y.reader.mode==="paged"?"on":"",onClick:()=>me("mode","paged"),children:"\u5206\u9875"}),i("button",{class:y.reader.mode==="scroll"?"on":"",onClick:()=>me("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:y.reader.fit==="page"?"on":"",onClick:()=>me("fit","page"),children:"\u6574\u9875"}),i("button",{class:y.reader.fit==="width"?"on":"",onClick:()=>me("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:y.reader.fit==="height"?"on":"",onClick:()=>me("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:y.reader.fit==="original"?"on":"",onClick:()=>me("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Ae,{value:y.reader.preload,min:1,max:50,onChange:l=>me("preload",l),suffix:"\u9875"})]}),i("div",{class:"hint",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(q,{checked:y.reader.shortcuts,onChange:l=>me("shortcuts",l)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(q,{checked:y.translate.ui,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,ui:l}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(q,{checked:y.translate.tags,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,tags:l}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(q,{checked:y.translate.titles,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,titles:l}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:y.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:y.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:y.translate.target==="en"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:y.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:y.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:y.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(q,{checked:y.translate.offlineDict,onChange:l=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:l}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:k})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:h,onClick:$i,children:h?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),f?i("div",{class:"hint",children:f}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:kt?`${kt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:y.download.format==="webp"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"webp"}})),children:"webp"}),i("button",{class:y.download.format==="avif"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(q,{checked:y.download.archive==="zip",onChange:l=>e.onPatch(g=>({...g,download:{...g.download,archive:l?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Ae,{value:y.download.concurrency,min:1,max:512,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,concurrency:l}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Ae,{value:y.download.volumeMB,min:0,max:4096,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:l}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:O?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!kt||kt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),O&&(O.active||O.done+O.failed>0)?i(Z,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${ro}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[O.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${O.done} \xB7 \u5931\u8D25 ${O.failed} \xB7 \u5171 ${O.total}`,O.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[ro,"%"]})]}),O.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",O.effectiveConcurrency]}):null,O.lastError?i("div",{class:"hint err",children:O.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(q,{checked:y.download.resume,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,resume:l}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(T?.failedNames?.length??0)>0&&!O?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Hi,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",T?.failedNames?.length,"\uFF09"]})}):null,he?i("div",{class:"hint",children:he}):null,H.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:H.map(l=>i("li",{children:[i("span",{class:"t",title:l.title,children:l.title}),i("span",{class:"m",children:[l.done,"/",l.total,l.failed>0?` \xB7 \u5931\u8D25 ${l.failed}`:""," \xB7 ",dl[l.status]]})]},`${l.galleryid}-${l.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Ae,{value:y.download.historyLimit,min:0,max:100,onChange:l=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:l}}))})]}),H.length>0?i("button",{class:"btn",onClick:Di,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Ii,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Ni}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void Oi(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),u?i("div",{class:"hint",children:u}):null]}):null,ae?i("div",{class:"addmask",onClick:l=>{l.target===l.currentTarget&&(Et(null),kn(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",Bi,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{Et(null),kn("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:io,onInput:l=>kn(l.target.value)}),et.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):bo.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:bo.map(l=>{let g=y.highlight[ae].includes(l.slug);return i("button",{class:g?"chip on":"chip",title:l.slug,onClick:()=>{g?Ln(ae,l.slug):Ct(ae,l.slug,!0)},children:l.label},`${l.kind}:${l.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:nt===ae?"btn":"mini",onClick:()=>{vo(ae),Et(null)},children:nt===ae?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var Zo=`:host {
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

/**
 * \u7AD9\u5185\u5BFC\u822A\u533A\uFF08\u9876\u680F\u5BFC\u822A\u5E76\u5165\u9762\u677F\uFF0Cui.navMerge\uFF09\u3002
 *
 * \u53EA\u5728\u6536\u62E2\u6001\u51FA\u73B0\uFF0C\u4F4D\u7F6E\u56FA\u5B9A\u5728\u9875\u7B7E\u4E0A\u65B9\uFF1A\u5B83\u662F\u300C\u5BFC\u822A\u300D\uFF0C\u7528\u6237\u627E tags/artists \u7684\u76F4\u89C9
 * \u662F\u770B\u9762\u677F\u9876\u90E8\uFF0C\u800C\u4E0D\u662F\u7FFB\u5230\u67D0\u4E2A\u9875\u7B7E\u91CC\u3002\u7528 flex-wrap \u8BA9 5 \u4E2A\u94FE\u63A5\u5728 360px \u91CC\u6298\u6210\u4E24\u884C\u3002
 */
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
`;var ea=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",hl=["dj","manga","acg","cg","imageset","anime"],Wt=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Kt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function gl(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=Wt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=Kt(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function pl(e){let t=hl.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:gl(e),pages:o}}function ta(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Bt(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function ml(e,t){return t.length===0?!1:bl(e.slugs,t)||t.some(n=>Bt(n,e.slugs))}function bl(e,t){return e.some(n=>ta(n,t))}function vl(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>ta(n,t.blacklist)))}function rr(e,t){let n=[...e.querySelectorAll(ea)],r=t.filter,o=t.highlight?.blocked??[];tr=t;let a={total:n.length,visible:0,types:{},languages:{}},s=0;return n.forEach(c=>{let u=pl(c);u.type&&(a.types[u.type]=(a.types[u.type]??0)+1),u.language&&(a.languages[u.language]=(a.languages[u.language]??0)+1);let d=!ml(u,o)&&!Ll(c,o)&&(!r.enabled||vl(u,r)),h=d?"":"none";c.style.display!==h&&(c.style.display=h),d?a.visible++:s++}),{stats:a,hidden:s,allHidden:n.length>0&&a.visible===0}}var yl=250,tr=null,Zn=0;function na(){let e=tr?.filter;!e||e.minPages<=0&&e.maxPages<=0||Zn||(Zn=window.setTimeout(()=>{Zn=0;let t=tr;if(t){rr(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},yl))}var ra=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",or=".gallery-content > div > h1.lillie > a, #gallery-brand > a",Ut=null,Qo=!1,Qn=!1;function _l(e){let t=Wt.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=Kt(t[2]);return{slug:r,kind:n,name:r}}function xl(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function wl(e){let t=Ut?.picking??"off";if(t==="off"||Qn)return;let n=e.target,r=n?.closest?.(ra),o=r?null:n?.closest?.(or);if(!r&&!o)return;let a=null;if(r){let c=_l(r);c&&(a=c.slug)}else if(o){let c=o.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(d=>d.remove());let u=Xn(c.textContent??"");u&&(a=u)}if(!a)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let s=a;Qn=!0;try{let c=await ze(),u=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",d=[...c.highlight[u]],h=d.indexOf(s);h>=0?d.splice(h,1):d.push(s);let v={...c,highlight:{...c.highlight,[u]:d}};await Me(v),Ut=v.highlight,Yt(document,v.highlight),xl(r??o)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{Qn=!1}}var kl="application/x-he-title";function ar(){Qo||(Qo=!0,document.addEventListener("click",e=>void wl(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(or);if(!r)return;let o=Xn(lr(r));if(o)try{t.setData(kl,o),t.setData("text/plain",o)}catch{}},!0))}function El(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(ra).forEach(n),document.querySelectorAll(or).forEach(n)}var nr=["he-fav","he-dis","he-blk"],oa=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list, .dj-desc .he-chars",Tl=oa.split(", ").map(e=>`${e} a`).join(", "),ir=".gallery-content > div > h1.lillie > a, #gallery-brand > a";function Yt(e,t){Ut=t;let n=e.querySelectorAll(Tl);El(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...nr)),e.querySelectorAll(ir).forEach(c=>c.classList.remove(...nr));return}let o=er(r),a=er(t.disliked??[]),s=er(t.favorite??[]);n.forEach(c=>{let u=Wt.exec(c.getAttribute("href")??"");if(!u)return;let d=u[1].toLowerCase(),h=Kt(u[2]),v=[h,d==="tag"&&h.includes(":")?h.slice(h.indexOf(":")+1):h],f=o.some(L=>Bt(L,v)),m=a.some(L=>Bt(L,v)),k=s.some(L=>Bt(L,v));c.classList.toggle("he-blk",f),c.classList.toggle("he-dis",!f&&m),c.classList.toggle("he-fav",!f&&!m&&k),(f||m||k)&&(c.title=c.title||c.textContent?.trim()||"")}),Sl(e,t)}function er(e){return e.filter(t=>!re(t))}function jt(e){return e.map(Ft)}function Sl(e,t){let n=e.querySelectorAll(ir);if(n.length===0)return;let r=jt(t.favorite??[]),o=jt(t.disliked??[]),a=jt(t.blocked??[]);n.forEach(s=>{let c=lr(s).toLowerCase();if(!c)return;let u=f=>f.some(m=>m.toLowerCase().split("|").map(L=>L.split("&").map(H=>H.trim()).filter(Boolean)).some(L=>L.length>0&&L.every(H=>c.includes(H)))),d=u(a),h=!d&&u(o),v=!d&&!h&&u(r);s.classList.toggle("he-blk",d),s.classList.toggle("he-dis",h),s.classList.toggle("he-fav",v)})}function lr(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function Ll(e,t){let n=jt(t);if(n.length===0)return!1;let r=e.querySelector(ir),o=r?lr(r).toLowerCase():"";return o?n.some(a=>a.toLowerCase().split("|").map(s=>s.split("&").map(c=>c.trim()).filter(Boolean)).some(s=>s.length>0&&s.every(c=>o.includes(c)))):!1}function aa(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=Wt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=Kt(r[2]);if(!a||!n.closest(oa))return;let s=t.get(a);s?s.count+=1:t.set(a,{slug:a,kind:o,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var Cl=`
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
/* \u7AD9\u70B9\u7684\u6807\u7B7E\u6298\u53E0\u7701\u7565\u53F7\uFF08li \u91CC\u7684 ...\uFF09\u9760 JS \u5199\u5185\u8054 display \u85CF\u8D77\u6765\u3002
   \u6211\u4EEC\u7528 class \u85CF\u3001class \u4E00\u5220\u5C31\u8FD8\u539F \u2014\u2014 \u603B\u5F00\u5173\u5173\u95ED\u65F6\u4E0D\u5FC5\u8BB0\u4F4F\u539F\u503C\u518D\u5199\u56DE\u53BB\u3002 */
.he-dots-hidden{display:none !important}
`;function Jt(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=Cl,document.head.appendChild(e)}function ia(){document.getElementById("hitomi-enhancer-css")?.remove()}var Ml=["he-pick","he-pick-fav","he-pick-dis","he-pick-blk","he-pick-flash"];function la(e=document){e.querySelectorAll(".he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash").forEach(t=>{t.classList.remove(...nr,...Ml)}),Ut=null,delete document.documentElement.dataset.hePicking}var Al=40;function sa(){try{let e=document.documentElement,t=[...document.querySelectorAll(ea)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,o)=>{let a=r.querySelector("h1.lillie");if(!a)return;let s=r.getBoundingClientRect(),c=a.getBoundingClientRect(),u=Math.round(c.left-s.left);u>Al&&n.push(`#${o} h1\u504F\u79FB${u}px`);let d=r.querySelectorAll(".dj-img-cont").length;d>1&&n.push(`#${o} \u5C01\u9762\u5BB9\u5668${d}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var Pl=/-(\d+)\.html$/,Hl=".relatedtags ul, .artist-list ul, .series-list ul";function sr(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function fr(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function $l(e,t){e.querySelectorAll(Hl).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(fr(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){sr(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],o=r.find(h=>(h.textContent??"").trim().replace(/\./g,"")===""&&(h.textContent??"").includes(".")),a=r.filter(h=>h.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",o&&o.classList.add("he-dots-hidden"),sr(n);return}if(n.dataset.heFold==="1"||a.length===0)return;n.dataset.heFold="1";let s=a.length;o&&o.classList.add("he-dots-hidden");let c=document.createElement("li");c.className="he-tag-toggle";let u=document.createElement("a");u.setAttribute("role","button"),u.tabIndex=0,u.textContent=`\u5C55\u5F00 +${s}`;let d=h=>{h?sr(n):fr(n),u.textContent=h?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${s}`};u.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation();let v=n.dataset.heOpen!=="1";n.dataset.heOpen=v?"1":"0",d(v)}),c.appendChild(u),n.appendChild(c)})}var Dl=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a";function Rl(e,t){e.querySelectorAll(Dl).forEach(n=>{t?(n.target="_blank",n.rel="noopener"):(n.removeAttribute("target"),n.removeAttribute("rel"))})}function Il(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let s=Number(o.value);if(!s||s<1)return;let c=new URL(location.href);c.searchParams.set("page",String(s)),location.href=c.toString()}),r.appendChild(o)}function Nl(e){let t=e.querySelector('a[href$=".html"]'),n=t?Pl.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function ua(e,t){if(e.dataset.hePages=String(t),na(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var hr=new Map,ca=new Set,gr=!1,_e=null,st=[],cr=!1,pr=new WeakSet;function Ol(e,t){if(t.length===0||pr.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;pr.add(e);let o=document.createElement("tr");o.className="he-chars-row";let a=document.createElement("td");a.textContent="\u89D2\u8272";let s=document.createElement("td");s.className="he-chars";let c=document.createElement("ul");for(let u of t){let d=document.createElement("li"),h=document.createElement("a");h.href=u.url,h.textContent=u.name,d.appendChild(h),c.appendChild(d)}s.appendChild(c),o.appendChild(a),o.appendChild(s),r.appendChild(o),Xt=!0}var Xt=!1;function ql(){let e=Xt;return Xt=!1,e}async function fa(){if(cr||st.length===0)return;cr=!0;let e=st.splice(0,30),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:gr}),r=n?.pages??{},o=n?.chars??{};for(let{id:a,card:s}of e){let c=r[String(a)];c&&c>0&&(hr.set(a,c),ua(s,c),Vt>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-Vt))));let u=o[String(a)];u&&u.length>0&&Ol(s,u)}}catch{}finally{cr=!1,st.length>0&&fa()}}function da(e){let t=Nl(e);if(!(!t||ca.has(t))){if(hr.has(t)){ua(e,hr.get(t));return}ca.add(t),st.push({id:t,card:e}),fa()}}function mr(){_e?.disconnect(),_e=null,st=[]}function ha(){mr(),zl(),document.querySelectorAll(".he-pages, .he-detail-pages, .he-tag-toggle, .he-jump").forEach(e=>e.remove()),document.querySelectorAll(".he-chars-row").forEach(e=>e.remove()),document.querySelectorAll(".relatedtags ul, .artist-list ul, .series-list ul").forEach(e=>{fr(e),delete e.dataset.heFold,delete e.dataset.heOpen}),document.querySelectorAll(".he-dots-hidden").forEach(e=>e.classList.remove("he-dots-hidden"))}function zl(){pr=new WeakSet,Xt=!1}var Vt=0;function Gl(e,t){if(gr=t,!t){_e?.disconnect(),_e=null;return}_e||(_e=new IntersectionObserver(o=>{for(let a of o)a.isIntersecting&&(da(a.target),_e?.unobserve(a.target))},{rootMargin:"1200px"}));let n=[...e.querySelectorAll(".gallery-content > *")].filter(o=>o.querySelector('a[href$=".html"]'));n.forEach(o=>_e.observe(o)),!!document.querySelector("#gallery-brand")||(n.length>0&&Vt===0&&(Vt=performance.now()),n.forEach(o=>da(o)),gr&&Fl())}var dr=null,ur=0;function Fl(){dr||(dr=new MutationObserver(()=>{ur||(ur=window.setTimeout(()=>{ur=0,ql()&&ga?.()},120))}),dr.observe(document.body,{childList:!0,subtree:!0}))}var ga=null;function pa(e){ga=e}function ma(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function ba(e,t){$l(e,t.expandTags),Rl(e,t.openGalleryInNewTab),Il(e,t.pageJump),Gl(e,t.showPages)}var Bl=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function jl(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function va(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(Bl.has(o))return o}}function Ul(e){return e.replace(/<[^>]*>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function Zt(e,t,n){if(!e?.map)return;let r=jl(t);if(!r)return;let o=a=>a===void 0?void 0:a.includes("<")||a.includes("&lt;")?Ul(a):a;if(n){let a=o(e.map[`${n.toLowerCase()}:${r}`]);if(a)return a}return o(e.map[r])}var Wl={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},_a=["female","male","mixed","other","language","type","parody","character","artist","group"];function ya(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function br(e,t){let n=(e??"").trim();if(!n)return"tag";let r=xa(n);if(r)return ya(r.ns);if(t){for(let o of _a)if(t[`${o}:${n.toLowerCase()}`]!==void 0)return ya(o)}return"tag"}function xa(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function vr(e,t){let n=(e??"").trim();if(!n)return"";let r=xa(n),o,a;if(r)o=r.ns,a=r.name;else{a=n;let d="";if(t){for(let h of _a)if(t[`${h}:${a.toLowerCase()}`]!==void 0){d=h;break}}o=d||"tag"}let s=Wl[o]??"tag",u=s==="tag"&&(o==="female"||o==="male")?`${o}:${a}`:a;return`/${s}/${encodeURIComponent(u)}-all.html`}var yr={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ge=(e,t)=>`${t}|${e}`,_r="translateCache",ce={},wa=!1,ka=0;async function La(){if(!wa){try{ce=(await chrome.storage.local.get(_r))[_r]??{}}catch{ce={}}wa=!0}}function Kl(){window.clearTimeout(ka),ka=window.setTimeout(()=>{chrome.storage.local.set({[_r]:ce}).catch(()=>{})},1500)}var se={},Ea=!1,Ta=0,xr=(e,t)=>`${t}|${e.toLowerCase()}`;async function Yl(){if(!Ea){try{se=(await chrome.storage.local.get(Gt))[Gt]??{}}catch{se={}}Ea=!0}}function Ca(){window.clearTimeout(Ta),Ta=window.setTimeout(()=>{chrome.storage.local.set({[Gt]:se}).catch(()=>{})},1200)}function Jl(e){if(!e?.map)return;let t=0;for(let n of Object.keys(se)){let r=n.indexOf("|"),o=r<0?"":n.slice(0,r),a=r<0?n:n.slice(r+1);a&&o==="zh-Hans"&&Zt(e,a)&&(delete se[n],t+=1)}t>0&&(Ca(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var Pe=null,tn=null,wr=null;function Ma(){return tn||(tn=(async()=>{try{Pe=(await chrome.storage.local.get(ye))[ye]??null}catch{Pe=null}})()),tn}Ma();function Aa(e){return e.offlineDict&&e.target==="zh-Hans"?Pe:null}function nn(e,t,n){let r=Aa(n);if(r){let a=Zt(r,e,t==="series"?"parody":t);if(a)return a}return se[xr(e,n.target)]??e}function rn(e,t){return t.offlineDict?vr(e,Pe?.map??null):vr(e,null)}function Pa(e,t){return t.offlineDict?br(e,Pe?.map??null):br(e,null)}async function Ha(e,t){let n=[...new Set(e)].filter(o=>!ce[Ge(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,s])=>s);for(let[s,c]of a)ce[Ge(s,t.target)]=c;Kl(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function Xl(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let s=a.tagName;if(s==="SCRIPT"||s==="STYLE"||s==="TEXTAREA"||s==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:yr[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",s=a.trim(),c=yr[s];if(!c)continue;let u=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=u+c+d}}var $a='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[ye])){Pe=e[ye].newValue??null,tn=Promise.resolve(),Jl(Pe);for(let n of document.querySelectorAll($a))delete n.dataset.heTr,delete n.dataset.hePending;wr?.tags&&Ra(document,wr)}});function Qt(e,t){e.dataset.heOrig||(e.dataset.heOrig=t)}function Da(e=document){e.querySelectorAll("a[data-he-orig]").forEach(a=>{let s=a.dataset.heOrig??"";s&&(a.textContent=s),delete a.dataset.heOrig,delete a.dataset.heTr,delete a.dataset.hePending,a.title&&a.removeAttribute("title")}),e.querySelectorAll(".he-tr-title").forEach(a=>a.remove()),e.querySelectorAll("[data-he-tr]").forEach(a=>{delete a.dataset.heTr,delete a.dataset.hePending});let t={};for(let[a,s]of Object.entries(yr))s in t||(t[s]=a);let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){let s=a.parentElement;if(!s)return NodeFilter.FILTER_REJECT;let c=s.tagName;return c==="SCRIPT"||c==="STYLE"||c==="TEXTAREA"||c==="INPUT"||s.closest("#hitomi-enhancer-sidebar, .he-reader")?NodeFilter.FILTER_REJECT:t[(a.nodeValue??"").trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),r=[],o;for(;o=n.nextNode();)r.push(o);for(let a of r){let s=a.nodeValue??"",c=t[s.trim()];if(!c)continue;let u=/^\s*/.exec(s)?.[0]??"",d=/\s*$/.exec(s)?.[0]??"";a.nodeValue=u+c+d}}function en(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Ra(e,t){if(!t.tags)return;await La(),await Ma(),await Yl(),wr=t;let n=Aa(t),r=[...e.querySelectorAll($a)],o=[];for(let u of r){if(u.dataset.heTr||u.dataset.hePending)continue;let d=(u.textContent??"").trim();if(!d)continue;let h=d.replace(/[♂♀]/g,"").trim();if(!h||!/[a-zA-Z]/.test(h))continue;u.dataset.hePending="1";let v=Zt(n,h,va(u.getAttribute("href")??""));if(v){Qt(u,d),u.textContent=v+en(d),u.title=d,u.dataset.heTr="dict",delete u.dataset.hePending;continue}let f=se[xr(h,t.target)];if(f){Qt(u,d),u.textContent=f+en(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending;continue}let m=ce[Ge(h,t.target)];m?(Qt(u,d),u.textContent=m+en(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending):o.push({el:u,text:h,mark:en(d)})}let a=0,s=0;for(let u of r)u.dataset.heTr==="dict"?a+=1:u.dataset.heTr==="auto"&&(s+=1);if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",document.documentElement.dataset.heAutoTags=`hit:${s}`,o.length===0)return;chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{}),await Ha(o.map(u=>u.text),t);let c=0;for(let{el:u,text:d,mark:h}of o){let v=ce[Ge(d,t.target)];if(v){Qt(u,(u.textContent??"").trim()),u.textContent=v+h,u.title=d,u.dataset.heTr="auto";let f=xr(d,t.target);se[f]!==v&&(se[f]=v,c+=1)}delete u.dataset.hePending}c>0&&(Ca(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var Vl=15;function Zl(e){return!!e.querySelector(":scope > .he-tr-title")}function Ql(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function Sa(e,t){Zl(e)||!e.isConnected||e.appendChild(Ql(t))}async function es(e,t){if(!t.titles)return;await La();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let s=r.cloneNode(!0);s.querySelector(".he-detail-pages")?.remove();let c=(s.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,Vl);for(let s of o){if(s.dataset.heTr||s.dataset.hePending)continue;let c=s.cloneNode(!0);c.querySelector(".he-pages")?.remove();let u=(c.textContent??"").trim();u.length<2||(s.dataset.hePending="1",n.push({host:s,text:u}))}if(n.length===0)return;let a=[];for(let s of n){let c=ce[Ge(s.text,t.target)];c?(Sa(s.host,c),s.host.dataset.heTr="1",delete s.host.dataset.hePending):a.push(s)}if(a.length!==0){await Ha(a.map(s=>s.text),t);for(let s of a){let c=ce[Ge(s.text,t.target)];c&&s.host.isConnected&&(Sa(s.host,c),s.host.dataset.heTr="1"),delete s.host.dataset.hePending}}}async function kr(e,t){Xl(t.ui),await Promise.all([Ra(e,t),es(e,t)])}var Er=".nozomi",ts="galleryblock",ns=".html";var on=!1,Sr=!1,ct=!1,qa=0,j=0,an=0,Ia="",Na=0,oe=10,Tr=-1,Be=!1,Lr=[],Fe=null,ln=new Set,Oa=new Map;function za(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let o=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(o&&/gold-usergeneratedcontent\.net$/.test(o[1]))return o[1]}return"ltn.hitomi.la"}function Cr(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let o=t.replace(/\.html$/i,"").split("-");if(o.length<2)return null;for(;o.length>2;)o[1]=`${o[0]}-${o[1]}`,o.shift();let a=o[0],s="",c="",u="";if(a.includes("/")){let h=a.split("/");if(["popular","date"].includes(h[1]??"")?(c=h[1],u=h[2]??"",h.splice(1,2)):["popular","date"].includes(h[0]??"")&&(c=h[0],u=h[1]??""),h.length!==2||(s=h[0],!s||/[^A-Za-z0-9_]/.test(s)))return null;a=h[1]}let d=o[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:a,language:d,area:s,orderby:c,orderbykey:u,page:n}}function rs(e,t){let n=za(),r=[e.tag,e.language].join("-");return e.orderby&&e.orderbykey?`//${n}/${e.area}/${e.orderby}/${e.orderbykey}/${r}${Er}`:e.area?`//${n}/${e.area}/${r}${Er}`:`//${n}/${r}${Er}`}function os(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let o=t.getInt32(r,!1);o>0&&n.push(String(o))}return n}async function as(e,t){let n=(t-1)*25*4,r=n+25*4-1,o=await fetch(rs(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(o.status!==200&&o.status!==206)throw new Error(`nozomi HTTP ${o.status}`);let a=await o.arrayBuffer(),s=os(a);return o.status===200&&s.length>25?s.slice((t-1)*25,t*25):s}async function is(e,t){let n=Oa.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${ts}/${t}${ns}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let o=await r.text();return Oa.set(t,o),o}function ls(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&ln.add(t[1])}}function Ga(){return document.querySelector(".gallery-content")}var Mr=0;function sn(){let e=Mr;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let o=n.querySelector('a[href*="page="]'),a=o&&/[?&]page=(\d+)/.exec(o.getAttribute("href")??"");a&&Number(a[1])>e&&(e=Number(a[1]))}return Mr=e,e}function ss(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function Fa(){return document.querySelector(".page-container:not(.page-top) ul")}var cn="",dn="";function cs(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function Ar(e,t){let n=Fa();if(!n)return;Fe===null&&n.innerHTML!==dn&&cs(n)&&(Fe=n.innerHTML);let r=s=>`<li><a href="${ss(s)}">${s}</a></li>`,o=[];e>1&&o.push(r(1)),e>4&&o.push("<li>...</li>"),e>3&&o.push(r(e-2)),e>2&&o.push(r(e-1)),o.push(`<li>${e}</li>`),t>0?(e+1<=t&&o.push(r(e+1)),e+2<=t&&o.push(r(e+2)),e+3<=t&&(e+4<=t&&o.push("<li>...</li>"),o.push(r(t)))):(o.push(r(e+1)),o.push(r(e+2)));let a=o.join("");a!==cn&&(n.innerHTML=a,cn=a,dn=a),document.documentElement.dataset.heSeamlessPager=String(e)}function ds(){let e=Fa();e&&Fe!==null&&(e.innerHTML=Fe),Fe=null,cn="",dn="",delete document.documentElement.dataset.heSeamlessPager}function Pr(){document.querySelector(".he-more")?.remove()}function us(){if(Lr.length===0){j=0;return}for(let e of Lr.splice(0)){e.remove();let t=e.querySelector("a[href]"),n=t&&/-(\d+)\.html$/.exec(t.getAttribute("href")??"");n&&ln.delete(n[1])}j=0,an=0,Be=!1,delete document.documentElement.dataset.heSeamlessAdded,delete document.documentElement.dataset.heSeamlessImg,delete document.documentElement.dataset.heSeamless}function He(e){let t=Ga();if(!t)return;let n=sn(),r=e+j,o=n>0&&r>=n,a=j>=oe;if(!o&&!a){Pr();return}let s=document.querySelector(".he-more");s||(s=document.createElement("div"),s.className="he-more",t.insertAdjacentElement("afterend",s));let c=t.children.length,u=o?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,d=Be?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":o?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,h=`${d}|${u}`;s.dataset.heSig!==h&&(s.dataset.heSig=h,s.innerHTML=`<button type="button" class="he-more-btn"${o?" disabled":""}>${d}</button><span class="he-more-meta">${u}</span>`)}function fs(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),oe=j+1,document.documentElement.dataset.heSeamlessCap=String(oe+1),Be=!1,Hr(!0))}function hs(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++)}),t}async function Hr(e=!1){if(!on||ct)return;let t=Ga();if(!t)return;let n=Cr(location.href);if(!n)return;let r=sn();if(r>0&&n.page+j>=r){document.documentElement.dataset.heSeamless="end",He(n.page);return}if(!e&&j>=oe){document.documentElement.dataset.heSeamless="cap",He(n.page);return}ct=!0,qa=Date.now();try{let a=n.page+j+1,s=await as(n,a);if(s.length===0){document.documentElement.dataset.heSeamless="end",an=a;return}let c=za(),u=s.filter(m=>!ln.has(m));if(u.length===0){j++,document.documentElement.dataset.heSeamless=j>=oe?"cap":"dup",He(n.page);return}let d=await Promise.all(u.map(m=>is(c,m).catch(()=>""))),h=document.createElement("div");h.innerHTML=d.join("");let v=[...h.children];for(let m of v){t.appendChild(m),m instanceof HTMLElement&&Lr.push(m);let k=m.querySelector("a[href]"),L=k&&/-(\d+)\.html$/.exec(k.getAttribute("href")??"");L&&ln.add(L[1])}let f=v.reduce((m,k)=>m+hs(k),0);j++,an=a,Be=!1,document.documentElement.dataset.heSeamless=j>=oe?"cap":`page:${a}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+v.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+f),Ar(a,r),He(n.page)}catch(a){Be=!0,document.documentElement.dataset.heSeamless="error",He(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",a)}finally{ct=!1}}function Ba(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function gs(){!on||ct||Date.now()-qa<700||Ba()&&(window.clearTimeout(Na),Na=window.setTimeout(()=>void Hr(),120))}function ps(){Sr||(Sr=!0,window.addEventListener("scroll",gs,{passive:!0}),document.addEventListener("click",fs,!0))}function $r(e,t=10){if(on=e,!e){document.documentElement.dataset.heSeamless="off",Pr(),ds(),us();return}Sr||ps(),ls();let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=o=>Math.max(0,o-1);if(n!==Tr&&(Tr=n,oe=r(n)),document.documentElement.dataset.heSeamlessCap=String(oe+1),Ia!==location.href){Ia=location.href;let o=Cr(location.href);j=0,Be=!1,oe=r(n),Tr=n,an=o?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(oe+1),Fe=null,cn="",dn="",Mr=0,Pr(),o&&(Ar(o.page,sn()),He(o.page));for(let a of[600,1600,3200])window.setTimeout(()=>{on&&!ct&&Ba()&&document.documentElement.dataset.heSeamless!=="cap"&&Hr()},a)}else{let o=document.documentElement.dataset.heSeamless;(!o||o==="off")&&(document.documentElement.dataset.heSeamless="on");let a=Cr(location.href);a&&(Ar(a.page+j,sn()),He(a.page))}}var ja=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function Ua(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var dt=new Map,Dr=[],Wa="";function ms(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function bs(e){for(let t of e){if(dt.has(t))continue;let n=new Image;n.decoding="async",n.src=t,dt.set(t,n),Dr.push(t)}for(;Dr.length>12;){let t=Dr.shift();t&&dt.delete(t)}try{document.documentElement.dataset.heWarm=String(dt.size)}catch{}}function Ka(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=ms(e);if(r===Wa)return;Wa=r;let o=Math.max(1,Math.min(12,Math.floor(t)||6)),a=[];for(let c=0;c<o&&c<n.length;c++){let u=n[c]?.url;u&&a.push(u)}if(a.length===0)return;let s=()=>bs(a);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(s,{timeout:2e3}):window.setTimeout(s,200)}function Ya(e){return dt.has(e)}var _="he-reader",Ja="hitomi-enhancer-reader-css",Xa=.5,Va=4,un=.1,vs=380,ys=40,fn=[300,600,1200,2400,5e3],Qa=5e3,Re=new Map,ke=new Map;function qr(e){let t=ke.get(e);t&&window.clearTimeout(t),ke.delete(e)}function ei(){for(let e of ke.values())window.clearTimeout(e);ke.clear(),Re.clear()}function ti(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}var S=null,we=null,E=null,z=null,Q=null,Ue=null,G=[],ft="",M=0,Y=1,P={...F.reader},We=null,De=null,Ke=null,Ie=null,hn=0,Ir=0,$e=!1,Ye=0,ni=0,je=new Map,_s=`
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
`;function xs(){if(document.getElementById(Ja))return;let e=document.createElement("style");e.id=Ja,e.textContent=_s,(document.head||document.documentElement).appendChild(e)}function ws(){if(xs(),S)return S;let e=document.createElement("div");return e.className=_,e.dataset.mode=P.mode,e.dataset.fit=P.fit,e.style.setProperty("--he-zoom",String(Y)),e.innerHTML=`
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
  `,document.body.appendChild(e),S=e,we=e.querySelector(".he-reader-stage"),E=e.querySelector(".he-reader-stream"),z=e.querySelector(".he-reader-img"),Q=e.querySelector(".he-reader-state"),Ue=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),zr()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),xe(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),xe(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),pn(Y+un)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),pn(Y-un)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),ii()}),z&&ks(z),we&&Es(we),E&&Ts(E),e}function ks(e){e.addEventListener("load",()=>{!S||e.dataset.want!==String(M)||(e.style.visibility="",Je("none"),ri())}),e.addEventListener("error",()=>{if(!S||e.dataset.want!==String(M))return;e.style.visibility="hidden";let t=G[M]??"";if(!t){Je("error");return}let n=Re.get(t)??0;Re.set(t,n+1);let r=fn[Math.min(n,fn.length-1)]??Qa;Je("loading"),Q&&n>0&&(Q.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${M+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),qr(t),ke.set(t,window.setTimeout(()=>{ke.delete(t),!(!S||t!==G[M])&&(e.dataset.want="",e.dataset.want=String(M),e.src=ti(t,n+1))},r))})}function Es(e){let t=0,n=0,r=0,o=!1,a=!1,s=0,c=0,u=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{$e=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),s=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!u())return;let h=d.clientX-t,v=d.clientY-n;!o&&Math.abs(h)+Math.abs(v)>6&&(o=!0),o&&(e.scrollLeft=s-h,e.scrollTop=c-v)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let h=a;if(a=!1,!h)return;let v=d.clientX-t,f=d.clientY-n,m=Date.now()-r<600;if(d.pointerType==="mouse"){o&&($e=!0);return}if(P.mode==="paged"){if(Math.abs(v)>Math.abs(f)*1.2&&Math.abs(v)>40&&m){$e=!0,xe(v<0?1:-1);return}if(!o&&m){$e=!0;let k=e.getBoundingClientRect();xe(d.clientX-k.left<k.width/2?-1:1)}}}),e.addEventListener("click",d=>{if($e){$e=!1;return}if(d.target?.closest?.("button"))return;if(Q?.classList.contains("err")){Hs();return}if(P.mode!=="paged")return;let h=e.getBoundingClientRect();xe(d.clientX-h.left<h.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(P.mode!=="paged")return;let h=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!h)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,k=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(h>0&&!k||h<0&&!m)return}d.preventDefault();let f=Date.now();f-Ir<vs||(Ir=f,xe(h>0?1:-1))},{passive:!1})}function Ts(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),vn(n)}),e.addEventListener("scroll",()=>{Ye||(Ye=window.requestAnimationFrame(()=>{Ye=0,As()}))})}function Za(){if(!E)return;Ie?.disconnect();let e=Math.round(600*B(P.preload,1,50));Ie=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&vn(n.target)},{root:E,rootMargin:`${e}px 0px`,threshold:0});for(let t of E.querySelectorAll(".he-reader-page"))Ie.observe(t)}function vn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=G[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&!Ya(r)&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${ft} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",Ls(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),P.fit==="original"){let c=a.naturalWidth||0;c>0&&(a.dataset.natw=String(c),a.style.width=`${Math.round(c*Y)}px`)}}),a.addEventListener("error",()=>{a.remove();let c=Re.get(r)??0;Re.set(r,c+1);let u=fn[Math.min(c,fn.length-1)]??Qa;e.dataset.state="loading",e.classList.remove("err");let d=e.querySelector(".he-reader-ph");d||(d=document.createElement("span"),d.className="he-reader-ph",e.appendChild(d)),d.textContent=c===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(u/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${c} \u6B21\uFF0C${Math.round(u/100)/10}s \u540E\u518D\u8BD5\u2026`,qr(r),ke.set(r,window.setTimeout(()=>{ke.delete(r),e.dataset.state="",vn(e)},u))});let s=Re.get(r)??0;a.src=ti(r,s),e.insertBefore(a,e.firstChild)}var Ss=120,de=[];function Ls(e){let t=de.indexOf(e);if(t>=0&&de.splice(t,1),de.push(e),de.length<=Ss)return;let n=Math.max(4,P.preload*3),r=-1,o=-1;for(let s=0;s<de.length;s++){let c=Math.abs(de[s]-M);c<=n||c>o&&(o=c,r=s)}if(r<0)return;let a=de.splice(r,1)[0];Cs(a)}function Cs(e){let t=E?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function Nr(e){if(!E)return;let t=Math.max(1,Math.round(B(P.preload,1,50)));for(let n=-t;n<=t;n++){let r=E.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&vn(r)}}function Ms(){if(!E)return;let e=M;if(Ie?.disconnect(),Ie=null,G.length>0&&E.children.length===G.length){Za();let n=E.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(E.scrollTop=Math.max(0,n.offsetTop-8)),Nr(e);return}E.innerHTML="",de.length=0;let t=document.createDocumentFragment();for(let n=0;n<G.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}E.appendChild(t),Za(),window.requestAnimationFrame(()=>{if(!E)return;let n=E.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(E.scrollTop=Math.max(0,n.offsetTop-8)),Nr(e)})}function As(){if(!E||P.mode!=="scroll"||Date.now()<ni)return;let e=E.children,t=e.length;if(t===0)return;let n=E.scrollTop+E.clientHeight/2,r=0,o=t-1,a=0;for(;r<=o;){let s=r+o>>1;e[s].offsetTop<=n?(a=s,r=s+1):o=s-1}a!==M&&(M=a,ht())}function Ps(){if(!E)return;let e=E.querySelector(`.he-reader-page[data-index="${M}"]`);if(!e)return;ni=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(E.scrollTop-t)>4&&(E.scrollTop=t)}function Je(e){Q&&(Q.classList.toggle("on",e!=="none"),Q.classList.toggle("err",e==="error"),e==="loading"?Q.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?Q.innerHTML=`<div>\u7B2C ${M+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:Q.innerHTML="")}function ri(){if(!S||!z||P.fit!=="original")return;let e=z.naturalWidth||0;e>0&&S.style.setProperty("--he-nat-w",`${e}px`)}function oi(){if(!S)return;let e=E?.clientHeight||we?.clientHeight||window.innerHeight;e>0&&S.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function ai(){if(!S||!z||M<0||M>=G.length)return;let e=G[M];z.dataset.want=String(M),z.alt=`${ft} ${M+1}`,S.style.setProperty("--he-nat-w","100%"),z.getAttribute("src")===e&&z.complete&&z.naturalWidth>0?(Je("none"),ri()):(Je("loading"),z.src=e),we&&(we.scrollTop=0,we.scrollLeft=0),ht(),$s(M)}function Hs(){if(!z)return;let e=G[M]??"";Re.delete(e),qr(e),z.removeAttribute("src"),z.dataset.want="",Je("loading"),z.dataset.want=String(M),z.src=e}function $s(e){if(!S)return;let t=B(P.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=G.length)continue;let o=G[r];if(!o||je.has(o))continue;let a=new Image;a.decoding="async",a.src=o,je.set(o,a)}for(;je.size>ys;){let n=je.keys().next();if(n.done)break;je.delete(n.value)}}function ht(){if(!S)return;let e=S.querySelector(".he-reader-count");e&&(e.textContent=`${M+1} / ${G.length}`);let t=S.querySelector(".he-reader-title");t&&(t.textContent=ft);let n=S.querySelector(".he-reader-badge");if(n){let a=P.fit==="page"?"\u6574\u9875":P.fit==="width"?"\u5BBD\u5EA6":P.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${P.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(Y*100)}%`}let r=S.querySelector(".he-reader-nav.prev"),o=S.querySelector(".he-reader-nav.next");r&&(r.disabled=M<=0),o&&(o.disabled=M>=G.length-1)}function gn(e){Ue&&(Ue.textContent=e,Ue.classList.add("on"),window.clearTimeout(hn),hn=window.setTimeout(()=>Ue?.classList.remove("on"),1200))}function Or(e,t=!1){if(G.length===0)return!1;let n=B(e,0,G.length-1);return n===M?(t||gn(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(M=n,P.mode==="scroll"?(Ps(),ht(),Nr(M)):ai(),!0)}function xe(e){Or(M+e)}function pn(e){let t=B(Math.round(e*10)/10,Xa,Va);if(t===Y){e>Va?gn("\u6700\u5927 4 \u500D"):e<Xa&&gn("\u6700\u5C0F 0.5 \u500D");return}if(Y=t,S?.style.setProperty("--he-zoom",String(Y)),P.mode==="scroll"&&P.fit==="original"&&E)for(let n of E.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*Y)}px`)}ht()}async function ii(){let e=S;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{gn("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function li(){S&&(S.dataset.mode=P.mode,S.dataset.fit=P.fit,S.style.setProperty("--he-zoom",String(Y)),P.mode==="scroll"?Ms():ai(),oi(),ht())}async function mn(){try{let e=await ze();P={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:B(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}S&&li()}function zr(){if(We&&(window.removeEventListener("keydown",We,!0),We=null),De){try{chrome.storage.onChanged.removeListener(De)}catch{}De=null}Ie?.disconnect(),Ie=null,window.clearTimeout(hn),hn=0,Ye&&(window.cancelAnimationFrame(Ye),Ye=0),Ke&&(window.removeEventListener("resize",Ke),Ke=null),je.clear(),de.length=0,ei(),S?.remove(),S=null,we=null,E=null,z=null,Q=null,Ue=null,G=[],M=0,ft="",$e=!1,Ir=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Ds(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(G=n,ft=e.title,M=B(t,0,n.length-1),ei(),ws().classList.add("on"),document.documentElement.classList.add("he-reading"),li(),mn(),We||(We=o=>{if(!S)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),zr();return}if(P.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),P.mode==="scroll"?E?.scrollBy({top:window.innerHeight*.9}):xe(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),P.mode==="scroll"?E?.scrollBy({top:-window.innerHeight*.9}):xe(-1);break;case"Home":o.preventDefault(),Or(0);break;case"End":o.preventDefault(),Or(G.length-1);break;case"+":case"=":o.preventDefault(),pn(Y+un);break;case"-":case"_":o.preventDefault(),pn(Y-un);break;case"f":case"F":o.preventDefault(),ii();break;default:break}}},window.addEventListener("keydown",We,!0)),!De){De=(o,a)=>{a!=="local"||!o.settings||!S||mn()};try{chrome.storage.onChanged.addListener(De)}catch{De=null}}Ke||(Ke=()=>oi(),window.addEventListener("resize",Ke))}var si=ja,bn=!1,ut=null;function ci(e){ut=e}var Rr=!1;async function di(e){if(!Rr){Rr=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(ut?t=await ut():t=await new Promise(r=>{let o=Date.now(),a=window.setInterval(()=>{let s=window.__heGallery;s&&s.files.length>0?(window.clearInterval(a),r(s)):ut?(window.clearInterval(a),r(null),ut().then(r)):Date.now()-o>1500&&(window.clearInterval(a),r(null))},50)})),t&&t.files.length>0){Ds(t,Ua(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{Rr=!1}}}function ui(e){if(!Gr||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(si);n&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),di(n))}var Gr=!1;function Rs(){let e=window.__heGallery;return!!e&&e.files.length>0}function fi(){Gr=F.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&di(t.el)}bn||(document.addEventListener("click",ui,!0),bn=!0,mn())}function gt(e){Gr=e,bn||(document.addEventListener("click",ui,!0),bn=!0,mn()),!e&&S&&zr();let t=e&&Rs();for(let n of document.querySelectorAll(si))t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending}var Is=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,Ns=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,Fr=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,Os=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function hi(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!Is.test(t.hostname)}catch{return!1}}function yn(e){return e.id&&Os.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function qs(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?Ns.test(r)?!0:hi(r):!1}if(t==="IFRAME"){let r=e;if(yn(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let o=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(o&&hi(o))return!0;let a=r.getBoundingClientRect();return!o&&(a.width<=1||a.height<=1)||!o&&a.width===0&&a.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(Fr.test(n)||Fr.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function zs(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||yn(t))return;let r=t.parentElement;t.remove(),t=r}}function gi(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{yn(r)||qs(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(yn(r))return;let o=typeof r.className=="string"?r.className:"";o&&Fr.test(o)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let o=r.parentElement;r.remove(),n+=1,o&&zs(o)}return{removed:n}}function Br(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var mt="hitomi-enhancer-sidebar",Ze="hitomi-enh-btn",jr="hitomi-enhancer-page-css",bi=1460,_n=360,yt=960,b=structuredClone(F),R=null,w=null,Xr={total:0,visible:0,types:{},languages:{}},vi=!1,J=null,Ee=null,X=!1,yi={top:0,left:0},Gs=null,bt=[],Vr=[],_i=[],ue=()=>window.innerWidth>=bi,Fs=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==ve||t?.type!=="hitomi-enhancer:gallery"||(R=t,window.__heGallery=R,_i.splice(0).forEach(n=>n(R)),ma(document,R),gt(b.enhance.readerOverlay),b.enabled&&Ka(R,Math.min(12,b.reader.preload+3)))});function xn(e=1500){return R&&R.fileCount>0?Promise.resolve(R):(window.postMessage({channel:ve,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(R),e);_i.push(r=>{window.clearTimeout(n),t(r)})}))}function Ur(){if(document.getElementById(jr))return;let e=document.createElement("style");e.id=jr,e.textContent=`
#${mt}{position:fixed;z-index:1000;display:none;background:#fff}
#${mt}.he-embedded{display:block;top:0;right:0;width:${_n}px;height:100vh}
#${mt}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${_n}px}
@media (max-width:${bi-1}px){body.he-sidebar-on{padding-right:0}}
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
/* \u5BFC\u822A\u5E76\u5165\u9762\u677F\uFF08ui.navMerge\uFF09\uFF1A\u6536\u62E2\u6001\u8FDE \u2630 \u4E0B\u62C9\u4E5F\u4E0D\u8981\u4E86 \u2014\u2014 \u56DB\u4E2A\u5BFC\u822A\u94FE\u63A5\u5DF2\u7ECF\u642C\u5230\u4FA7\u680F\uFF0C
   \u9876\u680F\u53EA\u7559 logo + \u589E\u5F3A\u6309\u94AE + \u641C\u7D22\u6846\uFF0C\u7A84\u5C4F\u4E0D\u4F1A\u518D\u6709\u300C\u70B9 \u2630 \u624D\u770B\u5230 tags/artists\u300D\u8FD9\u4E00\u5C42\u3002
   \u8FD9\u91CC\u540C\u65F6\u538B\u6389\u7AD9\u70B9\u81EA\u5DF1\u7684 .drop-button\uFF08\u5B83\u552F\u4E00\u7684\u4F5C\u7528\u5C31\u662F\u5C55\u5F00\u90A3\u4E2A nav\uFF09\u3002 */
html.he-nav-merged .navbar nav{display:none !important}
html.he-nav-merged .navbar .drop-button{display:none !important}
html.he-compact-nav .navbar .header-table{float:none;display:flex;align-items:center;gap:8px;order:9;width:100%;margin:4px 0 0;padding:0;box-sizing:border-box}
/* \u7AD9\u70B9\u7528 display:table-cell + width:100% \u8BA9\u8F93\u5165\u6846\u5403\u6EE1\u5269\u4F59\u5BBD\u5EA6\uFF1B\u6536\u62E2\u6001\u7236\u7EA7\u53D8\u6210 flex\uFF0C
   \u8FD9\u91CC\u6539\u6210 flex:1\uFF0C\u5426\u5219 table-cell \u5728\u6CA1\u6709 table \u5305\u88F9\u65F6\u4F1A\u6309\u5185\u5BB9\u5BBD\u5EA6\u584C\u7F29\u3002 */
html.he-compact-nav .navbar .header-table .search-input{display:block;flex:1 1 auto;min-width:0;width:auto}
html.he-compact-nav .navbar .header-table #query-input{width:100%;box-sizing:border-box}
html.he-compact-nav .navbar .header-table #search-button{flex:0 0 auto;margin-left:0}
/* \u641C\u7D22\u6846\u80CC\u666F\uFF1A\u7AD9\u70B9\u7684 search.css \u91CC #query-input \u53EA\u6709 line-height/padding/width/height/box-sizing\uFF0C
   **\u5B8C\u5168\u6CA1\u6709 background / color / border \u58F0\u660E**\u3002\u684C\u9762\u4E0B\u5B83\u7EE7\u627F\u7AD9\u70B9 body \u7684\u6DF1\u8272\u5E95\u770B\u4E0D\u51FA\u95EE\u9898\uFF0C
   \u5B89\u5353 WebView + \u6536\u62E2\u6001\u4E0B\u7236\u7EA7\u80CC\u666F\u662F .navbar \u7684 #30425f \u56FE\u5757\uFF0C\u8F93\u5165\u6846\u5C31\u6210\u4E86\u300C\u767D\u5B57\u6D6E\u5728\u6DF1\u84DD\u4E0A\u300D\uFF0C
   \u770B\u8D77\u6765\u50CF\u6CA1\u6709\u80CC\u666F\u3002\u8FD9\u91CC\u8865\u6700\u5C0F\u7684\u4E00\u5957\uFF1A\u767D\u5E95 + \u6DF1\u8272\u5B57 + 1px \u8FB9\u6846 + \u5706\u89D2\u3002 */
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
`,document.head.appendChild(e)}function Bs(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function js(){for(let e of document.querySelectorAll(`#${mt}`))if(e!==J)return e;return null}function Zr(){if(J?.isConnected&&Ee)return;if(js()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}J=document.createElement("aside"),J.id=mt,document.body.appendChild(J);let t=J.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Zo),t.adoptedStyleSheets=[n],Bs(t),Ee=document.createElement("div"),Ee.style.height="100%",t.appendChild(Ee)}function fe(){if(!J)return;let e=ue(),t=e?b.ui.sidebarOpen:X;J.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!Fs())}function Us(){let e=[];for(let t of document.querySelectorAll(".navbar nav > ul > li")){let n=t.querySelector(":scope > a");if(!n)continue;let r=(n.textContent??"").trim();r&&e.push({label:r,href:n.getAttribute("href")??""})}return e}function vt(){let e=document.documentElement,t=window.innerWidth<yt,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-nav-merged",t&&b.ui.navMerge),Vr=t&&b.ui.navMerge?Us():[],e.classList.toggle("he-fluid",window.innerWidth>=yt),n}function ee(){if(!Ee)return;let e=ue();if(!(e?b.ui.sidebarOpen:X)){qn(null,Ee);return}qn(i(Vo,{settings:b,stats:Xr,gallery:R,pageTags:bt,siteNav:Vr,labelTag:n=>nn(n,"tag",b.translate),tagPath:n=>rn(n,b.translate),kindOf:n=>Pa(n,b.translate),progress:w,mode:e?"embedded":"drawer",position:yi,onPatch:n=>{b=n(b),Me(b),fe(),xt(),ee()},onReplace:n=>{b=n,Me(b),fe(),xt(),ee()},onDownload:()=>void Mi(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(b={...b,ui:{...b.ui,sidebarOpen:!1}},Me(b)):X=!1,fe(),ee()}}),Ee)}function Wr(e){if(Zr(),ue())b={...b,ui:{...b.ui,sidebarOpen:!b.ui.sidebarOpen}},Me(b);else{let t=e.getBoundingClientRect();yi={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-_n),window.innerWidth-_n-8))},X=!X}fe(),ee(),!R&&Kr()&&xn().then(()=>ee())}function xi(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Kr(){return/-\d+\.html$/.test(location.pathname)}function Ve(){let e=window.innerWidth<yt,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(Ze);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let o=document.createElement("li");o.id=Ze,o.dataset.heMine="1";let a=document.createElement("a");a.textContent=xi()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",s=>{s.preventDefault(),Wr(a)}),o.appendChild(a),e?(o.style.cssText="display:block;margin:0 0 0 4px;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function wi(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Ws(){return xi()?"\u4E0B\u8F7D":"Download"}function ki(e,t){e.textContent!==t&&(e.textContent=t)}function Yr(e){let t=document.querySelector("#dl-button");t&&ki(t.querySelector("h1")??t,e)}var pi=0,_t=!1,Xe="";function Qr(){return w?`${w.active?1:0}|${w.cancelled?1:0}|${w.total}|${w.done}|${w.failed}|${w.phase??""}`:""}function Ks(e){window.clearTimeout(pi),_t=!0,Yr(e),pi=window.setTimeout(()=>{_t=!1,Xe=Qr(),eo(),no()},3e3)}function eo(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Qr();if(w?.active){Xe=t,Yr("\u53D6\u6D88\u4E0B\u8F7D");return}if(!_t){if(w&&w.total>0&&t!==Xe){Xe=t,Ks(w.cancelled?"\u5DF2\u53D6\u6D88":w.failed>0?`\u5931\u8D25 ${w.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Xe=t,Yr(Ws())}}function Ys(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{wrap:n,fill:r,text:o}}function Ei(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let o=document.createElement("div");o.className="ui-progressbar-overlay",t.appendChild(o)}}else r&&r.remove()}function Js(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function to(){w?.active&&chrome.runtime.sendMessage({type:`${ve}:cancel-download`}).catch(()=>{})}function Ti(){return!!w?.active||_t}function Si(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function mi(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),to()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Xs(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Vs(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{w?.active&&(t.target?.closest?.(".he-dl-cancel")||Xs(t)&&(t.preventDefault(),to()))},!0))}function no(){let e=document.querySelector("#progressbar");if(!e)return;Vs();let t=!!w?.active;if(Si(Ti()),!(!!w&&(t||_t))){e.style.display!=="none"&&(e.style.display="none"),mi(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=Ys(e);if(!r||!w)return;let o=w.total?Math.round(w.done/w.total*100):0,a=Js(w),s=a||!w.active&&!w.cancelled?"100%":`${o}%`,c=`${w.done}/${w.total}`,u=w.active?w.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:w.cancelled?"\u5DF2\u53D6\u6D88":w.failed>0?`\u5931\u8D25 ${w.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==s&&(r.fill.style.width=s),Ei(r.wrap,r.fill,a),mi(e,t),ki(r.text,u),w.lastError?e.title!==w.lastError&&(e.title=w.lastError):e.title&&e.removeAttribute("title")}function Zs(e){if(!(!b.enabled||!document.querySelector("#dl-button")?.dataset.heHooked)){if(e.preventDefault(),e.stopImmediatePropagation(),w?.active){to();return}Mi()}}function Jr(){let e=document.querySelector("#dl-button");if(!(!e||!b.enabled)){if(e.dataset.heHooked!=="1"){e.dataset.heHooked="1";let t=e.getAttribute("href");t&&(e.dataset.heHref=t),e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",Zs,!0)}eo(),Si(Ti())}}function Li(){if(!b.adblock.enabled){Br(!1,0);return}try{let t=gi(document);Br(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function Qs(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&Ei(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Ci(){let e=document.documentElement;try{ia(),document.getElementById(jr)?.remove()}catch{}document.getElementById(Ze)?.remove(),J?.remove(),J=null,Ee=null,document.getElementById("hitomi-enhancer-worker")?.remove();try{gt(!1)}catch{}try{$r(!1)}catch{}try{ha()}catch{}try{la(document)}catch{}try{Da(document)}catch{}try{Qs()}catch{}let t=document.querySelector("#dl-button");t&&(t.dataset.heHref&&(t.setAttribute("href",t.dataset.heHref),delete t.dataset.heHref),delete t.dataset.heHooked,t.style.cursor="",t.style.userSelect=""),document.querySelectorAll(".gallery-content > div").forEach(n=>{n.style.display&&(n.style.display="")}),e.classList.remove("he-reading","he-compact-nav","he-fluid","he-nav-merged"),document.body.classList.remove("he-sidebar-on","he-sticky"),bt=[],Vr=[],X=!1,["heOff","heDup","heLayoutWarn","hePicking","heTr","heTrLog","heMt","heReaderHooked","heReaderPending","heSeamlessAdded","heSeamlessImg","heError"].forEach(n=>delete e.dataset[n]),e.dataset.heOff="1"}var pt=!0;function xt(){try{if(!b.enabled){pt&&(pt=!1,Ci());return}pt||(pt=!0,delete document.documentElement.dataset.heOff,Jt(),Ur(),ar(),wi(),Zr(),vt(),Ve(),Jr(),fe()),Jt(),Ur(),vt()&&Ve(),Li();let e=rr(document,b);Xr=e.stats,vi=e.allHidden,Yt(document,b.highlight),ba(document,b.enhance),bt=aa(document).map(t=>({...t,label:nn(t.slug,t.kind,b.translate)})),$r(b.enhance.seamless,b.enhance.seamlessPages),gt(b.enhance.readerOverlay),kr(document,b.translate).then(()=>{bt=bt.map(t=>({...t,label:nn(t.slug,t.kind,b.translate)})),(ue()?b.ui.sidebarOpen:X)&&ee()}),sa(),(ue()?b.ui.sidebarOpen:X)&&ee(),tc()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function ec(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function tc(){if(!b.filter.enabled||!b.filter.autoNext||!vi||!ec())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function Mi(){if(R||(R=await xn(2e3)),!R)return;let t=(b.download.format==="avif"&&R.filesAvif.some(n=>n.url)?R.filesAvif:R.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:R.title,files:t,concurrency:b.download.concurrency,archive:b.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>{if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(Kr()&&!R&&(R=await xn(2e3)),n({gallery:R,stats:Xr,isDetail:Kr()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),o=nc(r);return o&&window.open(o,"_blank","noopener"),n({ok:!!o,url:o}),!1}return!1});function nc(e){let t=a=>{let s=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(a);if(!s)return null;try{return decodeURIComponent(s[2])}catch{return s[2]}},n=e?t(e):null;if(n)return rn(n,b.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),o=r?t(r.getAttribute("href")??""):null;return o?rn(o,b.translate):null}chrome.storage.onChanged.addListener((e,t)=>{if(t==="local"&&(e.downloadProgress&&(w=e.downloadProgress.newValue??null,eo(),no()),e.settings&&(b=lt(e.settings.newValue),xt(),fe()),e["ui:openPanelAt"])){let n=document.getElementById(Ze);if(n)Wr(n);else if(b.enabled){Ve();let r=document.getElementById(Ze);r&&Wr(r)}}});async function rc(){b=await ze(),w=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Xe=Qr(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(u=>{Gs=u?.windowId??null}).catch(()=>{});let t=b.enabled;gt(t&&b.enhance.readerOverlay),t?(Jt(),Ur(),ar(),wi(),Zr(),vt(),Ve(),Jr(),no(),fe(),ee()):(pt=!1,Ci()),xt();let n=0,r=-1;new MutationObserver(()=>{n||b.enabled&&(n=window.setTimeout(()=>{if(n=0,!b.enabled)return;Ve(),Jr(),Li();let u=document.querySelector(".gallery-content");if(!u)return;let d=u.children.length;d!==r&&(r=d,mr(),xt())},250))}).observe(document.body,{childList:!0,subtree:!0});let a=0,s=ue(),c=window.innerWidth<yt;window.addEventListener("resize",()=>{window.clearTimeout(a),a=window.setTimeout(()=>{if(!b.enabled)return;let u=ue(),d=window.innerWidth<yt;u!==s&&(s=u,X=!1),(d!==c||u!==c)&&(c=d,vt(),Ve()),vt(),fe(),ee()},200)}),document.addEventListener("click",u=>{if(ue()||!X)return;let d=u.composedPath();if(J&&d.includes(J))return;let h=document.getElementById(Ze);h&&d.includes(h)||(X=!1,fe(),ee())},!0)}ci(()=>xn(1500));fi();pa(()=>{try{Yt(document,b.highlight),kr(document,b.translate).then(()=>{(ue()?b.ui.sidebarOpen:X)&&ee()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});rc();})();
