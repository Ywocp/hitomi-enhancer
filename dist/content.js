"use strict";(()=>{var ge,y,Ze,pn,U,Ve,Qe,et,Te,ce,ee,tt,Pe,Se,Ce,hn,fe={},pe=[],gn=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,me=Array.isArray;function z(e,t){for(var n in t)e[n]=t[n];return e}function Le(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function mn(e,t,n){var o,r,a,i={};for(a in t)a=="key"?o=t[a]:a=="ref"?r=t[a]:i[a]=t[a];if(arguments.length>2&&(i.children=arguments.length>3?ge.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)i[a]===void 0&&(i[a]=e.defaultProps[a]);return de(e,i,o,r,null)}function de(e,t,n,o,r){var a={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++Ze,__i:-1,__u:0};return r==null&&y.vnode!=null&&y.vnode(a),a}function B(e){return e.children}function ue(e,t){this.props=e,this.context=t}function Y(e,t){if(t==null)return e.__?Y(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Y(e):null}function _n(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],r=[],a=z({},t);a.__v=t.__v+1,y.vnode&&y.vnode(a),Me(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??Y(t),!!(32&t.__u),r),a.__v=t.__v,a.__.__k[a.__i]=a,it(o,a,r),t.__e=t.__=null,a.__e!=n&&nt(a)}}function nt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),nt(e)}function Ye(e){(!e.__d&&(e.__d=!0)&&U.push(e)&&!he.__r++||Ve!=y.debounceRendering)&&((Ve=y.debounceRendering)||Qe)(he)}function he(){try{for(var e,t=1;U.length;)U.length>t&&U.sort(et),e=U.shift(),t=U.length,_n(e)}finally{U.length=he.__r=0}}function ot(e,t,n,o,r,a,i,c,f,u,p){var _,s,h,x,v,E,w=o&&o.__k||pe,m=t.length;for(f=bn(n,t,w,f,m),_=0;_<m;_++)(h=n.__k[_])!=null&&(s=h.__i!=-1&&w[h.__i]||fe,h.__i=_,E=Me(e,h,s,r,a,i,c,f,u,p),x=h.__e,h.ref&&s.ref!=h.ref&&(s.ref&&He(s.ref,null,h),p.push(h.ref,h.__c||x,h)),v==null&&x!=null&&(v=x),4&h.__u?(f=rt(h,f,e),s.__e&&(s.__e=null)):typeof h.type=="function"&&E!==void 0?f=E:x&&(f=x.nextSibling),h.__u&=-7);return n.__e=v,f}function bn(e,t,n,o,r){var a,i,c,f,u,p=n.length,_=p,s=0;for(e.__k=new Array(r),a=0;a<r;a++)(i=t[a])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[a]=de(null,i,null,null,null):me(i)?i=e.__k[a]=de(B,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[a]=de(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[a]=i,f=a+s,i.__=e,i.__b=e.__b+1,c=null,(u=i.__i=vn(i,n,f,_))!=-1&&(_--,(c=n[u])&&(c.__u|=2)),c==null||c.__v==null?(u==-1&&(r>p?s--:r<p&&s++),typeof i.type!="function"&&(i.__u|=4)):u!=f&&(u==f-1?s--:u==f+1?s++:(u>f?s--:s++,i.__u|=4))):e.__k[a]=null;if(_)for(a=0;a<p;a++)(c=n[a])!=null&&!(2&c.__u)&&(c.__e==o&&(o=Y(c)),st(c,c));return o}function rt(e,t,n){var o,r;if(typeof e.type=="function"){for(o=e.__k,r=0;o&&r<o.length;r++)o[r]&&(o[r].__=e,t=rt(o[r],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Y(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function vn(e,t,n,o){var r,a,i,c=e.key,f=e.type,u=t[n],p=u!=null&&(2&u.__u)==0;if(u===null&&c==null||p&&c==u.key&&f==u.type)return n;if(o>(p?1:0)){for(r=n-1,a=n+1;r>=0||a<t.length;)if((u=t[i=r>=0?r--:a++])!=null&&!(2&u.__u)&&c==u.key&&f==u.type)return i}return-1}function Ke(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||gn.test(t)?n:n+"px"}function se(e,t,n,o,r){var a,i;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Ke(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Ke(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(tt,"$1")),i=t.toLowerCase(),t=i in e||t=="onFocusOut"||t=="onFocusIn"?i.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?o?n[ee]=o[ee]:(n[ee]=Pe,e.addEventListener(t,a?Ce:Se,a)):e.removeEventListener(t,a?Ce:Se,a);else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Xe(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[ce]==null)t[ce]=Pe++;else if(t[ce]<n[ee])return;return n(y.event?y.event(t):t)}}}function Me(e,t,n,o,r,a,i,c,f,u){var p,_,s,h,x,v,E,w,m,M,I,q,d,g,P,D,H=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),a=[c=t.__e=n.__e]),(p=y.__b)&&p(t);e:if(typeof H=="function"){_=i.length;try{if(m=t.props,M=H.prototype&&H.prototype.render,I=(p=H.contextType)&&o[p.__c],q=p?I?I.props.value:p.__:o,n.__c?w=(s=t.__c=n.__c).__=s.__E:(M?t.__c=s=new H(m,q):(t.__c=s=new ue(m,q),s.constructor=H,s.render=xn),I&&I.sub(s),s.state||(s.state={}),s.__n=o,h=s.__d=!0,s.__h=[],s._sb=[]),M&&s.__s==null&&(s.__s=s.state),M&&H.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=z({},s.__s)),z(s.__s,H.getDerivedStateFromProps(m,s.__s))),x=s.props,v=s.state,s.__v=t,h)M&&H.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),M&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(M&&H.getDerivedStateFromProps==null&&m!==x&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(m,q),t.__v==n.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(m,s.__s,q)===!1){t.__v!=n.__v&&(s.props=m,s.state=s.__s,s.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(X){X&&(X.__=t)}),pe.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&i.push(s),c=Y(n);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(m,s.__s,q),M&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(x,v,E)})}if(s.context=q,s.props=m,s.__P=e,s.__e=!1,d=y.__r,g=0,M)s.state=s.__s,s.__d=!1,d&&d(t),p=s.render(s.props,s.state,s.context),pe.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,d&&d(t),p=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++g<25);s.state=s.__s,s.getChildContext!=null&&(o=z(z({},o),s.getChildContext())),M&&!h&&s.getSnapshotBeforeUpdate!=null&&(E=s.getSnapshotBeforeUpdate(x,v)),P=p!=null&&p.type===B&&p.key==null?lt(p.props.children):p,c=ot(e,me(P)?P:[P],t,n,o,r,a,i,c,f,u),s.base=t.__e,t.__u&=-161,s.__h.length&&i.push(s),w&&(s.__E=s.__=null)}catch(X){if(i.length=_,t.__v=null,f||a!=null){if(X.then){for(t.__u|=f?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;a!=null&&(a[a.indexOf(c)]=null),t.__e=c}else if(a!=null)for(D=a.length;D--;)Le(a[D])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),X.then||at(t),y.__e(X,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=yn(n.__e,t,n,o,r,a,i,f,u);return(p=y.diffed)&&p(t),128&t.__u?void 0:c}function at(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(at))}function it(e,t,n){for(var o=0;o<n.length;o++)He(n[o],n[++o],n[++o]);y.__c&&y.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(a){a.call(r)})}catch(a){y.__e(a,r.__v)}})}function lt(e){return typeof e!="object"||e==null||e.__b>0?e:me(e)?e.map(lt):e.constructor!==void 0?null:z({},e)}function yn(e,t,n,o,r,a,i,c,f){var u,p,_,s,h,x,v,E=n.props||fe,w=t.props,m=t.type;if(m=="svg"?r="http://www.w3.org/2000/svg":m=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),a!=null){for(u=0;u<a.length;u++)if((h=a[u])&&"setAttribute"in h==!!m&&(m?h.localName==m:h.nodeType==3)){e=h,a[u]=null;break}}if(e==null){if(m==null)return document.createTextNode(w);e=document.createElementNS(r,m,w.is&&w),c&&(y.__m&&y.__m(t,a),c=!1),a=null}if(m==null)E===w||c&&e.data==w||(e.data=w);else{if(a=m=="textarea"&&w.defaultValue!=null?null:a&&ge.call(e.childNodes),!c&&a!=null)for(E={},u=0;u<e.attributes.length;u++)E[(h=e.attributes[u]).name]=h.value;for(u in E)h=E[u],u=="dangerouslySetInnerHTML"?_=h:u=="children"||u in w||u=="value"&&"defaultValue"in w||u=="checked"&&"defaultChecked"in w||se(e,u,null,h,r);for(u in w)h=w[u],u=="children"?s=h:u=="dangerouslySetInnerHTML"?p=h:u=="value"?x=h:u=="checked"?v=h:c&&typeof h!="function"||E[u]===h||se(e,u,h,E[u],r);if(p)c||_&&(p.__html==_.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(_&&(e.innerHTML=""),ot(t.type=="template"?e.content:e,me(s)?s:[s],t,n,o,m=="foreignObject"?"http://www.w3.org/1999/xhtml":r,a,i,a?a[0]:n.__k&&Y(n,0),c,f),a!=null)for(u=a.length;u--;)Le(a[u]);c&&m!="textarea"||(u="value",m=="progress"&&x==null?e.removeAttribute("value"):x!=null&&(x!==e[u]||m=="progress"&&!x||m=="option"&&x!=E[u])&&se(e,u,x,E[u],r),u="checked",v!=null&&v!=e[u]&&se(e,u,v,E[u],r))}return e}function He(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(r){y.__e(r,n)}}function st(e,t,n){var o,r;if(y.unmount&&y.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||He(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(a){y.__e(a,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(r=0;r<o.length;r++)o[r]&&st(o[r],t,n||typeof e.type!="function");n||Le(e.__e),e.__c=e.__=e.__e=void 0}function xn(e,t,n){return this.constructor(e,n)}function Ae(e,t,n){var o,r,a,i;t==document&&(t=document.documentElement),y.__&&y.__(e,t),r=(o=typeof n=="function")?null:n&&n.__k||t.__k,a=[],i=[],Me(t,e=(!o&&n||t).__k=mn(B,null,[e]),r||fe,fe,t.namespaceURI,!o&&n?[n]:r?null:t.firstChild?ge.call(t.childNodes):null,a,!o&&n?n:r?r.__e:t.firstChild,o,i),it(a,e,i),e.props.children=null}ge=pe.slice,y={__e:function(e,t,n,o){for(var r,a,i;t=t.__;)if((r=t.__c)&&!r.__)try{if((a=r.constructor)&&a.getDerivedStateFromError!=null&&(r.setState(a.getDerivedStateFromError(e)),i=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,o||{}),i=r.__d),i)return r.__E=r}catch(c){e=c}throw e}},Ze=0,pn=function(e){return e!=null&&e.constructor===void 0},ue.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=z({},this.state),typeof e=="function"&&(e=e(z({},n),this.props)),e&&z(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ye(this))},ue.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ye(this))},ue.prototype.render=B,U=[],Qe=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,et=function(e,t){return e.__v.__b-t.__v.__b},he.__r=0,Te=Math.random().toString(8),ce="__d"+Te,ee="__a"+Te,tt=/(PointerCapture)$|Capture$/i,Pe=0,Se=Xe(!1),Ce=Xe(!0),hn=0;var be,T,Ne,ct,ve=0,_t=[],C=y,dt=C.__b,ut=C.__r,ft=C.diffed,pt=C.__c,ht=C.unmount,gt=C.__;function bt(e,t){C.__h&&C.__h(T,e,ve||t),ve=0;var n=T.__H||(T.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function te(e){return ve=1,wn(yt,e)}function wn(e,t,n){var o=bt(be++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):yt(void 0,t),function(c){var f=o.__N?o.__N[0]:o.__[0],u=o.t(f,c);f!==u&&(o.__N=[u,o.__[1]],o.__c.setState({}))}],o.__c=T,!T.__f)){var r=function(c,f,u){if(!o.__c.__H)return!0;var p=!1,_=o.__c.props!==c;if(o.__c.__H.__.some(function(h){if(h.__N){p=!0;var x=h.__[0];h.__=h.__N,h.__N=void 0,x!==h.__[0]&&(_=!0)}}),a){var s=a.call(this,c,f,u);return p?s||_:s}return!p||_};T.__f=!0;var a=T.shouldComponentUpdate,i=T.componentWillUpdate;T.componentWillUpdate=function(c,f,u){if(this.__e){var p=a;a=void 0,r(c,f,u),a=p}i&&i.call(this,c,f,u)},T.shouldComponentUpdate=r}return o.__N||o.__}function vt(e){return ve=5,kn(function(){return{current:e}},[])}function kn(e,t){var n=bt(be++,7);return Sn(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function En(){for(var e;e=_t.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(_e),t.__h.some(De),t.__h=[]}catch(n){t.__h=[],C.__e(n,e.__v)}}}C.__b=function(e){T=null,dt&&dt(e)},C.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),gt&&gt(e,t)},C.__r=function(e){ut&&ut(e),be=0;var t=(T=e.__c).__H;t&&(Ne===T?(t.__h=[],T.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(_e),t.__h.some(De),t.__h=[],be=0)),Ne=T},C.diffed=function(e){ft&&ft(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(_t.push(t)!==1&&ct===C.requestAnimationFrame||((ct=C.requestAnimationFrame)||Tn)(En)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Ne=T=null},C.__c=function(e,t){t.some(function(n){try{n.__h.some(_e),n.__h=n.__h.filter(function(o){return!o.__||De(o)})}catch(o){t.some(function(r){r.__h&&(r.__h=[])}),t=[],C.__e(o,n.__v)}}),pt&&pt(e,t)},C.unmount=function(e){ht&&ht(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{_e(o)}catch(r){t=r}}),n.__H=void 0,t&&C.__e(t,n.__v))};var mt=typeof requestAnimationFrame=="function";function Tn(e){var t,n=function(){clearTimeout(o),mt&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);mt&&(t=requestAnimationFrame(n))}function _e(e){var t=T,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),T=t}function De(e){var t=T;e.__c=e.__(),T=t}function Sn(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function yt(e,t){return typeof t=="function"?t(e):t}var Re="hitomi-enhancer",xt=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],wt=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"Albanian"},{key:"arabic",label:"Arabic"},{key:"bulgarian",label:"Bulgarian"},{key:"catalan",label:"Catalan"},{key:"cebuano",label:"Cebuano"},{key:"czech",label:"Czech"},{key:"danish",label:"Danish"},{key:"dutch",label:"Dutch"},{key:"esperanto",label:"Esperanto"},{key:"estonian",label:"Estonian"},{key:"finnish",label:"Finnish"},{key:"french",label:"French"},{key:"german",label:"German"},{key:"greek",label:"Greek"},{key:"hebrew",label:"Hebrew"},{key:"hungarian",label:"Hungarian"},{key:"indonesian",label:"Indonesian"},{key:"italian",label:"Italian"},{key:"latin",label:"Latin"},{key:"mongolian",label:"Mongolian"},{key:"norwegian",label:"Norwegian"},{key:"persian",label:"Persian"},{key:"polish",label:"Polish"},{key:"portuguese",label:"Portuguese"},{key:"romanian",label:"Romanian"},{key:"russian",label:"Russian"},{key:"slovak",label:"Slovak"},{key:"spanish",label:"Spanish"},{key:"swedish",label:"Swedish"},{key:"tagalog",label:"Tagalog"},{key:"thai",label:"Thai"},{key:"turkish",label:"Turkish"},{key:"ukrainian",label:"Ukrainian"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"Vietnamese"}],R={filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[]},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,wheelNav:!1,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto"},ui:{sidebarOpen:!0}};function ye(e){return e.split(/[,，\n]+/).map(t=>t.trim().toLowerCase()).filter(Boolean)}function kt(e,t,n){return Math.min(Math.max(e,t),n)}function Et(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[o,r]of Object.entries(t)){let a=e[o];Array.isArray(a)?n[o]=Array.isArray(r)?r:a:a&&typeof a=="object"?n[o]=Et(a,r):r!==void 0&&(n[o]=r)}return n}function Cn(e){let t=e.filter??{};return{...structuredClone(R),filter:{...R.filter,enabled:!!t.enabled,blacklist:Array.isArray(t.blacklist)?t.blacklist:[],types:[]},download:{format:e.preferFormat==="avif"?"avif":"webp",concurrency:kt(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function ne(e){if(!e||typeof e!="object")return structuredClone(R);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return Cn(t);let n=Et(structuredClone(R),t);return n.download.concurrency=kt(Number(n.download.concurrency)||8,1,512),n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n}async function Tt(){try{let e=await chrome.storage.local.get("settings");return ne(e.settings)}catch{return structuredClone(R)}}async function oe(e){try{await chrome.storage.local.set({settings:e})}catch{}}var Pn=0,Lo=Array.isArray;function l(e,t,n,o,r,a){t||(t={});var i,c,f=t;if("ref"in f)for(c in f={},t)c=="ref"?i=t[c]:f[c]=t[c];var u={type:e,props:f,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Pn,__i:-1,__u:0,__source:r,__self:a};if(typeof e=="function"&&(i=e.defaultProps))for(c in i)f[c]===void 0&&(f[c]=i[c]);return y.vnode&&y.vnode(u),u}var Ln=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}];function A({checked:e,onChange:t}){return l("label",{class:"sw",children:[l("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),l("i",{})]})}function xe(e){return l("span",{class:"num",children:[l("input",{type:"number",value:e.value,min:e.min,max:e.max,step:e.step??1,onInput:t=>e.onChange(Number(t.target.value)||0)}),e.suffix?l("em",{children:e.suffix}):null]})}function St(e){return l("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),o=e.counts?.[t.key];return l("button",{class:n?"chip on":"chip",onClick:()=>e.onToggle(t.key),children:[t.label,o?l("em",{children:o}):null]},t.key)})})}function Ct(e){let[t,n]=te("filter"),[o,r]=te(""),[a,i]=te(!1),c=vt(null),[f,u]=te("");function p(){let d={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},g=new Blob([JSON.stringify(d,null,2)],{type:"application/json"}),P=URL.createObjectURL(g),D=document.createElement("a");D.href=P,D.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,D.click(),window.setTimeout(()=>URL.revokeObjectURL(P),4e3),u("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function _(d){let g=d.target,P=g.files?.[0];if(g.value="",!!P)try{let D=JSON.parse(await P.text()),H=ne(D.settings??D);e.onReplace(H),u("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{u("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let s=e.settings,{stats:h,gallery:x,progress:v}=e,E=v&&v.total>0?Math.round(v.done/v.total*100):0,w=(d,g)=>e.onPatch(P=>({...P,filter:{...P.filter,[d]:g}})),m=(d,g)=>e.onPatch(P=>({...P,enhance:{...P.enhance,[d]:g}})),M=(d,g)=>d.includes(g)?d.filter(P=>P!==g):[...d,g],I=wt.filter(d=>!o||d.label.toLowerCase().includes(o.toLowerCase())||d.key.includes(o.toLowerCase())),q=a||o?I:I.slice(0,8);return l("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[l("div",{class:"hd",children:[l("h2",{children:"Hitomi \u589E\u5F3A"}),l("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]}),l("div",{class:"tabs",children:Ln.map(d=>l("button",{class:t===d.id?"tab on":"tab",onClick:()=>n(d.id),children:d.label},d.id))}),t==="filter"?l("div",{class:"bd",children:[l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),l(A,{checked:s.filter.enabled,onChange:d=>w("enabled",d)})]}),l("div",{class:"stat",children:["\u663E\u793A ",h.visible," / ",h.total]}),l("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",l("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),l(St,{options:xt.map(d=>({key:d.key,label:d.label})),selected:s.filter.types,counts:h.types,onToggle:d=>w("types",M(s.filter.types,d))}),l("div",{class:"sec",children:["\u8BED\u8A00",l("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),l("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\u2026",value:o,onInput:d=>r(d.target.value)}),l(St,{options:q.map(d=>({key:d.key,label:d.label})),selected:s.filter.languages,counts:h.languages,onToggle:d=>w("languages",M(s.filter.languages,d))}),!a&&!o?l("button",{class:"more",onClick:()=>i(!0),children:["\u5C55\u5F00\u5168\u90E8 ",I.length," \u79CD\u8BED\u8A00"]}):null,l("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",l("em",{children:"0 = \u4E0D\u9650"})]}),l("div",{class:"row",children:[l(xe,{value:s.filter.minPages,min:0,max:9999,onChange:d=>w("minPages",d)}),l("span",{class:"dash",children:"\u2014"}),l(xe,{value:s.filter.maxPages,min:0,max:9999,onChange:d=>w("maxPages",d)})]}),l("div",{class:"sec",children:"\u6807\u7B7E\u9ED1\u540D\u5355"}),l("textarea",{placeholder:"\u4F8B\uFF1Asole male, guro, \u7537\u6027\u5411",defaultValue:s.filter.blacklist.join(", "),onInput:d=>w("blacklist",ye(d.target.value))}),l("div",{class:"hint",children:"\u5339\u914D\u6807\u7B7E / \u4F5C\u8005 / \u7CFB\u5217 / \u89D2\u8272 / \u7C7B\u578B / \u8BED\u8A00\uFF0C\u652F\u6301\u88F8\u540D\uFF08apron\uFF09\u548C\u5168 slug\uFF08female:apron\uFF09\u3002"}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),l(A,{checked:s.filter.autoNext,onChange:d=>w("autoNext",d)})]})]}):null,t==="highlight"?l("div",{class:"bd",children:[l("div",{class:"sec",children:["\u559C\u597D\u6807\u7B7E",l("em",{children:"\u7EFF\u8272\u9AD8\u4EAE"})]}),l("textarea",{placeholder:"\u4F8B\uFF1Afemales only, stockings",defaultValue:s.highlight.favorite.join(", "),onInput:d=>e.onPatch(g=>({...g,highlight:{...g.highlight,favorite:ye(d.target.value)}}))}),l("div",{class:"sec",children:["\u538C\u6076\u6807\u7B7E",l("em",{children:"\u7EA2\u8272\u9AD8\u4EAE"})]}),l("textarea",{placeholder:"\u4F8B\uFF1Aguro, scat",defaultValue:s.highlight.disliked.join(", "),onInput:d=>e.onPatch(g=>({...g,highlight:{...g.highlight,disliked:ye(d.target.value)}}))}),l("div",{class:"hint",children:["\u652F\u6301 ",l("code",{children:"a & b"}),"\uFF08\u540C\u65F6\u6EE1\u8DB3\uFF09\u4E0E ",l("code",{children:"a | b"}),"\uFF08\u4EFB\u4E00\u6EE1\u8DB3\uFF09\uFF0C\u4F8B\u5982 ",l("code",{children:"stockings & maid | kimono"}),"\u3002"]})]}):null,t==="enhance"?l("div",{class:"bd",children:[l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),l(A,{checked:s.enhance.expandTags,onChange:d=>m("expandTags",d)})]}),l("div",{class:"hint",children:"\u5217\u8868\u5361\u7247\u9ED8\u8BA4\u53EA\u663E\u793A 10 \u4E2A\u6807\u7B7E\uFF0C\u5F00\u542F\u540E\u79FB\u9664\u672B\u5C3E\u7701\u7565\u53F7\u5E76\u5168\u90E8\u5C55\u5F00\u3002"}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),l(A,{checked:s.enhance.showPages,onChange:d=>m("showPages",d)})]}),l("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),l(A,{checked:s.enhance.previewNewTab,onChange:d=>m("previewNewTab",d)})]}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),l(A,{checked:s.enhance.pageJump,onChange:d=>m("pageJump",d)})]}),l("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u6EDA\u8F6E\u5FEB\u6ED1\u81EA\u52A8\u7FFB\u9875"}),l(A,{checked:s.enhance.wheelNav,onChange:d=>m("wheelNav",d)})]}),l("div",{class:"hint",children:"\u6EDA\u5230\u5E95\u90E8\u7FFB\u9875\u6761\u53EF\u89C1\u65F6\uFF0C\u8FDE\u7EED\u4E24\u6B21\u5FEB\u901F\u4E0B\u6ED1\u76F4\u63A5\u8FDB\u5165\u4E0B\u4E00\u9875\u3002"})]}):null,t==="translate"?l("div",{class:"bd",children:[l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),l(A,{checked:s.translate.ui,onChange:d=>e.onPatch(g=>({...g,translate:{...g.translate,ui:d}}))})]}),l("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),l(A,{checked:s.translate.tags,onChange:d=>e.onPatch(g=>({...g,translate:{...g.translate,tags:d}}))})]}),l("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),l(A,{checked:s.translate.titles,onChange:d=>e.onPatch(g=>({...g,translate:{...g.translate,titles:d}}))})]}),l("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),l("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),l("div",{class:"seg",children:[l("button",{class:s.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(d=>({...d,translate:{...d.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),l("button",{class:s.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(d=>({...d,translate:{...d.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),l("button",{class:s.translate.target==="en"?"on":"",onClick:()=>e.onPatch(d=>({...d,translate:{...d.translate,target:"en"}})),children:"English"})]}),l("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),l("div",{class:"seg",children:[l("button",{class:s.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(d=>({...d,translate:{...d.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),l("button",{class:s.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(d=>({...d,translate:{...d.translate,provider:"bing"}})),children:"Bing"}),l("button",{class:s.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(d=>({...d,translate:{...d.translate,provider:"google"}})),children:"Google"})]}),l("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"})]}):null,t==="download"?l("div",{class:"bd",children:[l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),l("span",{class:"meta",children:x?`${x.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u683C\u5F0F"}),l("div",{class:"seg",children:[l("button",{class:s.download.format==="webp"?"on":"",onClick:()=>e.onPatch(d=>({...d,download:{...d.download,format:"webp"}})),children:"webp"}),l("button",{class:s.download.format==="avif"?"on":"",onClick:()=>e.onPatch(d=>({...d,download:{...d.download,format:"avif"}})),children:"avif"})]})]}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),l(A,{checked:s.download.archive==="zip",onChange:d=>e.onPatch(g=>({...g,download:{...g.download,archive:d?"zip":"none"}}))})]}),l("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",l("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),l(xe,{value:s.download.concurrency,min:1,max:512,onChange:d=>e.onPatch(g=>({...g,download:{...g.download,concurrency:d}}))})]}),l("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),l(xe,{value:s.download.volumeMB,min:0,max:4096,onChange:d=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:d}}))})]}),l("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",l("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",l("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),l("div",{class:"row",style:{paddingTop:"6px"},children:v?.active?l("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):l("button",{class:"btn",disabled:!x||x.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),v&&(v.active||v.done+v.failed>0)?l(B,{children:[l("div",{class:"bar",children:l("i",{style:{width:`${E}%`}})}),l("div",{class:"row between",children:[l("span",{class:"meta",children:[v.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${v.done} \xB7 \u5931\u8D25 ${v.failed} \xB7 \u5171 ${v.total}`,v.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),l("span",{class:"meta",children:[E,"%"]})]}),v.effectiveConcurrency?l("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",v.effectiveConcurrency]}):null,v.lastError?l("div",{class:"hint err",children:v.lastError}):null]}):null,l("div",{class:"hint",children:"\u843D\u76D8 \u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp\uFF0C\u91CD\u540D\u8986\u76D6\u3002"})]}):null,t==="config"?l("div",{class:"bd",children:[l("div",{class:"row between",children:[l("span",{class:"lbl",children:"\u5907\u4EFD"}),l("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),l("div",{class:"row",style:{paddingTop:"6px"},children:[l("button",{class:"btn",onClick:p,children:"\u5BFC\u51FA JSON"}),l("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),l("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:_}),l("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),l("div",{class:"sec",children:"\u7EF4\u62A4"}),l("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(R)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),l("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),f?l("div",{class:"hint",children:f}):null]}):null]})}var Pt=`:host {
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

@media (max-width: 768px) {
  .panel.drawer {
    left: 8px !important;
    right: 8px;
    top: 48px !important;
    width: auto;
    max-height: calc(100vh - 60px);
  }
}
`;var Hn=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",An=["dj","manga","acg","cg","imageset","anime"],Mt=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Ht(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Nn(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let o=Mt.exec(n.getAttribute("href")??"");if(!o)return;let r=o[1].toLowerCase(),a=Ht(o[2]);t.add(a),t.add(`${r}:${a}`),r==="tag"&&a.includes(":")&&t.add(a.slice(a.indexOf(":")+1))}),[...t]}function Dn(e){let t=An.find(a=>e.classList.contains(a))??"",n=e.querySelector('a[href^="/index-"]'),o=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",r=Number(e.dataset.hePages)||0;return{el:e,type:t,language:o,slugs:Nn(e),pages:r}}function Rn(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Lt(e,t){return e.split("|").some(n=>n.split("&").map(o=>o.trim().toLowerCase()).filter(Boolean).every(o=>t.some(r=>r===o||r.endsWith(":"+o))))}function In(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>Rn(n,t.blacklist)))}function At(e,t){let n=[...e.querySelectorAll(Hn)],o=t.filter,r={total:n.length,visible:0,types:{},languages:{}},a=0;return n.forEach(i=>{let c=Dn(i);c.type&&(r.types[c.type]=(r.types[c.type]??0)+1),c.language&&(r.languages[c.language]=(r.languages[c.language]??0)+1);let f=!o.enabled||In(c,o),u=f?"":"none";i.style.display!==u&&(i.style.display=u),f?r.visible++:a++}),{stats:r,hidden:a,allHidden:n.length>0&&r.visible===0}}var qn=["he-fav","he-dis"];function Nt(e,t){let n=e.querySelectorAll(".gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a");if(t.favorite.length===0&&t.disliked.length===0){n.forEach(o=>o.classList.remove(...qn));return}n.forEach(o=>{let r=Mt.exec(o.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),i=Ht(r[2]),c=[i,a==="tag"&&i.includes(":")?i.slice(i.indexOf(":")+1):i],f=t.favorite.some(p=>Lt(p,c)),u=t.disliked.some(p=>Lt(p,c));o.classList.toggle("he-fav",f&&!u),o.classList.toggle("he-dis",u)})}var zn=`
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
`;function Ie(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=zn,document.head.appendChild(e)}var On=/-(\d+)\.html$/,Fn=".relatedtags ul, .artist-list ul, .series-list ul";function $n(e,t){t&&e.querySelectorAll(Fn).forEach(n=>{if(n.dataset.heFold==="1")return;let o=[...n.children],r=o.find(p=>(p.textContent??"").trim().replace(/\./g,"")===""&&(p.textContent??"").includes(".")),a=o.filter(p=>p.classList.contains("hidden-list-item"));if(!r&&a.length===0)return;n.dataset.heFold="1";let i=a.length;r&&(r.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let f=document.createElement("a");f.setAttribute("role","button"),f.tabIndex=0,f.textContent=i>0?`\u5C55\u5F00 +${i}`:"\u5C55\u5F00";let u=p=>{p?n.querySelectorAll("li.hidden-list-item").forEach(_=>{_.classList.remove("hidden-list-item"),_.dataset.heWasHidden="1"}):n.querySelectorAll("li[data-he-was-hidden]").forEach(_=>{_.classList.add("hidden-list-item"),delete _.dataset.heWasHidden}),f.textContent=p?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${i}`};f.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation();let _=n.dataset.heOpen!=="1";n.dataset.heOpen=_?"1":"0",u(_)}),c.appendChild(f),n.appendChild(c)})}function jn(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function Gn(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let o=e.querySelector(".page-container");if(!o)return;let r=document.createElement("input");r.className="he-jump",r.type="number",r.min="1",r.placeholder="\u8DF3\u9875",r.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",r.addEventListener("keydown",a=>{if(a.key!=="Enter")return;let i=Number(r.value);if(!i||i<1)return;let c=new URL(location.href);c.searchParams.set("page",String(i)),location.href=c.toString()}),o.appendChild(r)}function Un(e){let t=e.querySelector('a[href$=".html"]'),n=t?On.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function Rt(e,t){if(e.dataset.hePages=String(t),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let o=document.createElement("em");o.className="he-pages",o.textContent=`${t}P`;let r=n.querySelector("a");r?r.after(o):n.insertBefore(o,n.firstChild)}var ze=new Map,Dt=new Set,W=null,re=[],qe=!1;async function It(){if(qe||re.length===0)return;qe=!0;let e=re.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let o=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:r,card:a}of e){let i=o[String(r)];i&&i>0&&(ze.set(r,i),Rt(a,i))}}catch{}finally{qe=!1,re.length>0&&It()}}function Bn(e){let t=Un(e);if(!(!t||Dt.has(t))){if(ze.has(t)){Rt(e,ze.get(t));return}Dt.add(t),re.push({id:t,card:e}),It()}}function qt(){W?.disconnect(),W=null,re=[]}function Wn(e,t){if(!t){W?.disconnect(),W=null;return}W||(W=new IntersectionObserver(n=>{for(let o of n)o.isIntersecting&&(Bn(o.target),W?.unobserve(o.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&W.observe(n)})}function zt(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let o=document.createElement("span");o.className="he-detail-pages",o.textContent=`(${t.fileCount}) `,n.prepend(o)}function Ot(e,t){t.expandTags&&$n(e,!0),jn(e,t.previewNewTab),Gn(e,t.pageJump),Wn(e,t.showPages)}var Ft={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Z=(e,t)=>`${t}|${e}`,Oe="translateCache",O={},$t=!1,jt=0;async function Bt(){if(!$t){try{O=(await chrome.storage.local.get(Oe))[Oe]??{}}catch{O={}}$t=!0}}function Jn(){window.clearTimeout(jt),jt=window.setTimeout(()=>{chrome.storage.local.set({[Oe]:O}).catch(()=>{})},1500)}async function Wt(e,t){let n=[...new Set(e)].filter(r=>!O[Z(r,t.target)]);if(n.length===0)return;let o=document.documentElement;o.dataset.heTrLog=`req:${n.length}`;try{let r=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(o.dataset.heTrLog+=`|res:${r?r.ok?"ok":"fail:"+(r.error??""):"undef"}`,r?.ok&&r.map){for(let[a,i]of Object.entries(r.map))i&&(O[Z(a,t.target)]=i);Jn()}}catch(r){o.dataset.heTrLog+=`|err:${r instanceof Error?r.message:String(r)}`}}function Vn(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(r){let a=r.parentElement;if(!a)return NodeFilter.FILTER_REJECT;let i=a.tagName;if(i==="SCRIPT"||i==="STYLE"||i==="TEXTAREA"||i==="INPUT"||a.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(r.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Ft[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],o;for(;o=t.nextNode();)n.push(o);for(let r of n){let a=r.nodeValue??"",i=a.trim(),c=Ft[i];if(!c)continue;let f=/^\s*/.exec(a)?.[0]??"",u=/\s*$/.exec(a)?.[0]??"";r.nodeValue=f+c+u}}var Yn='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';function Gt(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Kn(e,t){if(!t.tags)return;await Bt();let n=[...e.querySelectorAll(Yn)],o=[];for(let r of n){if(r.dataset.heTr||r.dataset.hePending)continue;let a=(r.textContent??"").trim();if(!a)continue;let i=a.replace(/[♂♀]/g,"").trim();if(!i||!/[a-zA-Z]/.test(i))continue;r.dataset.hePending="1";let c=O[Z(i,t.target)];c?(r.textContent=c+Gt(a),r.title=a,r.dataset.heTr="1",delete r.dataset.hePending):o.push({el:r,text:i,mark:Gt(a)})}if(o.length!==0){await Wt(o.map(r=>r.text),t);for(let{el:r,text:a,mark:i}of o){let c=O[Z(a,t.target)];c&&(r.textContent=c+i,r.title=a,r.dataset.heTr="1"),delete r.dataset.hePending}}}var Xn=15;function Zn(e){return!!e.querySelector(":scope > .he-tr-title")}function Qn(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function Ut(e,t){Zn(e)||!e.isConnected||e.appendChild(Qn(t))}async function eo(e,t){if(!t.titles)return;await Bt();let n=[],o=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(o&&!o.dataset.heTr&&!o.dataset.hePending){let i=o.cloneNode(!0);i.querySelector(".he-detail-pages")?.remove();let c=(i.textContent??"").trim();c.length>2&&(o.dataset.hePending="1",n.push({host:o,text:c}))}let r=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,Xn);for(let i of r){if(i.dataset.heTr||i.dataset.hePending)continue;let c=i.cloneNode(!0);c.querySelector(".he-pages")?.remove();let f=(c.textContent??"").trim();f.length<2||(i.dataset.hePending="1",n.push({host:i,text:f}))}if(n.length===0)return;let a=[];for(let i of n){let c=O[Z(i.text,t.target)];c?(Ut(i.host,c),i.host.dataset.heTr="1",delete i.host.dataset.hePending):a.push(i)}if(a.length!==0){await Wt(a.map(i=>i.text),t);for(let i of a){let c=O[Z(i.text,t.target)];c&&i.host.isConnected&&(Ut(i.host,c),i.host.dataset.heTr="1"),delete i.host.dataset.hePending}}}async function Jt(e,t){Vn(t.ui),await Promise.all([Kn(e,t),eo(e,t)])}var Xt=!1,Vt=!1,Fe=!1,Yt=0,ae=0,Kt=0;function to(e){return[...e.querySelectorAll("ul > li")].find(n=>!n.querySelector("a")&&/^\d+$/.test((n.textContent??"").trim()))??null}function no(e){let t=to(e);if(!t)return null;let n=[...e.querySelectorAll("ul > li")],o=n.indexOf(t)+1;for(let r=o;r<n.length;r++){let a=n[r].querySelector("a");if(a?.href)return a.href}return null}function oo(){let e=document.querySelector(".page-container:not(.page-top)");if(!e)return;let t=no(e);!t||t===location.href||(Fe=!0,location.href=t,window.setTimeout(()=>{Fe=!1},1500))}function ro(e){if(!Xt||Fe||e.deltaY<=0)return;let t=document.querySelector(".page-container:not(.page-top)");if(!t)return;let n=t.getBoundingClientRect();if(n.bottom<0||n.top>window.innerHeight)return;let o=Date.now();ae=o-Yt<300?ae+1:0,Yt=o,window.clearTimeout(Kt),Kt=window.setTimeout(()=>{ae=0},600),ae>=1&&(ae=0,oo())}function Zt(){Vt||(Vt=!0,window.addEventListener("wheel",ro,{passive:!0}))}function Qt(e){Xt=e}var ao="he-reader";var N=null,F=[],L=0,$e="",Q=null;function io(){if(N)return N;let e=document.createElement("div");return e.className=ao,e.innerHTML=`
    <div class="he-reader-bar">
      <span class="he-reader-title"></span>
      <span class="he-reader-count"></span>
      <button class="he-reader-x" type="button" title="\u5173\u95ED (Esc)">\xD7</button>
    </div>
    <div class="he-reader-stage">
      <img class="he-reader-img" alt="" />
    </div>
    <button class="he-reader-nav prev" type="button" title="\u4E0A\u4E00\u9875 (\u2190)">\u2039</button>
    <button class="he-reader-nav next" type="button" title="\u4E0B\u4E00\u9875 (\u2192)">\u203A</button>
  `,document.body.appendChild(e),N=e,e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),tn()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),ie(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),ie(1)}),e.querySelector(".he-reader-stage")?.addEventListener("click",t=>{let n=t.currentTarget,o=t.clientX-n.getBoundingClientRect().left;ie(o<n.clientWidth/2?-1:1)}),e}function lo(){for(let e=L-1;e<=L+2;e++){if(e<0||e>=F.length||e===L)continue;let t=new Image;t.src=F[e]}}function we(){if(!N)return;let e=N.querySelector(".he-reader-img");e&&(e.src=F[L],e.alt=`${$e} ${L+1}`);let t=N.querySelector(".he-reader-count");t&&(t.textContent=`${L+1} / ${F.length}`);let n=N.querySelector(".he-reader-title");n&&(n.textContent=$e);let o=N.querySelector(".he-reader-nav.prev"),r=N.querySelector(".he-reader-nav.next");o&&(o.disabled=L<=0),r&&(r.disabled=L>=F.length-1),lo()}function ie(e){let t=Math.min(Math.max(L+e,0),F.length-1);t!==L&&(L=t,we())}function tn(){N?.remove(),N=null,F=[],L=0,Q&&(window.removeEventListener("keydown",Q,!0),Q=null),document.documentElement.classList.remove("he-reading")}function so(e,t=0){let n=e.files.map(r=>r.url).filter(Boolean);if(n.length===0)return;F=n,L=Math.min(Math.max(t,0),n.length-1),$e=e.title,io().classList.add("on"),document.documentElement.classList.add("he-reading"),we(),Q||(Q=r=>{r.key==="Escape"?(r.preventDefault(),tn()):r.key==="ArrowRight"||r.key==="PageDown"||r.key===" "?(r.preventDefault(),ie(1)):r.key==="ArrowLeft"||r.key==="PageUp"?(r.preventDefault(),ie(-1)):r.key==="Home"?(r.preventDefault(),L=0,we()):r.key==="End"&&(r.preventDefault(),L=F.length-1,we())},window.addEventListener("keydown",Q,!0))}var en=!1;function co(e){if(!nn||!e.target?.closest?.('a[href*="/reader/"], #read-online-button'))return;let o=window.__heGallery;!o||o.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),so(o))}var nn=!1;function je(e){nn=e,en||(document.addEventListener("click",co,!0),en=!0);for(let t of document.querySelectorAll('a[href*="/reader/"], #read-online-button'))e?t.dataset.heReaderHooked="1":delete t.dataset.heReaderHooked}var ke="hitomi-enhancer-sidebar",Ue="hitomi-enh-btn",on="hitomi-enhancer-page-css",an=1460,Ee=360,b=structuredClone(R),S=null,k=null,We={total:0,visible:0,types:{},languages:{}},ln=!1,$=null,K=null,j=!1,sn={top:0,left:0},uo=null,cn=[],J=()=>window.innerWidth>=an,fo=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==Re||t?.type!=="hitomi-enhancer:gallery"||(S=t,window.__heGallery=S,cn.splice(0).forEach(n=>n(S)),zt(document,S),je(b.enhance.readerOverlay))});function Je(e=1500){return S&&S.fileCount>0?Promise.resolve(S):(window.postMessage({channel:Re,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(S),e);cn.push(o=>{window.clearTimeout(n),t(o)})}))}function dn(){if(document.getElementById(on))return;let e=document.createElement("style");e.id=on,e.textContent=`
#${ke}{position:fixed;z-index:1000;display:none;background:#fff}
#${ke}.he-embedded{display:block;top:0;right:0;width:${Ee}px;height:100vh}
#${ke}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Ee}px}
@media (max-width:${an-1}px){body.he-sidebar-on{padding-right:0}}
body.he-sticky .container{overflow:visible !important}
body.he-sticky .navbar{position:sticky;top:0;z-index:900}
/* \u8BD1\u6587\u653E\u8FDB\u6807\u9898\u5185\u90E8\uFF0C\u8DDF\u968F\u6807\u9898\u7684\u5B57\u8272\u4E0E\u5185\u8FB9\u8DDD\uFF0C\u53EA\u7F29\u5C0F\u5B57\u53F7 */
.he-tr-title{display:block;margin:1px 0 0;font-size:.72em;line-height:1.45;font-weight:400;opacity:.92;text-transform:none;letter-spacing:0;white-space:normal;word-break:break-word}
`,document.head.appendChild(e)}function po(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function un(){if($?.isConnected&&K)return;$=document.createElement("aside"),$.id=ke,document.body.appendChild($);let e=$.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(Pt),e.adoptedStyleSheets=[t],po(e),K=document.createElement("div"),K.style.height="100%",e.appendChild(K)}function V(){if(!$)return;let e=J(),t=e?b.ui.sidebarOpen:j;$.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!fo())}function G(){if(!K)return;let e=J();if(!(e?b.ui.sidebarOpen:j)){Ae(null,K);return}Ae(l(Ct,{settings:b,stats:We,gallery:S,progress:k,mode:e?"embedded":"drawer",position:sn,onPatch:n=>{b=n(b),oe(b),V(),le(),G()},onReplace:n=>{b=n,oe(b),V(),le(),G()},onDownload:()=>void fn(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(b={...b,ui:{...b.ui,sidebarOpen:!1}},oe(b)):j=!1,V(),G()}}),K)}function ho(e){if(un(),J())b={...b,ui:{...b.ui,sidebarOpen:!b.ui.sidebarOpen}},oe(b);else{let t=e.getBoundingClientRect();sn={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Ee),window.innerWidth-Ee-8))},j=!j}V(),G(),!S&&Be()&&Je().then(()=>G())}function go(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function Be(){return/-\d+\.html$/.test(location.pathname)}function Ge(){let e=!J()&&window.innerWidth<=768,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let o=document.getElementById(Ue);if(o){if(e?o.previousElementSibling===n:o.parentElement===t)return;o.remove()}let r=document.createElement("li");r.id=Ue;let a=document.createElement("a");a.textContent=go()?"\u589E\u5F3A":"enhance",a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer",a.addEventListener("click",i=>{i.preventDefault(),ho(a)}),r.appendChild(a),e?(r.style.cssText="float:right;margin:5px 0 0;display:block;",a.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(r)):(t.appendChild(r),r.style.cssText="display:inline-block;",a.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function mo(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function rn(){let e=document.querySelector("#dl-button");!e||e.dataset.heHooked||(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.addEventListener("click",t=>{t.preventDefault(),t.stopImmediatePropagation(),fn()},!0))}function _o(){let e=document.querySelector("#dl-button");!e?.dataset.heHooked||!k||(k.active?e.textContent=k.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u4E0B\u8F7D\u4E2D ${k.done}/${k.total}`:k.total>0?e.textContent=k.cancelled?"\u5DF2\u53D6\u6D88":"\u4E0B\u8F7D\u5B8C\u6210":e.textContent="\u4E0B\u8F7D")}function bo(){let e=document.querySelector("#progressbar");if(!e)return;if(!k||!k.active&&k.total===0){e.style.display="none";return}e.style.display="block";let t=e.querySelector(".he-track");t||(e.innerHTML='<div class="he-track"><div class="he-fill"></div></div><span class="he-text"></span>',t=e.querySelector(".he-track"));let n=e.querySelector(".he-fill"),o=e.querySelector(".he-text");if(!n||!o||!k)return;let r=k.total?Math.round(k.done/k.total*100):0;n.style.width=`${r}%`,o.textContent=k.phase==="zipping"?`\u6253\u5305\u4E2D\u2026 ${k.done}/${k.total} \u5DF2\u53D6\u56DE`:k.active?`\u4E0B\u8F7D\u4E2D ${k.done}/${k.total}\uFF08${r}%\uFF09\xB7 \u5E76\u53D1 ${k.effectiveConcurrency??"-"}`:k.cancelled?"\u5DF2\u53D6\u6D88":"\u4E0B\u8F7D\u5B8C\u6210 \u2713"}function le(){try{Ie(),dn();let e=At(document,b);We=e.stats,ln=e.allHidden,Nt(document,b.highlight),Ot(document,b.enhance),Qt(b.enhance.wheelNav),je(b.enhance.readerOverlay),Jt(document,b.translate),(J()?b.ui.sidebarOpen:j)&&G(),yo()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function vo(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(o=>!o.querySelector("a"))?.nextElementSibling?.querySelector("a")}function yo(){if(!b.filter.enabled||!b.filter.autoNext||!ln||!vo())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function fn(){if(S||(S=await Je(2e3)),!S)return;let t=(b.download.format==="avif"&&S.filesAvif.some(n=>n.url)?S.filesAvif:S.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:S.title,files:t,concurrency:b.download.concurrency,archive:b.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(Be()&&!S&&(S=await Je(2e3)),n({gallery:S,stats:We,isDetail:Be()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(k=e.downloadProgress.newValue??null,_o(),bo()),e.settings&&(b=ne(e.settings.newValue),le(),V()))});async function xo(){b=await Tt(),k=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(i=>{uo=i?.windowId??null}).catch(()=>{}),Ie(),dn(),Zt(),mo(),un(),Ge(),rn(),V(),G(),le();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{t=0,Ge(),rn();let i=document.querySelector(".gallery-content");if(!i)return;let c=i.children.length;c!==n&&(n=c,qt(),le())},250))}).observe(document.body,{childList:!0,subtree:!0});let r=0,a=J();window.addEventListener("resize",()=>{window.clearTimeout(r),r=window.setTimeout(()=>{let i=J();i!==a&&(a=i,j=!1,Ge()),V(),G()},200)}),document.addEventListener("click",i=>{if(J()||!j)return;let c=i.composedPath();if($&&c.includes($))return;let f=document.getElementById(Ue);f&&c.includes(f)||(j=!1,V(),G())},!0)}xo();})();
