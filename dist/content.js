"use strict";(()=>{var Ct,L,Qr,Li,he,Xr,eo,to,xn,wt,Ze,no,En,wn,kn,Ci,St={},Tt=[],Pi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Pt=Array.isArray;function oe(e,t){for(var n in t)e[n]=t[n];return e}function Sn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Mi(e,t,n){var r,o,a,l={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:l[a]=t[a];if(arguments.length>2&&(l.children=arguments.length>3?Ct.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)l[a]===void 0&&(l[a]=e.defaultProps[a]);return kt(e,l,r,o,null)}function kt(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Qr,__i:-1,__u:0};return o==null&&L.vnode!=null&&L.vnode(a),a}function J(e){return e.children}function Et(e,t){this.props=e,this.context=t}function Te(e,t){if(t==null)return e.__?Te(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Te(e):null}function Ai(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=oe({},t);a.__v=t.__v+1,L.vnode&&L.vnode(a),Tn(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??Te(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,so(r,a,o),t.__e=t.__=null,a.__e!=n&&ro(a)}}function ro(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),ro(e)}function Jr(e){(!e.__d&&(e.__d=!0)&&he.push(e)&&!Lt.__r++||Xr!=L.debounceRendering)&&((Xr=L.debounceRendering)||eo)(Lt)}function Lt(){try{for(var e,t=1;he.length;)he.length>t&&he.sort(to),e=he.shift(),t=he.length,Ai(e)}finally{he.length=Lt.__r=0}}function oo(e,t,n,r,o,a,l,c,u,d,g){var v,f,m,k,A,M,H=r&&r.__k||Tt,S=t.length;for(u=Hi(n,t,H,u,S),v=0;v<S;v++)(m=n.__k[v])!=null&&(f=m.__i!=-1&&H[m.__i]||St,m.__i=v,M=Tn(e,m,f,o,a,l,c,u,d,g),k=m.__e,m.ref&&f.ref!=m.ref&&(f.ref&&Ln(f.ref,null,m),g.push(m.ref,m.__c||k,m)),A==null&&k!=null&&(A=k),4&m.__u?(u=ao(m,u,e),f.__e&&(f.__e=null)):typeof m.type=="function"&&M!==void 0?u=M:k&&(u=k.nextSibling),m.__u&=-7);return n.__e=A,u}function Hi(e,t,n,r,o){var a,l,c,u,d,g=n.length,v=g,f=0;for(e.__k=new Array(o),a=0;a<o;a++)(l=t[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[a]=kt(null,l,null,null,null):Pt(l)?l=e.__k[a]=kt(J,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[a]=kt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[a]=l,u=a+f,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=$i(l,n,u,v))!=-1&&(v--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>g?f--:o<g&&f++),typeof l.type!="function"&&(l.__u|=4)):d!=u&&(d==u-1?f--:d==u+1?f++:(d>u?f--:f++,l.__u|=4))):e.__k[a]=null;if(v)for(a=0;a<g;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=Te(c)),co(c,c));return r}function ao(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=ao(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Te(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function $i(e,t,n,r){var o,a,l,c=e.key,u=e.type,d=t[n],g=d!=null&&(2&d.__u)==0;if(d===null&&c==null||g&&c==d.key&&u==d.type)return n;if(r>(g?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[l=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&u==d.type)return l}return-1}function Vr(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Pi.test(t)?n:n+"px"}function xt(e,t,n,r,o){var a,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Vr(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Vr(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(no,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[Ze]=r[Ze]:(n[Ze]=En,e.addEventListener(t,a?kn:wn,a)):e.removeEventListener(t,a?kn:wn,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Zr(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[wt]==null)t[wt]=En++;else if(t[wt]<n[Ze])return;return n(L.event?L.event(t):t)}}}function Tn(e,t,n,r,o,a,l,c,u,d){var g,v,f,m,k,A,M,H,S,j,de,X,ue,Xe,ke,fe,U=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),a=[c=t.__e=n.__e]),(g=L.__b)&&g(t);e:if(typeof U=="function"){v=l.length;try{if(S=t.props,j=U.prototype&&U.prototype.render,de=(g=U.contextType)&&r[g.__c],X=g?de?de.props.value:g.__:r,n.__c?H=(f=t.__c=n.__c).__=f.__E:(j?t.__c=f=new U(S,X):(t.__c=f=new Et(S,X),f.constructor=U,f.render=Ri),de&&de.sub(f),f.state||(f.state={}),f.__n=r,m=f.__d=!0,f.__h=[],f._sb=[]),j&&f.__s==null&&(f.__s=f.state),j&&U.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=oe({},f.__s)),oe(f.__s,U.getDerivedStateFromProps(S,f.__s))),k=f.props,A=f.state,f.__v=t,m)j&&U.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),j&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(j&&U.getDerivedStateFromProps==null&&S!==k&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,X),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,X)===!1){t.__v!=n.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(ee){ee&&(ee.__=t)}),Tt.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f),c=Te(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,X),j&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(k,A,M)})}if(f.context=X,f.props=S,f.__P=e,f.__e=!1,ue=L.__r,Xe=0,j)f.state=f.__s,f.__d=!1,ue&&ue(t),g=f.render(f.props,f.state,f.context),Tt.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,ue&&ue(t),g=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++Xe<25);f.state=f.__s,f.getChildContext!=null&&(r=oe(oe({},r),f.getChildContext())),j&&!m&&f.getSnapshotBeforeUpdate!=null&&(M=f.getSnapshotBeforeUpdate(k,A)),ke=g!=null&&g.type===J&&g.key==null?lo(g.props.children):g,c=oo(e,Pt(ke)?ke:[ke],t,n,r,o,a,l,c,u,d),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),H&&(f.__E=f.__=null)}catch(ee){if(l.length=v,t.__v=null,u||a!=null){if(ee.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(fe=a.length;fe--;)Sn(a[fe])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),ee.then||io(t),L.__e(ee,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Di(n.__e,t,n,r,o,a,l,u,d);return(g=L.diffed)&&g(t),128&t.__u?void 0:c}function io(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(io))}function so(e,t,n){for(var r=0;r<n.length;r++)Ln(n[r],n[++r],n[++r]);L.__c&&L.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){L.__e(a,o.__v)}})}function lo(e){return typeof e!="object"||e==null||e.__b>0?e:Pt(e)?e.map(lo):e.constructor!==void 0?null:oe({},e)}function Di(e,t,n,r,o,a,l,c,u){var d,g,v,f,m,k,A,M=n.props||St,H=t.props,S=t.type;if(S=="svg"?o="http://www.w3.org/2000/svg":S=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((m=a[d])&&"setAttribute"in m==!!S&&(S?m.localName==S:m.nodeType==3)){e=m,a[d]=null;break}}if(e==null){if(S==null)return document.createTextNode(H);e=document.createElementNS(o,S,H.is&&H),c&&(L.__m&&L.__m(t,a),c=!1),a=null}if(S==null)M===H||c&&e.data==H||(e.data=H);else{if(a=S=="textarea"&&H.defaultValue!=null?null:a&&Ct.call(e.childNodes),!c&&a!=null)for(M={},d=0;d<e.attributes.length;d++)M[(m=e.attributes[d]).name]=m.value;for(d in M)m=M[d],d=="dangerouslySetInnerHTML"?v=m:d=="children"||d in H||d=="value"&&"defaultValue"in H||d=="checked"&&"defaultChecked"in H||xt(e,d,null,m,o);for(d in H)m=H[d],d=="children"?f=m:d=="dangerouslySetInnerHTML"?g=m:d=="value"?k=m:d=="checked"?A=m:c&&typeof m!="function"||M[d]===m||xt(e,d,m,M[d],o);if(g)c||v&&(g.__html==v.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[];else if(v&&(e.innerHTML=""),oo(t.type=="template"?e.content:e,Pt(f)?f:[f],t,n,r,S=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,l,a?a[0]:n.__k&&Te(n,0),c,u),a!=null)for(d=a.length;d--;)Sn(a[d]);c&&S!="textarea"||(d="value",S=="progress"&&k==null?e.removeAttribute("value"):k!=null&&(k!==e[d]||S=="progress"&&!k||S=="option"&&k!=M[d])&&xt(e,d,k,M[d],o),d="checked",A!=null&&A!=e[d]&&xt(e,d,A,M[d],o))}return e}function Ln(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){L.__e(o,n)}}function co(e,t,n){var r,o;if(L.unmount&&L.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Ln(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){L.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&co(r[o],t,n||typeof e.type!="function");n||Sn(e.__e),e.__c=e.__=e.__e=void 0}function Ri(e,t,n){return this.constructor(e,n)}function Cn(e,t,n){var r,o,a,l;t==document&&(t=document.documentElement),L.__&&L.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],l=[],Tn(t,e=(!r&&n||t).__k=Mi(J,null,[e]),o||St,St,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?Ct.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,l),so(a,e,l),e.props.children=null}Ct=Tt.slice,L={__e:function(e,t,n,r){for(var o,a,l;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),l=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),l=o.__d),l)return o.__E=o}catch(c){e=c}throw e}},Qr=0,Li=function(e){return e!=null&&e.constructor===void 0},Et.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=oe({},this.state),typeof e=="function"&&(e=e(oe({},n),this.props)),e&&oe(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Jr(this))},Et.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Jr(this))},Et.prototype.render=J,he=[],eo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,to=function(e,t){return e.__v.__b-t.__v.__b},Lt.__r=0,xn=Math.random().toString(8),wt="__d"+xn,Ze="__a"+xn,no=/(PointerCapture)$|Capture$/i,En=0,wn=Zr(!1),kn=Zr(!0),Ci=0;var Qe,D,Pn,uo,At=0,yo=[],I=L,fo=I.__b,go=I.__r,ho=I.diffed,po=I.__c,mo=I.unmount,bo=I.__;function An(e,t){I.__h&&I.__h(D,e,At||t),At=0;var n=D.__H||(D.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function N(e){return At=1,Ii(xo,e)}function Ii(e,t,n){var r=An(Qe++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):xo(void 0,t),function(c){var u=r.__N?r.__N[0]:r.__[0],d=r.t(u,c);u!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=D,!D.__f)){var o=function(c,u,d){if(!r.__c.__H)return!0;var g=!1,v=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){g=!0;var k=m.__[0];m.__=m.__N,m.__N=void 0,k!==m.__[0]&&(v=!0)}}),a){var f=a.call(this,c,u,d);return g?f||v:f}return!g||v};D.__f=!0;var a=D.shouldComponentUpdate,l=D.componentWillUpdate;D.componentWillUpdate=function(c,u,d){if(this.__e){var g=a;a=void 0,o(c,u,d),a=g}l&&l.call(this,c,u,d)},D.shouldComponentUpdate=o}return r.__N||r.__}function et(e,t){var n=An(Qe++,3);!I.__s&&_o(n.__H,t)&&(n.__=e,n.u=t,D.__H.__h.push(n))}function tt(e){return At=5,Ni(function(){return{current:e}},[])}function Ni(e,t){var n=An(Qe++,7);return _o(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Oi(){for(var e;e=yo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Mt),t.__h.some(Mn),t.__h=[]}catch(n){t.__h=[],I.__e(n,e.__v)}}}I.__b=function(e){D=null,fo&&fo(e)},I.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),bo&&bo(e,t)},I.__r=function(e){go&&go(e),Qe=0;var t=(D=e.__c).__H;t&&(Pn===D?(t.__h=[],D.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Mt),t.__h.some(Mn),t.__h=[],Qe=0)),Pn=D},I.diffed=function(e){ho&&ho(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(yo.push(t)!==1&&uo===I.requestAnimationFrame||((uo=I.requestAnimationFrame)||zi)(Oi)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Pn=D=null},I.__c=function(e,t){t.some(function(n){try{n.__h.some(Mt),n.__h=n.__h.filter(function(r){return!r.__||Mn(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],I.__e(r,n.__v)}}),po&&po(e,t)},I.unmount=function(e){mo&&mo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{Mt(r)}catch(o){t=o}}),n.__H=void 0,t&&I.__e(t,n.__v))};var vo=typeof requestAnimationFrame=="function";function zi(e){var t,n=function(){clearTimeout(r),vo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);vo&&(t=requestAnimationFrame(n))}function Mt(e){var t=D,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),D=t}function Mn(e){var t=D;e.__c=e.__(),D=t}function _o(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function xo(e,t){return typeof t=="function"?t(e):t}var pe="hitomi-enhancer",wo=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],ko=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],Hn=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],F={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...Hn],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0}},$n="dl:job:",Ht="dl:history",me="ehtag:dict",Dn="adblock:subs",$t="tagAuto";function B(e,t,n){return Math.min(Math.max(e,t),n)}function Eo(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=Eo(a,o):o!==void 0&&(n[r]=o)}return n}function qi(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...F.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:B(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function nt(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return qi(t);let n=Eo(structuredClone(F),t);n.enabled=n.enabled!==!1,n.download.concurrency=B(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=B(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=B(Number(n.download.historyLimit)||0,0,100),n.reader.preload=B(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=B(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let o=n.highlight[r];n.highlight[r]=(Array.isArray(o)?o:[]).filter(a=>typeof a=="string"&&a.trim().length>0).map(a=>a.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...Hn]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n}var Rn="readerScrollMigrated",In="readerFitMigrated",Nn="highlightBlockedMigrated";async function ze(){try{let e=await chrome.storage.local.get(["settings",Rn,In,Nn]),t=nt(e.settings),n=!1;if(e[Rn]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[In]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[Nn]){let r=t.filter.blacklist??[],o=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:o}},n=!0}return n&&await chrome.storage.local.set({settings:t,[Rn]:!0,[In]:!0,[Nn]:!0}),t}catch{return structuredClone(F)}}async function Le(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Gi=0,ql=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var l,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?l=t[c]:u[c]=t[c];var d={type:e,props:u,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Gi,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)u[c]===void 0&&(u[c]=l[c]);return L.vnode&&L.vnode(d),d}var Fi=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Bi={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},On=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],ae=null;function z({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function ji(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function So(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Ce(e){let[t,n]=N(String(e.value)),r=tt(!1),o=tt(!1),a=tt(!1);et(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let u=c.trim(),d=u===""?NaN:Number(u);if(!Number.isFinite(d)){n(String(e.value));return}let g=ji(d,e.min,e.max);n(String(g)),g!==e.value&&e.onChange(g)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let u=c.target;if(c.isComposing)return;let d=So(u.value);/^-?\d*$/.test(d)?(d!==u.value&&(u.value=d),o.current=!0,n(d)):u.value=t},onCompositionEnd:c=>{let u=c.target,d=So(u.value).replace(/\D/g,"");u.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let u=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}l(u.value)},onKeyDown:c=>{let u=c.target;c.key==="Enter"?u.blur():c.key==="Escape"&&(a.current=!0,u.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function To(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function Lo(e){let[t,n]=N("filter"),[r,o]=N(""),[a,l]=N(!1),c=tt(null),[u,d]=N(""),[g,v]=N(!1),[f,m]=N(""),[k,A]=N("\u8BFB\u53D6\u4E2D\u2026"),[M,H]=N([]),[S,j]=N(null),[de,X]=N(""),[ue,Xe]=N(!1),[ke,fe]=N(""),[U,ee]=N("\u8BFB\u53D6\u4E2D\u2026"),ci=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",di=s=>s&&s.count?`${s.count} \u6761\u57DF\u540D \xB7 ${new Date(s.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";et(()=>{(async()=>{try{let s=await chrome.storage.local.get(me);A(ci(s[me]))}catch{A("\u8BFB\u53D6\u5931\u8D25")}})()},[]),et(()=>{(async()=>{try{let s=await chrome.storage.local.get(Dn);ee(di(s[Dn]))}catch{ee("\u8BFB\u53D6\u5931\u8D25")}})()},[]),et(()=>{(async()=>{try{let s=[Ht];e.gallery&&s.push(`${$n}${e.gallery.galleryid}`);let h=await chrome.storage.local.get(s),p=h[Ht];H(Array.isArray(p)?p:[]);let x=e.gallery?h[`${$n}${e.gallery.galleryid}`]:void 0;j(x??null)}catch{H([]),j(null)}})()},[e.progress,e.gallery]);async function ui(){if(e.gallery){X("");try{await chrome.runtime.sendMessage({type:`${pe}:retry-failed`,galleryid:e.gallery.galleryid}),X("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){X(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function fi(){v(!0),m("");try{let s=await chrome.runtime.sendMessage({type:`${pe}:dict-update`});s?.ok?(m(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),A(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{v(!1)}}async function gi(){try{await chrome.storage.local.set({[Ht]:[]}),H([])}catch{}}async function hi(){Xe(!0),fe("");try{let s=await chrome.runtime.sendMessage({type:`${pe}:subs-update`});s?.ok?(fe(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u62E6\u622A\u57DF\u540D`),ee(`${s.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):fe(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){fe(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{Xe(!1)}}function pi(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},h=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),p=URL.createObjectURL(h),x=document.createElement("a");x.href=p,x.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,x.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function mi(s){let h=s.target,p=h.files?.[0];if(h.value="",!!p)try{let x=JSON.parse(await p.text()),$=nt(x.settings??x);e.onReplace($),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let b=e.settings,{stats:ht,gallery:pt,progress:O}=e,$r=O&&O.total>0?Math.round(O.done/O.total*100):0,Re=(s,h)=>e.onPatch(p=>({...p,filter:{...p.filter,[s]:h}})),Ee=(s,h)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[s]:h}})),ge=(s,h)=>e.onPatch(p=>({...p,reader:{...p.reader,[s]:h}})),Dr=(s,h)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[s]:h}})),un=(s,h)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[s]:h}})),Rr=(s,h)=>s.includes(h)?s.filter(p=>p!==h):[...s,h],bi=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(h=>({ok:!1,error:String(h)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[re,mt]=N(null),[Ir,fn]=N(""),[bt,vi]=N(!1),[Nr,Se]=N(null),Je=e.pageTags,Or=s=>e.labelTag(s),zr=s=>{let h=new Map;for(let p of s){let x=e.kindOf(p)||"tag",$=h.get(x);$?$.push(p):h.set(x,[p])}return[...h.entries()].sort((p,x)=>yt(p[0])-yt(x[0])||x[1].length-p[1].length).map(([p,x])=>({kind:p,slugs:x}))},[gn,qr]=N({}),yi=new Set([...b.highlight.favorite,...b.highlight.disliked,...b.highlight.blocked]),vt=Je.filter(s=>!yi.has(s.slug)),Gr=["tag","artist","series","character","type","language","group","circle"],Fr={tag:"\u6807\u7B7E",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},yt=s=>{let h=Gr.indexOf(s);return h<0?Gr.length:h},hn=[...vt].sort((s,h)=>yt(s.kind)-yt(h.kind)||h.count-s.count||s.slug.localeCompare(h.slug)).reduce((s,h)=>{let p=s[s.length-1];return p&&p.kind===h.kind?p.tags.push(h):s.push({kind:h.kind,tags:[h]}),s},[]),pn=hn.filter(s=>s.kind==="tag"),_i=hn.length>pn.length,Br=s=>!ae&&!!s.dataTransfer&&[...s.dataTransfer.types].includes("text/uri-list"),xi=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,jr=s=>{let h=s.dataTransfer;if(!h)return null;let p=h.getData("text/uri-list")||h.getData("text/plain");if(!p)return null;let x=xi.exec(p.trim());if(!x)return null;try{return decodeURIComponent(x[1])}catch{return x[1]}},_t=(s,h,p)=>{e.onPatch(x=>{let $={...x.highlight};for(let te of["favorite","disliked","blocked"]){let Ie=$[te].filter(yn=>yn!==h);$[te]=te===s&&p?[...Ie,h]:Ie}return{...x,highlight:$}})},mn=(s,h)=>_t(s,h,!1),Ur=(s,h)=>{let p=h||ae?.slug||null;if(ae=null,Se(null),!!p){if(s==="page"){e.onPatch(x=>{let $={...x.highlight};for(let te of["favorite","disliked","blocked"])$[te]=$[te].filter(Ie=>Ie!==p);return{...x,highlight:$}});return}_t(s,p,!0)}},Ve=b.highlight.picking,Kr=Je.filter(s=>{let h=Ir.trim().toLowerCase();return h?s.slug.toLowerCase().includes(h)||s.label.toLowerCase().includes(h):!0}),wi=re?On.find(s=>s.key===re).title:"",Wr=s=>un("picking",Ve===s?"off":s),ki=s=>{let h=b.highlight[s].length;h!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${On.find(p=>p.key===s).title}\u5417\uFF1F\u5171 ${h} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&un(s,[])},bn=r.trim().toLowerCase(),vn=ko.filter(s=>!bn||s.label.toLowerCase().includes(bn)||s.key.includes(bn)),Ei=a||r?vn:vn.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:b.enabled?"master on":"master off",onClick:()=>e.onPatch(s=>({...s,enabled:!s.enabled})),title:"\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u5DE5\u5177\u680F\u4E0A\u7684\u6269\u5C55\u56FE\u6807\u5207\u6362\u603B\u5F00\u5173",children:b.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:Fi.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(z,{checked:b.filter.enabled,onChange:s=>Re("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",ht.visible," / ",ht.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(To,{options:wo.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:b.filter.types,counts:ht.types,onToggle:s=>Re("types",Rr(b.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>o(s.target.value)}),i(To,{options:Ei.map(s=>({key:s.key,label:s.label,title:s.key})),selected:b.filter.languages,counts:ht.languages,onToggle:s=>Re("languages",Rr(b.filter.languages,s))}),!a&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",vn.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Ce,{value:b.filter.minPages,min:0,max:9999,onChange:s=>Re("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(Ce,{value:b.filter.maxPages,min:0,max:9999,onChange:s=>Re("maxPages",s)})]}),i("div",{class:"hint",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(z,{checked:b.filter.autoNext,onChange:s=>Re("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:Nr==="page"?"tagzone drop":"tagzone",onDragOver:s=>{!ae&&!Br(s)||(s.preventDefault(),Se("page"))},onDragLeave:()=>Se(s=>s==="page"?null:s),onDrop:s=>{s.preventDefault(),Ur("page",jr(s))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:vt.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),vt.length===0?i("div",{class:"hint",children:Je.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${Je.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(J,{children:[(bt?hn:pn).map(s=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:Fr[s.kind]??s.kind}),i("div",{class:"chips",children:(bt?s.tags:s.tags.slice(0,40)).map(h=>i("button",{class:"chip page",title:`${h.slug}${h.kind?` \xB7 ${h.kind}`:""}${h.count>1?` \xB7 \u51FA\u73B0 ${h.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{ae={from:"page",slug:h.slug}},onDragEnd:()=>{ae=null,Se(null)},onClick:()=>_t("favorite",h.slug,!0),children:[h.label,h.count>1?i("em",{children:h.count}):null]},`${h.kind}:${h.slug}`))})]},s.kind)),bt||_i||pn.some(s=>s.tags.length>40)?i("button",{class:"more",onClick:()=>vi(s=>!s),children:bt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${vt.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),On.map(s=>{let h=b.highlight[s.key];return i("div",{class:Nr===s.key?`tagzone drop ${s.cls}`:"tagzone",onDragOver:p=>{!ae&&!Br(p)||(p.preventDefault(),Se(s.key))},onDragLeave:()=>Se(p=>p===s.key?null:p),onDrop:p=>{p.preventDefault(),Ur(s.key,jr(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[s.title,i("em",{children:h.length})]}),i("span",{class:"row-actions",children:[i("button",{class:Ve===s.key?"mini on":"mini",onClick:()=>Wr(s.key),title:Ve===s.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>mt(s.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:h.length===0,onClick:()=>ki(s.key),children:"\u6E05\u7A7A"})]})]}),h.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(gn[s.key]?zr(h):zr(h).filter(p=>p.kind==="tag")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[Fr[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(x=>i("div",{class:`chip on ${s.cls}`,title:b.highlight.chipOpen?`${x} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${x} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{ae={from:s.key,slug:x}},onDragEnd:()=>{ae=null,Se(null)},onClick:()=>{b.highlight.chipOpen||mn(s.key,x)},onContextMenu:$=>{$.preventDefault(),$.stopPropagation(),window.open(e.tagPath(x),"_blank","noopener")},onTouchStart:$=>{if(!e.tagPath(x))return;let te=$.touches[0];if(!te)return;let Ie=te.clientX,yn=te.clientY,Ne=$.currentTarget,Oe=()=>{window.clearTimeout(Si),Ne.removeEventListener("touchmove",Yr),Ne.removeEventListener("touchend",Oe),Ne.removeEventListener("touchcancel",Oe)},Yr=Ti=>{let _n=Ti.touches[0];(!_n||Math.abs(_n.clientX-Ie)>10||Math.abs(_n.clientY-yn)>10)&&Oe()},Si=window.setTimeout(()=>{Oe(),window.open(e.tagPath(x),"_blank","noopener")},500);Ne.addEventListener("touchmove",Yr,{passive:!0}),Ne.addEventListener("touchend",Oe),Ne.addEventListener("touchcancel",Oe)},children:b.highlight.chipOpen?i(J,{children:[i("a",{class:"chip-main",href:e.tagPath(x),target:"_blank",rel:"noopener",onClick:$=>$.stopPropagation(),children:Or(x)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:$=>{$.stopPropagation(),mn(s.key,x)},children:"\xD7"})]}):i(J,{children:[Or(x),i("em",{children:"\xD7"})]})},x))})]},p.kind)),!gn[s.key]&&h.some(p=>(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>qr(p=>({...p,[s.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",h.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,gn[s.key]&&h.some(p=>(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>qr(p=>({...p,[s.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint",children:[s.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},s.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(z,{checked:b.highlight.chipOpen,onChange:s=>un("chipOpen",s)})]}),i("div",{class:"hint",children:[b.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(z,{checked:b.enhance.expandTags,onChange:s=>Ee("expandTags",s)})]}),i("div",{class:"hint",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\u3002\u5173\u95ED\u65F6\u5728\u5361\u7247\u672B\u5C3E\u663E\u793A\u300C\u5C55\u5F00 +N\u300D\u6309\u94AE\uFF08\u53EA\u6709\u771F\u7684\u85CF\u4E86\u6807\u7B7E\u624D\u663E\u793A\uFF09\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\uFF0C\u4E0D\u518D\u9700\u8981\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(z,{checked:b.enhance.showPages,onChange:s=>Ee("showPages",s)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00"}),i(z,{checked:b.enhance.openGalleryInNewTab,onChange:s=>Ee("openGalleryInNewTab",s)})]}),i("div",{class:"hint",children:"\u5C01\u9762\u548C\u6807\u9898\u90FD\u7B97\u3002\u6253\u5F00\u540E\u5DE6\u952E\u70B9\u5361\u7247\u91CC\u7684\u4F5C\u54C1\u94FE\u63A5\u4F1A\u65B0\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\uFF0C\u4E0D\u518D\u9876\u6389\u5F53\u524D\u5217\u8868\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(z,{checked:b.enhance.pageJump,onChange:s=>Ee("pageJump",s)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(z,{checked:b.enhance.seamless,onChange:s=>Ee("seamless",s)})]}),i("div",{class:"hint",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Ce,{value:b.enhance.seamlessPages,min:1,max:50,onChange:s=>Ee("seamlessPages",s)})]}),i("div",{class:"hint",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(z,{checked:b.enhance.readerOverlay,onChange:s=>Ee("readerOverlay",s)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(z,{checked:b.adblock.enabled,onChange:s=>Dr("enabled",s)})]}),i("div",{class:"hint",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(z,{checked:b.adblock.useSubscriptions,onChange:s=>Dr("useSubscriptions",s)})]}),i("div",{class:"hint",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:U})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:ue,onClick:hi,children:ue?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),ke?i("div",{class:"hint",children:ke}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:b.reader.mode==="paged"?"on":"",onClick:()=>ge("mode","paged"),children:"\u5206\u9875"}),i("button",{class:b.reader.mode==="scroll"?"on":"",onClick:()=>ge("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:b.reader.fit==="page"?"on":"",onClick:()=>ge("fit","page"),children:"\u6574\u9875"}),i("button",{class:b.reader.fit==="width"?"on":"",onClick:()=>ge("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:b.reader.fit==="height"?"on":"",onClick:()=>ge("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:b.reader.fit==="original"?"on":"",onClick:()=>ge("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Ce,{value:b.reader.preload,min:1,max:50,onChange:s=>ge("preload",s),suffix:"\u9875"})]}),i("div",{class:"hint",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(z,{checked:b.reader.shortcuts,onChange:s=>ge("shortcuts",s)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(z,{checked:b.translate.ui,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,ui:s}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(z,{checked:b.translate.tags,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,tags:s}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(z,{checked:b.translate.titles,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,titles:s}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:b.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:b.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:b.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:b.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:b.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:b.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(z,{checked:b.translate.offlineDict,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,offlineDict:s}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:k})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:g,onClick:fi,children:g?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),f?i("div",{class:"hint",children:f}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:pt?`${pt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:b.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:b.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(z,{checked:b.download.archive==="zip",onChange:s=>e.onPatch(h=>({...h,download:{...h.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Ce,{value:b.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,concurrency:s}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Ce,{value:b.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,volumeMB:s}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:O?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!pt||pt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),O&&(O.active||O.done+O.failed>0)?i(J,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${$r}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[O.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${O.done} \xB7 \u5931\u8D25 ${O.failed} \xB7 \u5171 ${O.total}`,O.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[$r,"%"]})]}),O.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",O.effectiveConcurrency]}):null,O.lastError?i("div",{class:"hint err",children:O.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(z,{checked:b.download.resume,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,resume:s}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(S?.failedNames?.length??0)>0&&!O?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:ui,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",S?.failedNames?.length,"\uFF09"]})}):null,de?i("div",{class:"hint",children:de}):null,M.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:M.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",Bi[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Ce,{value:b.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,historyLimit:s}}))})]}),M.length>0?i("button",{class:"btn",onClick:gi,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:pi,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:mi}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void bi(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),u?i("div",{class:"hint",children:u}):null]}):null,re?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&(mt(null),fn(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",wi,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{mt(null),fn("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:Ir,onInput:s=>fn(s.target.value)}),Je.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):Kr.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:Kr.map(s=>{let h=b.highlight[re].includes(s.slug);return i("button",{class:h?"chip on":"chip",title:s.slug,onClick:()=>{h?mn(re,s.slug):_t(re,s.slug,!0)},children:s.label},`${s.kind}:${s.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:Ve===re?"btn":"mini",onClick:()=>{Wr(re),mt(null)},children:Ve===re?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var Co=`:host {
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
`;var Ao=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Ki=["dj","manga","acg","cg","imageset","anime"],Rt=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function It(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Wi(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=Rt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=It(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function Yi(e){let t=Ki.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Wi(e),pages:o}}function Ho(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Dt(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function Xi(e,t){return t.length===0?!1:Ji(e.slugs,t)||t.some(n=>Dt(n,e.slugs))}function Ji(e,t){return e.some(n=>Ho(n,t))}function Vi(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>Ho(n,t.blacklist)))}function Bn(e,t){let n=[...e.querySelectorAll(Ao)],r=t.filter,o=t.highlight?.blocked??[];Gn=t;let a={total:n.length,visible:0,types:{},languages:{}},l=0;return n.forEach(c=>{let u=Yi(c);u.type&&(a.types[u.type]=(a.types[u.type]??0)+1),u.language&&(a.languages[u.language]=(a.languages[u.language]??0)+1);let d=!Xi(u,o)&&!as(c,o)&&(!r.enabled||Vi(u,r)),g=d?"":"none";c.style.display!==g&&(c.style.display=g),d?a.visible++:l++}),{stats:a,hidden:l,allHidden:n.length>0&&a.visible===0}}var Zi=250,Gn=null,zn=0;function $o(){let e=Gn?.filter;!e||e.minPages<=0&&e.maxPages<=0||zn||(zn=window.setTimeout(()=>{zn=0;let t=Gn;if(t){Bn(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},Zi))}var Do=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",Fn=null,Po=!1,qn=!1;function Qi(e){let t=Rt.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=It(t[2]);return{slug:r,kind:n,name:r}}function es(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function ts(e){let t=Fn?.picking??"off";if(t==="off"||qn)return;let r=e.target?.closest?.(Do);if(!r)return;let o=Qi(r);if(o){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),qn=!0;try{let a=await ze(),l=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",c=[...a.highlight[l]],u=c.indexOf(o.slug);u>=0?c.splice(u,1):c.push(o.slug);let d={...a,highlight:{...a.highlight,[l]:c}};await Le(d),Fn=d.highlight,Nt(document,d.highlight),es(r)}catch(a){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",a)}finally{qn=!1}}}function Ro(){Po||(Po=!0,document.addEventListener("click",e=>void ts(e),!0))}function ns(e){document.documentElement.dataset.hePicking=e;let t=e!=="off";document.querySelectorAll(Do).forEach(n=>{n.classList.toggle("he-pick",t),n.classList.toggle("he-pick-fav",e==="favorite"),n.classList.toggle("he-pick-dis",e==="disliked"),n.classList.toggle("he-pick-blk",e==="blocked")})}var Mo=["he-fav","he-dis","he-blk"],Io=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list, .dj-desc .he-chars",rs=Io.split(", ").map(e=>`${e} a`).join(", "),jn=".gallery-content > div > h1.lillie > a, #gallery-brand > a";function Nt(e,t){Fn=t;let n=e.querySelectorAll(rs);ns(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(o=>o.classList.remove(...Mo)),e.querySelectorAll(jn).forEach(o=>o.classList.remove(...Mo));return}n.forEach(o=>{let a=Rt.exec(o.getAttribute("href")??"");if(!a)return;let l=a[1].toLowerCase(),c=It(a[2]),u=[c,l==="tag"&&c.includes(":")?c.slice(c.indexOf(":")+1):c],d=r.some(f=>Dt(f,u)),g=t.disliked.some(f=>Dt(f,u)),v=t.favorite.some(f=>Dt(f,u));o.classList.toggle("he-blk",d),o.classList.toggle("he-dis",!d&&g),o.classList.toggle("he-fav",!d&&!g&&v),(d||g||v)&&(o.title=o.title||o.textContent?.trim()||"")}),os(e,t)}function os(e,t){let n=e.querySelectorAll(jn);if(n.length===0)return;let r=t.favorite??[],o=t.disliked??[],a=t.blocked??[];n.forEach(l=>{let c=(l.textContent??"").toLowerCase();if(!c)return;let u=f=>f.some(m=>m.toLowerCase().split("|").map(A=>A.split("&").map(M=>M.trim()).filter(Boolean)).some(A=>A.length>0&&A.every(M=>c.includes(M)))),d=u(a),g=!d&&u(o),v=!d&&!g&&u(r);l.classList.toggle("he-blk",d),l.classList.toggle("he-dis",g),l.classList.toggle("he-fav",v)})}function as(e,t){if(t.length===0)return!1;let r=(e.querySelector(jn)?.textContent??"").toLowerCase();return r?t.some(o=>o.toLowerCase().split("|").map(a=>a.split("&").map(l=>l.trim()).filter(Boolean)).some(a=>a.length>0&&a.every(l=>r.includes(l)))):!1}function No(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=Rt.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=It(r[2]);if(!a||!n.closest(Io))return;let l=t.get(a);l?l.count+=1:t.set(a,{slug:a,kind:o,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var is=`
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
`;function Un(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=is,document.head.appendChild(e)}var ss=40;function Oo(){try{let e=document.documentElement,t=[...document.querySelectorAll(Ao)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,o)=>{let a=r.querySelector("h1.lillie");if(!a)return;let l=r.getBoundingClientRect(),c=a.getBoundingClientRect(),u=Math.round(c.left-l.left);u>ss&&n.push(`#${o} h1\u504F\u79FB${u}px`);let d=r.querySelectorAll(".dj-img-cont").length;d>1&&n.push(`#${o} \u5C01\u9762\u5BB9\u5668${d}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var ls=/-(\d+)\.html$/,cs=".relatedtags ul, .artist-list ul, .series-list ul";function Kn(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function zo(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function ds(e,t){e.querySelectorAll(cs).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(zo(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){Kn(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],o=r.find(g=>(g.textContent??"").trim().replace(/\./g,"")===""&&(g.textContent??"").includes(".")),a=r.filter(g=>g.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",o&&(o.style.display="none"),Kn(n);return}if(n.dataset.heFold==="1"||a.length===0)return;n.dataset.heFold="1";let l=a.length;o&&(o.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let u=document.createElement("a");u.setAttribute("role","button"),u.tabIndex=0,u.textContent=`\u5C55\u5F00 +${l}`;let d=g=>{g?Kn(n):zo(n),u.textContent=g?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};u.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation();let v=n.dataset.heOpen!=="1";n.dataset.heOpen=v?"1":"0",d(v)}),c.appendChild(u),n.appendChild(c)})}var us=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a";function fs(e,t){e.querySelectorAll(us).forEach(n=>{t?(n.target="_blank",n.rel="noopener"):(n.removeAttribute("target"),n.removeAttribute("rel"))})}function gs(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let l=Number(o.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(o)}function hs(e){let t=e.querySelector('a[href$=".html"]'),n=t?ls.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function Bo(e,t){if(e.dataset.hePages=String(t),$o(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var Jn=new Map,qo=new Set,Vn=!1,be=null,rt=[],Wn=!1,Go=new WeakSet;function ps(e,t){if(t.length===0||Go.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;Go.add(e);let o=document.createElement("tr");o.className="he-chars-row";let a=document.createElement("td");a.textContent="\u89D2\u8272";let l=document.createElement("td");l.className="he-chars";let c=document.createElement("ul");for(let u of t){let d=document.createElement("li"),g=document.createElement("a");g.href=u.url,g.textContent=u.name,d.appendChild(g),c.appendChild(d)}l.appendChild(c),o.appendChild(a),o.appendChild(l),r.appendChild(o),Zn=!0}var Zn=!1;function ms(){let e=Zn;return Zn=!1,e}async function jo(){if(Wn||rt.length===0)return;Wn=!0;let e=rt.splice(0,30),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:Vn}),r=n?.pages??{},o=n?.chars??{};for(let{id:a,card:l}of e){let c=r[String(a)];c&&c>0&&(Jn.set(a,c),Bo(l,c),Ot>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-Ot))));let u=o[String(a)];u&&u.length>0&&ps(l,u)}}catch{}finally{Wn=!1,rt.length>0&&jo()}}function Fo(e){let t=hs(e);if(!(!t||qo.has(t))){if(Jn.has(t)){Bo(e,Jn.get(t));return}qo.add(t),rt.push({id:t,card:e}),jo()}}function Uo(){be?.disconnect(),be=null,rt=[]}var Ot=0;function bs(e,t){if(Vn=t,!t){be?.disconnect(),be=null;return}be||(be=new IntersectionObserver(o=>{for(let a of o)a.isIntersecting&&(Fo(a.target),be?.unobserve(a.target))},{rootMargin:"1200px"}));let n=[...e.querySelectorAll(".gallery-content > *")].filter(o=>o.querySelector('a[href$=".html"]'));n.forEach(o=>be.observe(o)),!!document.querySelector("#gallery-brand")||(n.length>0&&Ot===0&&(Ot=performance.now()),n.forEach(o=>Fo(o)),Vn&&vs())}var Yn=null,Xn=0;function vs(){Yn||(Yn=new MutationObserver(()=>{Xn||(Xn=window.setTimeout(()=>{Xn=0,ms()&&Ko?.()},120))}),Yn.observe(document.body,{childList:!0,subtree:!0}))}var Ko=null;function Wo(e){Ko=e}function Yo(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function Xo(e,t){ds(e,t.expandTags),fs(e,t.openGalleryInNewTab),gs(e,t.pageJump),bs(e,t.showPages)}var ys=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function _s(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function Jo(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(ys.has(o))return o}}function xs(e){return e.replace(/<[^>]*>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function zt(e,t,n){if(!e?.map)return;let r=_s(t);if(!r)return;let o=a=>a===void 0?void 0:a.includes("<")||a.includes("&lt;")?xs(a):a;if(n){let a=o(e.map[`${n.toLowerCase()}:${r}`]);if(a)return a}return o(e.map[r])}var ws={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},Zo=["female","male","mixed","other","language","type","parody","character","artist","group"];function Vo(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function Qn(e,t){let n=(e??"").trim();if(!n)return"tag";let r=Qo(n);if(r)return Vo(r.ns);if(t){for(let o of Zo)if(t[`${o}:${n.toLowerCase()}`]!==void 0)return Vo(o)}return"tag"}function Qo(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function er(e,t){let n=(e??"").trim();if(!n)return"";let r=Qo(n),o,a;if(r)o=r.ns,a=r.name;else{a=n;let d="";if(t){for(let g of Zo)if(t[`${g}:${a.toLowerCase()}`]!==void 0){d=g;break}}o=d||"tag"}let l=ws[o]??"tag",u=l==="tag"&&(o==="female"||o==="male")?`${o}:${a}`:a;return`/${l}/${encodeURIComponent(u)}-all.html`}var ea={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},qe=(e,t)=>`${t}|${e}`,tr="translateCache",se={},ta=!1,na=0;async function ia(){if(!ta){try{se=(await chrome.storage.local.get(tr))[tr]??{}}catch{se={}}ta=!0}}function ks(){window.clearTimeout(na),na=window.setTimeout(()=>{chrome.storage.local.set({[tr]:se}).catch(()=>{})},1500)}var ie={},ra=!1,oa=0,nr=(e,t)=>`${t}|${e.toLowerCase()}`;async function Es(){if(!ra){try{ie=(await chrome.storage.local.get($t))[$t]??{}}catch{ie={}}ra=!0}}function sa(){window.clearTimeout(oa),oa=window.setTimeout(()=>{chrome.storage.local.set({[$t]:ie}).catch(()=>{})},1200)}function Ss(e){if(!e?.map)return;let t=0;for(let n of Object.keys(ie)){let r=n.indexOf("|"),o=r<0?"":n.slice(0,r),a=r<0?n:n.slice(r+1);a&&o==="zh-Hans"&&zt(e,a)&&(delete ie[n],t+=1)}t>0&&(sa(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var Pe=null,Gt=null,rr=null;function la(){return Gt||(Gt=(async()=>{try{Pe=(await chrome.storage.local.get(me))[me]??null}catch{Pe=null}})()),Gt}la();function ca(e){return e.offlineDict&&e.target==="zh-Hans"?Pe:null}function Ft(e,t,n){let r=ca(n);if(r){let a=zt(r,e,t==="series"?"parody":t);if(a)return a}return ie[nr(e,n.target)]??e}function Bt(e,t){return t.offlineDict?er(e,Pe?.map??null):er(e,null)}function da(e,t){return t.offlineDict?Qn(e,Pe?.map??null):Qn(e,null)}async function ua(e,t){let n=[...new Set(e)].filter(o=>!se[qe(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,l])=>l);for(let[l,c]of a)se[qe(l,t.target)]=c;ks(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function Ts(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let l=a.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:ea[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",l=a.trim(),c=ea[l];if(!c)continue;let u=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=u+c+d}}var fa='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[me])){Pe=e[me].newValue??null,Gt=Promise.resolve(),Ss(Pe);for(let n of document.querySelectorAll(fa))delete n.dataset.heTr,delete n.dataset.hePending;rr?.tags&&ga(document,rr)}});function qt(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function ga(e,t){if(!t.tags)return;await ia(),await la(),await Es(),rr=t;let n=ca(t),r=[...e.querySelectorAll(fa)],o=[];for(let u of r){if(u.dataset.heTr||u.dataset.hePending)continue;let d=(u.textContent??"").trim();if(!d)continue;let g=d.replace(/[♂♀]/g,"").trim();if(!g||!/[a-zA-Z]/.test(g))continue;u.dataset.hePending="1";let v=zt(n,g,Jo(u.getAttribute("href")??""));if(v){u.textContent=v+qt(d),u.title=d,u.dataset.heTr="dict",delete u.dataset.hePending;continue}let f=ie[nr(g,t.target)];if(f){u.textContent=f+qt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending;continue}let m=se[qe(g,t.target)];m?(u.textContent=m+qt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending):o.push({el:u,text:g,mark:qt(d)})}let a=0,l=0;for(let u of r)u.dataset.heTr==="dict"?a+=1:u.dataset.heTr==="auto"&&(l+=1);if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",document.documentElement.dataset.heAutoTags=`hit:${l}`,o.length===0)return;chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{}),await ua(o.map(u=>u.text),t);let c=0;for(let{el:u,text:d,mark:g}of o){let v=se[qe(d,t.target)];if(v){u.textContent=v+g,u.title=d,u.dataset.heTr="auto";let f=nr(d,t.target);ie[f]!==v&&(ie[f]=v,c+=1)}delete u.dataset.hePending}c>0&&(sa(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var Ls=15;function Cs(e){return!!e.querySelector(":scope > .he-tr-title")}function Ps(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function aa(e,t){Cs(e)||!e.isConnected||e.appendChild(Ps(t))}async function Ms(e,t){if(!t.titles)return;await ia();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let l=r.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,Ls);for(let l of o){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let u=(c.textContent??"").trim();u.length<2||(l.dataset.hePending="1",n.push({host:l,text:u}))}if(n.length===0)return;let a=[];for(let l of n){let c=se[qe(l.text,t.target)];c?(aa(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):a.push(l)}if(a.length!==0){await ua(a.map(l=>l.text),t);for(let l of a){let c=se[qe(l.text,t.target)];c&&l.host.isConnected&&(aa(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function or(e,t){Ts(t.ui),await Promise.all([ga(e,t),Ms(e,t)])}var ar=".nozomi",As="galleryblock",Hs=".html";var Ut=!1,sr=!1,jt=!1,ba=0,K=0,lr=0,ha="",pa=0,ne=10,ir=-1,ot=!1,Ge=null,cr=new Set,ma=new Map;function va(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let o=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(o&&/gold-usergeneratedcontent\.net$/.test(o[1]))return o[1]}return"ltn.hitomi.la"}function dr(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let o=t.replace(/\.html$/i,"").split("-");if(o.length<2)return null;for(;o.length>2;)o[1]=`${o[0]}-${o[1]}`,o.shift();let a=o[0],l="",c="",u="";if(a.includes("/")){let g=a.split("/");if(["popular","date"].includes(g[1]??"")?(c=g[1],u=g[2]??"",g.splice(1,2)):["popular","date"].includes(g[0]??"")&&(c=g[0],u=g[1]??""),g.length!==2||(l=g[0],!l||/[^A-Za-z0-9_]/.test(l)))return null;a=g[1]}let d=o[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:a,language:d,area:l,orderby:c,orderbykey:u,page:n}}function $s(e,t){let n=va(),r=[e.tag,e.language].join("-");return e.orderby&&e.orderbykey?`//${n}/${e.area}/${e.orderby}/${e.orderbykey}/${r}${ar}`:e.area?`//${n}/${e.area}/${r}${ar}`:`//${n}/${r}${ar}`}function Ds(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let o=t.getInt32(r,!1);o>0&&n.push(String(o))}return n}async function Rs(e,t){let n=(t-1)*25*4,r=n+25*4-1,o=await fetch($s(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(o.status!==200&&o.status!==206)throw new Error(`nozomi HTTP ${o.status}`);let a=await o.arrayBuffer(),l=Ds(a);return o.status===200&&l.length>25?l.slice((t-1)*25,t*25):l}async function Is(e,t){let n=ma.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${As}/${t}${Hs}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let o=await r.text();return ma.set(t,o),o}function Ns(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&cr.add(t[1])}}function ya(){return document.querySelector(".gallery-content")}function Kt(){let e=0;for(let t of document.querySelectorAll(".page-container:not(.page-top) ul > li")){let n=Number((t.textContent??"").trim());Number.isFinite(n)&&n>e&&(e=n);let r=t.querySelector('a[href*="page="]'),o=r&&/\?page=(\d+)/.exec(r.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return e}function Os(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function _a(){return document.querySelector(".page-container:not(.page-top) ul")}var Wt="";function ur(e,t){let n=_a();if(!n)return;Ge===null&&n.innerHTML.trim()!==""&&(Ge=n.innerHTML);let r=l=>`<li><a href="${Os(l)}">${l}</a></li>`,o=[];e>1&&o.push(r(1)),e>4&&o.push("<li>...</li>"),e>3&&o.push(r(e-2)),e>2&&o.push(r(e-1)),o.push(`<li>${e}</li>`),t>0?(e+1<=t&&o.push(r(e+1)),e+2<=t&&o.push(r(e+2)),e+3<=t&&(e+4<=t&&o.push("<li>...</li>"),o.push(r(t)))):(o.push(r(e+1)),o.push(r(e+2)));let a=o.join("");a!==Wt&&(n.innerHTML=a,Wt=a),document.documentElement.dataset.heSeamlessPager=String(e)}function zs(){let e=_a();e&&Ge!==null&&(e.innerHTML=Ge),Ge=null,Wt="",delete document.documentElement.dataset.heSeamlessPager}function fr(){document.querySelector(".he-more")?.remove()}function Me(e){let t=ya();if(!t)return;let n=Kt(),r=e+K,o=n>0&&r>=n,a=K>=ne;if(!o&&!a){fr();return}let l=document.querySelector(".he-more");l||(l=document.createElement("div"),l.className="he-more",t.insertAdjacentElement("afterend",l));let c=t.children.length,u=o?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,d=ot?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":o?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,g=`${d}|${u}`;l.dataset.heSig!==g&&(l.dataset.heSig=g,l.innerHTML=`<button type="button" class="he-more-btn"${o?" disabled":""}>${d}</button><span class="he-more-meta">${u}</span>`)}function qs(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),ne=K+1,document.documentElement.dataset.heSeamlessCap=String(ne+1),ot=!1,gr(!0))}function Gs(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++)}),t}async function gr(e=!1){if(!Ut||jt)return;let t=ya();if(!t)return;let n=dr(location.href);if(!n)return;let r=Kt();if(r>0&&n.page+K>=r){document.documentElement.dataset.heSeamless="end",Me(n.page);return}if(!e&&K>=ne){document.documentElement.dataset.heSeamless="cap",Me(n.page);return}jt=!0,ba=Date.now();try{let a=n.page+K+1,l=await Rs(n,a);if(l.length===0){document.documentElement.dataset.heSeamless="end",lr=a;return}let c=va(),u=l.filter(m=>!cr.has(m));if(u.length===0){K++,document.documentElement.dataset.heSeamless=K>=ne?"cap":"dup",Me(n.page);return}let d=await Promise.all(u.map(m=>Is(c,m).catch(()=>""))),g=document.createElement("div");g.innerHTML=d.join("");let v=[...g.children];for(let m of v){t.appendChild(m);let k=m.querySelector("a[href]"),A=k&&/-(\d+)\.html$/.exec(k.getAttribute("href")??"");A&&cr.add(A[1])}let f=v.reduce((m,k)=>m+Gs(k),0);K++,lr=a,ot=!1,document.documentElement.dataset.heSeamless=K>=ne?"cap":`page:${a}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+v.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+f),ur(a,r),Me(n.page)}catch(a){ot=!0,document.documentElement.dataset.heSeamless="error",Me(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",a)}finally{jt=!1}}function xa(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Fs(){!Ut||jt||Date.now()-ba<700||xa()&&(window.clearTimeout(pa),pa=window.setTimeout(()=>void gr(),120))}function Bs(){sr||(sr=!0,window.addEventListener("scroll",Fs,{passive:!0}),document.addEventListener("click",qs,!0))}function hr(e,t=10){if(Ut=e,!e){document.documentElement.dataset.heSeamless="off",fr(),zs();return}sr||Bs(),Ns();let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=o=>Math.max(0,o-1);if(n!==ir&&(ir=n,ne=r(n)),document.documentElement.dataset.heSeamlessCap=String(ne+1),ha!==location.href){ha=location.href;let o=dr(location.href);K=0,ot=!1,ne=r(n),ir=n,lr=o?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(ne+1),Ge=null,Wt="",fr(),o&&(ur(o.page,Kt()),Me(o.page)),window.setTimeout(()=>{Ut&&xa()&&gr()},600)}else{let o=document.documentElement.dataset.heSeamless;(!o||o==="off")&&(document.documentElement.dataset.heSeamless="on");let a=dr(location.href);a&&(ur(a.page+K,Kt()),Me(a.page))}}var wa=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function ka(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var at=new Map,pr=[],Ea="";function js(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function Us(e){for(let t of e){if(at.has(t))continue;let n=new Image;n.decoding="async",n.src=t,at.set(t,n),pr.push(t)}for(;pr.length>12;){let t=pr.shift();t&&at.delete(t)}try{document.documentElement.dataset.heWarm=String(at.size)}catch{}}function Sa(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=js(e);if(r===Ea)return;Ea=r;let o=Math.max(1,Math.min(12,Math.floor(t)||6)),a=[];for(let c=0;c<o&&c<n.length;c++){let u=n[c]?.url;u&&a.push(u)}if(a.length===0)return;let l=()=>Us(a);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(l,{timeout:2e3}):window.setTimeout(l,200)}function Ta(e){return at.has(e)}var _="he-reader",La="hitomi-enhancer-reader-css",Ca=.5,Pa=4,Yt=.1,Ks=380,Ws=40,Xt=[300,600,1200,2400,5e3],Aa=5e3,$e=new Map,_e=new Map;function _r(e){let t=_e.get(e);t&&window.clearTimeout(t),_e.delete(e)}function Ha(){for(let e of _e.values())window.clearTimeout(e);_e.clear(),$e.clear()}function $a(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}var T=null,ye=null,E=null,q=null,V=null,Be=null,G=[],st="",C=0,W=1,P={...F.reader},je=null,He=null,Ue=null,De=null,Jt=0,br=0,Ae=!1,Ke=0,Da=0,Fe=new Map,Ys=`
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
`;function Xs(){if(document.getElementById(La))return;let e=document.createElement("style");e.id=La,e.textContent=Ys,(document.head||document.documentElement).appendChild(e)}function Js(){if(Xs(),T)return T;let e=document.createElement("div");return e.className=_,e.dataset.mode=P.mode,e.dataset.fit=P.fit,e.style.setProperty("--he-zoom",String(W)),e.innerHTML=`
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
  `,document.body.appendChild(e),T=e,ye=e.querySelector(".he-reader-stage"),E=e.querySelector(".he-reader-stream"),q=e.querySelector(".he-reader-img"),V=e.querySelector(".he-reader-state"),Be=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),xr()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),ve(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),ve(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),Zt(W+Yt)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),Zt(W-Yt)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),Oa()}),q&&Vs(q),ye&&Zs(ye),E&&Qs(E),e}function Vs(e){e.addEventListener("load",()=>{!T||e.dataset.want!==String(C)||(e.style.visibility="",We("none"),Ra())}),e.addEventListener("error",()=>{if(!T||e.dataset.want!==String(C))return;e.style.visibility="hidden";let t=G[C]??"";if(!t){We("error");return}let n=$e.get(t)??0;$e.set(t,n+1);let r=Xt[Math.min(n,Xt.length-1)]??Aa;We("loading"),V&&n>0&&(V.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${C+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),_r(t),_e.set(t,window.setTimeout(()=>{_e.delete(t),!(!T||t!==G[C])&&(e.dataset.want="",e.dataset.want=String(C),e.src=$a(t,n+1))},r))})}function Zs(e){let t=0,n=0,r=0,o=!1,a=!1,l=0,c=0,u=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{Ae=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!u())return;let g=d.clientX-t,v=d.clientY-n;!o&&Math.abs(g)+Math.abs(v)>6&&(o=!0),o&&(e.scrollLeft=l-g,e.scrollTop=c-v)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let g=a;if(a=!1,!g)return;let v=d.clientX-t,f=d.clientY-n,m=Date.now()-r<600;if(d.pointerType==="mouse"){o&&(Ae=!0);return}if(P.mode==="paged"){if(Math.abs(v)>Math.abs(f)*1.2&&Math.abs(v)>40&&m){Ae=!0,ve(v<0?1:-1);return}if(!o&&m){Ae=!0;let k=e.getBoundingClientRect();ve(d.clientX-k.left<k.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(Ae){Ae=!1;return}if(d.target?.closest?.("button"))return;if(V?.classList.contains("err")){il();return}if(P.mode!=="paged")return;let g=e.getBoundingClientRect();ve(d.clientX-g.left<g.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(P.mode!=="paged")return;let g=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!g)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,k=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(g>0&&!k||g<0&&!m)return}d.preventDefault();let f=Date.now();f-br<Ks||(br=f,ve(g>0?1:-1))},{passive:!1})}function Qs(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),tn(n)}),e.addEventListener("scroll",()=>{Ke||(Ke=window.requestAnimationFrame(()=>{Ke=0,ol()}))})}function Ma(){if(!E)return;De?.disconnect();let e=Math.round(600*B(P.preload,1,50));De=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&tn(n.target)},{root:E,rootMargin:`${e}px 0px`,threshold:0});for(let t of E.querySelectorAll(".he-reader-page"))De.observe(t)}function tn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=G[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&!Ta(r)&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${st} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",tl(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),P.fit==="original"){let c=a.naturalWidth||0;c>0&&(a.dataset.natw=String(c),a.style.width=`${Math.round(c*W)}px`)}}),a.addEventListener("error",()=>{a.remove();let c=$e.get(r)??0;$e.set(r,c+1);let u=Xt[Math.min(c,Xt.length-1)]??Aa;e.dataset.state="loading",e.classList.remove("err");let d=e.querySelector(".he-reader-ph");d||(d=document.createElement("span"),d.className="he-reader-ph",e.appendChild(d)),d.textContent=c===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(u/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${c} \u6B21\uFF0C${Math.round(u/100)/10}s \u540E\u518D\u8BD5\u2026`,_r(r),_e.set(r,window.setTimeout(()=>{_e.delete(r),e.dataset.state="",tn(e)},u))});let l=$e.get(r)??0;a.src=$a(r,l),e.insertBefore(a,e.firstChild)}var el=120,le=[];function tl(e){let t=le.indexOf(e);if(t>=0&&le.splice(t,1),le.push(e),le.length<=el)return;let n=Math.max(4,P.preload*3),r=-1,o=-1;for(let l=0;l<le.length;l++){let c=Math.abs(le[l]-C);c<=n||c>o&&(o=c,r=l)}if(r<0)return;let a=le.splice(r,1)[0];nl(a)}function nl(e){let t=E?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function vr(e){if(!E)return;let t=Math.max(1,Math.round(B(P.preload,1,50)));for(let n=-t;n<=t;n++){let r=E.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&tn(r)}}function rl(){if(!E)return;let e=C;if(De?.disconnect(),De=null,G.length>0&&E.children.length===G.length){Ma();let n=E.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(E.scrollTop=Math.max(0,n.offsetTop-8)),vr(e);return}E.innerHTML="",le.length=0;let t=document.createDocumentFragment();for(let n=0;n<G.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}E.appendChild(t),Ma(),window.requestAnimationFrame(()=>{if(!E)return;let n=E.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(E.scrollTop=Math.max(0,n.offsetTop-8)),vr(e)})}function ol(){if(!E||P.mode!=="scroll"||Date.now()<Da)return;let e=E.children,t=e.length;if(t===0)return;let n=E.scrollTop+E.clientHeight/2,r=0,o=t-1,a=0;for(;r<=o;){let l=r+o>>1;e[l].offsetTop<=n?(a=l,r=l+1):o=l-1}a!==C&&(C=a,lt())}function al(){if(!E)return;let e=E.querySelector(`.he-reader-page[data-index="${C}"]`);if(!e)return;Da=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(E.scrollTop-t)>4&&(E.scrollTop=t)}function We(e){V&&(V.classList.toggle("on",e!=="none"),V.classList.toggle("err",e==="error"),e==="loading"?V.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?V.innerHTML=`<div>\u7B2C ${C+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:V.innerHTML="")}function Ra(){if(!T||!q||P.fit!=="original")return;let e=q.naturalWidth||0;e>0&&T.style.setProperty("--he-nat-w",`${e}px`)}function Ia(){if(!T)return;let e=E?.clientHeight||ye?.clientHeight||window.innerHeight;e>0&&T.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function Na(){if(!T||!q||C<0||C>=G.length)return;let e=G[C];q.dataset.want=String(C),q.alt=`${st} ${C+1}`,T.style.setProperty("--he-nat-w","100%"),q.getAttribute("src")===e&&q.complete&&q.naturalWidth>0?(We("none"),Ra()):(We("loading"),q.src=e),ye&&(ye.scrollTop=0,ye.scrollLeft=0),lt(),sl(C)}function il(){if(!q)return;let e=G[C]??"";$e.delete(e),_r(e),q.removeAttribute("src"),q.dataset.want="",We("loading"),q.dataset.want=String(C),q.src=e}function sl(e){if(!T)return;let t=B(P.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=G.length)continue;let o=G[r];if(!o||Fe.has(o))continue;let a=new Image;a.decoding="async",a.src=o,Fe.set(o,a)}for(;Fe.size>Ws;){let n=Fe.keys().next();if(n.done)break;Fe.delete(n.value)}}function lt(){if(!T)return;let e=T.querySelector(".he-reader-count");e&&(e.textContent=`${C+1} / ${G.length}`);let t=T.querySelector(".he-reader-title");t&&(t.textContent=st);let n=T.querySelector(".he-reader-badge");if(n){let a=P.fit==="page"?"\u6574\u9875":P.fit==="width"?"\u5BBD\u5EA6":P.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${P.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(W*100)}%`}let r=T.querySelector(".he-reader-nav.prev"),o=T.querySelector(".he-reader-nav.next");r&&(r.disabled=C<=0),o&&(o.disabled=C>=G.length-1)}function Vt(e){Be&&(Be.textContent=e,Be.classList.add("on"),window.clearTimeout(Jt),Jt=window.setTimeout(()=>Be?.classList.remove("on"),1200))}function yr(e,t=!1){if(G.length===0)return!1;let n=B(e,0,G.length-1);return n===C?(t||Vt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(C=n,P.mode==="scroll"?(al(),lt(),vr(C)):Na(),!0)}function ve(e){yr(C+e)}function Zt(e){let t=B(Math.round(e*10)/10,Ca,Pa);if(t===W){e>Pa?Vt("\u6700\u5927 4 \u500D"):e<Ca&&Vt("\u6700\u5C0F 0.5 \u500D");return}if(W=t,T?.style.setProperty("--he-zoom",String(W)),P.mode==="scroll"&&P.fit==="original"&&E)for(let n of E.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*W)}px`)}lt()}async function Oa(){let e=T;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{Vt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function za(){T&&(T.dataset.mode=P.mode,T.dataset.fit=P.fit,T.style.setProperty("--he-zoom",String(W)),P.mode==="scroll"?rl():Na(),Ia(),lt())}async function Qt(){try{let e=await ze();P={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:B(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}T&&za()}function xr(){if(je&&(window.removeEventListener("keydown",je,!0),je=null),He){try{chrome.storage.onChanged.removeListener(He)}catch{}He=null}De?.disconnect(),De=null,window.clearTimeout(Jt),Jt=0,Ke&&(window.cancelAnimationFrame(Ke),Ke=0),Ue&&(window.removeEventListener("resize",Ue),Ue=null),Fe.clear(),le.length=0,Ha(),T?.remove(),T=null,ye=null,E=null,q=null,V=null,Be=null,G=[],C=0,st="",Ae=!1,br=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function ll(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(G=n,st=e.title,C=B(t,0,n.length-1),Ha(),Js().classList.add("on"),document.documentElement.classList.add("he-reading"),za(),Qt(),je||(je=o=>{if(!T)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),xr();return}if(P.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),P.mode==="scroll"?E?.scrollBy({top:window.innerHeight*.9}):ve(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),P.mode==="scroll"?E?.scrollBy({top:-window.innerHeight*.9}):ve(-1);break;case"Home":o.preventDefault(),yr(0);break;case"End":o.preventDefault(),yr(G.length-1);break;case"+":case"=":o.preventDefault(),Zt(W+Yt);break;case"-":case"_":o.preventDefault(),Zt(W-Yt);break;case"f":case"F":o.preventDefault(),Oa();break;default:break}}},window.addEventListener("keydown",je,!0)),!He){He=(o,a)=>{a!=="local"||!o.settings||!T||Qt()};try{chrome.storage.onChanged.addListener(He)}catch{He=null}}Ue||(Ue=()=>Ia(),window.addEventListener("resize",Ue))}var qa=wa,en=!1,it=null;function Ga(e){it=e}var mr=!1;async function Fa(e){if(!mr){mr=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(it?t=await it():t=await new Promise(r=>{let o=Date.now(),a=window.setInterval(()=>{let l=window.__heGallery;l&&l.files.length>0?(window.clearInterval(a),r(l)):it?(window.clearInterval(a),r(null),it().then(r)):Date.now()-o>1500&&(window.clearInterval(a),r(null))},50)})),t&&t.files.length>0){ll(t,ka(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{mr=!1}}}function Ba(e){if(!wr||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(qa);n&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Fa(n))}var wr=!1;function cl(){let e=window.__heGallery;return!!e&&e.files.length>0}function ja(){wr=F.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&Fa(t.el)}en||(document.addEventListener("click",Ba,!0),en=!0,Qt())}function nn(e){wr=e,en||(document.addEventListener("click",Ba,!0),en=!0,Qt()),!e&&T&&xr();let t=e&&cl();for(let n of document.querySelectorAll(qa))t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending}var dl=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,ul=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,kr=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,fl=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function Ua(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!dl.test(t.hostname)}catch{return!1}}function rn(e){return e.id&&fl.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function gl(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?ul.test(r)?!0:Ua(r):!1}if(t==="IFRAME"){let r=e;if(rn(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let o=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(o&&Ua(o))return!0;let a=r.getBoundingClientRect();return!o&&(a.width<=1||a.height<=1)||!o&&a.width===0&&a.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(kr.test(n)||kr.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function hl(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||rn(t))return;let r=t.parentElement;t.remove(),t=r}}function Ka(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{rn(r)||gl(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(rn(r))return;let o=typeof r.className=="string"?r.className:"";o&&kr.test(o)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let o=r.parentElement;r.remove(),n+=1,o&&hl(o)}return{removed:n}}function Er(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var ct="hitomi-enhancer-sidebar",ln="hitomi-enh-btn",Wa="hitomi-enhancer-page-css",Va=1460,cn=360,ut=960,y=structuredClone(F),R=null,w=null,Lr={total:0,visible:0,types:{},languages:{}},Za=!1,Y=null,xe=null,Z=!1,Qa={top:0,left:0},pl=null,an=[],ei=[],ce=()=>window.innerWidth>=Va,ml=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==pe||t?.type!=="hitomi-enhancer:gallery"||(R=t,window.__heGallery=R,ei.splice(0).forEach(n=>n(R)),Yo(document,R),nn(y.enhance.readerOverlay),y.enabled&&Sa(R,Math.min(12,y.reader.preload+3)))});function dn(e=1500){return R&&R.fileCount>0?Promise.resolve(R):(window.postMessage({channel:pe,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(R),e);ei.push(r=>{window.clearTimeout(n),t(r)})}))}function ti(){if(document.getElementById(Wa))return;let e=document.createElement("style");e.id=Wa,e.textContent=`
#${ct}{position:fixed;z-index:1000;display:none;background:#fff}
#${ct}.he-embedded{display:block;top:0;right:0;width:${cn}px;height:100vh}
#${ct}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${cn}px}
@media (max-width:${Va-1}px){body.he-sidebar-on{padding-right:0}}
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
`,document.head.appendChild(e)}function bl(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function vl(){for(let e of document.querySelectorAll(`#${ct}`))if(e!==Y)return e;return null}function Cr(){if(Y?.isConnected&&xe)return;if(vl()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}Y=document.createElement("aside"),Y.id=ct,document.body.appendChild(Y);let t=Y.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Co),t.adoptedStyleSheets=[n],bl(t),xe=document.createElement("div"),xe.style.height="100%",t.appendChild(xe)}function we(){if(!Y)return;let e=ce(),t=e?y.ui.sidebarOpen:Z;Y.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!ml())}function sn(){let e=document.documentElement,t=window.innerWidth<ut,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-fluid",window.innerWidth>=ut),n}function Q(){if(!xe)return;let e=ce();if(!(e?y.ui.sidebarOpen:Z)){Cn(null,xe);return}Cn(i(Lo,{settings:y,stats:Lr,gallery:R,pageTags:an,labelTag:n=>Ft(n,"tag",y.translate),tagPath:n=>Bt(n,y.translate),kindOf:n=>da(n,y.translate),progress:w,mode:e?"embedded":"drawer",position:Qa,onPatch:n=>{y=n(y),Le(y),we(),gt(),Q()},onReplace:n=>{y=n,Le(y),we(),gt(),Q()},onDownload:()=>void li(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(y={...y,ui:{...y.ui,sidebarOpen:!1}},Le(y)):Z=!1,we(),Q()}}),xe)}function yl(e){if(Cr(),ce())y={...y,ui:{...y.ui,sidebarOpen:!y.ui.sidebarOpen}},Le(y);else{let t=e.getBoundingClientRect();Qa={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-cn),window.innerWidth-cn-8))},Z=!Z}we(),Q(),!R&&Sr()&&dn().then(()=>Q())}function ni(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Sr(){return/-\d+\.html$/.test(location.pathname)}function dt(){let e=window.innerWidth<ut,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(ln);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let o=document.createElement("li");o.id=ln,o.dataset.heMine="1";let a=document.createElement("a");a.textContent=ni()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",l=>{l.preventDefault(),yl(a)}),o.appendChild(a),e?(o.style.cssText="display:block;margin:0 0 0 4px;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function _l(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function xl(){return ni()?"\u4E0B\u8F7D":"Download"}function ri(e,t){e.textContent!==t&&(e.textContent=t)}function Tr(e){let t=document.querySelector("#dl-button");t&&ri(t.querySelector("h1")??t,e)}var Ya=0,ft=!1,Ye="";function Pr(){return w?`${w.active?1:0}|${w.cancelled?1:0}|${w.total}|${w.done}|${w.failed}|${w.phase??""}`:""}function wl(e){window.clearTimeout(Ya),ft=!0,Tr(e),Ya=window.setTimeout(()=>{ft=!1,Ye=Pr(),Mr(),Hr()},3e3)}function Mr(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Pr();if(w?.active){Ye=t,Tr("\u53D6\u6D88\u4E0B\u8F7D");return}if(!ft){if(w&&w.total>0&&t!==Ye){Ye=t,wl(w.cancelled?"\u5DF2\u53D6\u6D88":w.failed>0?`\u5931\u8D25 ${w.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Ye=t,Tr(xl())}}function kl(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{wrap:n,fill:r,text:o}}function oi(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let o=document.createElement("div");o.className="ui-progressbar-overlay",t.appendChild(o)}}else r&&r.remove()}function El(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function Ar(){w?.active&&chrome.runtime.sendMessage({type:`${pe}:cancel-download`}).catch(()=>{})}function ai(){return!!w?.active||ft}function ii(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function Xa(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),Ar()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Sl(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Tl(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{w?.active&&(t.target?.closest?.(".he-dl-cancel")||Sl(t)&&(t.preventDefault(),Ar()))},!0))}function Hr(){let e=document.querySelector("#progressbar");if(!e)return;Tl();let t=!!w?.active;if(ii(ai()),!(!!w&&(t||ft))){e.style.display!=="none"&&(e.style.display="none"),Xa(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=kl(e);if(!r||!w)return;let o=w.total?Math.round(w.done/w.total*100):0,a=El(w),l=a||!w.active&&!w.cancelled?"100%":`${o}%`,c=`${w.done}/${w.total}`,u=w.active?w.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:w.cancelled?"\u5DF2\u53D6\u6D88":w.failed>0?`\u5931\u8D25 ${w.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==l&&(r.fill.style.width=l),oi(r.wrap,r.fill,a),Xa(e,t),ri(r.text,u),w.lastError?e.title!==w.lastError&&(e.title=w.lastError):e.title&&e.removeAttribute("title")}function Ja(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),w?.active){Ar();return}li()},!0)),Mr(),ii(ai()))}function si(){if(!y.adblock.enabled){Er(!1,0);return}try{let t=Ka(document);Er(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function Ll(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&oi(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Cl(){document.getElementById(ln)?.remove(),Y?.remove(),Y=null,xe=null;try{nn(!1),hr(!1),Ll()}catch{}document.documentElement.classList.remove("he-reading"),document.documentElement.dataset.heOff="1"}var on=!0;function gt(){try{if(!y.enabled){on&&(on=!1,Cl());return}on||(on=!0,delete document.documentElement.dataset.heOff,Cr(),dt()),Un(),ti(),sn()&&dt(),si();let e=Bn(document,y);Lr=e.stats,Za=e.allHidden,Nt(document,y.highlight),Xo(document,y.enhance),an=No(document).map(t=>({...t,label:Ft(t.slug,t.kind,y.translate)})),hr(y.enhance.seamless,y.enhance.seamlessPages),nn(y.enhance.readerOverlay),or(document,y.translate).then(()=>{an=an.map(t=>({...t,label:Ft(t.slug,t.kind,y.translate)})),(ce()?y.ui.sidebarOpen:Z)&&Q()}),Oo(),(ce()?y.ui.sidebarOpen:Z)&&Q(),Ml()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Pl(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Ml(){if(!y.filter.enabled||!y.filter.autoNext||!Za||!Pl())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function li(){if(R||(R=await dn(2e3)),!R)return;let t=(y.download.format==="avif"&&R.filesAvif.some(n=>n.url)?R.filesAvif:R.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:R.title,files:t,concurrency:y.download.concurrency,archive:y.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>{if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(Sr()&&!R&&(R=await dn(2e3)),n({gallery:R,stats:Lr,isDetail:Sr()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),o=Al(r);return o&&window.open(o,"_blank","noopener"),n({ok:!!o,url:o}),!1}return!1});function Al(e){let t=a=>{let l=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(a);if(!l)return null;try{return decodeURIComponent(l[2])}catch{return l[2]}},n=e?t(e):null;if(n)return Bt(n,y.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),o=r?t(r.getAttribute("href")??""):null;return o?Bt(o,y.translate):null}chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(w=e.downloadProgress.newValue??null,Mr(),Hr()),e.settings&&(y=nt(e.settings.newValue),gt(),we()))});async function Hl(){y=await ze(),w=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Ye=Pr(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(c=>{pl=c?.windowId??null}).catch(()=>{}),Un(),ti(),Ro(),_l(),Cr(),sn(),dt(),Ja(),Hr(),we(),Q(),gt();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{if(t=0,!y.enabled)return;dt(),Ja(),si();let c=document.querySelector(".gallery-content");if(!c)return;let u=c.children.length;u!==n&&(n=u,Uo(),gt())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,a=ce(),l=window.innerWidth<ut;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{let c=ce(),u=window.innerWidth<ut;c!==a&&(a=c,Z=!1),(u!==l||c!==l)&&(l=u,sn(),dt()),sn(),we(),Q()},200)}),document.addEventListener("click",c=>{if(ce()||!Z)return;let u=c.composedPath();if(Y&&u.includes(Y))return;let d=document.getElementById(ln);d&&u.includes(d)||(Z=!1,we(),Q())},!0)}Ga(()=>dn(1500));ja();Wo(()=>{try{Nt(document,y.highlight),or(document,y.translate).then(()=>{(ce()?y.ui.sidebarOpen:Z)&&Q()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});Hl();})();
