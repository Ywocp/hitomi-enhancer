"use strict";(()=>{var Ye,w,Yt,xo,te,Bt,Jt,Kt,ct,Fe,Ce,Vt,ft,dt,ut,wo,Ge={},Ue=[],ko=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Je=Array.isArray;function W(e,t){for(var n in t)e[n]=t[n];return e}function ht(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Eo(e,t,n){var o,r,i,l={};for(i in t)i=="key"?o=t[i]:i=="ref"?r=t[i]:l[i]=t[i];if(arguments.length>2&&(l.children=arguments.length>3?Ye.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(i in e.defaultProps)l[i]===void 0&&(l[i]=e.defaultProps[i]);return je(e,l,o,r,null)}function je(e,t,n,o,r){var i={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++Yt,__i:-1,__u:0};return r==null&&w.vnode!=null&&w.vnode(i),i}function ne(e){return e.children}function Be(e,t){this.props=e,this.context=t}function ue(e,t){if(t==null)return e.__?ue(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ue(e):null}function To(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],r=[],i=W({},t);i.__v=t.__v+1,w.vnode&&w.vnode(i),pt(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??ue(t),!!(32&t.__u),r),i.__v=t.__v,i.__.__k[i.__i]=i,tn(o,i,r),t.__e=t.__=null,i.__e!=n&&Xt(i)}}function Xt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Xt(e)}function Gt(e){(!e.__d&&(e.__d=!0)&&te.push(e)&&!We.__r++||Bt!=w.debounceRendering)&&((Bt=w.debounceRendering)||Jt)(We)}function We(){try{for(var e,t=1;te.length;)te.length>t&&te.sort(Kt),e=te.shift(),t=te.length,To(e)}finally{te.length=We.__r=0}}function Zt(e,t,n,o,r,i,l,c,f,d,h){var b,u,p,k,R,P,L=o&&o.__k||Ue,y=t.length;for(f=So(n,t,L,f,y),b=0;b<y;b++)(p=n.__k[b])!=null&&(u=p.__i!=-1&&L[p.__i]||Ge,p.__i=b,P=pt(e,p,u,r,i,l,c,f,d,h),k=p.__e,p.ref&&u.ref!=p.ref&&(u.ref&&gt(u.ref,null,p),h.push(p.ref,p.__c||k,p)),R==null&&k!=null&&(R=k),4&p.__u?(f=Qt(p,f,e),u.__e&&(u.__e=null)):typeof p.type=="function"&&P!==void 0?f=P:k&&(f=k.nextSibling),p.__u&=-7);return n.__e=R,f}function So(e,t,n,o,r){var i,l,c,f,d,h=n.length,b=h,u=0;for(e.__k=new Array(r),i=0;i<r;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=je(null,l,null,null,null):Je(l)?l=e.__k[i]=je(ne,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=je(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,f=i+u,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=Co(l,n,f,b))!=-1&&(b--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(r>h?u--:r<h&&u++),typeof l.type!="function"&&(l.__u|=4)):d!=f&&(d==f-1?u--:d==f+1?u++:(d>f?u--:u++,l.__u|=4))):e.__k[i]=null;if(b)for(i=0;i<h;i++)(c=n[i])!=null&&!(2&c.__u)&&(c.__e==o&&(o=ue(c)),on(c,c));return o}function Qt(e,t,n){var o,r;if(typeof e.type=="function"){for(o=e.__k,r=0;o&&r<o.length;r++)o[r]&&(o[r].__=e,t=Qt(o[r],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=ue(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Co(e,t,n,o){var r,i,l,c=e.key,f=e.type,d=t[n],h=d!=null&&(2&d.__u)==0;if(d===null&&c==null||h&&c==d.key&&f==d.type)return n;if(o>(h?1:0)){for(r=n-1,i=n+1;r>=0||i<t.length;)if((d=t[l=r>=0?r--:i++])!=null&&!(2&d.__u)&&c==d.key&&f==d.type)return l}return-1}function Ut(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||ko.test(t)?n:n+"px"}function Oe(e,t,n,o,r){var i,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Ut(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Ut(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Vt,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=n,n?o?n[Ce]=o[Ce]:(n[Ce]=ft,e.addEventListener(t,i?ut:dt,i)):e.removeEventListener(t,i?ut:dt,i);else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Wt(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Fe]==null)t[Fe]=ft++;else if(t[Fe]<n[Ce])return;return n(w.event?w.event(t):t)}}}function pt(e,t,n,o,r,i,l,c,f,d){var h,b,u,p,k,R,P,L,y,q,Z,G,se,Ie,be,Se,F=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),i=[c=t.__e=n.__e]),(h=w.__b)&&h(t);e:if(typeof F=="function"){b=l.length;try{if(y=t.props,q=F.prototype&&F.prototype.render,Z=(h=F.contextType)&&o[h.__c],G=h?Z?Z.props.value:h.__:o,n.__c?L=(u=t.__c=n.__c).__=u.__E:(q?t.__c=u=new F(y,G):(t.__c=u=new Be(y,G),u.constructor=F,u.render=Po),Z&&Z.sub(u),u.state||(u.state={}),u.__n=o,p=u.__d=!0,u.__h=[],u._sb=[]),q&&u.__s==null&&(u.__s=u.state),q&&F.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=W({},u.__s)),W(u.__s,F.getDerivedStateFromProps(y,u.__s))),k=u.props,R=u.state,u.__v=t,p)q&&F.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),q&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(q&&F.getDerivedStateFromProps==null&&y!==k&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(y,G),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(y,u.__s,G)===!1){t.__v!=n.__v&&(u.props=y,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Q){Q&&(Q.__=t)}),Ue.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&l.push(u),c=ue(n);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(y,u.__s,G),q&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(k,R,P)})}if(u.context=G,u.props=y,u.__P=e,u.__e=!1,se=w.__r,Ie=0,q)u.state=u.__s,u.__d=!1,se&&se(t),h=u.render(u.props,u.state,u.context),Ue.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,se&&se(t),h=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++Ie<25);u.state=u.__s,u.getChildContext!=null&&(o=W(W({},o),u.getChildContext())),q&&!p&&u.getSnapshotBeforeUpdate!=null&&(P=u.getSnapshotBeforeUpdate(k,R)),be=h!=null&&h.type===ne&&h.key==null?nn(h.props.children):h,c=Zt(e,Je(be)?be:[be],t,n,o,r,i,l,c,f,d),u.base=t.__e,t.__u&=-161,u.__h.length&&l.push(u),L&&(u.__E=u.__=null)}catch(Q){if(l.length=b,t.__v=null,f||i!=null){if(Q.then){for(t.__u|=f?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(Se=i.length;Se--;)ht(i[Se])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Q.then||en(t),w.__e(Q,t,n)}}else i==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=Lo(n.__e,t,n,o,r,i,l,f,d);return(h=w.diffed)&&h(t),128&t.__u?void 0:c}function en(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(en))}function tn(e,t,n){for(var o=0;o<n.length;o++)gt(n[o],n[++o],n[++o]);w.__c&&w.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(i){i.call(r)})}catch(i){w.__e(i,r.__v)}})}function nn(e){return typeof e!="object"||e==null||e.__b>0?e:Je(e)?e.map(nn):e.constructor!==void 0?null:W({},e)}function Lo(e,t,n,o,r,i,l,c,f){var d,h,b,u,p,k,R,P=n.props||Ge,L=t.props,y=t.type;if(y=="svg"?r="http://www.w3.org/2000/svg":y=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((p=i[d])&&"setAttribute"in p==!!y&&(y?p.localName==y:p.nodeType==3)){e=p,i[d]=null;break}}if(e==null){if(y==null)return document.createTextNode(L);e=document.createElementNS(r,y,L.is&&L),c&&(w.__m&&w.__m(t,i),c=!1),i=null}if(y==null)P===L||c&&e.data==L||(e.data=L);else{if(i=y=="textarea"&&L.defaultValue!=null?null:i&&Ye.call(e.childNodes),!c&&i!=null)for(P={},d=0;d<e.attributes.length;d++)P[(p=e.attributes[d]).name]=p.value;for(d in P)p=P[d],d=="dangerouslySetInnerHTML"?b=p:d=="children"||d in L||d=="value"&&"defaultValue"in L||d=="checked"&&"defaultChecked"in L||Oe(e,d,null,p,r);for(d in L)p=L[d],d=="children"?u=p:d=="dangerouslySetInnerHTML"?h=p:d=="value"?k=p:d=="checked"?R=p:c&&typeof p!="function"||P[d]===p||Oe(e,d,p,P[d],r);if(h)c||b&&(h.__html==b.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(b&&(e.innerHTML=""),Zt(t.type=="template"?e.content:e,Je(u)?u:[u],t,n,o,y=="foreignObject"?"http://www.w3.org/1999/xhtml":r,i,l,i?i[0]:n.__k&&ue(n,0),c,f),i!=null)for(d=i.length;d--;)ht(i[d]);c&&y!="textarea"||(d="value",y=="progress"&&k==null?e.removeAttribute("value"):k!=null&&(k!==e[d]||y=="progress"&&!k||y=="option"&&k!=P[d])&&Oe(e,d,k,P[d],r),d="checked",R!=null&&R!=e[d]&&Oe(e,d,R,P[d],r))}return e}function gt(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(r){w.__e(r,n)}}function on(e,t,n){var o,r;if(w.unmount&&w.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||gt(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){w.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(r=0;r<o.length;r++)o[r]&&on(o[r],t,n||typeof e.type!="function");n||ht(e.__e),e.__c=e.__=e.__e=void 0}function Po(e,t,n){return this.constructor(e,n)}function mt(e,t,n){var o,r,i,l;t==document&&(t=document.documentElement),w.__&&w.__(e,t),r=(o=typeof n=="function")?null:n&&n.__k||t.__k,i=[],l=[],pt(t,e=(!o&&n||t).__k=Eo(ne,null,[e]),r||Ge,Ge,t.namespaceURI,!o&&n?[n]:r?null:t.firstChild?Ye.call(t.childNodes):null,i,!o&&n?n:r?r.__e:t.firstChild,o,l),tn(i,e,l),e.props.children=null}Ye=Ue.slice,w={__e:function(e,t,n,o){for(var r,i,l;t=t.__;)if((r=t.__c)&&!r.__)try{if((i=r.constructor)&&i.getDerivedStateFromError!=null&&(r.setState(i.getDerivedStateFromError(e)),l=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,o||{}),l=r.__d),l)return r.__E=r}catch(c){e=c}throw e}},Yt=0,xo=function(e){return e!=null&&e.constructor===void 0},Be.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=W({},this.state),typeof e=="function"&&(e=e(W({},n),this.props)),e&&W(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Gt(this))},Be.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Gt(this))},Be.prototype.render=ne,te=[],Jt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Kt=function(e,t){return e.__v.__b-t.__v.__b},We.__r=0,ct=Math.random().toString(8),Fe="__d"+ct,Ce="__a"+ct,Vt=/(PointerCapture)$|Capture$/i,ft=0,dt=Wt(!1),ut=Wt(!0),wo=0;var Le,M,bt,rn,Ve=0,hn=[],H=w,an=H.__b,ln=H.__r,sn=H.diffed,cn=H.__c,dn=H.unmount,un=H.__;function vt(e,t){H.__h&&H.__h(M,e,Ve||t),Ve=0;var n=M.__H||(M.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function U(e){return Ve=1,Mo(mn,e)}function Mo(e,t,n){var o=vt(Le++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):mn(void 0,t),function(c){var f=o.__N?o.__N[0]:o.__[0],d=o.t(f,c);f!==d&&(o.__N=[d,o.__[1]],o.__c.setState({}))}],o.__c=M,!M.__f)){var r=function(c,f,d){if(!o.__c.__H)return!0;var h=!1,b=o.__c.props!==c;if(o.__c.__H.__.some(function(p){if(p.__N){h=!0;var k=p.__[0];p.__=p.__N,p.__N=void 0,k!==p.__[0]&&(b=!0)}}),i){var u=i.call(this,c,f,d);return h?u||b:u}return!h||b};M.__f=!0;var i=M.shouldComponentUpdate,l=M.componentWillUpdate;M.componentWillUpdate=function(c,f,d){if(this.__e){var h=i;i=void 0,r(c,f,d),i=h}l&&l.call(this,c,f,d)},M.shouldComponentUpdate=r}return o.__N||o.__}function yt(e,t){var n=vt(Le++,3);!H.__s&&gn(n.__H,t)&&(n.__=e,n.u=t,M.__H.__h.push(n))}function pn(e){return Ve=5,Ho(function(){return{current:e}},[])}function Ho(e,t){var n=vt(Le++,7);return gn(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Ao(){for(var e;e=hn.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ke),t.__h.some(_t),t.__h=[]}catch(n){t.__h=[],H.__e(n,e.__v)}}}H.__b=function(e){M=null,an&&an(e)},H.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),un&&un(e,t)},H.__r=function(e){ln&&ln(e),Le=0;var t=(M=e.__c).__H;t&&(bt===M?(t.__h=[],M.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(Ke),t.__h.some(_t),t.__h=[],Le=0)),bt=M},H.diffed=function(e){sn&&sn(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(hn.push(t)!==1&&rn===H.requestAnimationFrame||((rn=H.requestAnimationFrame)||Do)(Ao)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),bt=M=null},H.__c=function(e,t){t.some(function(n){try{n.__h.some(Ke),n.__h=n.__h.filter(function(o){return!o.__||_t(o)})}catch(o){t.some(function(r){r.__h&&(r.__h=[])}),t=[],H.__e(o,n.__v)}}),cn&&cn(e,t)},H.unmount=function(e){dn&&dn(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{Ke(o)}catch(r){t=r}}),n.__H=void 0,t&&H.__e(t,n.__v))};var fn=typeof requestAnimationFrame=="function";function Do(e){var t,n=function(){clearTimeout(o),fn&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);fn&&(t=requestAnimationFrame(n))}function Ke(e){var t=M,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),M=t}function _t(e){var t=M;e.__c=e.__(),M=t}function gn(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function mn(e,t){return typeof t=="function"?t(e):t}var ve="hitomi-enhancer",bn=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],_n=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"Albanian"},{key:"arabic",label:"Arabic"},{key:"bulgarian",label:"Bulgarian"},{key:"catalan",label:"Catalan"},{key:"cebuano",label:"Cebuano"},{key:"czech",label:"Czech"},{key:"danish",label:"Danish"},{key:"dutch",label:"Dutch"},{key:"esperanto",label:"Esperanto"},{key:"estonian",label:"Estonian"},{key:"finnish",label:"Finnish"},{key:"french",label:"French"},{key:"german",label:"German"},{key:"greek",label:"Greek"},{key:"hebrew",label:"Hebrew"},{key:"hungarian",label:"Hungarian"},{key:"indonesian",label:"Indonesian"},{key:"italian",label:"Italian"},{key:"latin",label:"Latin"},{key:"mongolian",label:"Mongolian"},{key:"norwegian",label:"Norwegian"},{key:"persian",label:"Persian"},{key:"polish",label:"Polish"},{key:"portuguese",label:"Portuguese"},{key:"romanian",label:"Romanian"},{key:"russian",label:"Russian"},{key:"slovak",label:"Slovak"},{key:"spanish",label:"Spanish"},{key:"swedish",label:"Swedish"},{key:"tagalog",label:"Tagalog"},{key:"thai",label:"Thai"},{key:"turkish",label:"Turkish"},{key:"ukrainian",label:"Ukrainian"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"Vietnamese"}],O={filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[]},enhance:{expandTags:!0,showPages:!0,previewNewTab:!1,pageJump:!0,wheelNav:!1,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},reader:{mode:"paged",fit:"width",preload:3,shortcuts:!0},ui:{sidebarOpen:!0}},xt="dl:job:",Xe="dl:history",oe="ehtag:dict";function Ze(e){return e.split(/[,，\n]+/).map(t=>t.trim().toLowerCase()).filter(Boolean)}function j(e,t,n){return Math.min(Math.max(e,t),n)}function vn(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[o,r]of Object.entries(t)){let i=e[o];Array.isArray(i)?n[o]=Array.isArray(r)?r:i:i&&typeof i=="object"?n[o]=vn(i,r):r!==void 0&&(n[o]=r)}return n}function No(e){let t=e.filter??{};return{...structuredClone(O),filter:{...O.filter,enabled:!!t.enabled,blacklist:Array.isArray(t.blacklist)?t.blacklist:[],types:[]},download:{...O.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:j(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function Pe(e){if(!e||typeof e!="object")return structuredClone(O);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return No(t);let n=vn(structuredClone(O),t);return n.download.concurrency=j(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=j(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=j(Number(n.download.historyLimit)||0,0,100),n.reader.preload=j(Number(n.reader.preload)||3,1,10),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["width","height","original"].includes(n.reader.fit)||(n.reader.fit="width"),n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n}async function Qe(){try{let e=await chrome.storage.local.get("settings");return Pe(e.settings)}catch{return structuredClone(O)}}async function Me(e){try{await chrome.storage.local.set({settings:e})}catch{}}var $o=0,Yr=Array.isArray;function a(e,t,n,o,r,i){t||(t={});var l,c,f=t;if("ref"in f)for(c in f={},t)c=="ref"?l=t[c]:f[c]=t[c];var d={type:e,props:f,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--$o,__i:-1,__u:0,__source:r,__self:i};if(typeof e=="function"&&(l=e.defaultProps))for(c in l)f[c]===void 0&&(f[c]=l[c]);return w.vnode&&w.vnode(d),d}var Ro=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Io={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"};function z({checked:e,onChange:t}){return a("label",{class:"sw",children:[a("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),a("i",{})]})}function ye(e){return a("span",{class:"num",children:[a("input",{type:"number",value:e.value,min:e.min,max:e.max,step:e.step??1,onInput:t=>e.onChange(Number(t.target.value)||0)}),e.suffix?a("em",{children:e.suffix}):null]})}function yn(e){return a("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),o=e.counts?.[t.key];return a("button",{class:n?"chip on":"chip",onClick:()=>e.onToggle(t.key),children:[t.label,o?a("em",{children:o}):null]},t.key)})})}function xn(e){let[t,n]=U("filter"),[o,r]=U(""),[i,l]=U(!1),c=pn(null),[f,d]=U(""),[h,b]=U(!1),[u,p]=U(""),[k,R]=U("\u8BFB\u53D6\u4E2D\u2026"),[P,L]=U([]),[y,q]=U(null),[Z,G]=U(""),se=s=>s?`${s.count} \u6761 \xB7 ${new Date(s.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5";yt(()=>{(async()=>{try{let s=await chrome.storage.local.get(oe);R(se(s[oe]))}catch{R("\u8BFB\u53D6\u5931\u8D25")}})()},[]),yt(()=>{(async()=>{try{let s=[Xe];e.gallery&&s.push(`${xt}${e.gallery.galleryid}`);let g=await chrome.storage.local.get(s),N=g[Xe];L(Array.isArray(N)?N:[]);let ee=e.gallery?g[`${xt}${e.gallery.galleryid}`]:void 0;q(ee??null)}catch{L([]),q(null)}})()},[e.progress,e.gallery]);async function Ie(){if(e.gallery){G("");try{await chrome.runtime.sendMessage({type:`${ve}:retry-failed`,galleryid:e.gallery.galleryid}),G("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(s){G(`\u91CD\u8BD5\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}}}async function be(){b(!0),p("");try{let s=await chrome.runtime.sendMessage({type:`${ve}:dict-update`});s?.ok?(p(`\u5DF2\u66F4\u65B0 ${s.count??0} \u6761\u8BCD\u6761`),R(`${s.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(s){p(`\u66F4\u65B0\u5931\u8D25\uFF1A${s instanceof Error?s.message:String(s)}`)}finally{b(!1)}}async function Se(){try{await chrome.storage.local.set({[Xe]:[]}),L([])}catch{}}function F(){let s={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},g=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),N=URL.createObjectURL(g),ee=document.createElement("a");ee.href=N,ee.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,ee.click(),window.setTimeout(()=>URL.revokeObjectURL(N),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Q(s){let g=s.target,N=g.files?.[0];if(g.value="",!!N)try{let ee=JSON.parse(await N.text()),yo=Pe(ee.settings??ee);e.onReplace(yo),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let _=e.settings,{stats:ze,gallery:qe,progress:D}=e,Ft=D&&D.total>0?Math.round(D.done/D.total*100):0,ce=(s,g)=>e.onPatch(N=>({...N,filter:{...N.filter,[s]:g}})),_e=(s,g)=>e.onPatch(N=>({...N,enhance:{...N.enhance,[s]:g}})),de=(s,g)=>e.onPatch(N=>({...N,reader:{...N.reader,[s]:g}})),jt=(s,g)=>s.includes(g)?s.filter(N=>N!==g):[...s,g],st=_n.filter(s=>!o||s.label.toLowerCase().includes(o.toLowerCase())||s.key.includes(o.toLowerCase())),vo=i||o?st:st.slice(0,8);return a("div",{class:e.mode==="embedded"?"panel embedded":"panel drawer",style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[a("div",{class:"hd",children:[a("h2",{children:"Hitomi \u589E\u5F3A"}),a("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]}),a("div",{class:"tabs",children:Ro.map(s=>a("button",{class:t===s.id?"tab on":"tab",onClick:()=>n(s.id),children:s.label},s.id))}),t==="filter"?a("div",{class:"bd",children:[a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),a(z,{checked:_.filter.enabled,onChange:s=>ce("enabled",s)})]}),a("div",{class:"stat",children:["\u663E\u793A ",ze.visible," / ",ze.total]}),a("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",a("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),a(yn,{options:bn.map(s=>({key:s.key,label:s.label})),selected:_.filter.types,counts:ze.types,onToggle:s=>ce("types",jt(_.filter.types,s))}),a("div",{class:"sec",children:["\u8BED\u8A00",a("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),a("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\u2026",value:o,onInput:s=>r(s.target.value)}),a(yn,{options:vo.map(s=>({key:s.key,label:s.label})),selected:_.filter.languages,counts:ze.languages,onToggle:s=>ce("languages",jt(_.filter.languages,s))}),!i&&!o?a("button",{class:"more",onClick:()=>l(!0),children:["\u5C55\u5F00\u5168\u90E8 ",st.length," \u79CD\u8BED\u8A00"]}):null,a("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",a("em",{children:"0 = \u4E0D\u9650"})]}),a("div",{class:"row",children:[a(ye,{value:_.filter.minPages,min:0,max:9999,onChange:s=>ce("minPages",s)}),a("span",{class:"dash",children:"\u2014"}),a(ye,{value:_.filter.maxPages,min:0,max:9999,onChange:s=>ce("maxPages",s)})]}),a("div",{class:"sec",children:"\u6807\u7B7E\u9ED1\u540D\u5355"}),a("textarea",{placeholder:"\u4F8B\uFF1Asole male, guro, \u7537\u6027\u5411",defaultValue:_.filter.blacklist.join(", "),onInput:s=>ce("blacklist",Ze(s.target.value))}),a("div",{class:"hint",children:"\u5339\u914D\u6807\u7B7E / \u4F5C\u8005 / \u7CFB\u5217 / \u89D2\u8272 / \u7C7B\u578B / \u8BED\u8A00\uFF0C\u652F\u6301\u88F8\u540D\uFF08apron\uFF09\u548C\u5168 slug\uFF08female:apron\uFF09\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),a(z,{checked:_.filter.autoNext,onChange:s=>ce("autoNext",s)})]})]}):null,t==="highlight"?a("div",{class:"bd",children:[a("div",{class:"sec",children:["\u559C\u597D\u6807\u7B7E",a("em",{children:"\u7EFF\u8272\u9AD8\u4EAE"})]}),a("textarea",{placeholder:"\u4F8B\uFF1Afemales only, stockings",defaultValue:_.highlight.favorite.join(", "),onInput:s=>e.onPatch(g=>({...g,highlight:{...g.highlight,favorite:Ze(s.target.value)}}))}),a("div",{class:"sec",children:["\u538C\u6076\u6807\u7B7E",a("em",{children:"\u7EA2\u8272\u9AD8\u4EAE"})]}),a("textarea",{placeholder:"\u4F8B\uFF1Aguro, scat",defaultValue:_.highlight.disliked.join(", "),onInput:s=>e.onPatch(g=>({...g,highlight:{...g.highlight,disliked:Ze(s.target.value)}}))}),a("div",{class:"hint",children:["\u652F\u6301 ",a("code",{children:"a & b"}),"\uFF08\u540C\u65F6\u6EE1\u8DB3\uFF09\u4E0E ",a("code",{children:"a | b"}),"\uFF08\u4EFB\u4E00\u6EE1\u8DB3\uFF09\uFF0C\u4F8B\u5982 ",a("code",{children:"stockings & maid | kimono"}),"\u3002"]})]}):null,t==="enhance"?a("div",{class:"bd",children:[a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),a(z,{checked:_.enhance.expandTags,onChange:s=>_e("expandTags",s)})]}),a("div",{class:"hint",children:"\u5217\u8868\u5361\u7247\u9ED8\u8BA4\u53EA\u663E\u793A 10 \u4E2A\u6807\u7B7E\uFF0C\u5F00\u542F\u540E\u79FB\u9664\u672B\u5C3E\u7701\u7565\u53F7\u5E76\u5168\u90E8\u5C55\u5F00\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),a(z,{checked:_.enhance.showPages,onChange:s=>_e("showPages",s)})]}),a("div",{class:"hint",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u9884\u89C8\u56FE\u65B0\u6807\u7B7E\u6253\u5F00"}),a(z,{checked:_.enhance.previewNewTab,onChange:s=>_e("previewNewTab",s)})]}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),a(z,{checked:_.enhance.pageJump,onChange:s=>_e("pageJump",s)})]}),a("div",{class:"hint",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u6EDA\u8F6E\u5FEB\u6ED1\u81EA\u52A8\u7FFB\u9875"}),a(z,{checked:_.enhance.wheelNav,onChange:s=>_e("wheelNav",s)})]}),a("div",{class:"hint",children:"\u6EDA\u5230\u5E95\u90E8\u7FFB\u9875\u6761\u53EF\u89C1\u65F6\uFF0C\u8FDE\u7EED\u4E24\u6B21\u5FEB\u901F\u4E0B\u6ED1\u76F4\u63A5\u8FDB\u5165\u4E0B\u4E00\u9875\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),a(z,{checked:_.enhance.readerOverlay,onChange:s=>_e("readerOverlay",s)})]}),a("div",{class:"hint",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),a("div",{class:"sec",children:["\u9605\u8BFB\u5668",a("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),a("div",{class:"seg",children:[a("button",{class:_.reader.mode==="paged"?"on":"",onClick:()=>de("mode","paged"),children:"\u5206\u9875"}),a("button",{class:_.reader.mode==="scroll"?"on":"",onClick:()=>de("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),a("div",{class:"row between",style:{paddingTop:"8px"},children:[a("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),a("div",{class:"seg",children:[a("button",{class:_.reader.fit==="width"?"on":"",onClick:()=>de("fit","width"),children:"\u5BBD\u5EA6"}),a("button",{class:_.reader.fit==="height"?"on":"",onClick:()=>de("fit","height"),children:"\u9AD8\u5EA6"}),a("button",{class:_.reader.fit==="original"?"on":"",onClick:()=>de("fit","original"),children:"\u539F\u59CB"})]})]}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),a(ye,{value:_.reader.preload,min:1,max:10,onChange:s=>de("preload",s),suffix:"\u9875"})]}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),a(z,{checked:_.reader.shortcuts,onChange:s=>de("shortcuts",s)})]}),a("div",{class:"hint",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?a("div",{class:"bd",children:[a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),a(z,{checked:_.translate.ui,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,ui:s}}))})]}),a("div",{class:"hint",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),a(z,{checked:_.translate.tags,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,tags:s}}))})]}),a("div",{class:"hint",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),a(z,{checked:_.translate.titles,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,titles:s}}))})]}),a("div",{class:"hint",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),a("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),a("div",{class:"seg",children:[a("button",{class:_.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),a("button",{class:_.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),a("button",{class:_.translate.target==="en"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,target:"en"}})),children:"English"})]}),a("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),a("div",{class:"seg",children:[a("button",{class:_.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),a("button",{class:_.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"bing"}})),children:"Bing"}),a("button",{class:_.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(s=>({...s,translate:{...s.translate,provider:"google"}})),children:"Google"})]}),a("div",{class:"hint",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),a("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",a("em",{children:"EhTagTranslation"})]}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),a(z,{checked:_.translate.offlineDict,onChange:s=>e.onPatch(g=>({...g,translate:{...g.translate,offlineDict:s}}))})]}),a("div",{class:"hint",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),a("span",{class:"meta",children:k})]}),a("div",{class:"row",style:{paddingTop:"6px"},children:a("button",{class:"btn",disabled:h,onClick:be,children:h?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),u?a("div",{class:"hint",children:u}):null]}):null,t==="download"?a("div",{class:"bd",children:[a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),a("span",{class:"meta",children:qe?`${qe.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u683C\u5F0F"}),a("div",{class:"seg",children:[a("button",{class:_.download.format==="webp"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"webp"}})),children:"webp"}),a("button",{class:_.download.format==="avif"?"on":"",onClick:()=>e.onPatch(s=>({...s,download:{...s.download,format:"avif"}})),children:"avif"})]})]}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),a(z,{checked:_.download.archive==="zip",onChange:s=>e.onPatch(g=>({...g,download:{...g.download,archive:s?"zip":"none"}}))})]}),a("div",{class:"hint",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",a("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),a("div",{class:"hint",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",a("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),a(ye,{value:_.download.concurrency,min:1,max:512,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,concurrency:s}}))})]}),a("div",{class:"hint",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),a(ye,{value:_.download.volumeMB,min:0,max:4096,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,volumeMB:s}}))})]}),a("div",{class:"hint",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",a("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",a("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),a("div",{class:"row",style:{paddingTop:"6px"},children:D?.active?a("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):a("button",{class:"btn",disabled:!qe||qe.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),D&&(D.active||D.done+D.failed>0)?a(ne,{children:[a("div",{class:"bar",children:a("i",{style:{width:`${Ft}%`}})}),a("div",{class:"row between",children:[a("span",{class:"meta",children:[D.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${D.done} \xB7 \u5931\u8D25 ${D.failed} \xB7 \u5171 ${D.total}`,D.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),a("span",{class:"meta",children:[Ft,"%"]})]}),D.effectiveConcurrency?a("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",D.effectiveConcurrency]}):null,D.lastError?a("div",{class:"hint err",children:D.lastError}):null]}):null,a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),a(z,{checked:_.download.resume,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,resume:s}}))})]}),a("div",{class:"hint",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),a("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(y?.failedNames?.length??0)>0&&!D?.active?a("div",{class:"row",style:{paddingBottom:"6px"},children:a("button",{class:"btn",onClick:Ie,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",y?.failedNames?.length,"\uFF09"]})}):null,Z?a("div",{class:"hint",children:Z}):null,P.length===0?a("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):a("ul",{class:"hist",children:P.map(s=>a("li",{children:[a("span",{class:"t",title:s.title,children:s.title}),a("span",{class:"m",children:[s.done,"/",s.total,s.failed>0?` \xB7 \u5931\u8D25 ${s.failed}`:""," \xB7 ",Io[s.status]]})]},`${s.galleryid}-${s.startedAt}`))}),a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),a(ye,{value:_.download.historyLimit,min:0,max:100,onChange:s=>e.onPatch(g=>({...g,download:{...g.download,historyLimit:s}}))})]}),P.length>0?a("button",{class:"btn",onClick:Se,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?a("div",{class:"bd",children:[a("div",{class:"row between",children:[a("span",{class:"lbl",children:"\u5907\u4EFD"}),a("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),a("div",{class:"row",style:{paddingTop:"6px"},children:[a("button",{class:"btn",onClick:F,children:"\u5BFC\u51FA JSON"}),a("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),a("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Q}),a("div",{class:"hint",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),a("div",{class:"sec",children:"\u7EF4\u62A4"}),a("button",{class:"btn danger",onClick:()=>e.onReplace(structuredClone(O)),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),a("div",{class:"hint",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),f?a("div",{class:"hint",children:f}):null]}):null]})}var wn=`:host {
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
`;var qo=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Oo=["dj","manga","acg","cg","imageset","anime"],En=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Tn(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Fo(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let o=En.exec(n.getAttribute("href")??"");if(!o)return;let r=o[1].toLowerCase(),i=Tn(o[2]);t.add(i),t.add(`${r}:${i}`),r==="tag"&&i.includes(":")&&t.add(i.slice(i.indexOf(":")+1))}),[...t]}function jo(e){let t=Oo.find(i=>e.classList.contains(i))??"",n=e.querySelector('a[href^="/index-"]'),o=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",r=Number(e.dataset.hePages)||0;return{el:e,type:t,language:o,slugs:Fo(e),pages:r}}function Bo(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function kn(e,t){return e.split("|").some(n=>n.split("&").map(o=>o.trim().toLowerCase()).filter(Boolean).every(o=>t.some(r=>r===o||r.endsWith(":"+o))))}function Go(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>Bo(n,t.blacklist)))}function Sn(e,t){let n=[...e.querySelectorAll(qo)],o=t.filter,r={total:n.length,visible:0,types:{},languages:{}},i=0;return n.forEach(l=>{let c=jo(l);c.type&&(r.types[c.type]=(r.types[c.type]??0)+1),c.language&&(r.languages[c.language]=(r.languages[c.language]??0)+1);let f=!o.enabled||Go(c,o),d=f?"":"none";l.style.display!==d&&(l.style.display=d),f?r.visible++:i++}),{stats:r,hidden:i,allHidden:n.length>0&&r.visible===0}}var Uo=["he-fav","he-dis"];function Cn(e,t){let n=e.querySelectorAll(".gallery-content .relatedtags a, .gallery-content .artist-list a, .gallery-content .series-list a");if(t.favorite.length===0&&t.disliked.length===0){n.forEach(o=>o.classList.remove(...Uo));return}n.forEach(o=>{let r=En.exec(o.getAttribute("href")??"");if(!r)return;let i=r[1].toLowerCase(),l=Tn(r[2]),c=[l,i==="tag"&&l.includes(":")?l.slice(l.indexOf(":")+1):l],f=t.favorite.some(h=>kn(h,c)),d=t.disliked.some(h=>kn(h,c));o.classList.toggle("he-fav",f&&!d),o.classList.toggle("he-dis",d)})}var Wo=`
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
`;function wt(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=Wo,document.head.appendChild(e)}var Yo=/-(\d+)\.html$/,Jo=".relatedtags ul, .artist-list ul, .series-list ul";function Ko(e,t){t&&e.querySelectorAll(Jo).forEach(n=>{if(n.dataset.heFold==="1")return;let o=[...n.children],r=o.find(h=>(h.textContent??"").trim().replace(/\./g,"")===""&&(h.textContent??"").includes(".")),i=o.filter(h=>h.classList.contains("hidden-list-item"));if(!r&&i.length===0)return;n.dataset.heFold="1";let l=i.length;r&&(r.style.display="none");let c=document.createElement("li");c.className="he-tag-toggle";let f=document.createElement("a");f.setAttribute("role","button"),f.tabIndex=0,f.textContent=l>0?`\u5C55\u5F00 +${l}`:"\u5C55\u5F00";let d=h=>{h?n.querySelectorAll("li.hidden-list-item").forEach(b=>{b.classList.remove("hidden-list-item"),b.dataset.heWasHidden="1"}):n.querySelectorAll("li[data-he-was-hidden]").forEach(b=>{b.classList.add("hidden-list-item"),delete b.dataset.heWasHidden}),f.textContent=h?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${l}`};f.addEventListener("click",h=>{h.preventDefault(),h.stopPropagation();let b=n.dataset.heOpen!=="1";n.dataset.heOpen=b?"1":"0",d(b)}),c.appendChild(f),n.appendChild(c)})}function Vo(e,t){e.querySelectorAll(".gallery-content a.lillie").forEach(n=>{t?n.target="_blank":n.removeAttribute("target")})}function Xo(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let o=e.querySelector(".page-container");if(!o)return;let r=document.createElement("input");r.className="he-jump",r.type="number",r.min="1",r.placeholder="\u8DF3\u9875",r.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",r.addEventListener("keydown",i=>{if(i.key!=="Enter")return;let l=Number(r.value);if(!l||l<1)return;let c=new URL(location.href);c.searchParams.set("page",String(l)),location.href=c.toString()}),o.appendChild(r)}function Zo(e){let t=e.querySelector('a[href$=".html"]'),n=t?Yo.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function Pn(e,t){if(e.dataset.hePages=String(t),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let o=document.createElement("em");o.className="he-pages",o.textContent=`${t}P`;let r=n.querySelector("a");r?r.after(o):n.insertBefore(o,n.firstChild)}var Et=new Map,Ln=new Set,re=null,He=[],kt=!1;async function Mn(){if(kt||He.length===0)return;kt=!0;let e=He.splice(0,20),t=[...new Set(e.map(n=>n.id))];try{let o=(await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t}))?.pages??{};for(let{id:r,card:i}of e){let l=o[String(r)];l&&l>0&&(Et.set(r,l),Pn(i,l))}}catch{}finally{kt=!1,He.length>0&&Mn()}}function Qo(e){let t=Zo(e);if(!(!t||Ln.has(t))){if(Et.has(t)){Pn(e,Et.get(t));return}Ln.add(t),He.push({id:t,card:e}),Mn()}}function Hn(){re?.disconnect(),re=null,He=[]}function er(e,t){if(!t){re?.disconnect(),re=null;return}re||(re=new IntersectionObserver(n=>{for(let o of n)o.isIntersecting&&(Qo(o.target),re?.unobserve(o.target))},{rootMargin:"400px"})),e.querySelectorAll(".gallery-content > *").forEach(n=>{n.querySelector('a[href$=".html"]')&&re.observe(n)})}function An(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let o=document.createElement("span");o.className="he-detail-pages",o.textContent=`(${t.fileCount}) `,n.prepend(o)}function Dn(e,t){t.expandTags&&Ko(e,!0),Vo(e,t.previewNewTab),Xo(e,t.pageJump),er(e,t.showPages)}var tr=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function nr(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function Nn(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let o=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(o){let r=o[1].toLowerCase();if(r==="series")return"parody";if(tr.has(r))return r}}function $n(e,t,n){if(!e?.map)return;let o=nr(t);if(o){if(n){let r=e.map[`${n.toLowerCase()}:${o}`];if(r)return r}return e.map[o]}}var Rn={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},xe=(e,t)=>`${t}|${e}`,St="translateCache",Y={},In=!1,zn=0;async function On(){if(!In){try{Y=(await chrome.storage.local.get(St))[St]??{}}catch{Y={}}In=!0}}function or(){window.clearTimeout(zn),zn=window.setTimeout(()=>{chrome.storage.local.set({[St]:Y}).catch(()=>{})},1500)}var tt=null,et=null,Ct=null;function Fn(){return et||(et=(async()=>{try{tt=(await chrome.storage.local.get(oe))[oe]??null}catch{tt=null}})()),et}Fn();function rr(e){return e.offlineDict&&e.target==="zh-Hans"?tt:null}async function jn(e,t){let n=[...new Set(e)].filter(r=>!Y[xe(r,t.target)]);if(n.length===0)return;let o=document.documentElement;o.dataset.heTrLog=`req:${n.length}`;try{let r=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(o.dataset.heTrLog+=`|res:${r?r.ok?"ok":"fail:"+(r.error??""):"undef"}`,r?.ok&&r.map){let i=Object.entries(r.map).filter(([,l])=>l);for(let[l,c]of i)Y[xe(l,t.target)]=c;or(),i.length===0&&n.length>0?o.dataset.heMt="off":delete o.dataset.heMt}}catch(r){o.dataset.heTrLog+=`|err:${r instanceof Error?r.message:String(r)}`}}function ar(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(r){let i=r.parentElement;if(!i)return NodeFilter.FILTER_REJECT;let l=i.tagName;if(l==="SCRIPT"||l==="STYLE"||l==="TEXTAREA"||l==="INPUT"||i.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(r.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Rn[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],o;for(;o=t.nextNode();)n.push(o);for(let r of n){let i=r.nodeValue??"",l=i.trim(),c=Rn[l];if(!c)continue;let f=/^\s*/.exec(i)?.[0]??"",d=/\s*$/.exec(i)?.[0]??"";r.nodeValue=f+c+d}}var Bn='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"]';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[oe])){tt=e[oe].newValue??null,et=Promise.resolve();for(let n of document.querySelectorAll(Bn))delete n.dataset.heTr,delete n.dataset.hePending;Ct?.tags&&Gn(document,Ct)}});function Tt(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Gn(e,t){if(!t.tags)return;await On(),await Fn(),Ct=t;let n=rr(t),o=[...e.querySelectorAll(Bn)],r=[],i=0;for(let l of o){if(l.dataset.heTr||l.dataset.hePending)continue;let c=(l.textContent??"").trim();if(!c)continue;let f=c.replace(/[♂♀]/g,"").trim();if(!f||!/[a-zA-Z]/.test(f))continue;l.dataset.hePending="1";let d=$n(n,f,Nn(l.getAttribute("href")??""));if(d){i+=1,l.textContent=d+Tt(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending;continue}let h=Y[xe(f,t.target)];h?(l.textContent=h+Tt(c),l.title=c,l.dataset.heTr="1",delete l.dataset.hePending):r.push({el:l,text:f,mark:Tt(c)})}if(document.documentElement.dataset.heDict=n?`hit:${i}`:"off",r.length!==0){await jn(r.map(l=>l.text),t);for(let{el:l,text:c,mark:f}of r){let d=Y[xe(c,t.target)];d&&(l.textContent=d+f,l.title=c,l.dataset.heTr="1"),delete l.dataset.hePending}}}var ir=15;function lr(e){return!!e.querySelector(":scope > .he-tr-title")}function sr(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function qn(e,t){lr(e)||!e.isConnected||e.appendChild(sr(t))}async function cr(e,t){if(!t.titles)return;await On();let n=[],o=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(o&&!o.dataset.heTr&&!o.dataset.hePending){let l=o.cloneNode(!0);l.querySelector(".he-detail-pages")?.remove();let c=(l.textContent??"").trim();c.length>2&&(o.dataset.hePending="1",n.push({host:o,text:c}))}let r=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,ir);for(let l of r){if(l.dataset.heTr||l.dataset.hePending)continue;let c=l.cloneNode(!0);c.querySelector(".he-pages")?.remove();let f=(c.textContent??"").trim();f.length<2||(l.dataset.hePending="1",n.push({host:l,text:f}))}if(n.length===0)return;let i=[];for(let l of n){let c=Y[xe(l.text,t.target)];c?(qn(l.host,c),l.host.dataset.heTr="1",delete l.host.dataset.hePending):i.push(l)}if(i.length!==0){await jn(i.map(l=>l.text),t);for(let l of i){let c=Y[xe(l.text,t.target)];c&&l.host.isConnected&&(qn(l.host,c),l.host.dataset.heTr="1"),delete l.host.dataset.hePending}}}async function Un(e,t){ar(t.ui),await Promise.all([Gn(e,t),cr(e,t)])}var Kn=!1,Wn=!1,Lt=!1,Yn=0,Ae=0,Jn=0;function dr(e){return[...e.querySelectorAll("ul > li")].find(n=>!n.querySelector("a")&&/^\d+$/.test((n.textContent??"").trim()))??null}function ur(e){let t=dr(e);if(!t)return null;let n=[...e.querySelectorAll("ul > li")],o=n.indexOf(t)+1;for(let r=o;r<n.length;r++){let i=n[r].querySelector("a");if(i?.href)return i.href}return null}function fr(){let e=document.querySelector(".page-container:not(.page-top)");if(!e)return;let t=ur(e);!t||t===location.href||(Lt=!0,location.href=t,window.setTimeout(()=>{Lt=!1},1500))}function hr(e){if(!Kn||Lt||e.deltaY<=0)return;let t=document.querySelector(".page-container:not(.page-top)");if(!t)return;let n=t.getBoundingClientRect();if(n.bottom<0||n.top>window.innerHeight)return;let o=Date.now();Ae=o-Yn<300?Ae+1:0,Yn=o,window.clearTimeout(Jn),Jn=window.setTimeout(()=>{Ae=0},600),Ae>=1&&(Ae=0,fr())}function Vn(){Wn||(Wn=!0,window.addEventListener("wheel",hr,{passive:!0}))}function Xn(e){Kn=e}var m="he-reader",Zn="hitomi-enhancer-reader-css",Qn=.5,eo=4,nt=.1,pr=380,gr=40,E=null,pe=null,x=null,$=null,J=null,ke=null,I=[],Ne="",T=0,B=1,C={...O.reader},Ee=null,he=null,ge=null,ot=0,Pt=0,fe=!1,Te=0,oo=0,we=new Map,mr=`
.${m}{position:fixed;inset:0;z-index:2147483646;background:#0b0e13;display:none;flex-direction:column;--he-zoom:1;color:#e6ebf2;font:13px/1.4 Arial,Helvetica,"Microsoft YaHei",sans-serif}
.${m}.on{display:flex}
.he-reading{overflow:hidden !important}
.${m} .he-reader-bar{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(20,26,36,.96);flex:0 0 auto;border-bottom:1px solid rgba(255,255,255,.08)}
.${m} .he-reader-badge{flex:0 0 auto;padding:1px 6px;border-radius:3px;background:rgba(255,255,255,.12);font-size:11px;font-variant-numeric:tabular-nums;opacity:.9}
.${m} .he-reader-title{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${m} .he-reader-count{flex:0 0 auto;opacity:.75;font-variant-numeric:tabular-nums}
.${m} .he-reader-btn,.${m} .he-reader-x{flex:0 0 auto;background:none;border:0;color:#e6ebf2;cursor:pointer;padding:2px 7px;border-radius:3px;font-size:15px;line-height:1.3}
.${m} .he-reader-btn:hover,.${m} .he-reader-x:hover{background:rgba(255,255,255,.14)}
.${m} .he-reader-x{font-size:22px;line-height:1}

/* \u821E\u53F0\uFF1A\u5206\u9875\u6A21\u5F0F\u4E0B\u662F\u552F\u4E00\u53EF\u89C1\u533A\u57DF\uFF0C\u56FE\u7247\u8D85\u5C3A\u5BF8\u65F6\u5185\u90E8\u6EDA\u52A8 + \u62D6\u62FD\u5E73\u79FB */
.${m} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y}
.${m} .he-reader-img{display:block;margin:auto;max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.${m}[data-fit="width"] .he-reader-img{max-width:none;max-height:none;width:calc(100% * var(--he-zoom));height:auto}
.${m}[data-fit="height"] .he-reader-img{max-width:none;max-height:none;width:auto;height:calc(100% * var(--he-zoom))}
.${m}[data-fit="original"] .he-reader-img{max-width:none;max-height:none;width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto}

/* \u52A0\u8F7D\u4E2D / \u5931\u8D25\u5360\u4F4D\uFF1A\u4EFB\u4F55\u60C5\u51B5\u4E0B\u90FD\u4E0D\u4F1A\u767D\u5C4F */
.${m} .he-reader-state{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;color:#cfd8e3;background:rgba(11,14,19,.9);pointer-events:none;font-size:14px}
.${m} .he-reader-state.on{display:flex}
.${m} .he-reader-state.err{pointer-events:auto;cursor:pointer;color:#ffb3b3}
.${m} .he-reader-tip{font-size:12px;opacity:.8}
.${m} .he-reader-spin{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.22);border-top-color:#7cc4ff;animation:he-reader-spin .8s linear infinite}
@keyframes he-reader-spin{to{transform:rotate(360deg)}}

/* \u6EDA\u52A8\u6A21\u5F0F\u7684\u957F\u56FE\u6D41 */
.${m} .he-reader-stream{position:relative;flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;display:none;background:#0b0e13;padding:0 0 40px}
.${m}[data-mode="scroll"] .he-reader-stream{display:block}
.${m}[data-mode="scroll"] .he-reader-stage{display:none}
.${m}[data-mode="scroll"] .he-reader-nav{display:none}
.${m} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
.${m} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${m} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${m} .he-reader-simg{display:block;max-width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.${m}[data-mode="scroll"][data-fit="width"] .he-reader-simg{width:calc(100% * var(--he-zoom));max-width:none}
.${m}[data-mode="scroll"][data-fit="height"] .he-reader-simg{height:calc(100vh * var(--he-zoom));width:auto;max-width:none}
.${m}[data-mode="scroll"][data-fit="original"] .he-reader-simg{width:auto;max-width:none}

/* \u7FFB\u9875\u6309\u94AE */
.${m} .he-reader-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:88px;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:34px;line-height:1;cursor:pointer;opacity:0;transition:opacity .18s;z-index:2}
.${m}:hover .he-reader-nav{opacity:1}
.${m} .he-reader-nav:hover{background:rgba(0,0,0,.6)}
.${m} .he-reader-nav.prev{left:0;border-radius:0 6px 6px 0}
.${m} .he-reader-nav.next{right:0;border-radius:6px 0 0 6px}
.${m} .he-reader-nav:disabled{opacity:0 !important;pointer-events:none}

/* \u8FB9\u754C\u63D0\u793A */
.${m} .he-reader-hint{position:absolute;left:50%;bottom:28px;transform:translate(-50%,10px);background:rgba(20,26,36,.95);color:#e6ebf2;padding:8px 16px;border-radius:999px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .16s,transform .16s;z-index:3}
.${m} .he-reader-hint.on{opacity:1;transform:translate(-50%,0)}

@media (max-width:768px){
  .${m} .he-reader-nav{width:38px;height:64px;font-size:26px;opacity:.45}
  .${m} .he-reader-badge{display:none}
}
`;function br(){if(document.getElementById(Zn))return;let e=document.createElement("style");e.id=Zn,e.textContent=mr,(document.head||document.documentElement).appendChild(e)}function _r(){if(br(),E)return E;let e=document.createElement("div");return e.className=m,e.dataset.mode=C.mode,e.dataset.fit=C.fit,e.style.setProperty("--he-zoom",String(B)),e.innerHTML=`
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
  `,document.body.appendChild(e),E=e,pe=e.querySelector(".he-reader-stage"),x=e.querySelector(".he-reader-stream"),$=e.querySelector(".he-reader-img"),J=e.querySelector(".he-reader-state"),ke=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Nt()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),ae(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),ae(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),at(B+nt)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),at(B-nt)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),io()}),$&&vr($),pe&&yr(pe),x&&xr(x),e}function vr(e){e.addEventListener("load",()=>{!E||e.dataset.want!==String(T)||(e.style.visibility="",De("none"),ro())}),e.addEventListener("error",()=>{!E||e.dataset.want!==String(T)||(e.style.visibility="hidden",De("error"))})}function yr(e){let t=0,n=0,o=0,r=!1,i=!1,l=0,c=0,f=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{fe=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(i=!0,r=!1,t=d.clientX,n=d.clientY,o=Date.now(),l=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!i||d.pointerType!=="mouse"||!f())return;let h=d.clientX-t,b=d.clientY-n;!r&&Math.abs(h)+Math.abs(b)>6&&(r=!0),r&&(e.scrollLeft=l-h,e.scrollTop=c-b)}),e.addEventListener("pointercancel",()=>{i=!1,r=!1}),e.addEventListener("pointerup",d=>{let h=i;if(i=!1,!h)return;let b=d.clientX-t,u=d.clientY-n,p=Date.now()-o<600;if(d.pointerType==="mouse"){r&&(fe=!0);return}if(C.mode==="paged"){if(Math.abs(b)>Math.abs(u)*1.2&&Math.abs(b)>40&&p){fe=!0,ae(b<0?1:-1);return}if(!r&&p){fe=!0;let k=e.getBoundingClientRect();ae(d.clientX-k.left<k.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(fe){fe=!1;return}if(d.target?.closest?.("button"))return;if(J?.classList.contains("err")){Tr();return}if(C.mode!=="paged")return;let h=e.getBoundingClientRect();ae(d.clientX-h.left<h.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(C.mode!=="paged")return;let h=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!h)return;if(e.scrollHeight>e.clientHeight+1){let p=e.scrollTop<=0,k=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(h>0&&!k||h<0&&!p)return}d.preventDefault();let u=Date.now();u-Pt<pr||(Pt=u,ae(h>0?1:-1))},{passive:!1})}function xr(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let o=n.querySelector(".he-reader-ph");o&&(o.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Dt(n)}),e.addEventListener("scroll",()=>{Te||(Te=window.requestAnimationFrame(()=>{Te=0,kr()}))})}function to(){if(!x)return;ge?.disconnect();let e=Math.round(600*j(C.preload,1,10));ge=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Dt(n.target)},{root:x,rootMargin:`${e}px 0px`,threshold:0});for(let t of x.querySelectorAll(".he-reader-page"))ge.observe(t)}function Dt(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),o=I[n];if(!o)return;e.dataset.state="loading";let r=e.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let i=document.createElement("img");i.className="he-reader-simg",i.alt=`${Ne} ${n+1}`,i.decoding="async",i.addEventListener("load",()=>{if(e.dataset.state="loaded",e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),C.fit==="original"){let l=i.naturalWidth||0;l>0&&(i.dataset.natw=String(l),i.style.width=`${Math.round(l*B)}px`)}}),i.addEventListener("error",()=>{e.dataset.state="error",e.classList.add("err"),i.remove();let l=e.querySelector(".he-reader-ph");l||(l=document.createElement("span"),l.className="he-reader-ph",e.appendChild(l)),l.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5`}),i.src=o,e.insertBefore(i,e.firstChild)}function Mt(e){if(x)for(let t=-1;t<=1;t++){let n=x.querySelector(`.he-reader-page[data-index="${e+t}"]`);n&&Dt(n)}}function wr(){if(!x)return;let e=T;if(ge?.disconnect(),ge=null,I.length>0&&x.children.length===I.length){to();let n=x.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(x.scrollTop=Math.max(0,n.offsetTop-8)),Mt(e);return}x.innerHTML="";let t=document.createDocumentFragment();for(let n=0;n<I.length;n++){let o=document.createElement("figure");o.className="he-reader-page",o.dataset.index=String(n);let r=document.createElement("span");r.className="he-reader-ph",r.textContent=`\u7B2C ${n+1} \u9875`,o.appendChild(r),t.appendChild(o)}x.appendChild(t),to(),window.requestAnimationFrame(()=>{if(!x)return;let n=x.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(x.scrollTop=Math.max(0,n.offsetTop-8)),Mt(e)})}function kr(){if(!x||C.mode!=="scroll"||Date.now()<oo)return;let e=x.scrollTop+x.clientHeight/2,t=T,n=x.children;for(let o=0;o<n.length&&n[o].offsetTop<=e;o++)t=o;t!==T&&(T=t,$e())}function Er(){if(!x)return;let e=x.querySelector(`.he-reader-page[data-index="${T}"]`);if(!e)return;oo=Date.now()+160;let t=Math.max(0,e.offsetTop-8);Math.abs(x.scrollTop-t)>4&&(x.scrollTop=t)}function De(e){J&&(J.classList.toggle("on",e!=="none"),J.classList.toggle("err",e==="error"),e==="loading"?J.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?J.innerHTML=`<div>\u7B2C ${T+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:J.innerHTML="")}function ro(){if(!E||!$||C.fit!=="original")return;let e=$.naturalWidth||0;e>0&&E.style.setProperty("--he-nat-w",`${e}px`)}function ao(){if(!E||!$||T<0||T>=I.length)return;let e=I[T];$.dataset.want=String(T),$.alt=`${Ne} ${T+1}`,E.style.setProperty("--he-nat-w","100%"),$.getAttribute("src")===e&&$.complete&&$.naturalWidth>0?(De("none"),ro()):(De("loading"),$.src=e),pe&&(pe.scrollTop=0,pe.scrollLeft=0),$e(),Sr(T)}function Tr(){$&&($.removeAttribute("src"),$.dataset.want="",De("loading"),$.dataset.want=String(T),$.src=I[T])}function Sr(e){if(!E)return;let t=j(C.preload,1,10);for(let n=1;n<=t;n++)for(let o of[e+n,e-n]){if(o<0||o>=I.length)continue;let r=I[o];if(!r||we.has(r))continue;let i=new Image;i.decoding="async",i.src=r,we.set(r,i)}for(;we.size>gr;){let n=we.keys().next();if(n.done)break;we.delete(n.value)}}function $e(){if(!E)return;let e=E.querySelector(".he-reader-count");e&&(e.textContent=`${T+1} / ${I.length}`);let t=E.querySelector(".he-reader-title");t&&(t.textContent=Ne);let n=E.querySelector(".he-reader-badge");if(n){let i=C.fit==="width"?"\u5BBD\u5EA6":C.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${C.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${i} \xB7 ${Math.round(B*100)}%`}let o=E.querySelector(".he-reader-nav.prev"),r=E.querySelector(".he-reader-nav.next");o&&(o.disabled=T<=0),r&&(r.disabled=T>=I.length-1)}function rt(e){ke&&(ke.textContent=e,ke.classList.add("on"),window.clearTimeout(ot),ot=window.setTimeout(()=>ke?.classList.remove("on"),1200))}function Ht(e,t=!1){if(I.length===0)return!1;let n=j(e,0,I.length-1);return n===T?(t||rt(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(T=n,C.mode==="scroll"?(Er(),$e(),Mt(T)):ao(),!0)}function ae(e){Ht(T+e)}function at(e){let t=j(Math.round(e*10)/10,Qn,eo);if(t===B){e>eo?rt("\u6700\u5927 4 \u500D"):e<Qn&&rt("\u6700\u5C0F 0.5 \u500D");return}if(B=t,E?.style.setProperty("--he-zoom",String(B)),C.mode==="scroll"&&C.fit==="original"&&x)for(let n of x.querySelectorAll(".he-reader-simg[data-natw]")){let o=Number(n.dataset.natw||"0");o>0&&(n.style.width=`${Math.round(o*B)}px`)}$e()}async function io(){let e=E;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{rt("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function lo(){E&&(E.dataset.mode=C.mode,E.dataset.fit=C.fit,E.style.setProperty("--he-zoom",String(B)),C.mode==="scroll"?wr():ao(),$e())}async function At(){try{let e=await Qe();C={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:j(Number(e.reader.preload)||3,1,10),shortcuts:!!e.reader.shortcuts}}catch{}E&&lo()}function Nt(){if(Ee&&(window.removeEventListener("keydown",Ee,!0),Ee=null),he){try{chrome.storage.onChanged.removeListener(he)}catch{}he=null}ge?.disconnect(),ge=null,window.clearTimeout(ot),ot=0,Te&&(window.cancelAnimationFrame(Te),Te=0),we.clear(),E?.remove(),E=null,pe=null,x=null,$=null,J=null,ke=null,I=[],T=0,Ne="",fe=!1,Pt=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Cr(e,t=0){let n=e.files.map(r=>r.url).filter(Boolean);if(n.length===0)return;if(I=n,Ne=e.title,T=j(t,0,n.length-1),_r().classList.add("on"),document.documentElement.classList.add("he-reading"),lo(),At(),Ee||(Ee=r=>{if(!E)return;let i=r.target;if(!(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable))){if(r.key==="Escape"){r.preventDefault(),Nt();return}if(C.shortcuts)switch(r.key){case"ArrowRight":case"PageDown":case" ":r.preventDefault(),C.mode==="scroll"?x?.scrollBy({top:window.innerHeight*.9}):ae(1);break;case"ArrowLeft":case"PageUp":r.preventDefault(),C.mode==="scroll"?x?.scrollBy({top:-window.innerHeight*.9}):ae(-1);break;case"Home":r.preventDefault(),Ht(0);break;case"End":r.preventDefault(),Ht(I.length-1);break;case"+":case"=":r.preventDefault(),at(B+nt);break;case"-":case"_":r.preventDefault(),at(B-nt);break;case"f":case"F":r.preventDefault(),io();break;default:break}}},window.addEventListener("keydown",Ee,!0)),!he){he=(r,i)=>{i!=="local"||!r.settings||!E||At()};try{chrome.storage.onChanged.addListener(he)}catch{he=null}}}var no=!1;function Lr(e){if(!so||!e.target?.closest?.('a[href*="/reader/"], #read-online-button'))return;let o=window.__heGallery;!o||o.files.length===0||(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Cr(o))}var so=!1;function $t(e){so=e,no||(document.addEventListener("click",Lr,!0),no=!0,At()),!e&&E&&Nt();for(let t of document.querySelectorAll('a[href*="/reader/"], #read-online-button'))e?t.dataset.heReaderHooked="1":delete t.dataset.heReaderHooked}var it="hitomi-enhancer-sidebar",It="hitomi-enh-btn",co="hitomi-enhancer-page-css",fo=1460,lt=360,v=structuredClone(O),A=null,S=null,qt={total:0,visible:0,types:{},languages:{}},ho=!1,K=null,me=null,V=!1,po={top:0,left:0},Pr=null,go=[],ie=()=>window.innerWidth>=fo,Mr=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==ve||t?.type!=="hitomi-enhancer:gallery"||(A=t,window.__heGallery=A,go.splice(0).forEach(n=>n(A)),An(document,A),$t(v.enhance.readerOverlay))});function Ot(e=1500){return A&&A.fileCount>0?Promise.resolve(A):(window.postMessage({channel:ve,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(A),e);go.push(o=>{window.clearTimeout(n),t(o)})}))}function mo(){if(document.getElementById(co))return;let e=document.createElement("style");e.id=co,e.textContent=`
#${it}{position:fixed;z-index:1000;display:none;background:#fff}
#${it}.he-embedded{display:block;top:0;right:0;width:${lt}px;height:100vh}
#${it}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${lt}px}
@media (max-width:${fo-1}px){body.he-sidebar-on{padding-right:0}}
body.he-sticky .container{overflow:visible !important}
body.he-sticky .navbar{position:sticky;top:0;z-index:900}
/* \u8BD1\u6587\u653E\u8FDB\u6807\u9898\u5185\u90E8\uFF0C\u8DDF\u968F\u6807\u9898\u7684\u5B57\u8272\u4E0E\u5185\u8FB9\u8DDD\uFF0C\u53EA\u7F29\u5C0F\u5B57\u53F7 */
.he-tr-title{display:block;margin:1px 0 0;font-size:.72em;line-height:1.45;font-weight:400;opacity:.92;text-transform:none;letter-spacing:0;white-space:normal;word-break:break-word}
`,document.head.appendChild(e)}function Hr(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function bo(){if(K?.isConnected&&me)return;K=document.createElement("aside"),K.id=it,document.body.appendChild(K);let e=K.attachShadow({mode:"open"}),t=new CSSStyleSheet;t.replaceSync(wn),e.adoptedStyleSheets=[t],Hr(e),me=document.createElement("div"),me.style.height="100%",e.appendChild(me)}function le(){if(!K)return;let e=ie(),t=e?v.ui.sidebarOpen:V;K.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!Mr())}function X(){if(!me)return;let e=ie();if(!(e?v.ui.sidebarOpen:V)){mt(null,me);return}mt(a(xn,{settings:v,stats:qt,gallery:A,progress:S,mode:e?"embedded":"drawer",position:po,onPatch:n=>{v=n(v),Me(v),le(),Re(),X()},onReplace:n=>{v=n,Me(v),le(),Re(),X()},onDownload:()=>void _o(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(v={...v,ui:{...v.ui,sidebarOpen:!1}},Me(v)):V=!1,le(),X()}}),me)}function Ar(e){if(bo(),ie())v={...v,ui:{...v.ui,sidebarOpen:!v.ui.sidebarOpen}},Me(v);else{let t=e.getBoundingClientRect();po={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-lt),window.innerWidth-lt-8))},V=!V}le(),X(),!A&&zt()&&Ot().then(()=>X())}function Dr(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function zt(){return/-\d+\.html$/.test(location.pathname)}function Rt(){let e=!ie()&&window.innerWidth<=768,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t)return;let o=document.getElementById(It);if(o){if(e?o.previousElementSibling===n:o.parentElement===t)return;o.remove()}let r=document.createElement("li");r.id=It;let i=document.createElement("a");i.textContent=Dr()?"\u589E\u5F3A":"enhance",i.setAttribute("role","button"),i.tabIndex=0,i.style.cursor="pointer",i.addEventListener("click",l=>{l.preventDefault(),Ar(i)}),r.appendChild(i),e?(r.style.cssText="float:right;margin:5px 0 0;display:block;",i.style.cssText="display:block;padding:0 8px;font-size:13px;line-height:28px;color:#fff;",n.after(r)):(t.appendChild(r),r.style.cssText="display:inline-block;",i.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;")}function Nr(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function uo(){let e=document.querySelector("#dl-button");!e||e.dataset.heHooked||(e.dataset.heHooked="1",e.removeAttribute("href"),e.style.cursor="pointer",e.addEventListener("click",t=>{t.preventDefault(),t.stopImmediatePropagation(),_o()},!0))}function $r(){let e=document.querySelector("#dl-button");!e?.dataset.heHooked||!S||(S.active?e.textContent=S.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u4E0B\u8F7D\u4E2D ${S.done}/${S.total}`:S.total>0?e.textContent=S.cancelled?"\u5DF2\u53D6\u6D88":"\u4E0B\u8F7D\u5B8C\u6210":e.textContent="\u4E0B\u8F7D")}function Rr(){let e=document.querySelector("#progressbar");if(!e)return;if(!S||!S.active&&S.total===0){e.style.display="none";return}e.style.display="block";let t=e.querySelector(".he-track");t||(e.innerHTML='<div class="he-track"><div class="he-fill"></div></div><span class="he-text"></span>',t=e.querySelector(".he-track"));let n=e.querySelector(".he-fill"),o=e.querySelector(".he-text");if(!n||!o||!S)return;let r=S.total?Math.round(S.done/S.total*100):0;n.style.width=`${r}%`,o.textContent=S.phase==="zipping"?`\u6253\u5305\u4E2D\u2026 ${S.done}/${S.total} \u5DF2\u53D6\u56DE`:S.active?`\u4E0B\u8F7D\u4E2D ${S.done}/${S.total}\uFF08${r}%\uFF09\xB7 \u5E76\u53D1 ${S.effectiveConcurrency??"-"}`:S.cancelled?"\u5DF2\u53D6\u6D88":"\u4E0B\u8F7D\u5B8C\u6210 \u2713"}function Re(){try{wt(),mo();let e=Sn(document,v);qt=e.stats,ho=e.allHidden,Cn(document,v.highlight),Dn(document,v.enhance),Xn(v.enhance.wheelNav),$t(v.enhance.readerOverlay),Un(document,v.translate),(ie()?v.ui.sidebarOpen:V)&&X(),zr()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function Ir(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(o=>!o.querySelector("a"))?.nextElementSibling?.querySelector("a")}function zr(){if(!v.filter.enabled||!v.filter.autoNext||!ho||!Ir())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function _o(){if(A||(A=await Ot(2e3)),!A)return;let t=(v.download.format==="avif"&&A.filesAvif.some(n=>n.url)?A.filesAvif:A.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:A.title,files:t,concurrency:v.download.concurrency,archive:v.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>e?.type==="hitomi-enhancer:query-gallery"?((async()=>(zt()&&!A&&(A=await Ot(2e3)),n({gallery:A,stats:qt,isDetail:zt()})))(),!0):!1);chrome.storage.onChanged.addListener((e,t)=>{t==="local"&&(e.downloadProgress&&(S=e.downloadProgress.newValue??null,$r(),Rr()),e.settings&&(v=Pe(e.settings.newValue),Re(),le()))});async function qr(){v=await Qe(),S=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(l=>{Pr=l?.windowId??null}).catch(()=>{}),wt(),mo(),Vn(),Nr(),bo(),Rt(),uo(),le(),X(),Re();let t=0,n=-1;new MutationObserver(()=>{t||(t=window.setTimeout(()=>{t=0,Rt(),uo();let l=document.querySelector(".gallery-content");if(!l)return;let c=l.children.length;c!==n&&(n=c,Hn(),Re())},250))}).observe(document.body,{childList:!0,subtree:!0});let r=0,i=ie();window.addEventListener("resize",()=>{window.clearTimeout(r),r=window.setTimeout(()=>{let l=ie();l!==i&&(i=l,V=!1,Rt()),le(),X()},200)}),document.addEventListener("click",l=>{if(ie()||!V)return;let c=l.composedPath();if(K&&c.includes(K))return;let f=document.getElementById(It);f&&c.includes(f)||(V=!1,le(),X())},!0)}qr();})();
