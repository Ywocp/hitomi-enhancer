"use strict";(()=>{var xt,T,_r,Ha,ue,mr,xr,wr,Zt,pt,je,kr,tn,Qt,en,$a,vt={},yt=[],Da=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,wt=Array.isArray;function Q(e,t){for(var n in t)e[n]=t[n];return e}function nn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Na(e,t,n){var r,o,a,l={};for(a in t)a=="key"?r=t[a]:a=="ref"?o=t[a]:l[a]=t[a];if(arguments.length>2&&(l.children=arguments.length>3?xt.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)l[a]===void 0&&(l[a]=e.defaultProps[a]);return mt(e,l,r,o,null)}function mt(e,t,n,r,o){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++_r,__i:-1,__u:0};return o==null&&T.vnode!=null&&T.vnode(a),a}function ee(e){return e.children}function bt(e,t){this.props=e,this.context=t}function ke(e,t){if(t==null)return e.__?ke(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ke(e):null}function Ra(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],o=[],a=Q({},t);a.__v=t.__v+1,T.vnode&&T.vnode(a),rn(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??ke(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,Cr(r,a,o),t.__e=t.__=null,a.__e!=n&&Er(a)}}function Er(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Er(e)}function br(e){(!e.__d&&(e.__d=!0)&&ue.push(e)&&!_t.__r++||mr!=T.debounceRendering)&&((mr=T.debounceRendering)||xr)(_t)}function _t(){try{for(var e,t=1;ue.length;)ue.length>t&&ue.sort(wr),e=ue.shift(),t=ue.length,Ra(e)}finally{ue.length=_t.__r=0}}function Sr(e,t,n,r,o,a,l,c,u,d,g){var m,f,p,w,D,A,P=r&&r.__k||yt,E=t.length;for(u=Ia(n,t,P,u,E),m=0;m<E;m++)(p=n.__k[m])!=null&&(f=p.__i!=-1&&P[p.__i]||vt,p.__i=m,A=rn(e,p,f,o,a,l,c,u,d,g),w=p.__e,p.ref&&f.ref!=p.ref&&(f.ref&&on(f.ref,null,p),g.push(p.ref,p.__c||w,p)),D==null&&w!=null&&(D=w),4&p.__u?(u=Tr(p,u,e),f.__e&&(f.__e=null)):typeof p.type=="function"&&A!==void 0?u=A:w&&(u=w.nextSibling),p.__u&=-7);return n.__e=D,u}function Ia(e,t,n,r,o){var a,l,c,u,d,g=n.length,m=g,f=0;for(e.__k=new Array(o),a=0;a<o;a++)(l=t[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[a]=mt(null,l,null,null,null):wt(l)?l=e.__k[a]=mt(ee,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[a]=mt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[a]=l,u=a+f,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=za(l,n,u,m))!=-1&&(m--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(o>g?f--:o<g&&f++),typeof l.type!="function"&&(l.__u|=4)):d!=u&&(d==u-1?f--:d==u+1?f++:(d>u?f--:f++,l.__u|=4))):e.__k[a]=null;if(m)for(a=0;a<g;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==r&&(r=ke(c)),Ar(c,c));return r}function Tr(e,t,n){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,t=Tr(r[o],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ke(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function za(e,t,n,r){var o,a,l,c=e.key,u=e.type,d=t[n],g=d!=null&&(2&d.__u)==0;if(d===null&&c==null||g&&c==d.key&&u==d.type)return n;if(r>(g?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((d=t[l=o>=0?o--:a++])!=null&&!(2&d.__u)&&c==d.key&&u==d.type)return l}return-1}function vr(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Da.test(t)?n:n+"px"}function ht(e,t,n,r,o){var a,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||vr(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||vr(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(kr,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?r?n[je]=r[je]:(n[je]=tn,e.addEventListener(t,a?en:Qt,a)):e.removeEventListener(t,a?en:Qt,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function yr(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[pt]==null)t[pt]=tn++;else if(t[pt]<n[je])return;return n(T.event?T.event(t):t)}}}function rn(e,t,n,r,o,a,l,c,u,d){var g,m,f,p,w,D,A,P,E,B,se,K,le,Be,_e,ce,U=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),a=[c=t.__e=n.__e]),(g=T.__b)&&g(t);e:if(typeof U=="function"){m=l.length;try{if(E=t.props,B=U.prototype&&U.prototype.render,se=(g=U.contextType)&&r[g.__c],K=g?se?se.props.value:g.__:r,n.__c?P=(f=t.__c=n.__c).__=f.__E:(B?t.__c=f=new U(E,K):(t.__c=f=new bt(E,K),f.constructor=U,f.render=Oa),se&&se.sub(f),f.state||(f.state={}),f.__n=r,p=f.__d=!0,f.__h=[],f._sb=[]),B&&f.__s==null&&(f.__s=f.state),B&&U.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Q({},f.__s)),Q(f.__s,U.getDerivedStateFromProps(E,f.__s))),w=f.props,D=f.state,f.__v=t,p)B&&U.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),B&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(B&&U.getDerivedStateFromProps==null&&E!==w&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(E,K),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(E,f.__s,K)===!1){t.__v!=n.__v&&(f.props=E,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(J){J&&(J.__=t)}),yt.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f),c=ke(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(E,f.__s,K),B&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(w,D,A)})}if(f.context=K,f.props=E,f.__P=e,f.__e=!1,le=T.__r,Be=0,B)f.state=f.__s,f.__d=!1,le&&le(t),g=f.render(f.props,f.state,f.context),yt.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,le&&le(t),g=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++Be<25);f.state=f.__s,f.getChildContext!=null&&(r=Q(Q({},r),f.getChildContext())),B&&!p&&f.getSnapshotBeforeUpdate!=null&&(A=f.getSnapshotBeforeUpdate(w,D)),_e=g!=null&&g.type===ee&&g.key==null?Pr(g.props.children):g,c=Sr(e,wt(_e)?_e:[_e],t,n,r,o,a,l,c,u,d),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),P&&(f.__E=f.__=null)}catch(J){if(l.length=m,t.__v=null,u||a!=null){if(J.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(ce=a.length;ce--;)nn(a[ce])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),J.then||Lr(t),T.__e(J,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=qa(n.__e,t,n,r,o,a,l,u,d);return(g=T.diffed)&&g(t),128&t.__u?void 0:c}function Lr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Lr))}function Cr(e,t,n){for(var r=0;r<n.length;r++)on(n[r],n[++r],n[++r]);T.__c&&T.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){T.__e(a,o.__v)}})}function Pr(e){return typeof e!="object"||e==null||e.__b>0?e:wt(e)?e.map(Pr):e.constructor!==void 0?null:Q({},e)}function qa(e,t,n,r,o,a,l,c,u){var d,g,m,f,p,w,D,A=n.props||vt,P=t.props,E=t.type;if(E=="svg"?o="http://www.w3.org/2000/svg":E=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((p=a[d])&&"setAttribute"in p==!!E&&(E?p.localName==E:p.nodeType==3)){e=p,a[d]=null;break}}if(e==null){if(E==null)return document.createTextNode(P);e=document.createElementNS(o,E,P.is&&P),c&&(T.__m&&T.__m(t,a),c=!1),a=null}if(E==null)A===P||c&&e.data==P||(e.data=P);else{if(a=E=="textarea"&&P.defaultValue!=null?null:a&&xt.call(e.childNodes),!c&&a!=null)for(A={},d=0;d<e.attributes.length;d++)A[(p=e.attributes[d]).name]=p.value;for(d in A)p=A[d],d=="dangerouslySetInnerHTML"?m=p:d=="children"||d in P||d=="value"&&"defaultValue"in P||d=="checked"&&"defaultChecked"in P||ht(e,d,null,p,o);for(d in P)p=P[d],d=="children"?f=p:d=="dangerouslySetInnerHTML"?g=p:d=="value"?w=p:d=="checked"?D=p:c&&typeof p!="function"||A[d]===p||ht(e,d,p,A[d],o);if(g)c||m&&(g.__html==m.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[];else if(m&&(e.innerHTML=""),Sr(t.type=="template"?e.content:e,wt(f)?f:[f],t,n,r,E=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,l,a?a[0]:n.__k&&ke(n,0),c,u),a!=null)for(d=a.length;d--;)nn(a[d]);c&&E!="textarea"||(d="value",E=="progress"&&w==null?e.removeAttribute("value"):w!=null&&(w!==e[d]||E=="progress"&&!w||E=="option"&&w!=A[d])&&ht(e,d,w,A[d],o),d="checked",D!=null&&D!=e[d]&&ht(e,d,D,A[d],o))}return e}function on(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){T.__e(o,n)}}function Ar(e,t,n){var r,o;if(T.unmount&&T.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||on(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(a){T.__e(a,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Ar(r[o],t,n||typeof e.type!="function");n||nn(e.__e),e.__c=e.__=e.__e=void 0}function Oa(e,t,n){return this.constructor(e,n)}function an(e,t,n){var r,o,a,l;t==document&&(t=document.documentElement),T.__&&T.__(e,t),o=(r=typeof n=="function")?null:n&&n.__k||t.__k,a=[],l=[],rn(t,e=(!r&&n||t).__k=Na(ee,null,[e]),o||vt,vt,t.namespaceURI,!r&&n?[n]:o?null:t.firstChild?xt.call(t.childNodes):null,a,!r&&n?n:o?o.__e:t.firstChild,r,l),Cr(a,e,l),e.props.children=null}xt=yt.slice,T={__e:function(e,t,n,r){for(var o,a,l;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),l=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),l=o.__d),l)return o.__E=o}catch(c){e=c}throw e}},_r=0,Ha=function(e){return e!=null&&e.constructor===void 0},bt.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Q({},this.state),typeof e=="function"&&(e=e(Q({},n),this.props)),e&&Q(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),br(this))},bt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),br(this))},bt.prototype.render=ee,ue=[],xr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,wr=function(e,t){return e.__v.__b-t.__v.__b},_t.__r=0,Zt=Math.random().toString(8),pt="__d"+Zt,je="__a"+Zt,kr=/(PointerCapture)$|Capture$/i,tn=0,Qt=yr(!1),en=yr(!0),$a=0;var We,M,sn,Mr,Et=0,qr=[],$=T,Hr=$.__b,$r=$.__r,Dr=$.diffed,Nr=$.__c,Rr=$.unmount,Ir=$.__;function cn(e,t){$.__h&&$.__h(M,e,Et||t),Et=0;var n=M.__H||(M.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function R(e){return Et=1,Fa(Fr,e)}function Fa(e,t,n){var r=cn(We++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Fr(void 0,t),function(c){var u=r.__N?r.__N[0]:r.__[0],d=r.t(u,c);u!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=M,!M.__f)){var o=function(c,u,d){if(!r.__c.__H)return!0;var g=!1,m=r.__c.props!==c;if(r.__c.__H.__.some(function(p){if(p.__N){g=!0;var w=p.__[0];p.__=p.__N,p.__N=void 0,w!==p.__[0]&&(m=!0)}}),a){var f=a.call(this,c,u,d);return g?f||m:f}return!g||m};M.__f=!0;var a=M.shouldComponentUpdate,l=M.componentWillUpdate;M.componentWillUpdate=function(c,u,d){if(this.__e){var g=a;a=void 0,o(c,u,d),a=g}l&&l.call(this,c,u,d)},M.shouldComponentUpdate=o}return r.__N||r.__}function Ke(e,t){var n=cn(We++,3);!$.__s&&Or(n.__H,t)&&(n.__=e,n.u=t,M.__H.__h.push(n))}function Ye(e){return Et=5,Ga(function(){return{current:e}},[])}function Ga(e,t){var n=cn(We++,7);return Or(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Ba(){for(var e;e=qr.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(kt),t.__h.some(ln),t.__h=[]}catch(n){t.__h=[],$.__e(n,e.__v)}}}$.__b=function(e){M=null,Hr&&Hr(e)},$.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Ir&&Ir(e,t)},$.__r=function(e){$r&&$r(e),We=0;var t=(M=e.__c).__H;t&&(sn===M?(t.__h=[],M.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(kt),t.__h.some(ln),t.__h=[],We=0)),sn=M},$.diffed=function(e){Dr&&Dr(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(qr.push(t)!==1&&Mr===$.requestAnimationFrame||((Mr=$.requestAnimationFrame)||Ua)(Ba)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),sn=M=null},$.__c=function(e,t){t.some(function(n){try{n.__h.some(kt),n.__h=n.__h.filter(function(r){return!r.__||ln(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],$.__e(r,n.__v)}}),Nr&&Nr(e,t)},$.unmount=function(e){Rr&&Rr(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{kt(r)}catch(o){t=o}}),n.__H=void 0,t&&$.__e(t,n.__v))};var zr=typeof requestAnimationFrame=="function";function Ua(e){var t,n=function(){clearTimeout(r),zr&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);zr&&(t=requestAnimationFrame(n))}function kt(e){var t=M,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),M=t}function ln(e){var t=M;e.__c=e.__(),M=t}function Or(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Fr(e,t){return typeof t=="function"?t(e):t}var fe="hitomi-enhancer",Gr=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Br=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],dn=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],F={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off"},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...dn],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0}},un="dl:job:",St="dl:history",ge="ehtag:dict",fn="adblock:subs",Tt="tagAuto";function G(e,t,n){return Math.min(Math.max(e,t),n)}function Ur(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,o]of Object.entries(t)){let a=e[r];Array.isArray(a)?n[r]=Array.isArray(o)?o:a:a&&typeof a=="object"?n[r]=Ur(a,o):o!==void 0&&(n[r]=o)}return n}function ja(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...F.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:G(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function Je(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return ja(t);let n=Ur(structuredClone(F),t);n.enabled=n.enabled!==!1,n.download.concurrency=G(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=G(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=G(Number(n.download.historyLimit)||0,0,100),n.reader.preload=G(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=G(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off");for(let r of["favorite","disliked","blocked"]){let o=n.highlight[r];n.highlight[r]=(Array.isArray(o)?o:[]).filter(a=>typeof a=="string"&&a.trim().length>0).map(a=>a.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...dn]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n}var gn="readerScrollMigrated",hn="readerFitMigrated",pn="highlightBlockedMigrated";async function De(){try{let e=await chrome.storage.local.get(["settings",gn,hn,pn]),t=Je(e.settings),n=!1;if(e[gn]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[hn]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[pn]){let r=t.filter.blacklist??[],o=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:o}},n=!0}return n&&await chrome.storage.local.set({settings:t,[gn]:!0,[hn]:!0,[pn]:!0}),t}catch{return structuredClone(F)}}async function Ee(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Wa=0,zs=Array.isArray;function i(e,t,n,r,o,a){t||(t={});var l,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?l=t[c]:u[c]=t[c];var d={type:e,props:u,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Wa,__i:-1,__u:0,__source:o,__self:a};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)u[c]===void 0&&(u[c]=l[c]);return T.vnode&&T.vnode(d),d}var Ka=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Ya={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},mn=[{key:"favorite",title:"\u559C\u597D\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],te=null;function q({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function Ja(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function jr(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Se(e){let[t,n]=R(String(e.value)),r=Ye(!1),o=Ye(!1),a=Ye(!1);Ke(()=>{r.current||n(String(e.value))},[e.value]);let l=c=>{let u=c.trim(),d=u===""?NaN:Number(u);if(!Number.isFinite(d)){n(String(e.value));return}let g=Ja(d,e.min,e.max);n(String(g)),g!==e.value&&e.onChange(g)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let u=c.target;if(c.isComposing)return;let d=jr(u.value);/^-?\d*$/.test(d)?(d!==u.value&&(u.value=d),o.current=!0,n(d)):u.value=t},onCompositionEnd:c=>{let u=c.target,d=jr(u.value).replace(/\D/g,"");u.value=d,o.current=!0,n(d)},onBlur:c=>{r.current=!1;let u=c.target,d=o.current;if(o.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}l(u.value)},onKeyDown:c=>{let u=c.target;c.key==="Enter"?u.blur():c.key==="Escape"&&(a.current=!0,u.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Wr(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function Kr(e){let[t,n]=R("filter"),[r,o]=R(""),[a,l]=R(!1),c=Ye(null),[u,d]=R(""),[g,m]=R(!1),[f,p]=R(""),[w,D]=R("\u8BFB\u53D6\u4E2D\u2026"),[A,P]=R([]),[E,B]=R(null),[se,K]=R(""),[le,Be]=R(!1),[_e,ce]=R(""),[U,J]=R("\u8BFB\u53D6\u4E2D\u2026"),ha=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",pa=s=>s&&s.count?`${s.count} \u6761\u57DF\u540D \xB7 ${new Date(s.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";Ke(()=>{(async()=>{try{let s=await chrome.storage.local.get(ge);D(ha(s[ge]))}catch{D("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Ke(()=>{(async()=>{try{let s=await chrome.storage.local.get(fn);J(pa(s[fn]))}catch{J("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Ke(()=>{(async()=>{try{let s=[St];e.gallery&&s.push(`${un}${e.gallery.galleryid}`);let h=await chrome.storage.local.get(s),b=h[St];P(Array.isArray(b)?b:[]);let I=e.gallery?h[`${un}${e.gallery.galleryid}`]:void 0;B(I??null)}catch{P([]),B(null)}})()},[e.progress,e.gallery]);async function ma(){if(e.gallery){K("");try{await chrome.runtime.sendMessage({type:`${fe}:retry-failed`,galleryid:e.gallery.galleryid}),K("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){K(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function ba(){m(!0),p("");try{let s=await chrome.runtime.sendMessage({type:`${fe}:dict-update`});s?.ok?(p(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),D(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{m(!1)}}async function va(){try{await chrome.storage.local.set({[St]:[]}),P([])}catch{}}async function ya(){Be(!0),ce("");try{let s=await chrome.runtime.sendMessage({type:`${fe}:subs-update`});s?.ok?(ce(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u62E6\u622A\u57DF\u540D`),J(`${s.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):ce(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){ce(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{Be(!1)}}function _a(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},h=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),b=URL.createObjectURL(h),I=document.createElement("a");I.href=b,I.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,I.click(),window.setTimeout(()=>URL.revokeObjectURL(b),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function xa(s){let h=s.target,b=h.files?.[0];if(h.value="",!!b)try{let I=JSON.parse(await b.text()),Z=Je(I.settings??I);e.onReplace(Z),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let v=e.settings,{stats:st,gallery:lt,progress:N}=e,nr=N&&N.total>0?Math.round(N.done/N.total*100):0,Me=(s,h)=>e.onPatch(b=>({...b,filter:{...b.filter,[s]:h}})),xe=(s,h)=>e.onPatch(b=>({...b,enhance:{...b.enhance,[s]:h}})),de=(s,h)=>e.onPatch(b=>({...b,reader:{...b.reader,[s]:h}})),rr=(s,h)=>e.onPatch(b=>({...b,adblock:{...b.adblock,[s]:h}})),or=(s,h)=>e.onPatch(b=>({...b,highlight:{...b.highlight,[s]:h}})),ar=(s,h)=>s.includes(h)?s.filter(b=>b!==h):[...s,h],[V,ct]=R(null),[ir,Yt]=R(""),[Jt,wa]=R(!1),[sr,we]=R(null),He=e.pageTags,ka=s=>He.find(h=>h.slug===s)?.label??s,Ea=new Set([...v.highlight.favorite,...v.highlight.disliked,...v.highlight.blocked]),dt=He.filter(s=>!Ea.has(s.slug)),lr=["tag","artist","series","character","type","language","group","circle"],Sa={tag:"\u6807\u7B7E",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},cr=s=>{let h=lr.indexOf(s);return h<0?lr.length:h},ut=[...dt].sort((s,h)=>cr(s.kind)-cr(h.kind)||h.count-s.count||s.slug.localeCompare(h.slug)).reduce((s,h)=>{let b=s[s.length-1];return b&&b.kind===h.kind?b.tags.push(h):s.push({kind:h.kind,tags:[h]}),s},[]),Ta=ut.flatMap(s=>s.tags),dr=s=>!te&&!!s.dataTransfer&&[...s.dataTransfer.types].includes("text/uri-list"),La=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,ur=s=>{let h=s.dataTransfer;if(!h)return null;let b=h.getData("text/uri-list")||h.getData("text/plain");if(!b)return null;let I=La.exec(b.trim());if(!I)return null;try{return decodeURIComponent(I[1])}catch{return I[1]}},ft=(s,h,b)=>{e.onPatch(I=>{let Z={...I.highlight};for(let $e of["favorite","disliked","blocked"]){let gt=Z[$e].filter(Ma=>Ma!==h);Z[$e]=$e===s&&b?[...gt,h]:gt}return{...I,highlight:Z}})},fr=(s,h)=>ft(s,h,!1),gr=(s,h)=>{let b=h||te?.slug||null;if(te=null,we(null),!!b){if(s==="page"){e.onPatch(I=>{let Z={...I.highlight};for(let $e of["favorite","disliked","blocked"])Z[$e]=Z[$e].filter(gt=>gt!==b);return{...I,highlight:Z}});return}ft(s,b,!0)}},Ue=v.highlight.picking,hr=He.filter(s=>{let h=ir.trim().toLowerCase();return h?s.slug.toLowerCase().includes(h)||s.label.toLowerCase().includes(h):!0}),Ca=V?mn.find(s=>s.key===V).title:"",pr=s=>or("picking",Ue===s?"off":s),Pa=s=>{let h=v.highlight[s].length;h!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${mn.find(b=>b.key===s).title}\u5417\uFF1F\u5171 ${h} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&or(s,[])},Xt=r.trim().toLowerCase(),Vt=Br.filter(s=>!Xt||s.label.toLowerCase().includes(Xt)||s.key.includes(Xt)),Aa=a||r?Vt:Vt.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:v.enabled?"master on":"master off",onClick:()=>e.onPatch(s=>({...s,enabled:!s.enabled})),title:"\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u5DE5\u5177\u680F\u4E0A\u7684\u6269\u5C55\u56FE\u6807\u5207\u6362\u603B\u5F00\u5173",children:v.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:Ka.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(q,{checked:v.filter.enabled,onChange:s=>Me("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",st.visible," / ",st.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Wr,{options:Gr.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:v.filter.types,counts:st.types,onToggle:s=>Me("types",ar(v.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:s=>o(s.target.value)}),i(Wr,{options:Aa.map(s=>({key:s.key,label:s.label,title:s.key})),selected:v.filter.languages,counts:st.languages,onToggle:s=>Me("languages",ar(v.filter.languages,s))}),!a&&!r?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",Vt.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Se,{value:v.filter.minPages,min:0,max:9999,onChange:s=>Me("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(Se,{value:v.filter.maxPages,min:0,max:9999,onChange:s=>Me("maxPages",s)})]}),i("div",{class:"hint",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(q,{checked:v.filter.autoNext,onChange:s=>Me("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:sr==="page"?"tagzone drop":"tagzone",onDragOver:s=>{!te&&!dr(s)||(s.preventDefault(),we("page"))},onDragLeave:()=>we(s=>s==="page"?null:s),onDrop:s=>{s.preventDefault(),gr("page",ur(s))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:dt.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),dt.length===0?i("div",{class:"hint",children:He.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${He.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(ee,{children:[(Jt?ut:ut.slice(0,4)).map(s=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:Sa[s.kind]??s.kind}),i("div",{class:"chips",children:(Jt?s.tags:s.tags.slice(0,40)).map(h=>i("button",{class:"chip page",title:`${h.slug}${h.kind?` \xB7 ${h.kind}`:""}${h.count>1?` \xB7 \u51FA\u73B0 ${h.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{te={from:"page",slug:h.slug}},onDragEnd:()=>{te=null,we(null)},onClick:()=>ft("favorite",h.slug,!0),children:[h.label,h.count>1?i("em",{children:h.count}):null]},`${h.kind}:${h.slug}`))})]},s.kind)),Ta.length>40||ut.length>4?i("button",{class:"more",onClick:()=>wa(s=>!s),children:Jt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${dt.length} \u4E2A`}):null]})]}),mn.map(s=>{let h=v.highlight[s.key];return i("div",{class:sr===s.key?`tagzone drop ${s.cls}`:"tagzone",onDragOver:b=>{!te&&!dr(b)||(b.preventDefault(),we(s.key))},onDragLeave:()=>we(b=>b===s.key?null:b),onDrop:b=>{b.preventDefault(),gr(s.key,ur(b))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[s.title,i("em",{children:h.length})]}),i("span",{class:"row-actions",children:[i("button",{class:Ue===s.key?"mini on":"mini",onClick:()=>pr(s.key),title:Ue===s.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>ct(s.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:h.length===0,onClick:()=>Pa(s.key),children:"\u6E05\u7A7A"})]})]}),h.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:h.map(b=>i("button",{class:`chip on ${s.cls}`,title:`${b} \xB7 \u70B9\u51FB\u79FB\u9664`,draggable:!0,onDragStart:()=>{te={from:s.key,slug:b}},onDragEnd:()=>{te=null,we(null)},onClick:()=>fr(s.key,b),children:[ka(b),i("em",{children:"\xD7"})]},b))}),i("div",{class:"hint",children:[s.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},s.key)}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u559C\u597D\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(q,{checked:v.enhance.expandTags,onChange:s=>xe("expandTags",s)})]}),i("div",{class:"hint",children:"\u5217\u8868\u5361\u7247\u9ED8\u8BA4\u53EA\u663E\u793A 10 \u4E2A\u6807\u7B7E\uFF0C\u5F00\u542F\u540E\u79FB\u9664\u672B\u5C3E\u7701\u7565\u53F7\u5E76\u5168\u90E8\u5C55\u5F00\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(q,{checked:v.enhance.showPages,onChange:s=>xe("showPages",s)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),i(q,{checked:v.enhance.previewNewTab,onChange:s=>xe("previewNewTab",s)})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(q,{checked:v.enhance.pageJump,onChange:s=>xe("pageJump",s)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(q,{checked:v.enhance.seamless,onChange:s=>xe("seamless",s)})]}),i("div",{class:"hint",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Se,{value:v.enhance.seamlessPages,min:1,max:50,onChange:s=>xe("seamlessPages",s)})]}),i("div",{class:"hint",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(q,{checked:v.enhance.readerOverlay,onChange:s=>xe("readerOverlay",s)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(q,{checked:v.adblock.enabled,onChange:s=>rr("enabled",s)})]}),i("div",{class:"hint",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(q,{checked:v.adblock.useSubscriptions,onChange:s=>rr("useSubscriptions",s)})]}),i("div",{class:"hint",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:U})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:le,onClick:ya,children:le?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),_e?i("div",{class:"hint",children:_e}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:v.reader.mode==="paged"?"on":"",onClick:()=>de("mode","paged"),children:"\u5206\u9875"}),i("button",{class:v.reader.mode==="scroll"?"on":"",onClick:()=>de("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:v.reader.fit==="page"?"on":"",onClick:()=>de("fit","page"),children:"\u6574\u9875"}),i("button",{class:v.reader.fit==="width"?"on":"",onClick:()=>de("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:v.reader.fit==="height"?"on":"",onClick:()=>de("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:v.reader.fit==="original"?"on":"",onClick:()=>de("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Se,{value:v.reader.preload,min:1,max:50,onChange:s=>de("preload",s),suffix:"\u9875"})]}),i("div",{class:"hint",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(q,{checked:v.reader.shortcuts,onChange:s=>de("shortcuts",s)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(q,{checked:v.translate.ui,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,ui:s}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(q,{checked:v.translate.tags,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,tags:s}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(q,{checked:v.translate.titles,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,titles:s}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:v.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:v.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:v.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:v.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:v.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:v.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(q,{checked:v.translate.offlineDict,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,offlineDict:s}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:w})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:g,onClick:ba,children:g?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),f?i("div",{class:"hint",children:f}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:lt?`${lt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:v.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:v.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(q,{checked:v.download.archive==="zip",onChange:s=>e.onPatch(h=>({...h,download:{...h.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Se,{value:v.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,concurrency:s}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Se,{value:v.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,volumeMB:s}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:N?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!lt||lt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),N&&(N.active||N.done+N.failed>0)?i(ee,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${nr}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[N.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${N.done} \xB7 \u5931\u8D25 ${N.failed} \xB7 \u5171 ${N.total}`,N.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[nr,"%"]})]}),N.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",N.effectiveConcurrency]}):null,N.lastError?i("div",{class:"hint err",children:N.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(q,{checked:v.download.resume,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,resume:s}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(E?.failedNames?.length??0)>0&&!N?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:ma,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",E?.failedNames?.length,"\uFF09"]})}):null,se?i("div",{class:"hint",children:se}):null,A.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:A.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",Ya[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Se,{value:v.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,historyLimit:s}}))})]}),A.length>0?i("button",{class:"btn",onClick:va,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:_a,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:xa}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void chrome.runtime.openOptionsPage(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),u?i("div",{class:"hint",children:u}):null]}):null,V?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&(ct(null),Yt(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",Ca,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{ct(null),Yt("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:ir,onInput:s=>Yt(s.target.value)}),He.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):hr.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:hr.map(s=>{let h=v.highlight[V].includes(s.slug);return i("button",{class:h?"chip on":"chip",title:s.slug,onClick:()=>{h?fr(V,s.slug):ft(V,s.slug,!0)},children:s.label},`${s.kind}:${s.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:Ue===V?"btn":"mini",onClick:()=>{pr(V),ct(null)},children:Ue===V?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var Yr=`:host {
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
`;var Va=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Za=["dj","manga","acg","cg","imageset","anime"],Ct=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Pt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Qa(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=Ct.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=Pt(r[2]);t.add(a),t.add(`${o}:${a}`),o==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function ei(e){let t=Za.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",o=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Qa(e),pages:o}}function Xr(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Lt(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(o=>o===r||o.endsWith(":"+r))))}function ti(e,t){return t.length===0?!1:ni(e.slugs,t)||t.some(n=>Lt(n,e.slugs))}function ni(e,t){return e.some(n=>Xr(n,t))}function ri(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>Xr(n,t.blacklist)))}function xn(e,t){let n=[...e.querySelectorAll(Va)],r=t.filter,o=t.highlight?.blocked??[];yn=t;let a={total:n.length,visible:0,types:{},languages:{}},l=0;return n.forEach(c=>{let u=ei(c);u.type&&(a.types[u.type]=(a.types[u.type]??0)+1),u.language&&(a.languages[u.language]=(a.languages[u.language]??0)+1);let d=!ti(u,o)&&(!r.enabled||ri(u,r)),g=d?"":"none";c.style.display!==g&&(c.style.display=g),d?a.visible++:l++}),{stats:a,hidden:l,allHidden:n.length>0&&a.visible===0}}var oi=250,yn=null,bn=0;function Vr(){let e=yn?.filter;!e||e.minPages<=0&&e.maxPages<=0||bn||(bn=window.setTimeout(()=>{bn=0;let t=yn;if(t){xn(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},oi))}var Zr=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",_n=null,Jr=!1,vn=!1;function ai(e){let t=Ct.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=Pt(t[2]);return{slug:r,kind:n,name:r}}function ii(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function si(e){let t=_n?.picking??"off";if(t==="off"||vn)return;let r=e.target?.closest?.(Zr);if(!r)return;let o=ai(r);if(o){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),vn=!0;try{let a=await De(),l=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",c=[...a.highlight[l]],u=c.indexOf(o.slug);u>=0?c.splice(u,1):c.push(o.slug);let d={...a,highlight:{...a.highlight,[l]:c}};await Ee(d),_n=d.highlight,wn(document,d.highlight),ii(r)}catch(a){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",a)}finally{vn=!1}}}function Qr(){Jr||(Jr=!0,document.addEventListener("click",e=>void si(e),!0))}function li(e){document.documentElement.dataset.hePicking=e;let t=e!=="off";document.querySelectorAll(Zr).forEach(n=>{n.classList.toggle("he-pick",t),n.classList.toggle("he-pick-fav",e==="favorite"),n.classList.toggle("he-pick-dis",e==="disliked"),n.classList.toggle("he-pick-blk",e==="blocked")})}var ci=["he-fav","he-dis","he-blk"];function wn(e,t){_n=t;let n=e.querySelectorAll('.gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a, #related-content a[href*="-all.html"], .artist-list a[href*="-all.html"], .series-list a[href*="-all.html"]');li(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(o=>o.classList.remove(...ci));return}n.forEach(o=>{let a=Ct.exec(o.getAttribute("href")??"");if(!a)return;let l=a[1].toLowerCase(),c=Pt(a[2]),u=[c,l==="tag"&&c.includes(":")?c.slice(c.indexOf(":")+1):c],d=r.some(f=>Lt(f,u)),g=t.disliked.some(f=>Lt(f,u)),m=t.favorite.some(f=>Lt(f,u));o.classList.toggle("he-blk",d),o.classList.toggle("he-dis",!d&&g),o.classList.toggle("he-fav",!d&&!g&&m),(d||g||m)&&(o.title=o.title||o.textContent?.trim()||"")})}function eo(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=Ct.exec(n.getAttribute("href")??"");if(!r)return;let o=r[1].toLowerCase(),a=Pt(r[2]);if(!a||!n.closest(".relatedtags, .artist-list, .series-list, #related-content"))return;let l=t.get(a);l?l.count+=1:t.set(a,{slug:a,kind:o,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var di=`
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
`;function kn(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=di,document.head.appendChild(e)}var ui=/-(\d+)\.html$/,fi=".relatedtags ul, .artist-list ul, .series-list ul";function gi(e,t){t&&e.querySelectorAll(fi).forEach(n=>{if(n.dataset.heFold==="1")return;let r=[...n.children],o=r.find(g=>(g.textContent??"").trim().replace(/\./g,"")===""&&(g.textContent??"").includes(".")),a=r.filter(g=>g.classList.contains("hidden-list-item"));if(!o&&a.length===0)return;n.dataset.heFold="1";let l=a.length;o&&(o.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let u=document.createElement("a");u.setAttribute("role","button"),u.tabIndex=0,u.textContent=l>0?`\u5C55\u5F00 +${l}`:"\u5C55\u5F00";let d=g=>{g?n.querySelectorAll("li.hidden-list-item").forEach(m=>{m.classList.remove("hidden-list-item"),m.dataset.heWasHidden="1"}):n.querySelectorAll("li[data-he-was-hidden]").forEach(m=>{m.classList.add("hidden-list-item"),delete m.dataset.heWasHidden}),u.textContent=g?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};u.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation();let m=n.dataset.heOpen!=="1";n.dataset.heOpen=m?"1":"0",d(m)}),c.appendChild(u),n.appendChild(c)})}function hi(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function pi(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let o=document.createElement("input");o.className="he-jump",o.type="number",o.min="1",o.placeholder="\u8DF3\u9875",o.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",o.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let l=Number(o.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),r.appendChild(o)}function mi(e){let t=e.querySelector('a[href$=".html"]'),n=t?ui.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function no(e,t){if(e.dataset.hePages=String(t),Vr(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var Sn=new Map,to=new Set,he=null,Xe=[],En=!1;async function ro(){if(En||Xe.length===0)return;En=!0;let e=Xe.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let r=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:o,card:a}of e){let l=r[String(o)];l&&l>0&&(Sn.set(o,l),no(a,l))}}catch{}finally{En=!1,Xe.length>0&&ro()}}function bi(e){let t=mi(e);if(!(!t||to.has(t))){if(Sn.has(t)){no(e,Sn.get(t));return}to.add(t),Xe.push({id:t,card:e}),ro()}}function oo(){he?.disconnect(),he=null,Xe=[]}function vi(e,t){if(!t){he?.disconnect(),he=null;return}he||(he=new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&(bi(r.target),he?.unobserve(r.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&he.observe(n)})}function ao(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function io(e,t){t.expandTags&&gi(e,!0),hi(e,t.previewNewTab),pi(e,t.pageJump),vi(e,t.showPages)}var yi=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function _i(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function so(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let o=r[1].toLowerCase();if(o==="series")return"parody";if(yi.has(o))return o}}function At(e,t,n){if(!e?.map)return;let r=_i(t);if(r){if(n){let o=e.map[`${n.toLowerCase()}:${r}`];if(o)return o}return e.map[r]}}var lo={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Ne=(e,t)=>`${t}|${e}`,Tn="translateCache",ne={},co=!1,uo=0;async function mo(){if(!co){try{ne=(await chrome.storage.local.get(Tn))[Tn]??{}}catch{ne={}}co=!0}}function xi(){window.clearTimeout(uo),uo=window.setTimeout(()=>{chrome.storage.local.set({[Tn]:ne}).catch(()=>{})},1500)}var pe={},fo=!1,go=0,ho=(e,t)=>`${t}|${e.toLowerCase()}`;async function wi(){if(!fo){try{pe=(await chrome.storage.local.get(Tt))[Tt]??{}}catch{pe={}}fo=!0}}function bo(){window.clearTimeout(go),go=window.setTimeout(()=>{chrome.storage.local.set({[Tt]:pe}).catch(()=>{})},1200)}function ki(e){if(!e?.map)return;let t=0;for(let n of Object.keys(pe)){let r=n.indexOf("|"),o=r<0?"":n.slice(0,r),a=r<0?n:n.slice(r+1);a&&o==="zh-Hans"&&At(e,a)&&(delete pe[n],t+=1)}t>0&&(bo(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var Ve=null,Ht=null,Ln=null;function vo(){return Ht||(Ht=(async()=>{try{Ve=(await chrome.storage.local.get(ge))[ge]??null}catch{Ve=null}})()),Ht}vo();function yo(e){return e.offlineDict&&e.target==="zh-Hans"?Ve:null}function _o(e,t,n){let r=yo(n);return r?At(r,e,t==="series"?"parody":t)??e:e}async function xo(e,t){let n=[...new Set(e)].filter(o=>!ne[Ne(o,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let o=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${o?o.ok?"ok":"fail:"+(o.error??""):"undef"}`,o?.ok&&o.map){let a=Object.entries(o.map).filter(([,l])=>l);for(let[l,c]of a)ne[Ne(l,t.target)]=c;xi(),a.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(o){r.dataset.heTrLog+=`|err:${o instanceof Error?o.message:String(o)}`}}function Ei(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let a=o.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let l=a.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(o.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:lo[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let o of n){let a=o.nodeValue??"",l=a.trim(),c=lo[l];if(!c)continue;let u=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";o.nodeValue=u+c+d}}var wo='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[ge])){Ve=e[ge].newValue??null,Ht=Promise.resolve(),ki(Ve);for(let n of document.querySelectorAll(wo))delete n.dataset.heTr,delete n.dataset.hePending;Ln?.tags&&ko(document,Ln)}});function Mt(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function ko(e,t){if(!t.tags)return;await mo(),await vo(),await wi(),Ln=t;let n=yo(t),r=[...e.querySelectorAll(wo)],o=[],a=0,l=0;for(let u of r){if(u.dataset.heTr||u.dataset.hePending)continue;let d=(u.textContent??"").trim();if(!d)continue;let g=d.replace(/[♂♀]/g,"").trim();if(!g||!/[a-zA-Z]/.test(g))continue;u.dataset.hePending="1";let m=At(n,g,so(u.getAttribute("href")??""));if(m){a+=1,u.textContent=m+Mt(d),u.title=d,u.dataset.heTr="dict",delete u.dataset.hePending;continue}let f=pe[ho(g,t.target)];if(f){l+=1,u.textContent=f+Mt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending;continue}let p=ne[Ne(g,t.target)];p?(u.textContent=p+Mt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending):o.push({el:u,text:g,mark:Mt(d)})}if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",document.documentElement.dataset.heAutoTags=`hit:${l}`,o.length===0)return;await xo(o.map(u=>u.text),t);let c=0;for(let{el:u,text:d,mark:g}of o){let m=ne[Ne(d,t.target)];if(m){u.textContent=m+g,u.title=d,u.dataset.heTr="auto";let f=ho(d,t.target);pe[f]!==m&&(pe[f]=m,c+=1)}delete u.dataset.hePending}c>0&&(bo(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var Si=15;function Ti(e){return!!e.querySelector(":scope > .he-tr-title")}function Li(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function po(e,t){Ti(e)||!e.isConnected||e.appendChild(Li(t))}async function Ci(e,t){if(!t.titles)return;await mo();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let l=r.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let o=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,Si);for(let l of o){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let u=(c.textContent??"").trim();u.length<2||(l.dataset.hePending="1",n.push({host:l,text:u}))}if(n.length===0)return;let a=[];for(let l of n){let c=ne[Ne(l.text,t.target)];c?(po(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):a.push(l)}if(a.length!==0){await xo(a.map(l=>l.text),t);for(let l of a){let c=ne[Ne(l.text,t.target)];c&&l.host.isConnected&&(po(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function Eo(e,t){Ei(t.ui),await Promise.all([ko(e,t),Ci(e,t)])}var Cn=".nozomi",Pi="galleryblock",Ai=".html";var Dt=!1,An=!1,$t=!1,Co=0,j=0,Mn=0,So="",To=0,X=10,Pn=-1,Ze=!1,Re=null,Hn=new Set,Lo=new Map;function Po(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let o=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(o&&/gold-usergeneratedcontent\.net$/.test(o[1]))return o[1]}return"ltn.hitomi.la"}function $n(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let o=t.replace(/\.html$/i,"").split("-");if(o.length<2)return null;for(;o.length>2;)o[1]=`${o[0]}-${o[1]}`,o.shift();let a=o[0],l="",c="",u="";if(a.includes("/")){let g=a.split("/");if(["popular","date"].includes(g[1]??"")?(c=g[1],u=g[2]??"",g.splice(1,2)):["popular","date"].includes(g[0]??"")&&(c=g[0],u=g[1]??""),g.length!==2||(l=g[0],!l||/[^A-Za-z0-9_]/.test(l)))return null;a=g[1]}let d=o[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:a,language:d,area:l,orderby:c,orderbykey:u,page:n}}function Mi(e,t){let n=Po(),r=[e.tag,e.language].join("-");return e.orderby&&e.orderbykey?`//${n}/${e.area}/${e.orderby}/${e.orderbykey}/${r}${Cn}`:e.area?`//${n}/${e.area}/${r}${Cn}`:`//${n}/${r}${Cn}`}function Hi(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let o=t.getInt32(r,!1);o>0&&n.push(String(o))}return n}async function $i(e,t){let n=(t-1)*25*4,r=n+25*4-1,o=await fetch(Mi(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(o.status!==200&&o.status!==206)throw new Error(`nozomi HTTP ${o.status}`);let a=await o.arrayBuffer(),l=Hi(a);return o.status===200&&l.length>25?l.slice((t-1)*25,t*25):l}async function Di(e,t){let n=Lo.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${Pi}/${t}${Ai}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let o=await r.text();return Lo.set(t,o),o}function Ni(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&Hn.add(t[1])}}function Ao(){return document.querySelector(".gallery-content")}function Nt(){let e=0;for(let t of document.querySelectorAll(".page-container:not(.page-top) ul > li")){let n=Number((t.textContent??"").trim());Number.isFinite(n)&&n>e&&(e=n);let r=t.querySelector('a[href*="page="]'),o=r&&/\?page=(\d+)/.exec(r.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return e}function Ri(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function Mo(){return document.querySelector(".page-container:not(.page-top) ul")}var Rt="";function Dn(e,t){let n=Mo();if(!n)return;Re===null&&n.innerHTML.trim()!==""&&(Re=n.innerHTML);let r=l=>`<li><a href="${Ri(l)}">${l}</a></li>`,o=[];e>1&&o.push(r(1)),e>4&&o.push("<li>...</li>"),e>3&&o.push(r(e-2)),e>2&&o.push(r(e-1)),o.push(`<li>${e}</li>`),t>0?(e+1<=t&&o.push(r(e+1)),e+2<=t&&o.push(r(e+2)),e+3<=t&&(e+4<=t&&o.push("<li>...</li>"),o.push(r(t)))):(o.push(r(e+1)),o.push(r(e+2)));let a=o.join("");a!==Rt&&(n.innerHTML=a,Rt=a),document.documentElement.dataset.heSeamlessPager=String(e)}function Ii(){let e=Mo();e&&Re!==null&&(e.innerHTML=Re),Re=null,Rt="",delete document.documentElement.dataset.heSeamlessPager}function Nn(){document.querySelector(".he-more")?.remove()}function Te(e){let t=Ao();if(!t)return;let n=Nt(),r=e+j,o=n>0&&r>=n,a=j>=X;if(!o&&!a){Nn();return}let l=document.querySelector(".he-more");l||(l=document.createElement("div"),l.className="he-more",t.insertAdjacentElement("afterend",l));let c=t.children.length,u=o?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,d=Ze?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":o?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,g=`${d}|${u}`;l.dataset.heSig!==g&&(l.dataset.heSig=g,l.innerHTML=`<button type="button" class="he-more-btn"${o?" disabled":""}>${d}</button><span class="he-more-meta">${u}</span>`)}function zi(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),X=j+1,document.documentElement.dataset.heSeamlessCap=String(X+1),Ze=!1,Rn(!0))}function qi(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++)}),t}async function Rn(e=!1){if(!Dt||$t)return;let t=Ao();if(!t)return;let n=$n(location.href);if(!n)return;let r=Nt();if(r>0&&n.page+j>=r){document.documentElement.dataset.heSeamless="end",Te(n.page);return}if(!e&&j>=X){document.documentElement.dataset.heSeamless="cap",Te(n.page);return}$t=!0,Co=Date.now();try{let a=n.page+j+1,l=await $i(n,a);if(l.length===0){document.documentElement.dataset.heSeamless="end",Mn=a;return}let c=Po(),u=l.filter(p=>!Hn.has(p));if(u.length===0){j++,document.documentElement.dataset.heSeamless=j>=X?"cap":"dup",Te(n.page);return}let d=await Promise.all(u.map(p=>Di(c,p).catch(()=>""))),g=document.createElement("div");g.innerHTML=d.join("");let m=[...g.children];for(let p of m){t.appendChild(p);let w=p.querySelector("a[href]"),D=w&&/-(\d+)\.html$/.exec(w.getAttribute("href")??"");D&&Hn.add(D[1])}let f=m.reduce((p,w)=>p+qi(w),0);j++,Mn=a,Ze=!1,document.documentElement.dataset.heSeamless=j>=X?"cap":`page:${a}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+m.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+f),Dn(a,r),Te(n.page)}catch(a){Ze=!0,document.documentElement.dataset.heSeamless="error",Te(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",a)}finally{$t=!1}}function Ho(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Oi(){!Dt||$t||Date.now()-Co<700||Ho()&&(window.clearTimeout(To),To=window.setTimeout(()=>void Rn(),120))}function Fi(){An||(An=!0,window.addEventListener("scroll",Oi,{passive:!0}),document.addEventListener("click",zi,!0))}function In(e,t=10){if(Dt=e,!e){document.documentElement.dataset.heSeamless="off",Nn(),Ii();return}An||Fi(),Ni();let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=o=>Math.max(0,o-1);if(n!==Pn&&(Pn=n,X=r(n)),document.documentElement.dataset.heSeamlessCap=String(X+1),So!==location.href){So=location.href;let o=$n(location.href);j=0,Ze=!1,X=r(n),Pn=n,Mn=o?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(X+1),Re=null,Rt="",Nn(),o&&(Dn(o.page,Nt()),Te(o.page)),window.setTimeout(()=>{Dt&&Ho()&&Rn()},600)}else{let o=document.documentElement.dataset.heSeamless;(!o||o==="off")&&(document.documentElement.dataset.heSeamless="on");let a=$n(location.href);a&&(Dn(a.page+j,Nt()),Te(a.page))}}var Qe=new Map,zn=[],$o="";function Gi(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function Bi(e){for(let t of e){if(Qe.has(t))continue;let n=new Image;n.decoding="async",n.src=t,Qe.set(t,n),zn.push(t)}for(;zn.length>12;){let t=zn.shift();t&&Qe.delete(t)}try{document.documentElement.dataset.heWarm=String(Qe.size)}catch{}}function Do(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=Gi(e);if(r===$o)return;$o=r;let o=Math.max(1,Math.min(12,Math.floor(t)||6)),a=[];for(let c=0;c<o&&c<n.length;c++){let u=n[c]?.url;u&&a.push(u)}if(a.length===0)return;let l=()=>Bi(a);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(l,{timeout:2e3}):window.setTimeout(l,200)}function No(e){return Qe.has(e)}var y="he-reader",Ro="hitomi-enhancer-reader-css",Io=.5,zo=4,It=.1,Ui=380,ji=40,S=null,be=null,k=null,z=null,oe=null,ze=null,O=[],tt="",C=0,W=1,L={...F.reader},qe=null,Ce=null,Oe=null,Pe=null,zt=0,qn=0,Le=!1,Fe=0,Fo=0,Ie=new Map,Wi=`
.${y}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${y}.on{display:flex}
.he-reading{overflow:hidden !important}
.${y} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${y} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${y} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${y} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${y} .he-reader-btn,.${y} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${y} .he-reader-btn:hover,.${y} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${y} .he-reader-x{font-size:22px;line-height:1}

/* \u821E\u53F0\uFF1A\u5206\u9875\u6A21\u5F0F\u4E0B\u662F\u552F\u4E00\u53EF\u89C1\u533A\u57DF\uFF0C\u56FE\u7247\u8D85\u5C3A\u5BF8\u65F6\u5185\u90E8\u6EDA\u52A8 + \u62D6\u62FD\u5E73\u79FB */
.${y} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y}
.${y} .he-reader-img{display:block;margin:auto;max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.${y}[data-fit="width"] .he-reader-img{max-width:none;max-height:none;width:calc(100% * var(--he-zoom));height:auto}
.${y}[data-fit="height"] .he-reader-img{max-width:none;max-height:none;width:auto;height:calc(100% * var(--he-zoom))}
.${y}[data-fit="original"] .he-reader-img{max-width:none;max-height:none;width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto}
/* \u6574\u9875\u9002\u914D\uFF1A\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u7F29\u653E\u901A\u8FC7 max-width/max-height \u7684\u500D\u6570\u8868\u8FBE\uFF0C\u56FE\u7247\u6C38\u8FDC\u5B8C\u6574\u53EF\u89C1 */
.${y}[data-fit="page"] .he-reader-img{max-width:calc(100% * var(--he-zoom));max-height:calc(100% * var(--he-zoom));width:auto;height:auto}

/* \u52A0\u8F7D\u4E2D / \u5931\u8D25\u5360\u4F4D\uFF1A\u4EFB\u4F55\u60C5\u51B5\u4E0B\u90FD\u4E0D\u4F1A\u767D\u5C4F */
.${y} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${y} .he-reader-state.on{display:flex}
.${y} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${y} .he-reader-tip{font-size:12px;opacity:.8}
.${y} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* \u6EDA\u52A8\u6A21\u5F0F\u7684\u957F\u56FE\u6D41 */
.${y} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${y}[data-mode="scroll"] .he-reader-stream{display:block}
.${y}[data-mode="scroll"] .he-reader-stage{display:none}
.${y}[data-mode="scroll"] .he-reader-nav{display:none}
.${y} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
.${y} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${y} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${y} .he-reader-simg{display:block;max-width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.${y}[data-mode="scroll"][data-fit="width"] .he-reader-simg{width:calc(100% * var(--he-zoom));max-width:none}
.${y}[data-mode="scroll"][data-fit="height"] .he-reader-simg{height:calc(100vh * var(--he-zoom));width:auto;max-width:none}
.${y}[data-mode="scroll"][data-fit="original"] .he-reader-simg{width:auto;max-width:none}
/* \u6574\u9875\u9002\u914D\uFF08\u6EDA\u52A8\u6A21\u5F0F\uFF09\uFF1A\u6BCF\u9875\u5360\u6EE1\u4E00\u5C4F\uFF08--he-page-h \u7531 JS \u6309\u6D41\u5BB9\u5668\u5B9E\u6D4B\u9AD8\u5EA6\u5199\u5165\uFF09\uFF0C
   \u56FE\u7247\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u4E00\u5C4F\u6B63\u597D\u770B\u5B8C\u6574\u4E00\u9875\uFF1B\u653E\u5927\u540E\u5355\u9875\u9AD8\u5EA6\u8DDF\u7740\u957F\uFF0C\u4E0D\u4F1A\u88C1\u5207\u3002 */
.${y}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh);content-visibility:auto;contain-intrinsic-size:auto var(--he-page-h,100vh)}
.${y}[data-mode="scroll"][data-fit="page"] .he-reader-simg{width:auto;height:auto;max-width:calc(100% * var(--he-zoom));max-height:calc(var(--he-page-h,100vh) * var(--he-zoom));object-fit:contain}

/* \u7FFB\u9875\u6309\u94AE */
.${y} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${y}:hover .he-reader-nav{opacity:1}
.${y} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${y} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${y} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${y} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* \u8FB9\u754C\u63D0\u793A */
.${y} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${y} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

/* \u88AB\u63A5\u7BA1\u7684\u7AD9\u70B9\u5165\u53E3\uFF08\u5C01\u9762 <a> \u539F\u672C\u6CA1\u6709 href\uFF0C\u9ED8\u8BA4\u4E0D\u53EF\u70B9\uFF0C\u8FD9\u91CC\u8865\u4E0A\u6307\u9488\u6837\u5F0F\uFF09 */
a[data-he-reader-hooked="1"]{cursor:pointer}

@media (max-width:768px){
  .${y} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${y} .he-reader-badge{display:none}
}
`;function Ki(){if(document.getElementById(Ro))return;let e=document.createElement("style");e.id=Ro,e.textContent=Wi,(document.head||document.documentElement).appendChild(e)}function Yi(){if(Ki(),S)return S;let e=document.createElement("div");return e.className=y,e.dataset.mode=L.mode,e.dataset.fit=L.fit,e.style.setProperty("--he-zoom",String(W)),e.innerHTML=`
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
  `,document.body.appendChild(e),S=e,be=e.querySelector(".he-reader-stage"),k=e.querySelector(".he-reader-stream"),z=e.querySelector(".he-reader-img"),oe=e.querySelector(".he-reader-state"),ze=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Un()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),me(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),me(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),Ot(W+It)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),Ot(W-It)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),jo()}),z&&Ji(z),be&&Xi(be),k&&Vi(k),e}function Ji(e){e.addEventListener("load",()=>{!S||e.dataset.want!==String(C)||(e.style.visibility="",et("none"),Go())}),e.addEventListener("error",()=>{!S||e.dataset.want!==String(C)||(e.style.visibility="hidden",et("error"))})}function Xi(e){let t=0,n=0,r=0,o=!1,a=!1,l=0,c=0,u=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{Le=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,o=!1,t=d.clientX,n=d.clientY,r=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!u())return;let g=d.clientX-t,m=d.clientY-n;!o&&Math.abs(g)+Math.abs(m)>6&&(o=!0),o&&(e.scrollLeft=l-g,e.scrollTop=c-m)}),e.addEventListener("pointercancel",()=>{a=!1,o=!1}),e.addEventListener("pointerup",d=>{let g=a;if(a=!1,!g)return;let m=d.clientX-t,f=d.clientY-n,p=Date.now()-r<600;if(d.pointerType==="mouse"){o&&(Le=!0);return}if(L.mode==="paged"){if(Math.abs(m)>Math.abs(f)*1.2&&Math.abs(m)>40&&p){Le=!0,me(m<0?1:-1);return}if(!o&&p){Le=!0;let w=e.getBoundingClientRect();me(d.clientX-w.left<w.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(Le){Le=!1;return}if(d.target?.closest?.("button"))return;if(oe?.classList.contains("err")){os();return}if(L.mode!=="paged")return;let g=e.getBoundingClientRect();me(d.clientX-g.left<g.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(L.mode!=="paged")return;let g=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!g)return;if(e.scrollHeight>e.clientHeight+1){let p=e.scrollTop<=0,w=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(g>0&&!w||g<0&&!p)return}d.preventDefault();let f=Date.now();f-qn<Ui||(qn=f,me(g>0?1:-1))},{passive:!1})}function Vi(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Bn(n)}),e.addEventListener("scroll",()=>{Fe||(Fe=window.requestAnimationFrame(()=>{Fe=0,ns()}))})}function qo(){if(!k)return;Pe?.disconnect();let e=Math.round(600*G(L.preload,1,50));Pe=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Bn(n.target)},{root:k,rootMargin:`${e}px 0px`,threshold:0});for(let t of k.querySelectorAll(".he-reader-page"))Pe.observe(t)}function Bn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=O[n];if(!r)return;e.dataset.state="loading";let o=e.querySelector(".he-reader-ph");o&&!No(r)&&(o.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${tt} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",Qi(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),L.fit==="original"){let l=a.naturalWidth||0;l>0&&(a.dataset.natw=String(l),a.style.width=`${Math.round(l*W)}px`)}}),a.addEventListener("error",()=>{e.dataset.state="error",e.classList.add("err"),a.remove();let l=e.querySelector(".he-reader-ph");l||(l=document.createElement("span"),l.className="he-reader-ph",e.appendChild(l)),l.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5`}),a.src=r,e.insertBefore(a,e.firstChild)}var Zi=120,re=[];function Qi(e){let t=re.indexOf(e);if(t>=0&&re.splice(t,1),re.push(e),re.length<=Zi)return;let n=Math.max(4,L.preload*3),r=-1,o=-1;for(let l=0;l<re.length;l++){let c=Math.abs(re[l]-C);c<=n||c>o&&(o=c,r=l)}if(r<0)return;let a=re.splice(r,1)[0];es(a)}function es(e){let t=k?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function On(e){if(!k)return;let t=Math.max(1,Math.round(G(L.preload,1,50)));for(let n=-t;n<=t;n++){let r=k.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&Bn(r)}}function ts(){if(!k)return;let e=C;if(Pe?.disconnect(),Pe=null,O.length>0&&k.children.length===O.length){qo();let n=k.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(k.scrollTop=Math.max(0,n.offsetTop-8)),On(e);return}k.innerHTML="",re.length=0;let t=document.createDocumentFragment();for(let n=0;n<O.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n);let o=document.createElement("span");o.className="he-reader-ph",o.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(o),t.appendChild(r)}k.appendChild(t),qo(),window.requestAnimationFrame(()=>{if(!k)return;let n=k.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(k.scrollTop=Math.max(0,n.offsetTop-8)),On(e)})}function ns(){if(!k||L.mode!=="scroll"||Date.now()<Fo)return;let e=k.children,t=e.length;if(t===0)return;let n=k.scrollTop+k.clientHeight/2,r=0,o=t-1,a=0;for(;r<=o;){let l=r+o>>1;e[l].offsetTop<=n?(a=l,r=l+1):o=l-1}a!==C&&(C=a,nt())}function rs(){if(!k)return;let e=k.querySelector(`.he-reader-page[data-index="${C}"]`);if(!e)return;Fo=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(k.scrollTop-t)>4&&(k.scrollTop=t)}function et(e){oe&&(oe.classList.toggle("on",e!=="none"),oe.classList.toggle("err",e==="error"),e==="loading"?oe.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?oe.innerHTML=`<div>\u7B2C ${C+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:oe.innerHTML="")}function Go(){if(!S||!z||L.fit!=="original")return;let e=z.naturalWidth||0;e>0&&S.style.setProperty("--he-nat-w",`${e}px`)}function Bo(){if(!S)return;let e=k?.clientHeight||be?.clientHeight||window.innerHeight;e>0&&S.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function Uo(){if(!S||!z||C<0||C>=O.length)return;let e=O[C];z.dataset.want=String(C),z.alt=`${tt} ${C+1}`,S.style.setProperty("--he-nat-w","100%"),z.getAttribute("src")===e&&z.complete&&z.naturalWidth>0?(et("none"),Go()):(et("loading"),z.src=e),be&&(be.scrollTop=0,be.scrollLeft=0),nt(),as(C)}function os(){z&&(z.removeAttribute("src"),z.dataset.want="",et("loading"),z.dataset.want=String(C),z.src=O[C])}function as(e){if(!S)return;let t=G(L.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=O.length)continue;let o=O[r];if(!o||Ie.has(o))continue;let a=new Image;a.decoding="async",a.src=o,Ie.set(o,a)}for(;Ie.size>ji;){let n=Ie.keys().next();if(n.done)break;Ie.delete(n.value)}}function nt(){if(!S)return;let e=S.querySelector(".he-reader-count");e&&(e.textContent=`${C+1} / ${O.length}`);let t=S.querySelector(".he-reader-title");t&&(t.textContent=tt);let n=S.querySelector(".he-reader-badge");if(n){let a=L.fit==="page"?"\u6574\u9875":L.fit==="width"?"\u5BBD\u5EA6":L.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${L.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(W*100)}%`}let r=S.querySelector(".he-reader-nav.prev"),o=S.querySelector(".he-reader-nav.next");r&&(r.disabled=C<=0),o&&(o.disabled=C>=O.length-1)}function qt(e){ze&&(ze.textContent=e,ze.classList.add("on"),window.clearTimeout(zt),zt=window.setTimeout(()=>ze?.classList.remove("on"),1200))}function Fn(e,t=!1){if(O.length===0)return!1;let n=G(e,0,O.length-1);return n===C?(t||qt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(C=n,L.mode==="scroll"?(rs(),nt(),On(C)):Uo(),!0)}function me(e){Fn(C+e)}function Ot(e){let t=G(Math.round(e*10)/10,Io,zo);if(t===W){e>zo?qt("\u6700\u5927 4 \u500D"):e<Io&&qt("\u6700\u5C0F 0.5 \u500D");return}if(W=t,S?.style.setProperty("--he-zoom",String(W)),L.mode==="scroll"&&L.fit==="original"&&k)for(let n of k.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*W)}px`)}nt()}async function jo(){let e=S;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{qt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function Wo(){S&&(S.dataset.mode=L.mode,S.dataset.fit=L.fit,S.style.setProperty("--he-zoom",String(W)),L.mode==="scroll"?ts():Uo(),Bo(),nt())}async function Gn(){try{let e=await De();L={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:G(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}S&&Wo()}function Un(){if(qe&&(window.removeEventListener("keydown",qe,!0),qe=null),Ce){try{chrome.storage.onChanged.removeListener(Ce)}catch{}Ce=null}Pe?.disconnect(),Pe=null,window.clearTimeout(zt),zt=0,Fe&&(window.cancelAnimationFrame(Fe),Fe=0),Oe&&(window.removeEventListener("resize",Oe),Oe=null),Ie.clear(),re.length=0,S?.remove(),S=null,be=null,k=null,z=null,oe=null,ze=null,O=[],C=0,tt="",Le=!1,qn=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function is(e,t=0){let n=e.files.map(o=>o.url).filter(Boolean);if(n.length===0)return;if(O=n,tt=e.title,C=G(t,0,n.length-1),Yi().classList.add("on"),document.documentElement.classList.add("he-reading"),Wo(),Gn(),qe||(qe=o=>{if(!S)return;let a=o.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),Un();return}if(L.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),L.mode==="scroll"?k?.scrollBy({top:window.innerHeight*.9}):me(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),L.mode==="scroll"?k?.scrollBy({top:-window.innerHeight*.9}):me(-1);break;case"Home":o.preventDefault(),Fn(0);break;case"End":o.preventDefault(),Fn(O.length-1);break;case"+":case"=":o.preventDefault(),Ot(W+It);break;case"-":case"_":o.preventDefault(),Ot(W-It);break;case"f":case"F":o.preventDefault(),jo();break;default:break}}},window.addEventListener("keydown",qe,!0)),!Ce){Ce=(o,a)=>{a!=="local"||!o.settings||!S||Gn()};try{chrome.storage.onChanged.addListener(Ce)}catch{Ce=null}}Oe||(Oe=()=>Bo(),window.addEventListener("resize",Oe))}var Ko=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function ss(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var Oo=!1;function ls(e){if(!Yo)return;let n=e.target?.closest?.(Ko);if(!n)return;let r=window.__heGallery;!r||r.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),is(r,ss(n)))}var Yo=!1;function cs(){let e=window.__heGallery;return!!e&&e.files.length>0}function Ft(e){Yo=e,Oo||(document.addEventListener("click",ls,!0),Oo=!0,Gn()),!e&&S&&Un();let t=e&&cs();for(let n of document.querySelectorAll(Ko))t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked}var ds=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,us=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,jn=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,fs=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function Jo(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!ds.test(t.hostname)}catch{return!1}}function Gt(e){return e.id&&fs.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function gs(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?us.test(r)?!0:Jo(r):!1}if(t==="IFRAME"){let r=e;if(Gt(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let o=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(o&&Jo(o))return!0;let a=r.getBoundingClientRect();return!o&&(a.width<=1||a.height<=1)||!o&&a.width===0&&a.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(jn.test(n)||jn.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function hs(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||Gt(t))return;let r=t.parentElement;t.remove(),t=r}}function Xo(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{Gt(r)||gs(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(Gt(r))return;let o=typeof r.className=="string"?r.className:"";o&&jn.test(o)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let o=r.parentElement;r.remove(),n+=1,o&&hs(o)}return{removed:n}}function Wn(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var Ut="hitomi-enhancer-sidebar",Wt="hitomi-enh-btn",Vo="hitomi-enhancer-page-css",ta=1460,Kt=360,ot=960,x=structuredClone(F),H=null,_=null,Jn={total:0,visible:0,types:{},languages:{}},na=!1,Y=null,ve=null,ae=!1,ra={top:0,left:0},ps=null,oa=[],aa=[],Ae=()=>window.innerWidth>=ta,ms=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==fe||t?.type!=="hitomi-enhancer:gallery"||(H=t,window.__heGallery=H,aa.splice(0).forEach(n=>n(H)),ao(document,H),Ft(x.enhance.readerOverlay),x.enabled&&Do(H,Math.min(12,x.reader.preload+3)))});function Xn(e=1500){return H&&H.fileCount>0?Promise.resolve(H):(window.postMessage({channel:fe,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(H),e);aa.push(r=>{window.clearTimeout(n),t(r)})}))}function ia(){if(document.getElementById(Vo))return;let e=document.createElement("style");e.id=Vo,e.textContent=`
#${Ut}{position:fixed;z-index:1000;display:none;background:#fff}
#${Ut}.he-embedded{display:block;top:0;right:0;width:${Kt}px;height:100vh}
#${Ut}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Kt}px}
@media (max-width:${ta-1}px){body.he-sidebar-on{padding-right:0}}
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
`,document.head.appendChild(e)}function bs(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function Vn(){if(Y?.isConnected&&ve)return;Y=document.createElement("aside"),Y.id=Ut,document.body.appendChild(Y);let e=Y.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(Yr),e.adoptedStyleSheets=[t],bs(e),ve=document.createElement("div"),ve.style.height="100%",e.appendChild(ve)}function ye(){if(!Y)return;let e=Ae(),t=e?x.ui.sidebarOpen:ae;Y.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!ms())}function jt(){let e=document.documentElement,t=window.innerWidth<ot,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-fluid",window.innerWidth>=ot),n}function ie(){if(!ve)return;let e=Ae();if(!(e?x.ui.sidebarOpen:ae)){an(null,ve);return}an(i(Kr,{settings:x,stats:Jn,gallery:H,pageTags:oa,progress:_,mode:e?"embedded":"drawer",position:ra,onPatch:n=>{x=n(x),Ee(x),ye(),it(),ie()},onReplace:n=>{x=n,Ee(x),ye(),it(),ie()},onDownload:()=>void ga(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(x={...x,ui:{...x.ui,sidebarOpen:!1}},Ee(x)):ae=!1,ye(),ie()}}),ve)}function vs(e){if(Vn(),Ae())x={...x,ui:{...x.ui,sidebarOpen:!x.ui.sidebarOpen}},Ee(x);else{let t=e.getBoundingClientRect();ra={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Kt),window.innerWidth-Kt-8))},ae=!ae}ye(),ie(),!H&&Kn()&&Xn().then(()=>ie())}function sa(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Kn(){return/-\d+\.html$/.test(location.pathname)}function rt(){let e=window.innerWidth<ot,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let r=document.getElementById(Wt);if(r){if(e?r.previousElementSibling===n:r.parentElement===t)return;r.remove()}let o=document.createElement("li");o.id=Wt;let a=document.createElement("a");a.textContent=sa()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",l=>{l.preventDefault(),vs(a)}),o.appendChild(a),e?(o.style.cssText="display:block;margin:0 0 0 4px;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(o)):(t.appendChild(o),o.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function ys(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function _s(){return sa()?"\u4E0B\u8F7D":"Download"}function la(e,t){e.textContent!==t&&(e.textContent=t)}function Yn(e){let t=document.querySelector("#dl-button");t&&la(t.querySelector("h1")??t,e)}var Zo=0,at=!1,Ge="";function Zn(){return _?`${_.active?1:0}|${_.cancelled?1:0}|${_.total}|${_.done}|${_.failed}|${_.phase??""}`:""}function xs(e){window.clearTimeout(Zo),at=!0,Yn(e),Zo=window.setTimeout(()=>{at=!1,Ge=Zn(),Qn(),tr()},3e3)}function Qn(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=Zn();if(_?.active){Ge=t,Yn("\u53D6\u6D88\u4E0B\u8F7D");return}if(!at){if(_&&_.total>0&&t!==Ge){Ge=t,xs(_.cancelled?"\u5DF2\u53D6\u6D88":_.failed>0?`\u5931\u8D25 ${_.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Ge=t,Yn(_s())}}function ws(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let o=e.querySelector(":scope > .he-dlt");return o||(o=document.createElement("span"),o.className="he-dlt",e.appendChild(o)),{wrap:n,fill:r,text:o}}function ca(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let o=document.createElement("div");o.className="ui-progressbar-overlay",t.appendChild(o)}}else r&&r.remove()}function ks(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function er(){_?.active&&chrome.runtime.sendMessage({type:`${fe}:cancel-download`}).catch(()=>{})}function da(){return!!_?.active||at}function ua(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function Qo(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),er()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Es(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Ss(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{_?.active&&(t.target?.closest?.(".he-dl-cancel")||Es(t)&&(t.preventDefault(),er()))},!0))}function tr(){let e=document.querySelector("#progressbar");if(!e)return;Ss();let t=!!_?.active;if(ua(da()),!(!!_&&(t||at))){e.style.display!=="none"&&(e.style.display="none"),Qo(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=ws(e);if(!r||!_)return;let o=_.total?Math.round(_.done/_.total*100):0,a=ks(_),l=a||!_.active&&!_.cancelled?"100%":`${o}%`,c=`${_.done}/${_.total}`,u=_.active?_.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:_.cancelled?"\u5DF2\u53D6\u6D88":_.failed>0?`\u5931\u8D25 ${_.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==l&&(r.fill.style.width=l),ca(r.wrap,r.fill,a),Qo(e,t),la(r.text,u),_.lastError?e.title!==_.lastError&&(e.title=_.lastError):e.title&&e.removeAttribute("title")}function ea(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),_?.active){er();return}ga()},!0)),Qn(),ua(da()))}function fa(){if(!x.adblock.enabled){Wn(!1,0);return}try{let t=Xo(document);Wn(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function Ts(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&ca(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Ls(){document.getElementById(Wt)?.remove(),Y?.remove(),Y=null,ve=null;try{Ft(!1),In(!1),Ts()}catch{}document.documentElement.classList.remove("he-reading"),document.documentElement.dataset.heOff="1"}var Bt=!0;function it(){try{if(!x.enabled){Bt&&(Bt=!1,Ls());return}Bt||(Bt=!0,delete document.documentElement.dataset.heOff,Vn(),rt()),kn(),ia(),jt()&&rt(),fa();let e=xn(document,x);Jn=e.stats,na=e.allHidden,wn(document,x.highlight),io(document,x.enhance),oa=eo(document).map(t=>({...t,label:_o(t.slug,t.kind,x.translate)})),In(x.enhance.seamless,x.enhance.seamlessPages),Ft(x.enhance.readerOverlay),Eo(document,x.translate),(Ae()?x.ui.sidebarOpen:ae)&&ie(),Ps()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Cs(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Ps(){if(!x.filter.enabled||!x.filter.autoNext||!na||!Cs())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function ga(){if(H||(H=await Xn(2e3)),!H)return;let t=(x.download.format==="avif"&&H.filesAvif.some(n=>n.url)?H.filesAvif:H.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:H.title,files:t,concurrency:x.download.concurrency,archive:x.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(Kn()&&!H&&(H=await Xn(2e3)),n({gallery:H,stats:Jn,isDetail:Kn()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(_=e.downloadProgress.newValue??null,Qn(),tr()),e.settings&&(x=Je(e.settings.newValue),it(),ye()))});async function As(){x=await De(),_=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Ge=Zn(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(c=>{ps=c?.windowId??null}).catch(()=>{}),kn(),ia(),Qr(),ys(),Vn(),jt(),rt(),ea(),tr(),ye(),ie(),it();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{if(t=0,!x.enabled)return;rt(),ea(),fa();let c=document.querySelector(".gallery-content");if(!c)return;let u=c.children.length;u!==n&&(n=u,oo(),it())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,a=Ae(),l=window.innerWidth<ot;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{let c=Ae(),u=window.innerWidth<ot;c!==a&&(a=c,ae=!1),(u!==l||c!==l)&&(l=u,jt(),rt()),jt(),ye(),ie()},200)}),document.addEventListener("click",c=>{if(Ae()||!ae)return;let u=c.composedPath();if(Y&&u.includes(Y))return;let d=document.getElementById(Wt);d&&u.includes(d)||(ae=!1,ye(),ie())},!0)}As();})();
