"use strict";(()=>{var xt,T,To,za,fe,wo,Lo,Co,tn,pt,Ue,Po,rn,nn,on,qa,vt={},yt=[],Oa=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,wt=Array.isArray;function te(e,t){for(var n in t)e[n]=t[n];return e}function an(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Fa(e,t,n){var o,r,a,l={};for(a in t)a=="key"?o=t[a]:a=="ref"?r=t[a]:l[a]=t[a];if(arguments.length>2&&(l.children=arguments.length>3?xt.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)l[a]===void 0&&(l[a]=e.defaultProps[a]);return mt(e,l,o,r,null)}function mt(e,t,n,o,r){var a={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++To,__i:-1,__u:0};return r==null&&T.vnode!=null&&T.vnode(a),a}function ne(e){return e.children}function bt(e,t){this.props=e,this.context=t}function Ee(e,t){if(t==null)return e.__?Ee(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Ee(e):null}function Ga(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],r=[],a=te({},t);a.__v=t.__v+1,T.vnode&&T.vnode(a),sn(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??Ee(t),!!(32&t.__u),r),a.__v=t.__v,a.__.__k[a.__i]=a,Do(o,a,r),t.__e=t.__=null,a.__e!=n&&Ao(a)}}function Ao(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ao(e)}function ko(e){(!e.__d&&(e.__d=!0)&&fe.push(e)&&!_t.__r++||wo!=T.debounceRendering)&&((wo=T.debounceRendering)||Lo)(_t)}function _t(){try{for(var e,t=1;fe.length;)fe.length>t&&fe.sort(Co),e=fe.shift(),t=fe.length,Ga(e)}finally{fe.length=_t.__r=0}}function Mo(e,t,n,o,r,a,l,c,u,d,g){var v,f,p,w,D,A,P=o&&o.__k||yt,E=t.length;for(u=Ba(n,t,P,u,E),v=0;v<E;v++)(p=n.__k[v])!=null&&(f=p.__i!=-1&&P[p.__i]||vt,p.__i=v,A=sn(e,p,f,r,a,l,c,u,d,g),w=p.__e,p.ref&&f.ref!=p.ref&&(f.ref&&ln(f.ref,null,p),g.push(p.ref,p.__c||w,p)),D==null&&w!=null&&(D=w),4&p.__u?(u=Ho(p,u,e),f.__e&&(f.__e=null)):typeof p.type=="function"&&A!==void 0?u=A:w&&(u=w.nextSibling),p.__u&=-7);return n.__e=D,u}function Ba(e,t,n,o,r){var a,l,c,u,d,g=n.length,v=g,f=0;for(e.__k=new Array(r),a=0;a<r;a++)(l=t[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[a]=mt(null,l,null,null,null):wt(l)?l=e.__k[a]=mt(ne,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[a]=mt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[a]=l,u=a+f,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=ja(l,n,u,v))!=-1&&(v--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(r>g?f--:r<g&&f++),typeof l.type!="function"&&(l.__u|=4)):d!=u&&(d==u-1?f--:d==u+1?f++:(d>u?f--:f++,l.__u|=4))):e.__k[a]=null;if(v)for(a=0;a<g;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==o&&(o=Ee(c)),No(c,c));return o}function Ho(e,t,n){var o,r;if(typeof e.type=="function"){for(o=e.__k,r=0;o&&r<o.length;r++)o[r]&&(o[r].__=e,t=Ho(o[r],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Ee(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ja(e,t,n,o){var r,a,l,c=e.key,u=e.type,d=t[n],g=d!=null&&(2&d.__u)==0;if(d===null&&c==null||g&&c==d.key&&u==d.type)return n;if(o>(g?1:0)){for(r=n-1,a=n+1;r>=0||a<t.length;)if((d=t[l=r>=0?r--:a++])!=null&&!(2&d.__u)&&c==d.key&&u==d.type)return l}return-1}function Eo(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Oa.test(t)?n:n+"px"}function ht(e,t,n,o,r){var a,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Eo(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Eo(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Po,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?o?n[Ue]=o[Ue]:(n[Ue]=rn,e.addEventListener(t,a?on:nn,a)):e.removeEventListener(t,a?on:nn,a);else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function So(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[pt]==null)t[pt]=rn++;else if(t[pt]<n[Ue])return;return n(T.event?T.event(t):t)}}}function sn(e,t,n,o,r,a,l,c,u,d){var g,v,f,p,w,D,A,P,E,B,le,K,ce,Ge,xe,de,j=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),a=[c=t.__e=n.__e]),(g=T.__b)&&g(t);e:if(typeof j=="function"){v=l.length;try{if(E=t.props,B=j.prototype&&j.prototype.render,le=(g=j.contextType)&&o[g.__c],K=g?le?le.props.value:g.__:o,n.__c?P=(f=t.__c=n.__c).__=f.__E:(B?t.__c=f=new j(E,K):(t.__c=f=new bt(E,K),f.constructor=j,f.render=Wa),le&&le.sub(f),f.state||(f.state={}),f.__n=o,p=f.__d=!0,f.__h=[],f._sb=[]),B&&f.__s==null&&(f.__s=f.state),B&&j.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=te({},f.__s)),te(f.__s,j.getDerivedStateFromProps(E,f.__s))),w=f.props,D=f.state,f.__v=t,p)B&&j.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),B&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(B&&j.getDerivedStateFromProps==null&&E!==w&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(E,K),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(E,f.__s,K)===!1){t.__v!=n.__v&&(f.props=E,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(J){J&&(J.__=t)}),yt.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f),c=Ee(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(E,f.__s,K),B&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(w,D,A)})}if(f.context=K,f.props=E,f.__P=e,f.__e=!1,ce=T.__r,Ge=0,B)f.state=f.__s,f.__d=!1,ce&&ce(t),g=f.render(f.props,f.state,f.context),yt.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,ce&&ce(t),g=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++Ge<25);f.state=f.__s,f.getChildContext!=null&&(o=te(te({},o),f.getChildContext())),B&&!p&&f.getSnapshotBeforeUpdate!=null&&(A=f.getSnapshotBeforeUpdate(w,D)),xe=g!=null&&g.type===ne&&g.key==null?Ro(g.props.children):g,c=Mo(e,wt(xe)?xe:[xe],t,n,o,r,a,l,c,u,d),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),P&&(f.__E=f.__=null)}catch(J){if(l.length=v,t.__v=null,u||a!=null){if(J.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(de=a.length;de--;)an(a[de])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),J.then||$o(t),T.__e(J,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Ua(n.__e,t,n,o,r,a,l,u,d);return(g=T.diffed)&&g(t),128&t.__u?void 0:c}function $o(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some($o))}function Do(e,t,n){for(var o=0;o<n.length;o++)ln(n[o],n[++o],n[++o]);T.__c&&T.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(a){a.call(r)})}catch(a){T.__e(a,r.__v)}})}function Ro(e){return typeof e!="object"||e==null||e.__b>0?e:wt(e)?e.map(Ro):e.constructor!==void 0?null:te({},e)}function Ua(e,t,n,o,r,a,l,c,u){var d,g,v,f,p,w,D,A=n.props||vt,P=t.props,E=t.type;if(E=="svg"?r="http://www.w3.org/2000/svg":E=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),a!=null){for(d=0;d<a.length;d++)if((p=a[d])&&"setAttribute"in p==!!E&&(E?p.localName==E:p.nodeType==3)){e=p,a[d]=null;break}}if(e==null){if(E==null)return document.createTextNode(P);e=document.createElementNS(r,E,P.is&&P),c&&(T.__m&&T.__m(t,a),c=!1),a=null}if(E==null)A===P||c&&e.data==P||(e.data=P);else{if(a=E=="textarea"&&P.defaultValue!=null?null:a&&xt.call(e.childNodes),!c&&a!=null)for(A={},d=0;d<e.attributes.length;d++)A[(p=e.attributes[d]).name]=p.value;for(d in A)p=A[d],d=="dangerouslySetInnerHTML"?v=p:d=="children"||d in P||d=="value"&&"defaultValue"in P||d=="checked"&&"defaultChecked"in P||ht(e,d,null,p,r);for(d in P)p=P[d],d=="children"?f=p:d=="dangerouslySetInnerHTML"?g=p:d=="value"?w=p:d=="checked"?D=p:c&&typeof p!="function"||A[d]===p||ht(e,d,p,A[d],r);if(g)c||v&&(g.__html==v.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[];else if(v&&(e.innerHTML=""),Mo(t.type=="template"?e.content:e,wt(f)?f:[f],t,n,o,E=="foreignObject"?"http://www.w3.org/1999/xhtml":r,a,l,a?a[0]:n.__k&&Ee(n,0),c,u),a!=null)for(d=a.length;d--;)an(a[d]);c&&E!="textarea"||(d="value",E=="progress"&&w==null?e.removeAttribute("value"):w!=null&&(w!==e[d]||E=="progress"&&!w||E=="option"&&w!=A[d])&&ht(e,d,w,A[d],r),d="checked",D!=null&&D!=e[d]&&ht(e,d,D,A[d],r))}return e}function ln(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(r){T.__e(r,n)}}function No(e,t,n){var o,r;if(T.unmount&&T.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||ln(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(a){T.__e(a,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(r=0;r<o.length;r++)o[r]&&No(o[r],t,n||typeof e.type!="function");n||an(e.__e),e.__c=e.__=e.__e=void 0}function Wa(e,t,n){return this.constructor(e,n)}function cn(e,t,n){var o,r,a,l;t==document&&(t=document.documentElement),T.__&&T.__(e,t),r=(o=typeof n=="function")?null:n&&n.__k||t.__k,a=[],l=[],sn(t,e=(!o&&n||t).__k=Fa(ne,null,[e]),r||vt,vt,t.namespaceURI,!o&&n?[n]:r?null:t.firstChild?xt.call(t.childNodes):null,a,!o&&n?n:r?r.__e:t.firstChild,o,l),Do(a,e,l),e.props.children=null}xt=yt.slice,T={__e:function(e,t,n,o){for(var r,a,l;t=t.__;)if((r=t.__c)&&!r.__)try{if((a=r.constructor)&&a.getDerivedStateFromError!=null&&(r.setState(a.getDerivedStateFromError(e)),l=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,o||{}),l=r.__d),l)return r.__E=r}catch(c){e=c}throw e}},To=0,za=function(e){return e!=null&&e.constructor===void 0},bt.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=te({},this.state),typeof e=="function"&&(e=e(te({},n),this.props)),e&&te(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),ko(this))},bt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),ko(this))},bt.prototype.render=ne,fe=[],Lo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Co=function(e,t){return e.__v.__b-t.__v.__b},_t.__r=0,tn=Math.random().toString(8),pt="__d"+tn,Ue="__a"+tn,Po=/(PointerCapture)$|Capture$/i,rn=0,nn=So(!1),on=So(!0),qa=0;var We,M,dn,Io,Et=0,Uo=[],$=T,zo=$.__b,qo=$.__r,Oo=$.diffed,Fo=$.__c,Go=$.unmount,Bo=$.__;function fn(e,t){$.__h&&$.__h(M,e,Et||t),Et=0;var n=M.__H||(M.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function N(e){return Et=1,Ka(Ko,e)}function Ka(e,t,n){var o=fn(We++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):Ko(void 0,t),function(c){var u=o.__N?o.__N[0]:o.__[0],d=o.t(u,c);u!==d&&(o.__N=[d,o.__[1]],o.__c.setState({}))}],o.__c=M,!M.__f)){var r=function(c,u,d){if(!o.__c.__H)return!0;var g=!1,v=o.__c.props!==c;if(o.__c.__H.__.some(function(p){if(p.__N){g=!0;var w=p.__[0];p.__=p.__N,p.__N=void 0,w!==p.__[0]&&(v=!0)}}),a){var f=a.call(this,c,u,d);return g?f||v:f}return!g||v};M.__f=!0;var a=M.shouldComponentUpdate,l=M.componentWillUpdate;M.componentWillUpdate=function(c,u,d){if(this.__e){var g=a;a=void 0,r(c,u,d),a=g}l&&l.call(this,c,u,d)},M.shouldComponentUpdate=r}return o.__N||o.__}function Ke(e,t){var n=fn(We++,3);!$.__s&&Wo(n.__H,t)&&(n.__=e,n.u=t,M.__H.__h.push(n))}function Ye(e){return Et=5,Ya(function(){return{current:e}},[])}function Ya(e,t){var n=fn(We++,7);return Wo(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Ja(){for(var e;e=Uo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(kt),t.__h.some(un),t.__h=[]}catch(n){t.__h=[],$.__e(n,e.__v)}}}$.__b=function(e){M=null,zo&&zo(e)},$.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Bo&&Bo(e,t)},$.__r=function(e){qo&&qo(e),We=0;var t=(M=e.__c).__H;t&&(dn===M?(t.__h=[],M.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(kt),t.__h.some(un),t.__h=[],We=0)),dn=M},$.diffed=function(e){Oo&&Oo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Uo.push(t)!==1&&Io===$.requestAnimationFrame||((Io=$.requestAnimationFrame)||Xa)(Ja)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),dn=M=null},$.__c=function(e,t){t.some(function(n){try{n.__h.some(kt),n.__h=n.__h.filter(function(o){return!o.__||un(o)})}catch(o){t.some(function(r){r.__h&&(r.__h=[])}),t=[],$.__e(o,n.__v)}}),Fo&&Fo(e,t)},$.unmount=function(e){Go&&Go(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{kt(o)}catch(r){t=r}}),n.__H=void 0,t&&$.__e(t,n.__v))};var jo=typeof requestAnimationFrame=="function";function Xa(e){var t,n=function(){clearTimeout(o),jo&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);jo&&(t=requestAnimationFrame(n))}function kt(e){var t=M,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),M=t}function un(e){var t=M;e.__c=e.__(),M=t}function Wo(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function Ko(e,t){return typeof t=="function"?t(e):t}var ge="hitomi-enhancer",Yo=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],Jo=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],gn=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],F={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off"},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...gn],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0}},hn="dl:job:",St="dl:history",he="ehtag:dict",pn="adblock:subs",Tt="tagAuto";function G(e,t,n){return Math.min(Math.max(e,t),n)}function Xo(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[o,r]of Object.entries(t)){let a=e[o];Array.isArray(a)?n[o]=Array.isArray(r)?r:a:a&&typeof a=="object"?n[o]=Xo(a,r):r!==void 0&&(n[o]=r)}return n}function Va(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...F.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:G(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function Je(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return Va(t);let n=Xo(structuredClone(F),t);n.enabled=n.enabled!==!1,n.download.concurrency=G(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=G(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=G(Number(n.download.historyLimit)||0,0,100),n.reader.preload=G(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=G(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off");for(let o of["favorite","disliked","blocked"]){let r=n.highlight[o];n.highlight[o]=(Array.isArray(r)?r:[]).filter(a=>typeof a=="string"&&a.trim().length>0).map(a=>a.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(o=>typeof o=="string"&&/^https?:\/\/\S+$/i.test(o.trim())).map(o=>o.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...gn]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n}var mn="readerScrollMigrated",bn="readerFitMigrated",vn="highlightBlockedMigrated";async function $e(){try{let e=await chrome.storage.local.get(["settings",mn,bn,vn]),t=Je(e.settings),n=!1;if(e[mn]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[bn]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[vn]){let o=t.filter.blacklist??[],r=[...new Set([...t.highlight.blocked,...o])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:r}},n=!0}return n&&await chrome.storage.local.set({settings:t,[mn]:!0,[bn]:!0,[vn]:!0}),t}catch{return structuredClone(F)}}async function Se(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Za=0,Us=Array.isArray;function i(e,t,n,o,r,a){t||(t={});var l,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?l=t[c]:u[c]=t[c];var d={type:e,props:u,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Za,__i:-1,__u:0,__source:r,__self:a};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)u[c]===void 0&&(u[c]=l[c]);return T.vnode&&T.vnode(d),d}var Qa=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],ei={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},yn=[{key:"favorite",title:"\u559C\u597D\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],oe=null;function q({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function ti(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function Vo(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Te(e){let[t,n]=N(String(e.value)),o=Ye(!1),r=Ye(!1),a=Ye(!1);Ke(()=>{o.current||n(String(e.value))},[e.value]);let l=c=>{let u=c.trim(),d=u===""?NaN:Number(u);if(!Number.isFinite(d)){n(String(e.value));return}let g=ti(d,e.min,e.max);n(String(g)),g!==e.value&&e.onChange(g)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{o.current=!0},onInput:c=>{let u=c.target;if(c.isComposing)return;let d=Vo(u.value);/^-?\d*$/.test(d)?(d!==u.value&&(u.value=d),r.current=!0,n(d)):u.value=t},onCompositionEnd:c=>{let u=c.target,d=Vo(u.value).replace(/\D/g,"");u.value=d,r.current=!0,n(d)},onBlur:c=>{o.current=!1;let u=c.target,d=r.current;if(r.current=!1,a.current){a.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}l(u.value)},onKeyDown:c=>{let u=c.target;c.key==="Enter"?u.blur():c.key==="Escape"&&(a.current=!0,u.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function Zo(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),o=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,o?i("em",{children:o}):null]},t.key)})})}function Qo(e){let[t,n]=N("filter"),[o,r]=N(""),[a,l]=N(!1),c=Ye(null),[u,d]=N(""),[g,v]=N(!1),[f,p]=N(""),[w,D]=N("\u8BFB\u53D6\u4E2D\u2026"),[A,P]=N([]),[E,B]=N(null),[le,K]=N(""),[ce,Ge]=N(!1),[xe,de]=N(""),[j,J]=N("\u8BFB\u53D6\u4E2D\u2026"),_a=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",xa=s=>s&&s.count?`${s.count} \u6761\u57DF\u540D \xB7 ${new Date(s.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";Ke(()=>{(async()=>{try{let s=await chrome.storage.local.get(he);D(_a(s[he]))}catch{D("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Ke(()=>{(async()=>{try{let s=await chrome.storage.local.get(pn);J(xa(s[pn]))}catch{J("\u8BFB\u53D6\u5931\u8D25")}})()},[]),Ke(()=>{(async()=>{try{let s=[St];e.gallery&&s.push(`${hn}${e.gallery.galleryid}`);let h=await chrome.storage.local.get(s),m=h[St];P(Array.isArray(m)?m:[]);let I=e.gallery?h[`${hn}${e.gallery.galleryid}`]:void 0;B(I??null)}catch{P([]),B(null)}})()},[e.progress,e.gallery]);async function wa(){if(e.gallery){K("");try{await chrome.runtime.sendMessage({type:`${ge}:retry-failed`,galleryid:e.gallery.galleryid}),K("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){K(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function ka(){v(!0),p("");try{let s=await chrome.runtime.sendMessage({type:`${ge}:dict-update`});s?.ok?(p(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),D(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{v(!1)}}async function Ea(){try{await chrome.storage.local.set({[St]:[]}),P([])}catch{}}async function Sa(){Ge(!0),de("");try{let s=await chrome.runtime.sendMessage({type:`${ge}:subs-update`});s?.ok?(de(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u62E6\u622A\u57DF\u540D`),J(`${s.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):de(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){de(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{Ge(!1)}}function Ta(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},h=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),m=URL.createObjectURL(h),I=document.createElement("a");I.href=m,I.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,I.click(),window.setTimeout(()=>URL.revokeObjectURL(m),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function La(s){let h=s.target,m=h.files?.[0];if(h.value="",!!m)try{let I=JSON.parse(await m.text()),ee=Je(I.settings??I);e.onReplace(ee),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let b=e.settings,{stats:st,gallery:lt,progress:R}=e,so=R&&R.total>0?Math.round(R.done/R.total*100):0,Me=(s,h)=>e.onPatch(m=>({...m,filter:{...m.filter,[s]:h}})),we=(s,h)=>e.onPatch(m=>({...m,enhance:{...m.enhance,[s]:h}})),ue=(s,h)=>e.onPatch(m=>({...m,reader:{...m.reader,[s]:h}})),lo=(s,h)=>e.onPatch(m=>({...m,adblock:{...m.adblock,[s]:h}})),co=(s,h)=>e.onPatch(m=>({...m,highlight:{...m.highlight,[s]:h}})),uo=(s,h)=>s.includes(h)?s.filter(m=>m!==h):[...s,h],[Q,ct]=N(null),[fo,Xt]=N(""),[dt,Ca]=N(!1),[go,ke]=N(null),Be=e.pageTags,Pa=s=>e.labelTag(s),Aa=new Set([...b.highlight.favorite,...b.highlight.disliked,...b.highlight.blocked]),ut=Be.filter(s=>!Aa.has(s.slug)),ho=["tag","artist","series","character","type","language","group","circle"],Ma={tag:"\u6807\u7B7E",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},po=s=>{let h=ho.indexOf(s);return h<0?ho.length:h},Vt=[...ut].sort((s,h)=>po(s.kind)-po(h.kind)||h.count-s.count||s.slug.localeCompare(h.slug)).reduce((s,h)=>{let m=s[s.length-1];return m&&m.kind===h.kind?m.tags.push(h):s.push({kind:h.kind,tags:[h]}),s},[]),Zt=Vt.filter(s=>s.kind==="tag"),Ha=Vt.length>Zt.length,mo=s=>!oe&&!!s.dataTransfer&&[...s.dataTransfer.types].includes("text/uri-list"),$a=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,bo=s=>{let h=s.dataTransfer;if(!h)return null;let m=h.getData("text/uri-list")||h.getData("text/plain");if(!m)return null;let I=$a.exec(m.trim());if(!I)return null;try{return decodeURIComponent(I[1])}catch{return I[1]}},ft=(s,h,m)=>{e.onPatch(I=>{let ee={...I.highlight};for(let He of["favorite","disliked","blocked"]){let gt=ee[He].filter(Ia=>Ia!==h);ee[He]=He===s&&m?[...gt,h]:gt}return{...I,highlight:ee}})},vo=(s,h)=>ft(s,h,!1),yo=(s,h)=>{let m=h||oe?.slug||null;if(oe=null,ke(null),!!m){if(s==="page"){e.onPatch(I=>{let ee={...I.highlight};for(let He of["favorite","disliked","blocked"])ee[He]=ee[He].filter(gt=>gt!==m);return{...I,highlight:ee}});return}ft(s,m,!0)}},je=b.highlight.picking,_o=Be.filter(s=>{let h=fo.trim().toLowerCase();return h?s.slug.toLowerCase().includes(h)||s.label.toLowerCase().includes(h):!0}),Da=Q?yn.find(s=>s.key===Q).title:"",xo=s=>co("picking",je===s?"off":s),Ra=s=>{let h=b.highlight[s].length;h!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${yn.find(m=>m.key===s).title}\u5417\uFF1F\u5171 ${h} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&co(s,[])},Qt=o.trim().toLowerCase(),en=Jo.filter(s=>!Qt||s.label.toLowerCase().includes(Qt)||s.key.includes(Qt)),Na=a||o?en:en.slice(0,8);return i("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:b.enabled?"master on":"master off",onClick:()=>e.onPatch(s=>({...s,enabled:!s.enabled})),title:"\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u5DE5\u5177\u680F\u4E0A\u7684\u6269\u5C55\u56FE\u6807\u5207\u6362\u603B\u5F00\u5173",children:b.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:Qa.map(s=>i("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(q,{checked:b.filter.enabled,onChange:s=>Me("enabled",s)})]}),i("div",{class:"stat",children:["\u663E\u793A ",st.visible," / ",st.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(Zo,{options:Yo.map(s=>({key:s.key,label:s.label,title:`${s.key} \xB7 ${s.en}`})),selected:b.filter.types,counts:st.types,onToggle:s=>Me("types",uo(b.filter.types,s))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:o,onInput:s=>r(s.target.value)}),i(Zo,{options:Na.map(s=>({key:s.key,label:s.label,title:s.key})),selected:b.filter.languages,counts:st.languages,onToggle:s=>Me("languages",uo(b.filter.languages,s))}),!a&&!o?i("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",en.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Te,{value:b.filter.minPages,min:0,max:9999,onChange:s=>Me("minPages",s)}),i("span",{class:"dash",children:"\u2014"}),i(Te,{value:b.filter.maxPages,min:0,max:9999,onChange:s=>Me("maxPages",s)})]}),i("div",{class:"hint",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(q,{checked:b.filter.autoNext,onChange:s=>Me("autoNext",s)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:go==="page"?"tagzone drop":"tagzone",onDragOver:s=>{!oe&&!mo(s)||(s.preventDefault(),ke("page"))},onDragLeave:()=>ke(s=>s==="page"?null:s),onDrop:s=>{s.preventDefault(),yo("page",bo(s))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:ut.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),ut.length===0?i("div",{class:"hint",children:Be.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${Be.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(ne,{children:[(dt?Vt:Zt).map(s=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:Ma[s.kind]??s.kind}),i("div",{class:"chips",children:(dt?s.tags:s.tags.slice(0,40)).map(h=>i("button",{class:"chip page",title:`${h.slug}${h.kind?` \xB7 ${h.kind}`:""}${h.count>1?` \xB7 \u51FA\u73B0 ${h.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{oe={from:"page",slug:h.slug}},onDragEnd:()=>{oe=null,ke(null)},onClick:()=>ft("favorite",h.slug,!0),children:[h.label,h.count>1?i("em",{children:h.count}):null]},`${h.kind}:${h.slug}`))})]},s.kind)),dt||Ha||Zt.some(s=>s.tags.length>40)?i("button",{class:"more",onClick:()=>Ca(s=>!s),children:dt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${ut.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),yn.map(s=>{let h=b.highlight[s.key];return i("div",{class:go===s.key?`tagzone drop ${s.cls}`:"tagzone",onDragOver:m=>{!oe&&!mo(m)||(m.preventDefault(),ke(s.key))},onDragLeave:()=>ke(m=>m===s.key?null:m),onDrop:m=>{m.preventDefault(),yo(s.key,bo(m))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[s.title,i("em",{children:h.length})]}),i("span",{class:"row-actions",children:[i("button",{class:je===s.key?"mini on":"mini",onClick:()=>xo(s.key),title:je===s.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>ct(s.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:h.length===0,onClick:()=>Ra(s.key),children:"\u6E05\u7A7A"})]})]}),h.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:h.map(m=>i("button",{class:`chip on ${s.cls}`,title:`${m} \xB7 \u70B9\u51FB\u79FB\u9664`,draggable:!0,onDragStart:()=>{oe={from:s.key,slug:m}},onDragEnd:()=>{oe=null,ke(null)},onClick:()=>vo(s.key,m),children:[Pa(m),i("em",{children:"\xD7"})]},m))}),i("div",{class:"hint",children:[s.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},s.key)}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u559C\u597D\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(q,{checked:b.enhance.expandTags,onChange:s=>we("expandTags",s)})]}),i("div",{class:"hint",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\u3002\u5173\u95ED\u65F6\u5728\u5361\u7247\u672B\u5C3E\u663E\u793A\u300C\u5C55\u5F00 +N\u300D\u6309\u94AE\uFF08\u53EA\u6709\u771F\u7684\u85CF\u4E86\u6807\u7B7E\u624D\u663E\u793A\uFF09\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\uFF0C\u4E0D\u518D\u9700\u8981\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(q,{checked:b.enhance.showPages,onChange:s=>we("showPages",s)})]}),i("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),i(q,{checked:b.enhance.previewNewTab,onChange:s=>we("previewNewTab",s)})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(q,{checked:b.enhance.pageJump,onChange:s=>we("pageJump",s)})]}),i("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(q,{checked:b.enhance.seamless,onChange:s=>we("seamless",s)})]}),i("div",{class:"hint",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Te,{value:b.enhance.seamlessPages,min:1,max:50,onChange:s=>we("seamlessPages",s)})]}),i("div",{class:"hint",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(q,{checked:b.enhance.readerOverlay,onChange:s=>we("readerOverlay",s)})]}),i("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(q,{checked:b.adblock.enabled,onChange:s=>lo("enabled",s)})]}),i("div",{class:"hint",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(q,{checked:b.adblock.useSubscriptions,onChange:s=>lo("useSubscriptions",s)})]}),i("div",{class:"hint",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:j})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:ce,onClick:Sa,children:ce?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),xe?i("div",{class:"hint",children:xe}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:b.reader.mode==="paged"?"on":"",onClick:()=>ue("mode","paged"),children:"\u5206\u9875"}),i("button",{class:b.reader.mode==="scroll"?"on":"",onClick:()=>ue("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:b.reader.fit==="page"?"on":"",onClick:()=>ue("fit","page"),children:"\u6574\u9875"}),i("button",{class:b.reader.fit==="width"?"on":"",onClick:()=>ue("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:b.reader.fit==="height"?"on":"",onClick:()=>ue("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:b.reader.fit==="original"?"on":"",onClick:()=>ue("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Te,{value:b.reader.preload,min:1,max:50,onChange:s=>ue("preload",s),suffix:"\u9875"})]}),i("div",{class:"hint",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(q,{checked:b.reader.shortcuts,onChange:s=>ue("shortcuts",s)})]}),i("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(q,{checked:b.translate.ui,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,ui:s}}))})]}),i("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(q,{checked:b.translate.tags,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,tags:s}}))})]}),i("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(q,{checked:b.translate.titles,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,titles:s}}))})]}),i("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:b.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:b.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:b.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:b.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:b.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:b.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(q,{checked:b.translate.offlineDict,onChange:s=>e.onPatch(h=>({...h,translate:{...h.translate,offlineDict:s}}))})]}),i("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:w})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:g,onClick:ka,children:g?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),f?i("div",{class:"hint",children:f}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:lt?`${lt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:b.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),i("button",{class:b.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(q,{checked:b.download.archive==="zip",onChange:s=>e.onPatch(h=>({...h,download:{...h.download,archive:s?"zip":"none"}}))})]}),i("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Te,{value:b.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,concurrency:s}}))})]}),i("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Te,{value:b.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,volumeMB:s}}))})]}),i("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:R?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!lt||lt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),R&&(R.active||R.done+R.failed>0)?i(ne,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${so}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[R.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${R.done} \xB7 \u5931\u8D25 ${R.failed} \xB7 \u5171 ${R.total}`,R.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[so,"%"]})]}),R.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",R.effectiveConcurrency]}):null,R.lastError?i("div",{class:"hint err",children:R.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(q,{checked:b.download.resume,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,resume:s}}))})]}),i("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(E?.failedNames?.length??0)>0&&!R?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:wa,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",E?.failedNames?.length,"\uFF09"]})}):null,le?i("div",{class:"hint",children:le}):null,A.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:A.map(s=>i("li",{children:[i("span",{class:"t",title:s.title,children:s.title}),i("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",ei[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Te,{value:b.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(h=>({...h,download:{...h.download,historyLimit:s}}))})]}),A.length>0?i("button",{class:"btn",onClick:Ea,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Ta,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:La}),i("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void chrome.runtime.openOptionsPage(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),i("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(F)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),u?i("div",{class:"hint",children:u}):null]}):null,Q?i("div",{class:"addmask",onClick:s=>{s.target===s.currentTarget&&(ct(null),Xt(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",Da,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{ct(null),Xt("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:fo,onInput:s=>Xt(s.target.value)}),Be.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):_o.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:_o.map(s=>{let h=b.highlight[Q].includes(s.slug);return i("button",{class:h?"chip on":"chip",title:s.slug,onClick:()=>{h?vo(Q,s.slug):ft(Q,s.slug,!0)},children:s.label},`${s.kind}:${s.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:je===Q?"btn":"mini",onClick:()=>{xo(Q),ct(null)},children:je===Q?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var er=`:host {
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
`;var nr=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",oi=["dj","manga","acg","cg","imageset","anime"],Ct=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Pt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function ri(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let o=Ct.exec(n.getAttribute("href")??"");if(!o)return;let r=o[1].toLowerCase(),a=Pt(o[2]);t.add(a),t.add(`${r}:${a}`),r==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function ai(e){let t=oi.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),o=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",r=Number(e.dataset.hePages)||0;return{el:e,type:t,language:o,slugs:ri(e),pages:r}}function or(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Lt(e,t){return e.split("|").some(n=>n.split("&").map(o=>o.trim().toLowerCase()).filter(Boolean).every(o=>t.some(r=>r===o||r.endsWith(":"+o))))}function ii(e,t){return t.length===0?!1:si(e.slugs,t)||t.some(n=>Lt(n,e.slugs))}function si(e,t){return e.some(n=>or(n,t))}function li(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>or(n,t.blacklist)))}function En(e,t){let n=[...e.querySelectorAll(nr)],o=t.filter,r=t.highlight?.blocked??[];wn=t;let a={total:n.length,visible:0,types:{},languages:{}},l=0;return n.forEach(c=>{let u=ai(c);u.type&&(a.types[u.type]=(a.types[u.type]??0)+1),u.language&&(a.languages[u.language]=(a.languages[u.language]??0)+1);let d=!ii(u,r)&&(!o.enabled||li(u,o)),g=d?"":"none";c.style.display!==g&&(c.style.display=g),d?a.visible++:l++}),{stats:a,hidden:l,allHidden:n.length>0&&a.visible===0}}var ci=250,wn=null,_n=0;function rr(){let e=wn?.filter;!e||e.minPages<=0&&e.maxPages<=0||_n||(_n=window.setTimeout(()=>{_n=0;let t=wn;if(t){En(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},ci))}var ar=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",kn=null,tr=!1,xn=!1;function di(e){let t=Ct.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),o=Pt(t[2]);return{slug:o,kind:n,name:o}}function ui(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function fi(e){let t=kn?.picking??"off";if(t==="off"||xn)return;let o=e.target?.closest?.(ar);if(!o)return;let r=di(o);if(r){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),xn=!0;try{let a=await $e(),l=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",c=[...a.highlight[l]],u=c.indexOf(r.slug);u>=0?c.splice(u,1):c.push(r.slug);let d={...a,highlight:{...a.highlight,[l]:c}};await Se(d),kn=d.highlight,Sn(document,d.highlight),ui(o)}catch(a){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",a)}finally{xn=!1}}}function ir(){tr||(tr=!0,document.addEventListener("click",e=>void fi(e),!0))}function gi(e){document.documentElement.dataset.hePicking=e;let t=e!=="off";document.querySelectorAll(ar).forEach(n=>{n.classList.toggle("he-pick",t),n.classList.toggle("he-pick-fav",e==="favorite"),n.classList.toggle("he-pick-dis",e==="disliked"),n.classList.toggle("he-pick-blk",e==="blocked")})}var hi=["he-fav","he-dis","he-blk"],sr=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list",pi=sr.split(", ").map(e=>`${e} a`).join(", ");function Sn(e,t){kn=t;let n=e.querySelectorAll(pi);gi(t.picking??"off");let o=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&o.length===0){n.forEach(r=>r.classList.remove(...hi));return}n.forEach(r=>{let a=Ct.exec(r.getAttribute("href")??"");if(!a)return;let l=a[1].toLowerCase(),c=Pt(a[2]),u=[c,l==="tag"&&c.includes(":")?c.slice(c.indexOf(":")+1):c],d=o.some(f=>Lt(f,u)),g=t.disliked.some(f=>Lt(f,u)),v=t.favorite.some(f=>Lt(f,u));r.classList.toggle("he-blk",d),r.classList.toggle("he-dis",!d&&g),r.classList.toggle("he-fav",!d&&!g&&v),(d||g||v)&&(r.title=r.title||r.textContent?.trim()||"")})}function lr(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let o=Ct.exec(n.getAttribute("href")??"");if(!o)return;let r=o[1].toLowerCase(),a=Pt(o[2]);if(!a||!n.closest(sr))return;let l=t.get(a);l?l.count+=1:t.set(a,{slug:a,kind:r,count:1})}),[...t.values()].sort((n,o)=>o.count-n.count||n.slug.localeCompare(o.slug))}var mi=`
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
`;function Tn(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=mi,document.head.appendChild(e)}var bi=40;function cr(){try{let e=document.documentElement,t=[...document.querySelectorAll(nr)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((o,r)=>{let a=o.querySelector("h1.lillie");if(!a)return;let l=o.getBoundingClientRect(),c=a.getBoundingClientRect(),u=Math.round(c.left-l.left);u>bi&&n.push(`#${r} h1\u504F\u79FB${u}px`);let d=o.querySelectorAll(".dj-img-cont").length;d>1&&n.push(`#${r} \u5C01\u9762\u5BB9\u5668${d}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var vi=/-(\d+)\.html$/,yi=".relatedtags ul, .artist-list ul, .series-list ul";function Ln(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function dr(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function _i(e,t){e.querySelectorAll(yi).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(dr(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){Ln(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let o=[...n.children],r=o.find(g=>(g.textContent??"").trim().replace(/\./g,"")===""&&(g.textContent??"").includes(".")),a=o.filter(g=>g.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",r&&(r.style.display="none"),Ln(n);return}if(n.dataset.heFold==="1"||a.length===0)return;n.dataset.heFold="1";let l=a.length;r&&(r.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let u=document.createElement("a");u.setAttribute("role","button"),u.tabIndex=0,u.textContent=`\u5C55\u5F00 +${l}`;let d=g=>{g?Ln(n):dr(n),u.textContent=g?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};u.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation();let v=n.dataset.heOpen!=="1";n.dataset.heOpen=v?"1":"0",d(v)}),c.appendChild(u),n.appendChild(c)})}function xi(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function wi(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let o=e.querySelector(".page-container");if(!o)return;let r=document.createElement("input");r.className="he-jump",r.type="number",r.min="1",r.placeholder="\u8DF3\u9875",r.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",r.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let l=Number(r.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),o.appendChild(r)}function ki(e){let t=e.querySelector('a[href$=".html"]'),n=t?vi.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function fr(e,t){if(e.dataset.hePages=String(t),rr(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let o=document.createElement("em");o.className="he-pages",o.textContent=`(${t})`,n.insertBefore(o,n.firstChild)}var Pn=new Map,ur=new Set,pe=null,Xe=[],Cn=!1;async function gr(){if(Cn||Xe.length===0)return;Cn=!0;let e=Xe.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let o=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:r,card:a}of e){let l=o[String(r)];l&&l>0&&(Pn.set(r,l),fr(a,l))}}catch{}finally{Cn=!1,Xe.length>0&&gr()}}function Ei(e){let t=ki(e);if(!(!t||ur.has(t))){if(Pn.has(t)){fr(e,Pn.get(t));return}ur.add(t),Xe.push({id:t,card:e}),gr()}}function hr(){pe?.disconnect(),pe=null,Xe=[]}function Si(e,t){if(!t){pe?.disconnect(),pe=null;return}pe||(pe=new IntersectionObserver(n=>{for(let o of n)o.isIntersecting&&(Ei(o.target),pe?.unobserve(o.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&pe.observe(n)})}function pr(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let o=document.createElement("span");o.className="he-detail-pages",o.textContent=`(${t.fileCount})`,n.prepend(o)}function mr(e,t){_i(e,t.expandTags),xi(e,t.previewNewTab),wi(e,t.pageJump),Si(e,t.showPages)}var Ti=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function Li(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function br(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let o=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(o){let r=o[1].toLowerCase();if(r==="series")return"parody";if(Ti.has(r))return r}}function At(e,t,n){if(!e?.map)return;let o=Li(t);if(o){if(n){let r=e.map[`${n.toLowerCase()}:${o}`];if(r)return r}return e.map[o]}}var vr={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},De=(e,t)=>`${t}|${e}`,An="translateCache",ae={},yr=!1,_r=0;async function Er(){if(!yr){try{ae=(await chrome.storage.local.get(An))[An]??{}}catch{ae={}}yr=!0}}function Ci(){window.clearTimeout(_r),_r=window.setTimeout(()=>{chrome.storage.local.set({[An]:ae}).catch(()=>{})},1500)}var re={},xr=!1,wr=0,Mn=(e,t)=>`${t}|${e.toLowerCase()}`;async function Pi(){if(!xr){try{re=(await chrome.storage.local.get(Tt))[Tt]??{}}catch{re={}}xr=!0}}function Sr(){window.clearTimeout(wr),wr=window.setTimeout(()=>{chrome.storage.local.set({[Tt]:re}).catch(()=>{})},1200)}function Ai(e){if(!e?.map)return;let t=0;for(let n of Object.keys(re)){let o=n.indexOf("|"),r=o<0?"":n.slice(0,o),a=o<0?n:n.slice(o+1);a&&r==="zh-Hans"&&At(e,a)&&(delete re[n],t+=1)}t>0&&(Sr(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var Ve=null,Ht=null,Hn=null;function Tr(){return Ht||(Ht=(async()=>{try{Ve=(await chrome.storage.local.get(he))[he]??null}catch{Ve=null}})()),Ht}Tr();function Lr(e){return e.offlineDict&&e.target==="zh-Hans"?Ve:null}function $t(e,t,n){let o=Lr(n);if(o){let a=At(o,e,t==="series"?"parody":t);if(a)return a}return re[Mn(e,n.target)]??e}async function Cr(e,t){let n=[...new Set(e)].filter(r=>!ae[De(r,t.target)]);if(n.length===0)return;let o=document.documentElement;o.dataset.heTrLog=`req:${n.length}`;try{let r=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(o.dataset.heTrLog+=`|res:${r?r.ok?"ok":"fail:"+(r.error??""):"undef"}`,r?.ok&&r.map){let a=Object.entries(r.map).filter(([,l])=>l);for(let[l,c]of a)ae[De(l,t.target)]=c;Ci(),a.length===0&&n.length>0?o.dataset.heMt="off":delete o.dataset.heMt}}catch(r){o.dataset.heTrLog+=`|err:${r instanceof Error?r.message:String(r)}`}}function Mi(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(r){let a=r.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let l=a.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(r.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:vr[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],o;for(;o=t.nextNode();)n.push(o);for(let r of n){let a=r.nodeValue??"",l=a.trim(),c=vr[l];if(!c)continue;let u=/^\s*/.exec(a)?.[0]??"",d=/\s*$/.exec(a)?.[0]??"";r.nodeValue=u+c+d}}var Pr='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[he])){Ve=e[he].newValue??null,Ht=Promise.resolve(),Ai(Ve);for(let n of document.querySelectorAll(Pr))delete n.dataset.heTr,delete n.dataset.hePending;Hn?.tags&&Ar(document,Hn)}});function Mt(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Ar(e,t){if(!t.tags)return;await Er(),await Tr(),await Pi(),Hn=t;let n=Lr(t),o=[...e.querySelectorAll(Pr)],r=[];for(let u of o){if(u.dataset.heTr||u.dataset.hePending)continue;let d=(u.textContent??"").trim();if(!d)continue;let g=d.replace(/[♂♀]/g,"").trim();if(!g||!/[a-zA-Z]/.test(g))continue;u.dataset.hePending="1";let v=At(n,g,br(u.getAttribute("href")??""));if(v){u.textContent=v+Mt(d),u.title=d,u.dataset.heTr="dict",delete u.dataset.hePending;continue}let f=re[Mn(g,t.target)];if(f){u.textContent=f+Mt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending;continue}let p=ae[De(g,t.target)];p?(u.textContent=p+Mt(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending):r.push({el:u,text:g,mark:Mt(d)})}let a=0,l=0;for(let u of o)u.dataset.heTr==="dict"?a+=1:u.dataset.heTr==="auto"&&(l+=1);if(document.documentElement.dataset.heDict=n?`hit:${a}`:"off",document.documentElement.dataset.heAutoTags=`hit:${l}`,r.length===0)return;await Cr(r.map(u=>u.text),t);let c=0;for(let{el:u,text:d,mark:g}of r){let v=ae[De(d,t.target)];if(v){u.textContent=v+g,u.title=d,u.dataset.heTr="auto";let f=Mn(d,t.target);re[f]!==v&&(re[f]=v,c+=1)}delete u.dataset.hePending}c>0&&(Sr(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var Hi=15;function $i(e){return!!e.querySelector(":scope > .he-tr-title")}function Di(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function kr(e,t){$i(e)||!e.isConnected||e.appendChild(Di(t))}async function Ri(e,t){if(!t.titles)return;await Er();let n=[],o=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(o&&!o.dataset.heTr&&!o.dataset.hePending){let l=o.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(o.dataset.hePending="1",n.push({host:o,text:c}))}let r=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,Hi);for(let l of r){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let u=(c.textContent??"").trim();u.length<2||(l.dataset.hePending="1",n.push({host:l,text:u}))}if(n.length===0)return;let a=[];for(let l of n){let c=ae[De(l.text,t.target)];c?(kr(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):a.push(l)}if(a.length!==0){await Cr(a.map(l=>l.text),t);for(let l of a){let c=ae[De(l.text,t.target)];c&&l.host.isConnected&&(kr(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function Mr(e,t){Mi(t.ui),await Promise.all([Ar(e,t),Ri(e,t)])}var $n=".nozomi",Ni="galleryblock",Ii=".html";var Rt=!1,Rn=!1,Dt=!1,Rr=0,U=0,Nn=0,Hr="",$r=0,X=10,Dn=-1,Ze=!1,Re=null,In=new Set,Dr=new Map;function Nr(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let o of document.querySelectorAll("script[src]")){let r=/^\/\/([^/]+)\//.exec(o.getAttribute("src")??"");if(r&&/gold-usergeneratedcontent\.net$/.test(r[1]))return r[1]}return"ltn.hitomi.la"}function zn(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:1};let n=1,o=/[?&]page=(\d+)$/.exec(t);if(o&&(n=Math.max(1,Number(o[1])||1),t=t.slice(0,o.index)),!t)return{tag:"index",language:"all",area:"",orderby:"",orderbykey:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let r=t.replace(/\.html$/i,"").split("-");if(r.length<2)return null;for(;r.length>2;)r[1]=`${r[0]}-${r[1]}`,r.shift();let a=r[0],l="",c="",u="";if(a.includes("/")){let g=a.split("/");if(["popular","date"].includes(g[1]??"")?(c=g[1],u=g[2]??"",g.splice(1,2)):["popular","date"].includes(g[0]??"")&&(c=g[0],u=g[1]??""),g.length!==2||(l=g[0],!l||/[^A-Za-z0-9_]/.test(l)))return null;a=g[1]}let d=r[1];return!d||/[^A-Za-z]/.test(d)?null:{tag:a,language:d,area:l,orderby:c,orderbykey:u,page:n}}function zi(e,t){let n=Nr(),o=[e.tag,e.language].join("-");return e.orderby&&e.orderbykey?`//${n}/${e.area}/${e.orderby}/${e.orderbykey}/${o}${$n}`:e.area?`//${n}/${e.area}/${o}${$n}`:`//${n}/${o}${$n}`}function qi(e){let t=new DataView(e),n=[];for(let o=0;o+3<t.byteLength;o+=4){let r=t.getInt32(o,!1);r>0&&n.push(String(r))}return n}async function Oi(e,t){let n=(t-1)*25*4,o=n+25*4-1,r=await fetch(zi(e,t),{headers:{Range:`bytes=${n}-${o}`},cache:"no-store"});if(r.status!==200&&r.status!==206)throw new Error(`nozomi HTTP ${r.status}`);let a=await r.arrayBuffer(),l=qi(a);return r.status===200&&l.length>25?l.slice((t-1)*25,t*25):l}async function Fi(e,t){let n=Dr.get(t);if(n!=null)return n;let o=await fetch(`//${e}/${Ni}/${t}${Ii}`,{cache:"force-cache"});if(!o.ok)throw new Error(`galleryblock HTTP ${o.status}`);let r=await o.text();return Dr.set(t,r),r}function Gi(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&In.add(t[1])}}function Ir(){return document.querySelector(".gallery-content")}function Nt(){let e=0;for(let t of document.querySelectorAll(".page-container:not(.page-top) ul > li")){let n=Number((t.textContent??"").trim());Number.isFinite(n)&&n>e&&(e=n);let o=t.querySelector('a[href*="page="]'),r=o&&/\?page=(\d+)/.exec(o.getAttribute("href")??"");r&&Number(r[1])>e&&(e=Number(r[1]))}return e}function Bi(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function zr(){return document.querySelector(".page-container:not(.page-top) ul")}var It="";function qn(e,t){let n=zr();if(!n)return;Re===null&&n.innerHTML.trim()!==""&&(Re=n.innerHTML);let o=l=>`<li><a href="${Bi(l)}">${l}</a></li>`,r=[];e>1&&r.push(o(1)),e>4&&r.push("<li>...</li>"),e>3&&r.push(o(e-2)),e>2&&r.push(o(e-1)),r.push(`<li>${e}</li>`),t>0?(e+1<=t&&r.push(o(e+1)),e+2<=t&&r.push(o(e+2)),e+3<=t&&(e+4<=t&&r.push("<li>...</li>"),r.push(o(t)))):(r.push(o(e+1)),r.push(o(e+2)));let a=r.join("");a!==It&&(n.innerHTML=a,It=a),document.documentElement.dataset.heSeamlessPager=String(e)}function ji(){let e=zr();e&&Re!==null&&(e.innerHTML=Re),Re=null,It="",delete document.documentElement.dataset.heSeamlessPager}function On(){document.querySelector(".he-more")?.remove()}function Le(e){let t=Ir();if(!t)return;let n=Nt(),o=e+U,r=n>0&&o>=n,a=U>=X;if(!r&&!a){On();return}let l=document.querySelector(".he-more");l||(l=document.createElement("div"),l.className="he-more",t.insertAdjacentElement("afterend",l));let c=t.children.length,u=r?`\u5DF2\u52A0\u8F7D ${o}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${o}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,d=Ze?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":r?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${o+1} \u9875\uFF09`,g=`${d}|${u}`;l.dataset.heSig!==g&&(l.dataset.heSig=g,l.innerHTML=`<button type="button" class="he-more-btn"${r?" disabled":""}>${d}</button><span class="he-more-meta">${u}</span>`)}function Ui(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),X=U+1,document.documentElement.dataset.heSeamlessCap=String(X+1),Ze=!1,Fn(!0))}function Wi(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let o=n.getAttribute("data-srcset");o&&n.getAttribute("srcset")!==o&&(n.setAttribute("srcset",o),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let o=n.getAttribute("data-src");o&&n.getAttribute("src")!==o&&(n.setAttribute("src",o),t++)}),t}async function Fn(e=!1){if(!Rt||Dt)return;let t=Ir();if(!t)return;let n=zn(location.href);if(!n)return;let o=Nt();if(o>0&&n.page+U>=o){document.documentElement.dataset.heSeamless="end",Le(n.page);return}if(!e&&U>=X){document.documentElement.dataset.heSeamless="cap",Le(n.page);return}Dt=!0,Rr=Date.now();try{let a=n.page+U+1,l=await Oi(n,a);if(l.length===0){document.documentElement.dataset.heSeamless="end",Nn=a;return}let c=Nr(),u=l.filter(p=>!In.has(p));if(u.length===0){U++,document.documentElement.dataset.heSeamless=U>=X?"cap":"dup",Le(n.page);return}let d=await Promise.all(u.map(p=>Fi(c,p).catch(()=>""))),g=document.createElement("div");g.innerHTML=d.join("");let v=[...g.children];for(let p of v){t.appendChild(p);let w=p.querySelector("a[href]"),D=w&&/-(\d+)\.html$/.exec(w.getAttribute("href")??"");D&&In.add(D[1])}let f=v.reduce((p,w)=>p+Wi(w),0);U++,Nn=a,Ze=!1,document.documentElement.dataset.heSeamless=U>=X?"cap":`page:${a}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+v.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+f),qn(a,o),Le(n.page)}catch(a){Ze=!0,document.documentElement.dataset.heSeamless="error",Le(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",a)}finally{Dt=!1}}function qr(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Ki(){!Rt||Dt||Date.now()-Rr<700||qr()&&(window.clearTimeout($r),$r=window.setTimeout(()=>void Fn(),120))}function Yi(){Rn||(Rn=!0,window.addEventListener("scroll",Ki,{passive:!0}),document.addEventListener("click",Ui,!0))}function Gn(e,t=10){if(Rt=e,!e){document.documentElement.dataset.heSeamless="off",On(),ji();return}Rn||Yi(),Gi();let n=Math.max(1,Math.min(50,Math.round(t)||10)),o=r=>Math.max(0,r-1);if(n!==Dn&&(Dn=n,X=o(n)),document.documentElement.dataset.heSeamlessCap=String(X+1),Hr!==location.href){Hr=location.href;let r=zn(location.href);U=0,Ze=!1,X=o(n),Dn=n,Nn=r?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(X+1),Re=null,It="",On(),r&&(qn(r.page,Nt()),Le(r.page)),window.setTimeout(()=>{Rt&&qr()&&Fn()},600)}else{let r=document.documentElement.dataset.heSeamless;(!r||r==="off")&&(document.documentElement.dataset.heSeamless="on");let a=zn(location.href);a&&(qn(a.page+U,Nt()),Le(a.page))}}var Qe=new Map,Bn=[],Or="";function Ji(e){let t=e.files??[],n=t[0]?.url??"",o=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${o}`}function Xi(e){for(let t of e){if(Qe.has(t))continue;let n=new Image;n.decoding="async",n.src=t,Qe.set(t,n),Bn.push(t)}for(;Bn.length>12;){let t=Bn.shift();t&&Qe.delete(t)}try{document.documentElement.dataset.heWarm=String(Qe.size)}catch{}}function Fr(e,t=6){let n=e?.files??[];if(n.length===0)return;let o=Ji(e);if(o===Or)return;Or=o;let r=Math.max(1,Math.min(12,Math.floor(t)||6)),a=[];for(let c=0;c<r&&c<n.length;c++){let u=n[c]?.url;u&&a.push(u)}if(a.length===0)return;let l=()=>Xi(a);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(l,{timeout:2e3}):window.setTimeout(l,200)}function Gr(e){return Qe.has(e)}var y="he-reader",Br="hitomi-enhancer-reader-css",jr=.5,Ur=4,zt=.1,Vi=380,Zi=40,S=null,be=null,k=null,z=null,se=null,Ie=null,O=[],tt="",C=0,W=1,L={...F.reader},ze=null,Pe=null,qe=null,Ae=null,qt=0,jn=0,Ce=!1,Oe=0,Yr=0,Ne=new Map,Qi=`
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
`;function es(){if(document.getElementById(Br))return;let e=document.createElement("style");e.id=Br,e.textContent=Qi,(document.head||document.documentElement).appendChild(e)}function ts(){if(es(),S)return S;let e=document.createElement("div");return e.className=y,e.dataset.mode=L.mode,e.dataset.fit=L.fit,e.style.setProperty("--he-zoom",String(W)),e.innerHTML=`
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
  `,document.body.appendChild(e),S=e,be=e.querySelector(".he-reader-stage"),k=e.querySelector(".he-reader-stream"),z=e.querySelector(".he-reader-img"),se=e.querySelector(".he-reader-state"),Ie=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Jn()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),me(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),me(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),Ft(W+zt)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),Ft(W-zt)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),Zr()}),z&&ns(z),be&&os(be),k&&rs(k),e}function ns(e){e.addEventListener("load",()=>{!S||e.dataset.want!==String(C)||(e.style.visibility="",et("none"),Jr())}),e.addEventListener("error",()=>{!S||e.dataset.want!==String(C)||(e.style.visibility="hidden",et("error"))})}function os(e){let t=0,n=0,o=0,r=!1,a=!1,l=0,c=0,u=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{Ce=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(a=!0,r=!1,t=d.clientX,n=d.clientY,o=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!a||d.pointerType!=="mouse"||!u())return;let g=d.clientX-t,v=d.clientY-n;!r&&Math.abs(g)+Math.abs(v)>6&&(r=!0),r&&(e.scrollLeft=l-g,e.scrollTop=c-v)}),e.addEventListener("pointercancel",()=>{a=!1,r=!1}),e.addEventListener("pointerup",d=>{let g=a;if(a=!1,!g)return;let v=d.clientX-t,f=d.clientY-n,p=Date.now()-o<600;if(d.pointerType==="mouse"){r&&(Ce=!0);return}if(L.mode==="paged"){if(Math.abs(v)>Math.abs(f)*1.2&&Math.abs(v)>40&&p){Ce=!0,me(v<0?1:-1);return}if(!r&&p){Ce=!0;let w=e.getBoundingClientRect();me(d.clientX-w.left<w.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(Ce){Ce=!1;return}if(d.target?.closest?.("button"))return;if(se?.classList.contains("err")){us();return}if(L.mode!=="paged")return;let g=e.getBoundingClientRect();me(d.clientX-g.left<g.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(L.mode!=="paged")return;let g=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!g)return;if(e.scrollHeight>e.clientHeight+1){let p=e.scrollTop<=0,w=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(g>0&&!w||g<0&&!p)return}d.preventDefault();let f=Date.now();f-jn<Vi||(jn=f,me(g>0?1:-1))},{passive:!1})}function rs(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let o=n.querySelector(".he-reader-ph");o&&(o.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Yn(n)}),e.addEventListener("scroll",()=>{Oe||(Oe=window.requestAnimationFrame(()=>{Oe=0,cs()}))})}function Wr(){if(!k)return;Ae?.disconnect();let e=Math.round(600*G(L.preload,1,50));Ae=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Yn(n.target)},{root:k,rootMargin:`${e}px 0px`,threshold:0});for(let t of k.querySelectorAll(".he-reader-page"))Ae.observe(t)}function Yn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),o=O[n];if(!o)return;e.dataset.state="loading";let r=e.querySelector(".he-reader-ph");r&&!Gr(o)&&(r.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let a=document.createElement("img");a.className="he-reader-simg",a.alt=`${tt} ${n+1}`,a.decoding="async",a.addEventListener("load",()=>{if(e.dataset.state="loaded",is(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),L.fit==="original"){let l=a.naturalWidth||0;l>0&&(a.dataset.natw=String(l),a.style.width=`${Math.round(l*W)}px`)}}),a.addEventListener("error",()=>{e.dataset.state="error",e.classList.add("err"),a.remove();let l=e.querySelector(".he-reader-ph");l||(l=document.createElement("span"),l.className="he-reader-ph",e.appendChild(l)),l.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5`}),a.src=o,e.insertBefore(a,e.firstChild)}var as=120,ie=[];function is(e){let t=ie.indexOf(e);if(t>=0&&ie.splice(t,1),ie.push(e),ie.length<=as)return;let n=Math.max(4,L.preload*3),o=-1,r=-1;for(let l=0;l<ie.length;l++){let c=Math.abs(ie[l]-C);c<=n||c>r&&(r=c,o=l)}if(o<0)return;let a=ie.splice(o,1)[0];ss(a)}function ss(e){let t=k?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function Un(e){if(!k)return;let t=Math.max(1,Math.round(G(L.preload,1,50)));for(let n=-t;n<=t;n++){let o=k.querySelector(`.he-reader-page[data-index="${e+n}"]`);o&&Yn(o)}}function ls(){if(!k)return;let e=C;if(Ae?.disconnect(),Ae=null,O.length>0&&k.children.length===O.length){Wr();let n=k.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(k.scrollTop=Math.max(0,n.offsetTop-8)),Un(e);return}k.innerHTML="",ie.length=0;let t=document.createDocumentFragment();for(let n=0;n<O.length;n++){let o=document.createElement("figure");o.className="he-reader-page",o.dataset.index=String(n);let r=document.createElement("span");r.className="he-reader-ph",r.textContent=`\u7B2C ${n+1} \u9875`,o.appendChild(r),t.appendChild(o)}k.appendChild(t),Wr(),window.requestAnimationFrame(()=>{if(!k)return;let n=k.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(k.scrollTop=Math.max(0,n.offsetTop-8)),Un(e)})}function cs(){if(!k||L.mode!=="scroll"||Date.now()<Yr)return;let e=k.children,t=e.length;if(t===0)return;let n=k.scrollTop+k.clientHeight/2,o=0,r=t-1,a=0;for(;o<=r;){let l=o+r>>1;e[l].offsetTop<=n?(a=l,o=l+1):r=l-1}a!==C&&(C=a,nt())}function ds(){if(!k)return;let e=k.querySelector(`.he-reader-page[data-index="${C}"]`);if(!e)return;Yr=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(k.scrollTop-t)>4&&(k.scrollTop=t)}function et(e){se&&(se.classList.toggle("on",e!=="none"),se.classList.toggle("err",e==="error"),e==="loading"?se.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?se.innerHTML=`<div>\u7B2C ${C+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:se.innerHTML="")}function Jr(){if(!S||!z||L.fit!=="original")return;let e=z.naturalWidth||0;e>0&&S.style.setProperty("--he-nat-w",`${e}px`)}function Xr(){if(!S)return;let e=k?.clientHeight||be?.clientHeight||window.innerHeight;e>0&&S.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function Vr(){if(!S||!z||C<0||C>=O.length)return;let e=O[C];z.dataset.want=String(C),z.alt=`${tt} ${C+1}`,S.style.setProperty("--he-nat-w","100%"),z.getAttribute("src")===e&&z.complete&&z.naturalWidth>0?(et("none"),Jr()):(et("loading"),z.src=e),be&&(be.scrollTop=0,be.scrollLeft=0),nt(),fs(C)}function us(){z&&(z.removeAttribute("src"),z.dataset.want="",et("loading"),z.dataset.want=String(C),z.src=O[C])}function fs(e){if(!S)return;let t=G(L.preload,1,50);for(let n=1;n<=t;n++)for(let o of[e+n,e-n]){if(o<0||o>=O.length)continue;let r=O[o];if(!r||Ne.has(r))continue;let a=new Image;a.decoding="async",a.src=r,Ne.set(r,a)}for(;Ne.size>Zi;){let n=Ne.keys().next();if(n.done)break;Ne.delete(n.value)}}function nt(){if(!S)return;let e=S.querySelector(".he-reader-count");e&&(e.textContent=`${C+1} / ${O.length}`);let t=S.querySelector(".he-reader-title");t&&(t.textContent=tt);let n=S.querySelector(".he-reader-badge");if(n){let a=L.fit==="page"?"\u6574\u9875":L.fit==="width"?"\u5BBD\u5EA6":L.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${L.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${a} \xB7 ${Math.round(W*100)}%`}let o=S.querySelector(".he-reader-nav.prev"),r=S.querySelector(".he-reader-nav.next");o&&(o.disabled=C<=0),r&&(r.disabled=C>=O.length-1)}function Ot(e){Ie&&(Ie.textContent=e,Ie.classList.add("on"),window.clearTimeout(qt),qt=window.setTimeout(()=>Ie?.classList.remove("on"),1200))}function Wn(e,t=!1){if(O.length===0)return!1;let n=G(e,0,O.length-1);return n===C?(t||Ot(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(C=n,L.mode==="scroll"?(ds(),nt(),Un(C)):Vr(),!0)}function me(e){Wn(C+e)}function Ft(e){let t=G(Math.round(e*10)/10,jr,Ur);if(t===W){e>Ur?Ot("\u6700\u5927 4 \u500D"):e<jr&&Ot("\u6700\u5C0F 0.5 \u500D");return}if(W=t,S?.style.setProperty("--he-zoom",String(W)),L.mode==="scroll"&&L.fit==="original"&&k)for(let n of k.querySelectorAll(".he-reader-simg[data-natw]")){let o=Number(n.dataset.natw||"0");o>0&&(n.style.width=`${Math.round(o*W)}px`)}nt()}async function Zr(){let e=S;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{Ot("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function Qr(){S&&(S.dataset.mode=L.mode,S.dataset.fit=L.fit,S.style.setProperty("--he-zoom",String(W)),L.mode==="scroll"?ls():Vr(),Xr(),nt())}async function Kn(){try{let e=await $e();L={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:G(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}S&&Qr()}function Jn(){if(ze&&(window.removeEventListener("keydown",ze,!0),ze=null),Pe){try{chrome.storage.onChanged.removeListener(Pe)}catch{}Pe=null}Ae?.disconnect(),Ae=null,window.clearTimeout(qt),qt=0,Oe&&(window.cancelAnimationFrame(Oe),Oe=0),qe&&(window.removeEventListener("resize",qe),qe=null),Ne.clear(),ie.length=0,S?.remove(),S=null,be=null,k=null,z=null,se=null,Ie=null,O=[],C=0,tt="",Ce=!1,jn=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function gs(e,t=0){let n=e.files.map(r=>r.url).filter(Boolean);if(n.length===0)return;if(O=n,tt=e.title,C=G(t,0,n.length-1),ts().classList.add("on"),document.documentElement.classList.add("he-reading"),Qr(),Kn(),ze||(ze=r=>{if(!S)return;let a=r.target;if(!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))){if(r.key==="Escape"){r.preventDefault(),Jn();return}if(L.shortcuts)switch(r.key){case"ArrowRight":case"PageDown":case" ":r.preventDefault(),L.mode==="scroll"?k?.scrollBy({top:window.innerHeight*.9}):me(1);break;case"ArrowLeft":case"PageUp":r.preventDefault(),L.mode==="scroll"?k?.scrollBy({top:-window.innerHeight*.9}):me(-1);break;case"Home":r.preventDefault(),Wn(0);break;case"End":r.preventDefault(),Wn(O.length-1);break;case"+":case"=":r.preventDefault(),Ft(W+zt);break;case"-":case"_":r.preventDefault(),Ft(W-zt);break;case"f":case"F":r.preventDefault(),Zr();break;default:break}}},window.addEventListener("keydown",ze,!0)),!Pe){Pe=(r,a)=>{a!=="local"||!r.settings||!S||Kn()};try{chrome.storage.onChanged.addListener(Pe)}catch{Pe=null}}qe||(qe=()=>Xr(),window.addEventListener("resize",qe))}var ea=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function hs(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let o=Array.from(t.children).indexOf(n);return o>0?o:0}var Kr=!1;function ps(e){if(!ta)return;let n=e.target?.closest?.(ea);if(!n)return;let o=window.__heGallery;!o||o.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),gs(o,hs(n)))}var ta=!1;function ms(){let e=window.__heGallery;return!!e&&e.files.length>0}function Gt(e){ta=e,Kr||(document.addEventListener("click",ps,!0),Kr=!0,Kn()),!e&&S&&Jn();let t=e&&ms();for(let n of document.querySelectorAll(ea))t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked}var bs=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,vs=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,Xn=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,ys=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function na(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!bs.test(t.hostname)}catch{return!1}}function Bt(e){return e.id&&ys.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function _s(e){let t=e.tagName;if(t==="SCRIPT"){let o=e.src||e.getAttribute("src")||"";return o?vs.test(o)?!0:na(o):!1}if(t==="IFRAME"){let o=e;if(Bt(o))return!1;if(o.id&&/__clb|ad/i.test(o.id)||o.title&&/offer|ad|sponsor|promo/i.test(o.title))return!0;let r=o.src||o.getAttribute("src")||o.getAttribute("data-src")||"";if(r&&na(r))return!0;let a=o.getBoundingClientRect();return!r&&(a.width<=1||a.height<=1)||!r&&a.width===0&&a.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(Xn.test(n)||Xn.test(e.id))return!0;for(let o of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(o))return!0;return!1}function xs(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||Bt(t))return;let o=t.parentElement;t.remove(),t=o}}function oa(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(o=>{Bt(o)||_s(o)&&t.push(o)}),e.querySelectorAll("div, section, aside").forEach(o=>{if(Bt(o))return;let r=typeof o.className=="string"?o.className:"";r&&Xn.test(r)&&o.querySelector("iframe, script, ins")&&t.push(o)});let n=0;for(let o of t){if(!o.isConnected)continue;let r=o.parentElement;o.remove(),n+=1,r&&xs(r)}return{removed:n}}function Vn(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var Ut="hitomi-enhancer-sidebar",Yt="hitomi-enh-btn",ra="hitomi-enhancer-page-css",la=1460,Jt=360,rt=960,_=structuredClone(F),H=null,x=null,eo={total:0,visible:0,types:{},languages:{}},ca=!1,Y=null,ve=null,V=!1,da={top:0,left:0},ws=null,Wt=[],ua=[],ye=()=>window.innerWidth>=la,ks=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==ge||t?.type!=="hitomi-enhancer:gallery"||(H=t,window.__heGallery=H,ua.splice(0).forEach(n=>n(H)),pr(document,H),Gt(_.enhance.readerOverlay),_.enabled&&Fr(H,Math.min(12,_.reader.preload+3)))});function to(e=1500){return H&&H.fileCount>0?Promise.resolve(H):(window.postMessage({channel:ge,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(H),e);ua.push(o=>{window.clearTimeout(n),t(o)})}))}function fa(){if(document.getElementById(ra))return;let e=document.createElement("style");e.id=ra,e.textContent=`
#${Ut}{position:fixed;z-index:1000;display:none;background:#fff}
#${Ut}.he-embedded{display:block;top:0;right:0;width:${Jt}px;height:100vh}
#${Ut}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Jt}px}
@media (max-width:${la-1}px){body.he-sidebar-on{padding-right:0}}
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
`,document.head.appendChild(e)}function Es(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function no(){if(Y?.isConnected&&ve)return;Y=document.createElement("aside"),Y.id=Ut,document.body.appendChild(Y);let e=Y.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(er),e.adoptedStyleSheets=[t],Es(e),ve=document.createElement("div"),ve.style.height="100%",e.appendChild(ve)}function _e(){if(!Y)return;let e=ye(),t=e?_.ui.sidebarOpen:V;Y.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!ks())}function Kt(){let e=document.documentElement,t=window.innerWidth<rt,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-fluid",window.innerWidth>=rt),n}function Z(){if(!ve)return;let e=ye();if(!(e?_.ui.sidebarOpen:V)){cn(null,ve);return}cn(i(Qo,{settings:_,stats:eo,gallery:H,pageTags:Wt,labelTag:n=>$t(n,"tag",_.translate),progress:x,mode:e?"embedded":"drawer",position:da,onPatch:n=>{_=n(_),Se(_),_e(),it(),Z()},onReplace:n=>{_=n,Se(_),_e(),it(),Z()},onDownload:()=>void ya(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(_={..._,ui:{..._.ui,sidebarOpen:!1}},Se(_)):V=!1,_e(),Z()}}),ve)}function Ss(e){if(no(),ye())_={..._,ui:{..._.ui,sidebarOpen:!_.ui.sidebarOpen}},Se(_);else{let t=e.getBoundingClientRect();da={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Jt),window.innerWidth-Jt-8))},V=!V}_e(),Z(),!H&&Zn()&&to().then(()=>Z())}function ga(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Zn(){return/-\d+\.html$/.test(location.pathname)}function ot(){let e=window.innerWidth<rt,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let o=document.getElementById(Yt);if(o){if(e?o.previousElementSibling===n:o.parentElement===t)return;o.remove()}let r=document.createElement("li");r.id=Yt;let a=document.createElement("a");a.textContent=ga()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",l=>{l.preventDefault(),Ss(a)}),r.appendChild(a),e?(r.style.cssText="display:block;margin:0 0 0 4px;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(r)):(t.appendChild(r),r.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function Ts(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function Ls(){return ga()?"\u4E0B\u8F7D":"Download"}function ha(e,t){e.textContent!==t&&(e.textContent=t)}function Qn(e){let t=document.querySelector("#dl-button");t&&ha(t.querySelector("h1")??t,e)}var aa=0,at=!1,Fe="";function oo(){return x?`${x.active?1:0}|${x.cancelled?1:0}|${x.total}|${x.done}|${x.failed}|${x.phase??""}`:""}function Cs(e){window.clearTimeout(aa),at=!0,Qn(e),aa=window.setTimeout(()=>{at=!1,Fe=oo(),ro(),io()},3e3)}function ro(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=oo();if(x?.active){Fe=t,Qn("\u53D6\u6D88\u4E0B\u8F7D");return}if(!at){if(x&&x.total>0&&t!==Fe){Fe=t,Cs(x.cancelled?"\u5DF2\u53D6\u6D88":x.failed>0?`\u5931\u8D25 ${x.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Fe=t,Qn(Ls())}}function Ps(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(a=>a.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let o=n.querySelector(":scope > .ui-progressbar-value");o||(o=document.createElement("div"),o.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(o));let r=e.querySelector(":scope > .he-dlt");return r||(r=document.createElement("span"),r.className="he-dlt",e.appendChild(r)),{wrap:n,fill:o,text:r}}function pa(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let o=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!o){let r=document.createElement("div");r.className="ui-progressbar-overlay",t.appendChild(r)}}else o&&o.remove()}function As(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function ao(){x?.active&&chrome.runtime.sendMessage({type:`${ge}:cancel-download`}).catch(()=>{})}function ma(){return!!x?.active||at}function ba(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function ia(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",o=>{o.preventDefault(),o.stopPropagation(),ao()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function Ms(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function Hs(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{x?.active&&(t.target?.closest?.(".he-dl-cancel")||Ms(t)&&(t.preventDefault(),ao()))},!0))}function io(){let e=document.querySelector("#progressbar");if(!e)return;Hs();let t=!!x?.active;if(ba(ma()),!(!!x&&(t||at))){e.style.display!=="none"&&(e.style.display="none"),ia(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let o=Ps(e);if(!o||!x)return;let r=x.total?Math.round(x.done/x.total*100):0,a=As(x),l=a||!x.active&&!x.cancelled?"100%":`${r}%`,c=`${x.done}/${x.total}`,u=x.active?x.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:x.cancelled?"\u5DF2\u53D6\u6D88":x.failed>0?`\u5931\u8D25 ${x.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";o.fill.style.width!==l&&(o.fill.style.width=l),pa(o.wrap,o.fill,a),ia(e,t),ha(o.text,u),x.lastError?e.title!==x.lastError&&(e.title=x.lastError):e.title&&e.removeAttribute("title")}function sa(){let e=document.querySelector("#dl-button");e&&(e.dataset.heHooked!=="1"&&(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",t=>{if(t.preventDefault(),t.stopImmediatePropagation(),x?.active){ao();return}ya()},!0)),ro(),ba(ma()))}function va(){if(!_.adblock.enabled){Vn(!1,0);return}try{let t=oa(document);Vn(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function $s(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(o=>o.remove());let n=t.querySelector(".ui-progressbar");n&&pa(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Ds(){document.getElementById(Yt)?.remove(),Y?.remove(),Y=null,ve=null;try{Gt(!1),Gn(!1),$s()}catch{}document.documentElement.classList.remove("he-reading"),document.documentElement.dataset.heOff="1"}var jt=!0;function it(){try{if(!_.enabled){jt&&(jt=!1,Ds());return}jt||(jt=!0,delete document.documentElement.dataset.heOff,no(),ot()),Tn(),fa(),Kt()&&ot(),va();let e=En(document,_);eo=e.stats,ca=e.allHidden,Sn(document,_.highlight),mr(document,_.enhance),Wt=lr(document).map(t=>({...t,label:$t(t.slug,t.kind,_.translate)})),Gn(_.enhance.seamless,_.enhance.seamlessPages),Gt(_.enhance.readerOverlay),Mr(document,_.translate).then(()=>{Wt=Wt.map(t=>({...t,label:$t(t.slug,t.kind,_.translate)})),(ye()?_.ui.sidebarOpen:V)&&Z()}),cr(),(ye()?_.ui.sidebarOpen:V)&&Z(),Ns()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Rs(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(o=>!o.querySelector("a"))?.nextElementSibling?.querySelector("a")}function Ns(){if(!_.filter.enabled||!_.filter.autoNext||!ca||!Rs())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function ya(){if(H||(H=await to(2e3)),!H)return;let t=(_.download.format==="avif"&&H.filesAvif.some(n=>n.url)?H.filesAvif:H.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:H.title,files:t,concurrency:_.download.concurrency,archive:_.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(Zn()&&!H&&(H=await to(2e3)),n({gallery:H,stats:eo,isDetail:Zn()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(x=e.downloadProgress.newValue??null,ro(),io()),e.settings&&(_=Je(e.settings.newValue),it(),_e()))});async function Is(){_=await $e(),x=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Fe=oo(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(c=>{ws=c?.windowId??null}).catch(()=>{}),Tn(),fa(),ir(),Ts(),no(),Kt(),ot(),sa(),io(),_e(),Z(),it();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{if(t=0,!_.enabled)return;ot(),sa(),va();let c=document.querySelector(".gallery-content");if(!c)return;let u=c.children.length;u!==n&&(n=u,hr(),it())},250))}).observe(document.body,{childList:!0,subtree:!0});let r=0,a=ye(),l=window.innerWidth<rt;window.addEventListener("resize",()=>{window.clearTimeout(r),r=window.setTimeout(()=>{let c=ye(),u=window.innerWidth<rt;c!==a&&(a=c,V=!1),(u!==l||c!==l)&&(l=u,Kt(),ot()),Kt(),_e(),Z()},200)}),document.addEventListener("click",c=>{if(ye()||!V)return;let u=c.composedPath();if(Y&&u.includes(Y))return;let d=document.getElementById(Yt);d&&u.includes(d)||(V=!1,_e(),Z())},!0)}Is();})();
