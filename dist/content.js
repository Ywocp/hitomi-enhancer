"use strict";(()=>{var ot,E,$n,Ho,ae,Pn,Dn,Nn,Lt,Ze,Ne,Rn,Mt,Ct,Pt,$o,tt={},nt=[],Do=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,at=Array.isArray;function Y(e,t){for(var n in t)e[n]=t[n];return e}function At(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function No(e,t,n){var r,o,a,s={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:s[a]=t[a];if(arguments.length>2&&(s.children=arguments.length>3?ot.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)s[a]===void 0&&(s[a]=e.defaultProps[a]);return Qe(e,s,r,o,null)}function Qe(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++$n,__i:-1,__u:0};return o==null&&E.vnode!=null&&E.vnode(a),a}function ie(e){return e.children}function et(e,t){this.props=e,this.context=t}function be(e,t){if(t==null)return e.__?be(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?be(e):null}function Ro(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=Y({},t);a.__v=t.__v+1,E.vnode&&E.vnode(a),Ht(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??be(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,Fn(r,a,o),t.__e=t.__=null,a.__e!=n&&In(a)}}function In(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),In(e)}function Mn(e){(!e.__d&&(e.__d=!0)&&ae.push(e)&&!rt.__r++||Pn!=E.debounceRendering)&&((Pn=E.debounceRendering)||Dn)(rt)}function rt(){try{for(var e,t=1;ae.length;)ae.length>t&&ae.sort(Nn),e=ae.shift(),t=ae.length,Ro(e)}finally{ae.length=rt.__r=0}}function zn(e,t,n,r,o,a,s,c,f,d,h){var b,u,g,S,I,M,P=r&&r.__k||nt,w=t.length;for(f=Io(n,t,P,f,w),b=0;b<w;b++)(g=n.__k[b])!=null&&(u=g.__i!=-1&&P[g.__i]||tt,g.__i=b,M=Ht(e,g,u,o,a,s,c,f,d,h),S=g.__e,g.ref&&u.ref!=g.ref&&(u.ref&&$t(u.ref,null,g),h.push(g.ref,g.__c||S,g)),I==null&&S!=null&&(I=S),4&g.__u?(f=qn(g,f,e),u.__e&&(u.__e=null)):typeof g.type=="function"&&M!==void 0?f=M:S&&(f=S.nextSibling),g.__u&=-7);return n.__e=I,f}function Io(e,t,n,r,o){var a,s,c,f,d,h=n.length,b=h,u=0;for(e.__k=new Array(o),a=0;a<o;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[a]=Qe(null,s,null,null,null):at(s)?s=e.__k[a]=Qe(ie,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[a]=Qe(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[a]=s,f=a+u,s.__=e,s.__b=e.__b+1,c=null,(d=s.__i=zo(s,n,f,b))!=-1&&(b--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>h?u--:o<h&&u++),typeof s.type!="function"&&(s.__u|=4)):d!=f&&(d==f-1?u--:d==f+1?u++:(d>f?u--:u++,s.__u|=4))):e.__k[a]=null;if(b)for(a=0;a<h;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=be(c)),Bn(c,c));return r}function qn(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=qn(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=be(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function zo(e,t,n,r){var o,a,s,c=e.key,f=e.type,d=t[n],h=d!=null&&(2&d.__u)==0;if(d===null&&c==null||h&&c==d.key&&f==d.type)return n;if(r>(h?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[s=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&f==d.type)return s}return-1}function An(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Do.test(t)?n:n+"px"}function Ve(e,t,n,r,o){var a,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||An(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||An(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Rn,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[Ne]=r[Ne]:(n[Ne]=Mt,e.addEventListener(t,a?Pt:Ct,a)):e.removeEventListener(t,a?Pt:Ct,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Hn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Ze]==null)t[Ze]=Mt++;else if(t[Ze]<n[Ne])return;return n(E.event?E.event(t):t)}}}function Ht(e,t,n,r,o,a,s,c,f,d){var h,b,u,g,S,I,M,P,w,O,ee,U,te,De,pe,ne,B=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),a=[c=t.__e=n.__e]),(h=E.__b)&&h(t);e:if(typeof B=="function"){b=s.length;try{if(w=t.props,O=B.prototype&&B.prototype.render,ee=(h=B.contextType)&&r[h.__c],U=h?ee?ee.props.value:h.__:r,n.__c?P=(u=t.__c=n.__c).__=u.__E:(O?t.__c=u=new B(w,U):(t.__c=u=new et(w,U),u.constructor=B,u.render=Oo),ee&&ee.sub(u),u.state||(u.state={}),u.__n=r,g=u.__d=!0,u.__h=[],u._sb=[]),O&&u.__s==null&&(u.__s=u.state),O&&B.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Y({},u.__s)),Y(u.__s,B.getDerivedStateFromProps(w,u.__s))),S=u.props,I=u.state,u.__v=t,g)O&&B.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),O&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(O&&B.getDerivedStateFromProps==null&&w!==S&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(w,U),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(w,u.__s,U)===!1){t.__v!=n.__v&&(u.props=w,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(K){K&&(K.__=t)}),nt.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&s.push(u),c=be(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(w,u.__s,U),O&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(S,I,M)})}if(u.context=U,u.props=w,u.__P=e,u.__e=!1,te=E.__r,De=0,O)u.state=u.__s,u.__d=!1,te&&te(t),h=u.render(u.props,u.state,u.context),nt.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,te&&te(t),h=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++De<25);u.state=u.__s,u.getChildContext!=null&&(r=Y(Y({},r),u.getChildContext())),O&&!g&&u.getSnapshotBeforeUpdate!=null&&(M=u.getSnapshotBeforeUpdate(S,I)),pe=h!=null&&h.type===ie&&h.key==null?Gn(h.props.children):h,c=zn(e,at(pe)?pe:[pe],t,n,r,o,a,s,c,f,d),u.base=t.__e,t.__u&=-161,u.__h.length&&s.push(u),P&&(u.__E=u.__=null)}catch(K){if(s.length=b,t.__v=null,f||a!=null){if(K.then){for(t.__u|=f?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(ne=a.length;ne--;)At(a[ne])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),K.then||On(t),E.__e(K,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=qo(n.__e,t,n,r,o,a,s,f,d);return(h=E.diffed)&&h(t),128&t.__u?void 0:c}function On(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(On))}function Fn(e,t,n){for(var r=0;r<n.length;r++)$t(n[r],n[++r],n[++r]);E.__c&&E.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){E.__e(a,o.__v)}})}function Gn(e){return typeof e!="object"||e==null||e.__b>0?e:at(e)?e.map(Gn):e.constructor!==void 0?null:Y({},e)}function qo(e,t,n,r,o,a,s,c,f){var d,h,b,u,g,S,I,M=n.props||tt,P=t.props,w=t.type;if(w=="svg"?o="http://www.w3.org/2000/svg":w=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((g=a[d])&&"setAttribute"in g==!!w&&(w?g.localName==w:g.nodeType==3)){e=g,a[d]=null;break}}if(e==null){if(w==null)return document.createTextNode(P);e=document.createElementNS(o,w,P.is&&P),c&&(E.__m&&E.__m(t,a),c=!1),a=null}if(w==null)M===P||c&&e.data==P||(e.data=P);else{if(a=w=="textarea"&&P.defaultValue!=null?null:a&&ot.call(e.childNodes),!c&&a!=null)for(M={},d=0;d<e.attributes.length;d++)M[(g=e.attributes[d]).name]=g.value;for(d in M)g=M[d],d=="dangerouslySetInnerHTML"?b=g:d=="children"||d in P||d=="value"&&"defaultValue"in P||d=="checked"&&"defaultChecked"in P||Ve(e,d,null,g,o);for(d in P)g=P[d],d=="children"?u=g:d=="dangerouslySetInnerHTML"?h=g:d=="value"?S=g:d=="checked"?I=g:c&&typeof g!="function"||M[d]===g||Ve(e,d,g,M[d],o);if(h)c||b&&(h.__html==b.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(b&&(e.innerHTML=""),zn(t.type=="template"?e.content:e,at(u)?u:[u],t,n,r,w=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,s,a?a[0]:n.__k&&be(n,0),c,f),a!=null)for(d=a.length;d--;)At(a[d]);c&&w!="textarea"||(d="value",w=="progress"&&S==null?e.removeAttribute("value"):S!=null&&(S!==e[d]||w=="progress"&&!S||w=="option"&&S!=M[d])&&Ve(e,d,S,M[d],o),d="checked",I!=null&&I!=e[d]&&Ve(e,d,I,M[d],o))}return e}function $t(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){E.__e(o,n)}}function Bn(e,t,n){var r,o;if(E.unmount&&E.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||$t(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){E.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Bn(r[o],t,n||typeof e.type!="function");n||At(e.__e),e.__c=e.__=e.__e=void 0}function Oo(e,t,n){return this.constructor(e,n)}function Dt(e,t,n){var r,o,a,s;t==document&&(t=document.documentElement),E.__&&E.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],s=[],Ht(t,e=(!r&&n||t).__k=No(ie,null,[e]),o||tt,tt,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?ot.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,s),Fn(a,e,s),e.props.children=null}ot=nt.slice,E={__e:function(e,t,n,r){for(var o,a,s;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),s=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),s=o.__d),s)return o.__E=o}catch(c){e=c}throw e}},$n=0,Ho=function(e){return e!=null&&e.constructor===void 0},et.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Y({},this.state),typeof e=="function"&&(e=e(Y({},n),this.props)),e&&Y(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Mn(this))},et.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Mn(this))},et.prototype.render=ie,ae=[],Dn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Nn=function(e,t){return e.__v.__b-t.__v.__b},rt.__r=0,Lt=Math.random().toString(8),Ze="__d"+Lt,Ne="__a"+Lt,Rn=/(PointerCapture)$|Capture$/i,Mt=0,Ct=Hn(!1),Pt=Hn(!0),$o=0;var Re,A,Nt,jn,st=0,Zn=[],$=E,Un=$.__b,Wn=$.__r,Kn=$.diffed,Yn=$.__c,Jn=$.unmount,Xn=$.__;function It(e,t){$.__h&&$.__h(A,e,st||t),st=0;var n=A.__H||(A.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function q(e){return st=1,Fo(er,e)}function Fo(e,t,n){var r=It(Re++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):er(void 0,t),function(c){var f=r.__N?r.__N[0]:r.__[0],d=r.t(f,c);f!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=A,!A.__f)){var o=function(c,f,d){if(!r.__c.__H)return!0;var h=!1,b=r.__c.props!==c;if(r.__c.__H.__.some(function(g){if(g.__N){h=!0;var S=g.__[0];g.__=g.__N,g.__N=void 0,S!==g.__[0]&&(b=!0)}}),a){var u=a.call(this,c,f,d);return h?u||b:u}return!h||b};A.__f=!0;var a=A.shouldComponentUpdate,s=A.componentWillUpdate;A.componentWillUpdate=function(c,f,d){if(this.__e){var h=a;a=void 0,o(c,f,d),a=h}s&&s.call(this,c,f,d)},A.shouldComponentUpdate=o}return r.__N||r.__}function Ie(e,t){var n=It(Re++,3);!$.__s&&Qn(n.__H,t)&&(n.__=e,n.u=t,A.__H.__h.push(n))}function ze(e){return st=5,Go(function(){return{current:e}},[])}function Go(e,t){var n=It(Re++,7);return Qn(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Bo(){for(var e;e=Zn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(it),t.__h.some(Rt),t.__h=[]}catch(n){t.__h=[],$.__e(n,e.__v)}}}$.__b=function(e){A=null,Un&&Un(e)},$.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Xn&&Xn(e,t)},$.__r=function(e){Wn&&Wn(e),Re=0;var t=(A=e.__c).__H;t&&(Nt===A?(t.__h=[],A.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(it),t.__h.some(Rt),t.__h=[],Re=0)),Nt=A},$.diffed=function(e){Kn&&Kn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Zn.push(t)!==1&&jn===$.requestAnimationFrame||((jn=$.requestAnimationFrame)||jo)(Bo)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Nt=A=null},$.__c=function(e,t){t.some(function(n){try{n.__h.some(it),n.__h=n.__h.filter(function(r){return!r.__||Rt(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],$.__e(r,n.__v)}}),Yn&&Yn(e,t)},$.unmount=function(e){Jn&&Jn(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{it(r)}catch(o){t=o}}),n.__H=void 0,t&&$.__e(t,n.__v))};var Vn=typeof requestAnimationFrame=="function";function jo(e){var t,n=function(){clearTimeout(r),Vn&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Vn&&(t=requestAnimationFrame(n))}function it(e){var t=A,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),A=t}function Rt(e){var t=A;e.__c=e.__(),A=t}function Qn(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function er(e,t){return typeof t=="function"?t(e):t}var se="hitomi-enhancer",tr=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],nr=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],zt=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],F={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],picking:"off"},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,seamless:!0,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...zt],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0}},qt="dl:job:",lt="dl:history",le="ehtag:dict",Ot="adblock:subs";function ct(e){return e.split(/[,，\n]+/).map(t=>t.trim().toLowerCase()).filter(Boolean)}function G(e,t,n){return Math.min(Math.max(e,t),n)}function rr(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=rr(a,o):o!==void 0&&(n[r]=o)}return n}function Uo(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:Array.isArray(t.blacklist)?t.blacklist:[],types:[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:G(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function qe(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return Uo(t);let n=rr(structuredClone(F),t);return n.enabled=n.enabled!==!1,n.download.concurrency=G(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=G(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=G(Number(n.download.historyLimit)||0,0,100),n.reader.preload=G(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,["off","favorite","disliked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...zt]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n}var Ft="readerScrollMigrated",Gt="readerFitMigrated";async function Ee(){try{let e=await chrome.storage.local.get(["settings",Ft,Gt]),t=qe(e.settings),n=!1;return e[Ft]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[Gt]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),n&&await chrome.storage.local.set({settings:t,[Ft]:!0,[Gt]:!0}),t}catch{return structuredClone(F)}}async function ve(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Wo=0,Di=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var s,c,f=t;if("ref"in f)for(c in f={},t)c=="ref"?s=t[c]:f[c]=t[c];var d={type:e,props:f,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Wo,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(s=e.defaultProps))for(c in s)f[c]===void 0&&(f[c]=s[c]);return E.vnode&&E.vnode(d),d}var Ko=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Yo={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"};function R({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function Jo(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function or(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Se(e){let[t,n]=q(String(e.value)),r=ze(!1),o=ze(!1),a=ze(!1);Ie(()=>{r.current||n(String(e.value))},[e.value]);let s=c=>{let f=c.trim(),d=f===""?NaN:Number(f);if(!Number.isFinite(d)){n(String(e.value));return}let h=Jo(d,e.min,e.max);n(String(h)),h!==e.value&&e.onChange(h)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let f=c.target;if(c.isComposing)return;let d=or(f.value);/^-?\d*$/.test(d)?(d!==f.value&&(f.value=d),o.current=!0,n(d)):f.value=t},onCompositionEnd:c=>{let f=c.target,d=or(f.value).replace(/\D/g,"");f.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let f=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}s(f.value)},onKeyDown:c=>{let f=c.target;c.key==="Enter"?f.blur():c.key==="Escape"&&(a.current=!0,f.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function ar(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function ir(e){let[t,n]=q("filter"),[r,o]=q(""),[a,s]=q(!1),c=ze(null),[f,d]=q(""),[h,b]=q(!1),[u,g]=q(""),[S,I]=q("\u8BFB\u53D6\u4E2D\u2026"),[M,P]=q([]),[w,O]=q(null),[ee,U]=q(""),[te,De]=q(!1),[pe,ne]=q(""),[B,K]=q("\u8BFB\u53D6\u4E2D\u2026"),xo=l=>l?`${l.count} \u6761 \xB7 ${new Date(l.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",wo=l=>l&&l.count?`${l.count} \u6761\u57DF\u540D \xB7 ${new Date(l.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";Ie(()=>{(async()=>{try{let l=await chrome.storage.local.get(le);I(xo(l[le]))}catch{I("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Ie(()=>{(async()=>{try{let l=await chrome.storage.local.get(Ot);K(wo(l[Ot]))}catch{K("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Ie(()=>{(async()=>{try{let l=[lt];e.gallery&&l.push(`${qt}${e.gallery.galleryid}`);let p=await chrome.storage.local.get(l),L=p[lt];P(Array.isArray(L)?L:[]);let oe=e.gallery?p[`${qt}${e.gallery.galleryid}`]:void 0;O(oe??null)}catch{P([]),O(null)}})()},[e.progress,e.gallery]);async function ko(){if(e.gallery){U("");try{await chrome.runtime.sendMessage({type:`${se}:retry-failed`,galleryid:e.gallery.galleryid}),U("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(l){U(`\u91CD\u8BD5\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}}async function Eo(){b(!0),g("");try{let l=await chrome.runtime.sendMessage({type:`${se}:dict-update`});l?.ok?(g(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u8BCD\u6761`),I(`${l.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):g(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){g(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{b(!1)}}async function So(){try{await chrome.storage.local.set({[lt]:[]}),P([])}catch{}}async function To(){De(!0),ne("");try{let l=await chrome.runtime.sendMessage({type:`${se}:subs-update`});l?.ok?(ne(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u62E6\u622A\u57DF\u540D`),K(`${l.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):ne(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){ne(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{De(!1)}}function Lo(){let l={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},p=new Blob([JSON.stringify(l,null,2)],{type:"application/json"}),L=URL.createObjectURL(p),oe=document.createElement("a");oe.href=L,oe.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,oe.click(),window.setTimeout(()=>URL.revokeObjectURL(L),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Co(l){let p=l.target,L=p.files?.[0];if(p.value="",!!L)try{let oe=JSON.parse(await L.text()),Ao=qe(oe.settings??oe);e.onReplace(Ao),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let m=e.settings,{stats:Ke,gallery:Ye,progress:D}=e,Tn=D&&D.total>0?Math.round(D.done/D.total*100):0,me=(l,p)=>e.onPatch(L=>({...L,filter:{...L.filter,[l]:p}})),we=(l,p)=>e.onPatch(L=>({...L,enhance:{...L.enhance,[l]:p}})),re=(l,p)=>e.onPatch(L=>({...L,reader:{...L.reader,[l]:p}})),Ln=(l,p)=>e.onPatch(L=>({...L,adblock:{...L.adblock,[l]:p}})),Je=(l,p)=>e.onPatch(L=>({...L,highlight:{...L.highlight,[l]:p}})),Cn=(l,p)=>l.includes(p)?l.filter(L=>L!==p):[...l,p],Xe=m.highlight.picking,ke=Xe==="disliked"?"disliked":"favorite",Po=()=>{let l=m.highlight[ke].length,p=ke==="favorite"?"\u6536\u85CF":"\u5C4F\u853D";l!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${p}\u6807\u7B7E\u5417\uFF1F\u5171 ${l} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&Je(ke,[])},St=r.trim().toLowerCase(),Tt=nr.filter(l=>!St||l.label.toLowerCase().includes(St)||l.key.includes(St)),Mo=a||r?Tt:Tt.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:m.enabled?"master on":"master off",onClick:()=>e.onPatch(l=>({...l,enabled:!l.enabled})),title:"\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u5DE5\u5177\u680F\u4E0A\u7684\u6269\u5C55\u56FE\u6807\u5207\u6362\u603B\u5F00\u5173",children:m.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:Ko.map(l=>i("button",{class:t===l.id?"tab on":"tab",onClick:()=>n(l.id),children:l.label},l.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(R,{checked:m.filter.enabled,onChange:l=>me("enabled",l)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Ke.visible," / ",Ke.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(ar,{options:tr.map(l=>({key:l.key,label:l.label,title:`${l.key} \xB7 ${l.en}`})),selected:m.filter.types,counts:Ke.types,onToggle:l=>me("types",Cn(m.filter.types,l))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:l=>o(l.target.value)}),i(ar,{options:Mo.map(l=>({key:l.key,label:l.label,title:l.key})),selected:m.filter.languages,counts:Ke.languages,onToggle:l=>me("languages",Cn(m.filter.languages,l))}),!a&&!r?i("button",{class:"more",onClick:()=>s(!0),children:["\u5C55\u5F00\u5168\u90E8 ",Tt.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Se,{value:m.filter.minPages,min:0,max:9999,onChange:l=>me("minPages",l)}),i("span",{class:"dash",children:"\u2014"}),i(Se,{value:m.filter.maxPages,min:0,max:9999,onChange:l=>me("maxPages",l)})]}),i("div",{class:"hint",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"sec",children:["\u6807\u7B7E\u9009\u62E9\u5668",i("em",{children:"\u70B9\u7F51\u9875\u6807\u7B7E\u5373\u53EF\u52A0\u5165"})]}),i("div",{class:"seg",children:[i("button",{class:Xe==="off"?"on":"",onClick:()=>Je("picking","off"),children:"\u5173\u95ED"}),i("button",{class:Xe==="favorite"?"on":"",onClick:()=>Je("picking","favorite"),children:"\u9AD8\u4EAE\u6536\u85CF"}),i("button",{class:Xe==="disliked"?"on":"",onClick:()=>Je("picking","disliked"),children:"\u9AD8\u4EAE\u5C4F\u853D"})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\uFF0C\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u4F1A\u53D8\u6210\u53EF\u70B9\u72B6\u6001\uFF1A\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\u5BF9\u5E94\u5217\u8868\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002"}),i("div",{class:"row between",children:[i("span",{class:"meta",children:["\u6536\u85CF ",m.highlight.favorite.length," \u4E2A / \u5C4F\u853D ",m.highlight.disliked.length," \u4E2A"]}),i("button",{class:"mini danger",disabled:m.highlight[ke].length===0,onClick:Po,title:ke==="favorite"?"\u6E05\u7A7A\u6536\u85CF\u6807\u7B7E\u5217\u8868\uFF08\u9700\u786E\u8BA4\uFF09":"\u6E05\u7A7A\u5C4F\u853D\u6807\u7B7E\u5217\u8868\uFF08\u9700\u786E\u8BA4\uFF09",children:["\u6E05\u7A7A",ke==="favorite"?"\u6536\u85CF":"\u5C4F\u853D"]})]}),i("div",{class:"sec",children:"\u6807\u7B7E\u9ED1\u540D\u5355"}),i("textarea",{placeholder:"\u4F8B\uFF1Asole male, guro, \u7537\u6027\u5411",defaultValue:m.filter.blacklist.join(", "),onInput:l=>me("blacklist",ct(l.target.value))}),i("div",{class:"hint",children:"\u5339\u914D\u6807\u7B7E / \u4F5C\u8005 / \u7CFB\u5217 / \u89D2\u8272 / \u7C7B\u578B / \u8BED\u8A00\uFF0C\u652F\u6301\u88F8\u540D\uFF08apron\uFF09\u548C\u5168 slug\uFF08female:apron\uFF09\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(R,{checked:m.filter.autoNext,onChange:l=>me("autoNext",l)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:"sec",children:["\u559C\u597D\u6807\u7B7E",i("em",{children:"\u7EFF\u8272\u9AD8\u4EAE"})]}),i("textarea",{placeholder:"\u4F8B\uFF1Afemales only, stockings",defaultValue:m.highlight.favorite.join(", "),onInput:l=>e.onPatch(p=>({...p,highlight:{...p.highlight,favorite:ct(l.target.value)}}))}),i("div",{class:"sec",children:["\u538C\u6076\u6807\u7B7E",i("em",{children:"\u7EA2\u8272\u9AD8\u4EAE"})]}),i("textarea",{placeholder:"\u4F8B\uFF1Aguro, scat",defaultValue:m.highlight.disliked.join(", "),onInput:l=>e.onPatch(p=>({...p,highlight:{...p.highlight,disliked:ct(l.target.value)}}))}),i("div",{class:"hint",children:["\u652F\u6301 ",i("code",{children:"a & b"}),"\uFF08\u540C\u65F6\u6EE1\u8DB3\uFF09\u4E0E ",i("code",{children:"a | b"}),"\uFF08\u4EFB\u4E00\u6EE1\u8DB3\uFF09\uFF0C\u4F8B\u5982 ",i("code",{children:"stockings & maid | kimono"}),"\u3002"]})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(R,{checked:m.enhance.expandTags,onChange:l=>we("expandTags",l)})]}),i("div",{class:"hint",children:"\u5217\u8868\u5361\u7247\u9ED8\u8BA4\u53EA\u663E\u793A 10 \u4E2A\u6807\u7B7E\uFF0C\u5F00\u542F\u540E\u79FB\u9664\u672B\u5C3E\u7701\u7565\u53F7\u5E76\u5168\u90E8\u5C55\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(R,{checked:m.enhance.showPages,onChange:l=>we("showPages",l)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),i(R,{checked:m.enhance.previewNewTab,onChange:l=>we("previewNewTab",l)})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(R,{checked:m.enhance.pageJump,onChange:l=>we("pageJump",l)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(R,{checked:m.enhance.seamless,onChange:l=>we("seamless",l)})]}),i("div",{class:"hint",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(R,{checked:m.enhance.readerOverlay,onChange:l=>we("readerOverlay",l)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(R,{checked:m.adblock.enabled,onChange:l=>Ln("enabled",l)})]}),i("div",{class:"hint",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(R,{checked:m.adblock.useSubscriptions,onChange:l=>Ln("useSubscriptions",l)})]}),i("div",{class:"hint",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:B})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:te,onClick:To,children:te?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),pe?i("div",{class:"hint",children:pe}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:m.reader.mode==="paged"?"on":"",onClick:()=>re("mode","paged"),children:"\u5206\u9875"}),i("button",{class:m.reader.mode==="scroll"?"on":"",onClick:()=>re("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:m.reader.fit==="page"?"on":"",onClick:()=>re("fit","page"),children:"\u6574\u9875"}),i("button",{class:m.reader.fit==="width"?"on":"",onClick:()=>re("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:m.reader.fit==="height"?"on":"",onClick:()=>re("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:m.reader.fit==="original"?"on":"",onClick:()=>re("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Se,{value:m.reader.preload,min:1,max:50,onChange:l=>re("preload",l),suffix:"\u9875"})]}),i("div",{class:"hint",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(R,{checked:m.reader.shortcuts,onChange:l=>re("shortcuts",l)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(R,{checked:m.translate.ui,onChange:l=>e.onPatch(p=>({...p,translate:{...p.translate,ui:l}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(R,{checked:m.translate.tags,onChange:l=>e.onPatch(p=>({...p,translate:{...p.translate,tags:l}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(R,{checked:m.translate.titles,onChange:l=>e.onPatch(p=>({...p,translate:{...p.translate,titles:l}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:m.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:m.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:m.translate.target==="en"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:m.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:m.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:m.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(R,{checked:m.translate.offlineDict,onChange:l=>e.onPatch(p=>({...p,translate:{...p.translate,offlineDict:l}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:S})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:h,onClick:Eo,children:h?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),u?i("div",{class:"hint",children:u}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:Ye?`${Ye.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:m.download.format==="webp"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"webp"}})),children:"webp"}),i("button",{class:m.download.format==="avif"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(R,{checked:m.download.archive==="zip",onChange:l=>e.onPatch(p=>({...p,download:{...p.download,archive:l?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Se,{value:m.download.concurrency,min:1,max:512,onChange:l=>e.onPatch(p=>({...p,download:{...p.download,concurrency:l}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Se,{value:m.download.volumeMB,min:0,max:4096,onChange:l=>e.onPatch(p=>({...p,download:{...p.download,volumeMB:l}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:D?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!Ye||Ye.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),D&&(D.active||D.done+D.failed>0)?i(ie,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${Tn}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[D.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${D.done} \xB7 \u5931\u8D25 ${D.failed} \xB7 \u5171 ${D.total}`,D.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[Tn,"%"]})]}),D.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",D.effectiveConcurrency]}):null,D.lastError?i("div",{class:"hint err",children:D.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(R,{checked:m.download.resume,onChange:l=>e.onPatch(p=>({...p,download:{...p.download,resume:l}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(w?.failedNames?.length??0)>0&&!D?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:ko,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",w?.failedNames?.length,"\uFF09"]})}):null,ee?i("div",{class:"hint",children:ee}):null,M.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:M.map(l=>i("li",{children:[i("span",{class:"t",title:l.title,children:l.title}),i("span",{class:"m",children:[l.done,"/",l.total,l.failed>0?` \xB7 \u5931\u8D25 ${l.failed}`:""," \xB7 ",Yo[l.status]]})]},`${l.galleryid}-${l.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Se,{value:m.download.historyLimit,min:0,max:100,onChange:l=>e.onPatch(p=>({...p,download:{...p.download,historyLimit:l}}))})]}),M.length>0?i("button",{class:"btn",onClick:So,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Lo,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Co}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),f?i("div",{class:"hint",children:f}):null]}):null]})}var sr=`:host {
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
`;var Vo=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Zo=["dj","manga","acg","cg","imageset","anime"],Kt=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Yt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Qo(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=Kt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=Yt(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function ea(e){let t=Zo.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Qo(e),pages:o}}function ta(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function lr(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function na(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>ta(n,t.blacklist)))}function Jt(e,t){let n=[...e.querySelectorAll(Vo)],r=t.filter;Ut=t;let o={total:n.length,visible:0,types:{},languages:{}},a=0;return n.forEach(s=>{let c=ea(s);c.type&&(o.types[c.type]=(o.types[c.type]??0)+1),c.language&&(o.languages[c.language]=(o.languages[c.language]??0)+1);let f=!r.enabled||na(c,r),d=f?"":"none";s.style.display!==d&&(s.style.display=d),f?o.visible++:a++}),{stats:o,hidden:a,allHidden:n.length>0&&o.visible===0}}var ra=250,Ut=null,Bt=0;function dr(){let e=Ut?.filter;!e||e.minPages<=0&&e.maxPages<=0||Bt||(Bt=window.setTimeout(()=>{Bt=0;let t=Ut;if(t){Jt(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},ra))}var ur=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",Wt=null,cr=!1,jt=!1;function oa(e){let t=Kt.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=Yt(t[2]);return{slug:r,kind:n,name:r}}function aa(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function ia(e){let t=Wt?.picking??"off";if(t==="off"||jt)return;let r=e.target?.closest?.(ur);if(!r)return;let o=oa(r);if(o){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),jt=!0;try{let a=await Ee(),s=t==="favorite"?"favorite":"disliked",c=[...a.highlight[s]],f=c.indexOf(o.slug);f>=0?c.splice(f,1):c.push(o.slug);let d={...a,highlight:{...a.highlight,[s]:c}};await ve(d),Wt=d.highlight,Xt(document,d.highlight),aa(r)}catch(a){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",a)}finally{jt=!1}}}function fr(){cr||(cr=!0,document.addEventListener("click",e=>void ia(e),!0))}function sa(e){document.documentElement.dataset.hePicking=e;let t="he-pick";document.querySelectorAll(ur).forEach(n=>{n.classList.toggle(t,e!=="off"),n.classList.toggle("he-pick-fav",e==="favorite"),n.classList.toggle("he-pick-dis",e==="disliked")})}var la=["he-fav","he-dis"];function Xt(e,t){Wt=t;let n=e.querySelectorAll(".gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a");if(sa(t.picking??"off"),t.favorite.length===0&&t.disliked.length===0){n.forEach(r=>r.classList.remove(...la));return}n.forEach(r=>{let o=Kt.exec(r.getAttribute("href")??"");if(!o)return;let a=o[1].toLowerCase(),s=Yt(o[2]),c=[s,a==="tag"&&s.includes(":")?s.slice(s.indexOf(":")+1):s],f=t.favorite.some(h=>lr(h,c)),d=t.disliked.some(h=>lr(h,c));r.classList.toggle("he-fav",f&&!d),r.classList.toggle("he-dis",d)})}var ca=`
/* \u9AD8\u4EAE/\u5C4F\u853D\u914D\u8272\u4E0E\u7AD9\u70B9\u4FDD\u6301\u540C\u4E00\u57FA\u8C03\uFF1A\u7AD9\u70B9\u7684\u6309\u94AE\u662F #53617b / #29313e \u8FD9\u7C7B\u4F4E\u9971\u548C\u6DF1\u8272\uFF0C
   \u6240\u4EE5\u8FD9\u91CC\u4E0D\u7528 GitHub \u90A3\u79CD\u4EAE\u7EFF\u4EAE\u7EA2\uFF08#3fb950 / #f85149 \u592A\u523A\u773C\uFF09\uFF0C\u6539\u6210\u540C\u660E\u5EA6\u7684\u58A8\u7EFF\u4E0E\u6697\u7EA2\u3002 */
.he-fav{background-color:#4a7c59 !important;color:#fff !important}
.he-fav:hover{background-color:#3d6849 !important}
.he-dis{background-color:#8f3a3a !important;color:#fff !important}
.he-dis:hover{background-color:#7a2f2f !important}
/* \u6807\u7B7E\u62FE\u53D6\u6A21\u5F0F\uFF1A\u6807\u7B7E\u53D8\u6210\u53EF\u70B9\u72B6\u6001\uFF0C\u58A8\u7EFF=\u6536\u85CF\u3001\u6697\u7EA2=\u5C4F\u853D */
.he-pick{cursor:crosshair;outline:1px dashed #9aa4b2;outline-offset:2px;border-radius:3px}
.he-pick-fav{outline-color:#4a7c59}
.he-pick-dis{outline-color:#8f3a3a}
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
`;function Vt(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=ca,document.head.appendChild(e)}var da=/-(\d+)\.html$/,ua=".relatedtags ul, .artist-list ul, .series-list ul";function fa(e,t){t&&e.querySelectorAll(ua).forEach(n=>{if(n.dataset.heFold==="1")return;let r=[...n.children],o=r.find(h=>(h.textContent??"").trim().replace(/\./g,"")===""&&(h.textContent??"").includes(".")),a=r.filter(h=>h.classList.contains("hidden-list-item"));if(!o&&a.length===0)return;n.dataset.heFold="1";let s=a.length;o&&(o.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let f=document.createElement("a");f.setAttribute("role","button"),f.tabIndex=0,f.textContent=s>0?`\u5C55\u5F00 +${s}`:"\u5C55\u5F00";let d=h=>{h?n.querySelectorAll("li.hidden-list-item").forEach(b=>{b.classList.remove("hidden-list-item"),b.dataset.heWasHidden="1"}):n.querySelectorAll("li[data-he-was-hidden]").forEach(b=>{b.classList.add("hidden-list-item"),delete b.dataset.heWasHidden}),f.textContent=h?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${s}`};f.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation();let b=n.dataset.heOpen!=="1";n.dataset.heOpen=b?"1":"0",d(b)}),c.appendChild(f),n.appendChild(c)})}function ha(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function ga(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let s=Number(o.value);if(!s||s<1)return;let c=new URL(location.href);c.searchParams.set("page",String(s)),location.href=c.toString()}),r.appendChild(o)}function pa(e){let t=e.querySelector('a[href$=".html"]'),n=t?da.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function gr(e,t){if(e.dataset.hePages=String(t),dr(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var Qt=new Map,hr=new Set,ce=null,Oe=[],Zt=!1;async function pr(){if(Zt||Oe.length===0)return;Zt=!0;let e=Oe.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let r=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:o,card:a}of e){let s=r[String(o)];s&&s>0&&(Qt.set(o,s),gr(a,s))}}catch{}finally{Zt=!1,Oe.length>0&&pr()}}function ma(e){let t=pa(e);if(!(!t||hr.has(t))){if(Qt.has(t)){gr(e,Qt.get(t));return}hr.add(t),Oe.push({id:t,card:e}),pr()}}function mr(){ce?.disconnect(),ce=null,Oe=[]}function ba(e,t){if(!t){ce?.disconnect(),ce=null;return}ce||(ce=new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&(ma(r.target),ce?.unobserve(r.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&ce.observe(n)})}function br(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function vr(e,t){t.expandTags&&fa(e,!0),ha(e,t.previewNewTab),ga(e,t.pageJump),ba(e,t.showPages)}var va=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function ya(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function yr(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(va.has(o))return o}}function _r(e,t,n){if(!e?.map)return;let r=ya(t);if(r){if(n){let o=e.map[`${n.toLowerCase()}:${r}`];if(o)return o}return e.map[r]}}var xr={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Te=(e,t)=>`${t}|${e}`,tn="translateCache",J={},wr=!1,kr=0;async function Sr(){if(!wr){try{J=(await chrome.storage.local.get(tn))[tn]??{}}catch{J={}}wr=!0}}function _a(){window.clearTimeout(kr),kr=window.setTimeout(()=>{chrome.storage.local.set({[tn]:J}).catch(()=>{})},1500)}var ut=null,dt=null,nn=null;function Tr(){return dt||(dt=(async()=>{try{ut=(await chrome.storage.local.get(le))[le]??null}catch{ut=null}})()),dt}Tr();function xa(e){return e.offlineDict&&e.target==="zh-Hans"?ut:null}async function Lr(e,t){let n=[...new Set(e)].filter(o=>!J[Te(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,s])=>s);for(let[s,c]of a)J[Te(s,t.target)]=c;_a(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function wa(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let s=a.tagName;if(s==="SCRIPT"||s==="STYLE"||s==="TEXTAREA"||s==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:xr[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",s=a.trim(),c=xr[s];if(!c)continue;let f=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=f+c+d}}var Cr='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[le])){ut=e[le].newValue??null,dt=Promise.resolve();for(let n of document.querySelectorAll(Cr))delete n.dataset.heTr,delete n.dataset.hePending;nn?.tags&&Pr(document,nn)}});function en(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Pr(e,t){if(!t.tags)return;await Sr(),await Tr(),nn=t;let n=xa(t),r=[...e.querySelectorAll(Cr)],o=[],a=0;for(let s of r){if(s.dataset.heTr||s.dataset.hePending)continue;let c=(s.textContent??"").trim();if(!c)continue;let f=c.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;s.dataset.hePending="1";let d=_r(n,f,yr(s.getAttribute("href")??""));if(d){a+=1,s.textContent=d+en(c),s.title=c,s.dataset.heTr="1",delete s.dataset.hePending;continue}let h=J[Te(f,t.target)];h?(s.textContent=h+en(c),s.title=c,s.dataset.heTr="1",delete s.dataset.hePending):o.push({el:s,text:f,mark:en(c)})}if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",o.length!==0){await Lr(o.map(s=>s.text),t);for(let{el:s,text:c,mark:f}of o){let d=J[Te(c,t.target)];d&&(s.textContent=d+f,s.title=c,s.dataset.heTr="1"),delete s.dataset.hePending}}}var ka=15;function Ea(e){return!!e.querySelector(":scope > .he-tr-title")}function Sa(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function Er(e,t){Ea(e)||!e.isConnected||e.appendChild(Sa(t))}async function Ta(e,t){if(!t.titles)return;await Sr();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let s=r.cloneNode(!0);s.querySelector(".he-detail-pages")?.remove();let c=(s.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,ka);for(let s of o){if(s.dataset.heTr||s.dataset.hePending)continue;let c=s.cloneNode(!0);c.querySelector(".he-pages")?.remove();let f=(c.textContent??"").trim();f.length<2||(s.dataset.hePending="1",n.push({host:s,text:f}))}if(n.length===0)return;let a=[];for(let s of n){let c=J[Te(s.text,t.target)];c?(Er(s.host,c),s.host.dataset.heTr="1",delete s.host.dataset.hePending):a.push(s)}if(a.length!==0){await Lr(a.map(s=>s.text),t);for(let s of a){let c=J[Te(s.text,t.target)];c&&s.host.isConnected&&(Er(s.host,c),s.host.dataset.heTr="1"),delete s.host.dataset.hePending}}}async function Mr(e,t){wa(t.ui),await Promise.all([Pr(e,t),Ta(e,t)])}var rn=".nozomi",La="galleryblock",Ca=".html";var ht=!1,on=!1,ft=!1,Dr=0,Le=0,Nr=0,Ar="",Hr=0,an=new Set,$r=new Map;function Rr(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let o=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(o&&/gold-usergeneratedcontent\.net$/.test(o[1]))return o[1]}return"ltn.hitomi.la"}function Ir(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let o=t.replace(/\.html$/i,"").split("-");if(o.length<2)return null;for(;o.length>2;)o[1]=`${o[0]}-${o[1]}`,o.shift();let a=o[0],s="",c="",f="";if(a.includes("/")){let h=a.split("/");if(["popular","date"].includes(h[1]??"")?(c=h[1],f=h[2]??"",h.splice(1,2)):["popular","date"].includes(h[0]??"")&&(c=h[0],f=h[1]??""),h.length!==2||(s=h[0],!s||/[^A-Za-z0-9_]/.test(s)))return null;a=h[1]}let d=o[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:a,language:d,area:s,orderby:c,orderbykey:f,page:n}}function Pa(e,t){let n=Rr(),r=[e.tag,e.language].join("-");return e.orderby&&e.orderbykey?`//${n}/${e.area}/${e.orderby}/${e.orderbykey}/${r}${rn}`:e.area?`//${n}/${e.area}/${r}${rn}`:`//${n}/${r}${rn}`}function Ma(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let o=t.getInt32(r,!1);o>0&&n.push(String(o))}return n}async function Aa(e,t){let n=(t-1)*25*4,r=n+25*4-1,o=await fetch(Pa(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(o.status!==200&&o.status!==206)throw new Error(`nozomi HTTP ${o.status}`);let a=await o.arrayBuffer(),s=Ma(a);return o.status===200&&s.length>25?s.slice((t-1)*25,t*25):s}async function Ha(e,t){let n=$r.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${La}/${t}${Ca}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let o=await r.text();return $r.set(t,o),o}function $a(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&an.add(t[1])}}function Da(){return document.querySelector(".gallery-content")}function Na(){let e=0;for(let t of document.querySelectorAll(".page-container:not(.page-top) ul > li")){let n=Number((t.textContent??"").trim());Number.isFinite(n)&&n>e&&(e=n);let r=t.querySelector('a[href*="page="]'),o=r&&/\?page=(\d+)/.exec(r.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return e}async function zr(){if(!ht||ft)return;let e=Da();if(!e)return;let t=Ir(location.href);if(!t)return;let n=Na();if(n>0&&t.page+Le>=n){document.documentElement.dataset.heSeamless="end";return}if(Le>=20){document.documentElement.dataset.heSeamless="cap";return}ft=!0,Dr=Date.now();try{let o=t.page+Le+1,a=await Aa(t,o);if(a.length===0){document.documentElement.dataset.heSeamless="end";return}let s=Rr(),c=a.filter(b=>!an.has(b));if(c.length===0){Le++,document.documentElement.dataset.heSeamless="dup";return}let f=await Promise.all(c.map(b=>Ha(s,b).catch(()=>""))),d=document.createElement("div");d.innerHTML=f.join("");let h=[...d.children];for(let b of h){e.appendChild(b);let u=b.querySelector("a[href]"),g=u&&/-(\d+)\.html$/.exec(u.getAttribute("href")??"");g&&an.add(g[1])}Le++,Nr=o,document.documentElement.dataset.heSeamless=`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+h.length)}catch(o){document.documentElement.dataset.heSeamless="error",console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{ft=!1}}function qr(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Ra(){!ht||ft||Date.now()-Dr<700||qr()&&(window.clearTimeout(Hr),Hr=window.setTimeout(()=>void zr(),120))}function Ia(){on||(on=!0,window.addEventListener("scroll",Ra,{passive:!0}))}function sn(e){if(ht=e,!e){document.documentElement.dataset.heSeamless="off";return}if(on||Ia(),$a(),Ar!==location.href){Ar=location.href;let t=Ir(location.href);Le=0,Nr=t?.page??1,document.documentElement.dataset.heSeamless="on",window.setTimeout(()=>{ht&&qr()&&zr()},600)}else{let t=document.documentElement.dataset.heSeamless;(!t||t==="off")&&(document.documentElement.dataset.heSeamless="on")}}var Fe=new Map,ln=[],Or="";function za(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function qa(e){for(let t of e){if(Fe.has(t))continue;let n=new Image;n.decoding="async",n.src=t,Fe.set(t,n),ln.push(t)}for(;ln.length>12;){let t=ln.shift();t&&Fe.delete(t)}try{document.documentElement.dataset.heWarm=String(Fe.size)}catch{}}function Fr(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=za(e);if(r===Or)return;Or=r;let o=Math.max(1,Math.min(12,Math.floor(t)||6)),a=[];for(let c=0;c<o&&c<n.length;c++){let f=n[c]?.url;f&&a.push(f)}if(a.length===0)return;let s=()=>qa(a);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(s,{timeout:2e3}):window.setTimeout(s,200)}function Gr(e){return Fe.has(e)}var v="he-reader",Br="hitomi-enhancer-reader-css",jr=.5,Ur=4,gt=.1,Oa=380,Fa=40,k=null,ue=null,x=null,N=null,V=null,Pe=null,z=[],Be="",C=0,j=1,T={...F.reader},Me=null,_e=null,Ae=null,xe=null,pt=0,cn=0,ye=!1,He=0,Yr=0,Ce=new Map,Ga=`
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
`;function Ba(){if(document.getElementById(Br))return;let e=document.createElement("style");e.id=Br,e.textContent=Ga,(document.head||document.documentElement).appendChild(e)}function ja(){if(Ba(),k)return k;let e=document.createElement("div");return e.className=v,e.dataset.mode=T.mode,e.dataset.fit=T.fit,e.style.setProperty("--he-zoom",String(j)),e.innerHTML=`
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
  `,document.body.appendChild(e),k=e,ue=e.querySelector(".he-reader-stage"),x=e.querySelector(".he-reader-stream"),N=e.querySelector(".he-reader-img"),V=e.querySelector(".he-reader-state"),Pe=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),gn()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),de(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),de(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),bt(j+gt)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),bt(j-gt)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),Zr()}),N&&Ua(N),ue&&Wa(ue),x&&Ka(x),e}function Ua(e){e.addEventListener("load",()=>{!k||e.dataset.want!==String(C)||(e.style.visibility="",Ge("none"),Jr())}),e.addEventListener("error",()=>{!k||e.dataset.want!==String(C)||(e.style.visibility="hidden",Ge("error"))})}function Wa(e){let t=0,n=0,r=0,o=!1,a=!1,s=0,c=0,f=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{ye=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),s=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!f())return;let h=d.clientX-t,b=d.clientY-n;!o&&Math.abs(h)+Math.abs(b)>6&&(o=!0),o&&(e.scrollLeft=s-h,e.scrollTop=c-b)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let h=a;if(a=!1,!h)return;let b=d.clientX-t,u=d.clientY-n,g=Date.now()-r<600;if(d.pointerType==="mouse"){o&&(ye=!0);return}if(T.mode==="paged"){if(Math.abs(b)>Math.abs(u)*1.2&&Math.abs(b)>40&&g){ye=!0,de(b<0?1:-1);return}if(!o&&g){ye=!0;let S=e.getBoundingClientRect();de(d.clientX-S.left<S.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(ye){ye=!1;return}if(d.target?.closest?.("button"))return;if(V?.classList.contains("err")){ei();return}if(T.mode!=="paged")return;let h=e.getBoundingClientRect();de(d.clientX-h.left<h.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(T.mode!=="paged")return;let h=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!h)return;if(e.scrollHeight>e.clientHeight+1){let g=e.scrollTop<=0,S=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(h>0&&!S||h<0&&!g)return}d.preventDefault();let u=Date.now();u-cn<Oa||(cn=u,de(h>0?1:-1))},{passive:!1})}function Ka(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),hn(n)}),e.addEventListener("scroll",()=>{He||(He=window.requestAnimationFrame(()=>{He=0,Za()}))})}function Wr(){if(!x)return;xe?.disconnect();let e=Math.round(600*G(T.preload,1,50));xe=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&hn(n.target)},{root:x,rootMargin:`${e}px 0px`,threshold:0});for(let t of x.querySelectorAll(".he-reader-page"))xe.observe(t)}function hn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=z[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&!Gr(r)&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${Be} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",Ja(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),T.fit==="original"){let s=a.naturalWidth||0;s>0&&(a.dataset.natw=String(s),a.style.width=`${Math.round(s*j)}px`)}}),a.addEventListener("error",()=>{e.dataset.state="error",e.classList.add("err"),a.remove();let s=e.querySelector(".he-reader-ph");s||(s=document.createElement("span"),s.className="he-reader-ph",e.appendChild(s)),s.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5`}),a.src=r,e.insertBefore(a,e.firstChild)}var Ya=120,X=[];function Ja(e){let t=X.indexOf(e);if(t>=0&&X.splice(t,1),X.push(e),X.length<=Ya)return;let n=Math.max(4,T.preload*3),r=-1,o=-1;for(let s=0;s<X.length;s++){let c=Math.abs(X[s]-C);c<=n||c>o&&(o=c,r=s)}if(r<0)return;let a=X.splice(r,1)[0];Xa(a)}function Xa(e){let t=x?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function dn(e){if(!x)return;let t=Math.max(1,Math.round(G(T.preload,1,50)));for(let n=-t;n<=t;n++){let r=x.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&hn(r)}}function Va(){if(!x)return;let e=C;if(xe?.disconnect(),xe=null,z.length>0&&x.children.length===z.length){Wr();let n=x.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(x.scrollTop=Math.max(0,n.offsetTop-8)),dn(e);return}x.innerHTML="",X.length=0;let t=document.createDocumentFragment();for(let n=0;n<z.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}x.appendChild(t),Wr(),window.requestAnimationFrame(()=>{if(!x)return;let n=x.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(x.scrollTop=Math.max(0,n.offsetTop-8)),dn(e)})}function Za(){if(!x||T.mode!=="scroll"||Date.now()<Yr)return;let e=x.children,t=e.length;if(t===0)return;let n=x.scrollTop+x.clientHeight/2,r=0,o=t-1,a=0;for(;r<=o;){let s=r+o>>1;e[s].offsetTop<=n?(a=s,r=s+1):o=s-1}a!==C&&(C=a,je())}function Qa(){if(!x)return;let e=x.querySelector(`.he-reader-page[data-index="${C}"]`);if(!e)return;Yr=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(x.scrollTop-t)>4&&(x.scrollTop=t)}function Ge(e){V&&(V.classList.toggle("on",e!=="none"),V.classList.toggle("err",e==="error"),e==="loading"?V.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?V.innerHTML=`<div>\u7B2C ${C+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:V.innerHTML="")}function Jr(){if(!k||!N||T.fit!=="original")return;let e=N.naturalWidth||0;e>0&&k.style.setProperty("--he-nat-w",`${e}px`)}function Xr(){if(!k)return;let e=x?.clientHeight||ue?.clientHeight||window.innerHeight;e>0&&k.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function Vr(){if(!k||!N||C<0||C>=z.length)return;let e=z[C];N.dataset.want=String(C),N.alt=`${Be} ${C+1}`,k.style.setProperty("--he-nat-w","100%"),N.getAttribute("src")===e&&N.complete&&N.naturalWidth>0?(Ge("none"),Jr()):(Ge("loading"),N.src=e),ue&&(ue.scrollTop=0,ue.scrollLeft=0),je(),ti(C)}function ei(){N&&(N.removeAttribute("src"),N.dataset.want="",Ge("loading"),N.dataset.want=String(C),N.src=z[C])}function ti(e){if(!k)return;let t=G(T.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=z.length)continue;let o=z[r];if(!o||Ce.has(o))continue;let a=new Image;a.decoding="async",a.src=o,Ce.set(o,a)}for(;Ce.size>Fa;){let n=Ce.keys().next();if(n.done)break;Ce.delete(n.value)}}function je(){if(!k)return;let e=k.querySelector(".he-reader-count");e&&(e.textContent=`${C+1} / ${z.length}`);let t=k.querySelector(".he-reader-title");t&&(t.textContent=Be);let n=k.querySelector(".he-reader-badge");if(n){let a=T.fit==="page"?"\u6574\u9875":T.fit==="width"?"\u5BBD\u5EA6":T.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${T.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(j*100)}%`}let r=k.querySelector(".he-reader-nav.prev"),o=k.querySelector(".he-reader-nav.next");r&&(r.disabled=C<=0),o&&(o.disabled=C>=z.length-1)}function mt(e){Pe&&(Pe.textContent=e,Pe.classList.add("on"),window.clearTimeout(pt),pt=window.setTimeout(()=>Pe?.classList.remove("on"),1200))}function un(e,t=!1){if(z.length===0)return!1;let n=G(e,0,z.length-1);return n===C?(t||mt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(C=n,T.mode==="scroll"?(Qa(),je(),dn(C)):Vr(),!0)}function de(e){un(C+e)}function bt(e){let t=G(Math.round(e*10)/10,jr,Ur);if(t===j){e>Ur?mt("\u6700\u5927 4 \u500D"):e<jr&&mt("\u6700\u5C0F 0.5 \u500D");return}if(j=t,k?.style.setProperty("--he-zoom",String(j)),T.mode==="scroll"&&T.fit==="original"&&x)for(let n of x.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*j)}px`)}je()}async function Zr(){let e=k;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{mt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function Qr(){k&&(k.dataset.mode=T.mode,k.dataset.fit=T.fit,k.style.setProperty("--he-zoom",String(j)),T.mode==="scroll"?Va():Vr(),Xr(),je())}async function fn(){try{let e=await Ee();T={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:G(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}k&&Qr()}function gn(){if(Me&&(window.removeEventListener("keydown",Me,!0),Me=null),_e){try{chrome.storage.onChanged.removeListener(_e)}catch{}_e=null}xe?.disconnect(),xe=null,window.clearTimeout(pt),pt=0,He&&(window.cancelAnimationFrame(He),He=0),Ae&&(window.removeEventListener("resize",Ae),Ae=null),Ce.clear(),X.length=0,k?.remove(),k=null,ue=null,x=null,N=null,V=null,Pe=null,z=[],C=0,Be="",ye=!1,cn=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function ni(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(z=n,Be=e.title,C=G(t,0,n.length-1),ja().classList.add("on"),document.documentElement.classList.add("he-reading"),Qr(),fn(),Me||(Me=o=>{if(!k)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),gn();return}if(T.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),T.mode==="scroll"?x?.scrollBy({top:window.innerHeight*.9}):de(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),T.mode==="scroll"?x?.scrollBy({top:-window.innerHeight*.9}):de(-1);break;case"Home":o.preventDefault(),un(0);break;case"End":o.preventDefault(),un(z.length-1);break;case"+":case"=":o.preventDefault(),bt(j+gt);break;case"-":case"_":o.preventDefault(),bt(j-gt);break;case"f":case"F":o.preventDefault(),Zr();break;default:break}}},window.addEventListener("keydown",Me,!0)),!_e){_e=(o,a)=>{a!=="local"||!o.settings||!k||fn()};try{chrome.storage.onChanged.addListener(_e)}catch{_e=null}}Ae||(Ae=()=>Xr(),window.addEventListener("resize",Ae))}var eo=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function ri(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var Kr=!1;function oi(e){if(!to)return;let n=e.target?.closest?.(eo);if(!n)return;let r=window.__heGallery;!r||r.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),ni(r,ri(n)))}var to=!1;function ai(){let e=window.__heGallery;return!!e&&e.files.length>0}function vt(e){to=e,Kr||(document.addEventListener("click",oi,!0),Kr=!0,fn()),!e&&k&&gn();let t=e&&ai();for(let n of document.querySelectorAll(eo))t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked}var ii=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,si=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,pn=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,li=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function no(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!ii.test(t.hostname)}catch{return!1}}function yt(e){return e.id&&li.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function ci(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?si.test(r)?!0:no(r):!1}if(t==="IFRAME"){let r=e;if(yt(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let o=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(o&&no(o))return!0;let a=r.getBoundingClientRect();return!o&&(a.width<=1||a.height<=1)||!o&&a.width===0&&a.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(pn.test(n)||pn.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function di(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||yt(t))return;let r=t.parentElement;t.remove(),t=r}}function ro(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{yt(r)||ci(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(yt(r))return;let o=typeof r.className=="string"?r.className:"";o&&pn.test(o)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let o=r.parentElement;r.remove(),n+=1,o&&di(o)}return{removed:n}}function mn(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var xt="hitomi-enhancer-sidebar",kt="hitomi-enh-btn",oo="hitomi-enhancer-page-css",lo=1460,Et=360,_=structuredClone(F),H=null,y=null,yn={total:0,visible:0,types:{},languages:{}},co=!1,W=null,fe=null,Z=!1,uo={top:0,left:0},ui=null,fo=[],he=()=>window.innerWidth>=lo,fi=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==se||t?.type!=="hitomi-enhancer:gallery"||(H=t,window.__heGallery=H,fo.splice(0).forEach(n=>n(H)),br(document,H),vt(_.enhance.readerOverlay),_.enabled&&Fr(H,Math.min(12,_.reader.preload+3)))});function _n(e=1500){return H&&H.fileCount>0?Promise.resolve(H):(window.postMessage({channel:se,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(H),e);fo.push(r=>{window.clearTimeout(n),t(r)})}))}function ho(){if(document.getElementById(oo))return;let e=document.createElement("style");e.id=oo,e.textContent=`
#${xt}{position:fixed;z-index:1000;display:none;background:#fff}
#${xt}.he-embedded{display:block;top:0;right:0;width:${Et}px;height:100vh}
#${xt}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Et}px}
@media (max-width:${lo-1}px){body.he-sidebar-on{padding-right:0}}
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
`,document.head.appendChild(e)}function hi(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function xn(){if(W?.isConnected&&fe)return;W=document.createElement("aside"),W.id=xt,document.body.appendChild(W);let e=W.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(sr),e.adoptedStyleSheets=[t],hi(e),fe=document.createElement("div"),fe.style.height="100%",e.appendChild(fe)}function ge(){if(!W)return;let e=he(),t=e?_.ui.sidebarOpen:Z;W.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!fi())}function Q(){if(!fe)return;let e=he();if(!(e?_.ui.sidebarOpen:Z)){Dt(null,fe);return}Dt(i(ir,{settings:_,stats:yn,gallery:H,progress:y,mode:e?"embedded":"drawer",position:uo,onPatch:n=>{_=n(_),ve(_),ge(),We(),Q()},onReplace:n=>{_=n,ve(_),ge(),We(),Q()},onDownload:()=>void _o(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(_={..._,ui:{..._.ui,sidebarOpen:!1}},ve(_)):Z=!1,ge(),Q()}}),fe)}function gi(e){if(xn(),he())_={..._,ui:{..._.ui,sidebarOpen:!_.ui.sidebarOpen}},ve(_);else{let t=e.getBoundingClientRect();uo={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Et),window.innerWidth-Et-8))},Z=!Z}ge(),Q(),!H&&bn()&&_n().then(()=>Q())}function go(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function bn(){return/-\d+\.html$/.test(location.pathname)}function wt(){let e=!he()&&window.innerWidth<=768,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let r=document.getElementById(kt);if(r){if(e?r.previousElementSibling===n:r.parentElement===t)return;r.remove()}let o=document.createElement("li");o.id=kt;let a=document.createElement("a");a.textContent=go()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",s=>{s.preventDefault(),gi(a)}),o.appendChild(a),e?(o.style.cssText="float:right;margin:5px 0 0;display:block;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function pi(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function mi(){return go()?"\u4E0B\u8F7D":"Download"}function po(e,t){e.textContent!==t&&(e.textContent=t)}function vn(e){let t=document.querySelector("#dl-button");t&&po(t.querySelector("h1")??t,e)}var ao=0,Ue=!1,$e="";function wn(){return y?`${y.active?1:0}|${y.cancelled?1:0}|${y.total}|${y.done}|${y.failed}|${y.phase??""}`:""}function bi(e){window.clearTimeout(ao),Ue=!0,vn(e),ao=window.setTimeout(()=>{Ue=!1,$e=wn(),kn(),Sn()},3e3)}function kn(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=wn();if(y?.active){$e=t,vn("\u53D6\u6D88\u4E0B\u8F7D");return}if(!Ue){if(y&&y.total>0&&t!==$e){$e=t,bi(y.cancelled?"\u5DF2\u53D6\u6D88":y.failed>0?`\u5931\u8D25 ${y.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}$e=t,vn(mi())}}function vi(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{wrap:n,fill:r,text:o}}function mo(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let o=document.createElement("div");o.className="ui-progressbar-overlay",t.appendChild(o)}}else r&&r.remove()}function yi(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function En(){y?.active&&chrome.runtime.sendMessage({type:`${se}:cancel-download`}).catch(()=>{})}function bo(){return!!y?.active||Ue}function vo(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function io(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),En()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function _i(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function xi(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{y?.active&&(t.target?.closest?.(".he-dl-cancel")||_i(t)&&(t.preventDefault(),En()))},!0))}function Sn(){let e=document.querySelector("#progressbar");if(!e)return;xi();let t=!!y?.active;if(vo(bo()),!(!!y&&(t||Ue))){e.style.display!=="none"&&(e.style.display="none"),io(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=vi(e);if(!r||!y)return;let o=y.total?Math.round(y.done/y.total*100):0,a=yi(y),s=a||!y.active&&!y.cancelled?"100%":`${o}%`,c=`${y.done}/${y.total}`,f=y.active?y.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:y.cancelled?"\u5DF2\u53D6\u6D88":y.failed>0?`\u5931\u8D25 ${y.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==s&&(r.fill.style.width=s),mo(r.wrap,r.fill,a),io(e,t),po(r.text,f),y.lastError?e.title!==y.lastError&&(e.title=y.lastError):e.title&&e.removeAttribute("title")}function so(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),y?.active){En();return}_o()},!0)),kn(),vo(bo()))}function yo(){if(!_.adblock.enabled){mn(!1,0);return}try{let t=ro(document);mn(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function wi(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&mo(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function ki(){document.getElementById(kt)?.remove(),W?.remove(),W=null,fe=null;try{vt(!1),sn(!1),wi()}catch{}document.documentElement.classList.remove("he-reading"),document.documentElement.dataset.heOff="1"}var _t=!0;function We(){try{if(!_.enabled){_t&&(_t=!1,ki());return}_t||(_t=!0,delete document.documentElement.dataset.heOff,xn(),wt()),Vt(),ho(),yo();let e=Jt(document,_);yn=e.stats,co=e.allHidden,Xt(document,_.highlight),vr(document,_.enhance),sn(_.enhance.seamless),vt(_.enhance.readerOverlay),Mr(document,_.translate),(he()?_.ui.sidebarOpen:Z)&&Q(),Si()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Ei(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Si(){if(!_.filter.enabled||!_.filter.autoNext||!co||!Ei())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function _o(){if(H||(H=await _n(2e3)),!H)return;let t=(_.download.format==="avif"&&H.filesAvif.some(n=>n.url)?H.filesAvif:H.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:H.title,files:t,concurrency:_.download.concurrency,archive:_.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(bn()&&!H&&(H=await _n(2e3)),n({gallery:H,stats:yn,isDetail:bn()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(y=e.downloadProgress.newValue??null,kn(),Sn()),e.settings&&(_=qe(e.settings.newValue),We(),ge()))});async function Ti(){_=await Ee(),y=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,$e=wn(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(s=>{ui=s?.windowId??null}).catch(()=>{}),Vt(),ho(),fr(),pi(),xn(),wt(),so(),Sn(),ge(),Q(),We();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{if(t=0,!_.enabled)return;wt(),so(),yo();let s=document.querySelector(".gallery-content");if(!s)return;let c=s.children.length;c!==n&&(n=c,mr(),We())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,a=he();window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{let s=he();s!==a&&(a=s,Z=!1,wt()),ge(),Q()},200)}),document.addEventListener("click",s=>{if(he()||!Z)return;let c=s.composedPath();if(W&&c.includes(W))return;let f=document.getElementById(kt);f&&c.includes(f)||(Z=!1,ge(),Q())},!0)}Ti();})();
