"use strict";(()=>{var Ft,A,Do,dl,ve,Ao,Ro,No,Fn,Nt,ot,Io,Un,Bn,jn,ul,qt={},zt=[],hl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Bt=Array.isArray;function ie(e,t){for(var n in t)e[n]=t[n];return e}function Wn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function fl(e,t,n){var r,a,o,s={};for(o in t)o=="key"?r=t[o]:o=="ref"?a=t[o]:s[o]=t[o];if(arguments.length>2&&(s.children=arguments.length>3?Ft.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)s[o]===void 0&&(s[o]=e.defaultProps[o]);return It(e,s,r,a,null)}function It(e,t,n,r,a){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Do,__i:-1,__u:0};return a==null&&A.vnode!=null&&A.vnode(o),o}function J(e){return e.children}function Ot(e,t){this.props=e,this.context=t}function Me(e,t){if(t==null)return e.__?Me(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Me(e):null}function gl(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],a=[],o=ie({},t);o.__v=t.__v+1,A.vnode&&A.vnode(o),Kn(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??Me(t),!!(32&t.__u),a),o.__v=t.__v,o.__.__k[o.__i]=o,Fo(r,o,a),t.__e=t.__=null,o.__e!=n&&Oo(o)}}function Oo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Oo(e)}function Po(e){(!e.__d&&(e.__d=!0)&&ve.push(e)&&!Gt.__r++||Ao!=A.debounceRendering)&&((Ao=A.debounceRendering)||Ro)(Gt)}function Gt(){try{for(var e,t=1;ve.length;)ve.length>t&&ve.sort(No),e=ve.shift(),t=ve.length,gl(e)}finally{ve.length=Gt.__r=0}}function qo(e,t,n,r,a,o,s,c,u,d,g){var y,h,m,E,C,H,$=r&&r.__k||zt,L=t.length;for(u=pl(n,t,$,u,L),y=0;y<L;y++)(m=n.__k[y])!=null&&(h=m.__i!=-1&&$[m.__i]||qt,m.__i=y,H=Kn(e,m,h,a,o,s,c,u,d,g),E=m.__e,m.ref&&h.ref!=m.ref&&(h.ref&&Yn(h.ref,null,m),g.push(m.ref,m.__c||E,m)),C==null&&E!=null&&(C=E),4&m.__u?(u=zo(m,u,e),h.__e&&(h.__e=null)):typeof m.type=="function"&&H!==void 0?u=H:E&&(u=E.nextSibling),m.__u&=-7);return n.__e=C,u}function pl(e,t,n,r,a){var o,s,c,u,d,g=n.length,y=g,h=0;for(e.__k=new Array(a),o=0;o<a;o++)(s=t[o])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[o]=It(null,s,null,null,null):Bt(s)?s=e.__k[o]=It(J,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[o]=It(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[o]=s,u=o+h,s.__=e,s.__b=e.__b+1,c=null,(d=s.__i=ml(s,n,u,y))!=-1&&(y--,(c=n[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(a>g?h--:a<g&&h++),typeof s.type!="function"&&(s.__u|=4)):d!=u&&(d==u-1?h--:d==u+1?h++:(d>u?h--:h++,s.__u|=4))):e.__k[o]=null;if(y)for(o=0;o<g;o++)(c=n[o])!=null&&!(2&c.__u)&&(c.__e==r&&(r=Me(c)),jo(c,c));return r}function zo(e,t,n){var r,a;if(typeof e.type=="function"){for(r=e.__k,a=0;r&&a<r.length;a++)r[a]&&(r[a].__=e,t=zo(r[a],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Me(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ml(e,t,n,r){var a,o,s,c=e.key,u=e.type,d=t[n],g=d!=null&&(2&d.__u)==0;if(d===null&&c==null||g&&c==d.key&&u==d.type)return n;if(r>(g?1:0)){for(a=n-1,o=n+1;a>=0||o<t.length;)if((d=t[s=a>=0?a--:o++])!=null&&!(2&d.__u)&&c==d.key&&u==d.type)return s}return-1}function Ho(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||hl.test(t)?n:n+"px"}function Rt(e,t,n,r,a){var o,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Ho(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||Ho(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Io,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r?n[ot]=r[ot]:(n[ot]=Un,e.addEventListener(t,o?jn:Bn,o)):e.removeEventListener(t,o?jn:Bn,o);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function $o(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Nt]==null)t[Nt]=Un++;else if(t[Nt]<n[ot])return;return n(A.event?A.event(t):t)}}}function Kn(e,t,n,r,a,o,s,c,u,d){var g,y,h,m,E,C,H,$,L,U,ge,Z,pe,et,Se,me,K=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(u=!!(32&n.__u),o=[c=t.__e=n.__e]),(g=A.__b)&&g(t);e:if(typeof K=="function"){y=s.length;try{if(L=t.props,U=K.prototype&&K.prototype.render,ge=(g=K.contextType)&&r[g.__c],Z=g?ge?ge.props.value:g.__:r,n.__c?$=(h=t.__c=n.__c).__=h.__E:(U?t.__c=h=new K(L,Z):(t.__c=h=new Ot(L,Z),h.constructor=K,h.render=vl),ge&&ge.sub(h),h.state||(h.state={}),h.__n=r,m=h.__d=!0,h.__h=[],h._sb=[]),U&&h.__s==null&&(h.__s=h.state),U&&K.getDerivedStateFromProps!=null&&(h.__s==h.state&&(h.__s=ie({},h.__s)),ie(h.__s,K.getDerivedStateFromProps(L,h.__s))),E=h.props,C=h.state,h.__v=t,m)U&&K.getDerivedStateFromProps==null&&h.componentWillMount!=null&&h.componentWillMount(),U&&h.componentDidMount!=null&&h.__h.push(h.componentDidMount);else{if(U&&K.getDerivedStateFromProps==null&&L!==E&&h.componentWillReceiveProps!=null&&h.componentWillReceiveProps(L,Z),t.__v==n.__v||!h.__e&&h.shouldComponentUpdate!=null&&h.shouldComponentUpdate(L,h.__s,Z)===!1){t.__v!=n.__v&&(h.props=L,h.state=h.__s,h.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(te){te&&(te.__=t)}),zt.push.apply(h.__h,h._sb),h._sb=[],h.__h.length&&s.push(h),c=Me(n);break e}h.componentWillUpdate!=null&&h.componentWillUpdate(L,h.__s,Z),U&&h.componentDidUpdate!=null&&h.__h.push(function(){h.componentDidUpdate(E,C,H)})}if(h.context=Z,h.props=L,h.__P=e,h.__e=!1,pe=A.__r,et=0,U)h.state=h.__s,h.__d=!1,pe&&pe(t),g=h.render(h.props,h.state,h.context),zt.push.apply(h.__h,h._sb),h._sb=[];else do h.__d=!1,pe&&pe(t),g=h.render(h.props,h.state,h.context),h.state=h.__s;while(h.__d&&++et<25);h.state=h.__s,h.getChildContext!=null&&(r=ie(ie({},r),h.getChildContext())),U&&!m&&h.getSnapshotBeforeUpdate!=null&&(H=h.getSnapshotBeforeUpdate(E,C)),Se=g!=null&&g.type===J&&g.key==null?Bo(g.props.children):g,c=qo(e,Bt(Se)?Se:[Se],t,n,r,a,o,s,c,u,d),h.base=t.__e,t.__u&=-161,h.__h.length&&s.push(h),$&&(h.__E=h.__=null)}catch(te){if(s.length=y,t.__v=null,u||o!=null){if(te.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),t.__e=c}else if(o!=null)for(me=o.length;me--;)Wn(o[me])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),te.then||Go(t),A.__e(te,t,n)}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):c=t.__e=bl(n.__e,t,n,r,a,o,s,u,d);return(g=A.diffed)&&g(t),128&t.__u?void 0:c}function Go(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Go))}function Fo(e,t,n){for(var r=0;r<n.length;r++)Yn(n[r],n[++r],n[++r]);A.__c&&A.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){A.__e(o,a.__v)}})}function Bo(e){return typeof e!="object"||e==null||e.__b>0?e:Bt(e)?e.map(Bo):e.constructor!==void 0?null:ie({},e)}function bl(e,t,n,r,a,o,s,c,u){var d,g,y,h,m,E,C,H=n.props||qt,$=t.props,L=t.type;if(L=="svg"?a="http://www.w3.org/2000/svg":L=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(d=0;d<o.length;d++)if((m=o[d])&&"setAttribute"in m==!!L&&(L?m.localName==L:m.nodeType==3)){e=m,o[d]=null;break}}if(e==null){if(L==null)return document.createTextNode($);e=document.createElementNS(a,L,$.is&&$),c&&(A.__m&&A.__m(t,o),c=!1),o=null}if(L==null)H===$||c&&e.data==$||(e.data=$);else{if(o=L=="textarea"&&$.defaultValue!=null?null:o&&Ft.call(e.childNodes),!c&&o!=null)for(H={},d=0;d<e.attributes.length;d++)H[(m=e.attributes[d]).name]=m.value;for(d in H)m=H[d],d=="dangerouslySetInnerHTML"?y=m:d=="children"||d in $||d=="value"&&"defaultValue"in $||d=="checked"&&"defaultChecked"in $||Rt(e,d,null,m,a);for(d in $)m=$[d],d=="children"?h=m:d=="dangerouslySetInnerHTML"?g=m:d=="value"?E=m:d=="checked"?C=m:c&&typeof m!="function"||H[d]===m||Rt(e,d,m,H[d],a);if(g)c||y&&(g.__html==y.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[];else if(y&&(e.innerHTML=""),qo(t.type=="template"?e.content:e,Bt(h)?h:[h],t,n,r,L=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,s,o?o[0]:n.__k&&Me(n,0),c,u),o!=null)for(d=o.length;d--;)Wn(o[d]);c&&L!="textarea"||(d="value",L=="progress"&&E==null?e.removeAttribute("value"):E!=null&&(E!==e[d]||L=="progress"&&!E||L=="option"&&E!=H[d])&&Rt(e,d,E,H[d],a),d="checked",C!=null&&C!=e[d]&&Rt(e,d,C,H[d],a))}return e}function Yn(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(a){A.__e(a,n)}}function jo(e,t,n){var r,a;if(A.unmount&&A.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Yn(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){A.__e(o,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(a=0;a<r.length;a++)r[a]&&jo(r[a],t,n||typeof e.type!="function");n||Wn(e.__e),e.__c=e.__=e.__e=void 0}function vl(e,t,n){return this.constructor(e,n)}function Jn(e,t,n){var r,a,o,s;t==document&&(t=document.documentElement),A.__&&A.__(e,t),a=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],s=[],Kn(t,e=(!r&&n||t).__k=fl(J,null,[e]),a||qt,qt,t.namespaceURI,!r&&n?[n]:a?null:t.firstChild?Ft.call(t.childNodes):null,o,!r&&n?n:a?a.__e:t.firstChild,r,s),Fo(o,e,s),e.props.children=null}Ft=zt.slice,A={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,r||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},Do=0,dl=function(e){return e!=null&&e.constructor===void 0},Ot.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ie({},this.state),typeof e=="function"&&(e=e(ie({},n),this.props)),e&&ie(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Po(this))},Ot.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Po(this))},Ot.prototype.render=J,ve=[],Ro=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,No=function(e,t){return e.__v.__b-t.__v.__b},Gt.__r=0,Fn=Math.random().toString(8),Nt="__d"+Fn,ot="__a"+Fn,Io=/(PointerCapture)$|Capture$/i,Un=0,Bn=$o(!1),jn=$o(!0),ul=0;var at,D,Xn,Uo,Ut=0,Qo=[],I=A,Wo=I.__b,Ko=I.__r,Yo=I.diffed,Jo=I.__c,Xo=I.unmount,Vo=I.__;function Zn(e,t){I.__h&&I.__h(D,e,Ut||t),Ut=0;var n=D.__H||(D.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function R(e){return Ut=1,yl(ta,e)}function yl(e,t,n){var r=Zn(at++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):ta(void 0,t),function(c){var u=r.__N?r.__N[0]:r.__[0],d=r.t(u,c);u!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=D,!D.__f)){var a=function(c,u,d){if(!r.__c.__H)return!0;var g=!1,y=r.__c.props!==c;if(r.__c.__H.__.some(function(m){if(m.__N){g=!0;var E=m.__[0];m.__=m.__N,m.__N=void 0,E!==m.__[0]&&(y=!0)}}),o){var h=o.call(this,c,u,d);return g?h||y:h}return!g||y};D.__f=!0;var o=D.shouldComponentUpdate,s=D.componentWillUpdate;D.componentWillUpdate=function(c,u,d){if(this.__e){var g=o;o=void 0,a(c,u,d),o=g}s&&s.call(this,c,u,d)},D.shouldComponentUpdate=a}return r.__N||r.__}function it(e,t){var n=Zn(at++,3);!I.__s&&ea(n.__H,t)&&(n.__=e,n.u=t,D.__H.__h.push(n))}function lt(e){return Ut=5,xl(function(){return{current:e}},[])}function xl(e,t){var n=Zn(at++,7);return ea(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function _l(){for(var e;e=Qo.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(jt),t.__h.some(Vn),t.__h=[]}catch(n){t.__h=[],I.__e(n,e.__v)}}}I.__b=function(e){D=null,Wo&&Wo(e)},I.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Vo&&Vo(e,t)},I.__r=function(e){Ko&&Ko(e),at=0;var t=(D=e.__c).__H;t&&(Xn===D?(t.__h=[],D.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(jt),t.__h.some(Vn),t.__h=[],at=0)),Xn=D},I.diffed=function(e){Yo&&Yo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Qo.push(t)!==1&&Uo===I.requestAnimationFrame||((Uo=I.requestAnimationFrame)||wl)(_l)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Xn=D=null},I.__c=function(e,t){t.some(function(n){try{n.__h.some(jt),n.__h=n.__h.filter(function(r){return!r.__||Vn(r)})}catch(r){t.some(function(a){a.__h&&(a.__h=[])}),t=[],I.__e(r,n.__v)}}),Jo&&Jo(e,t)},I.unmount=function(e){Xo&&Xo(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(r){try{jt(r)}catch(a){t=a}}),n.__H=void 0,t&&I.__e(t,n.__v))};var Zo=typeof requestAnimationFrame=="function";function wl(e){var t,n=function(){clearTimeout(r),Zo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Zo&&(t=requestAnimationFrame(n))}function jt(e){var t=D,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),D=t}function Vn(e){var t=D;e.__c=e.__(),D=t}function ea(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function ta(e,t){return typeof t=="function"?t(e):t}var ye="hitomi-enhancer",na=[{key:"dj",label:"\u540C\u4EBA\u5FD7",en:"Doujinshi"},{key:"manga",label:"\u6F2B\u753B",en:"Manga"},{key:"acg",label:"\u753B\u5E08CG",en:"Artist CG"},{key:"cg",label:"\u6E38\u620FCG",en:"Game CG"},{key:"imageset",label:"\u56FE\u96C6",en:"Image Set"},{key:"anime",label:"\u52A8\u753B",en:"Anime"}],ra=[{key:"chinese",label:"\u4E2D\u6587"},{key:"japanese",label:"\u65E5\u672C\u8A9E"},{key:"english",label:"English"},{key:"korean",label:"\uD55C\uAD6D\uC5B4"},{key:"not-applicable",label:"\u65E0\u8BED\u8A00"},{key:"albanian",label:"\u963F\u5C14\u5DF4\u5C3C\u4E9A\u8BED"},{key:"arabic",label:"\u963F\u62C9\u4F2F\u8BED"},{key:"bulgarian",label:"\u4FDD\u52A0\u5229\u4E9A\u8BED"},{key:"catalan",label:"\u52A0\u6CF0\u7F57\u5C3C\u4E9A\u8BED"},{key:"cebuano",label:"\u5BBF\u52A1\u8BED"},{key:"czech",label:"\u6377\u514B\u8BED"},{key:"danish",label:"\u4E39\u9EA6\u8BED"},{key:"dutch",label:"\u8377\u5170\u8BED"},{key:"esperanto",label:"\u4E16\u754C\u8BED"},{key:"estonian",label:"\u7231\u6C99\u5C3C\u4E9A\u8BED"},{key:"finnish",label:"\u82AC\u5170\u8BED"},{key:"french",label:"\u6CD5\u8BED"},{key:"german",label:"\u5FB7\u8BED"},{key:"greek",label:"\u5E0C\u814A\u8BED"},{key:"hebrew",label:"\u5E0C\u4F2F\u6765\u8BED"},{key:"hungarian",label:"\u5308\u7259\u5229\u8BED"},{key:"indonesian",label:"\u5370\u5C3C\u8BED"},{key:"italian",label:"\u610F\u5927\u5229\u8BED"},{key:"latin",label:"\u62C9\u4E01\u8BED"},{key:"mongolian",label:"\u8499\u53E4\u8BED"},{key:"norwegian",label:"\u632A\u5A01\u8BED"},{key:"persian",label:"\u6CE2\u65AF\u8BED"},{key:"polish",label:"\u6CE2\u5170\u8BED"},{key:"portuguese",label:"\u8461\u8404\u7259\u8BED"},{key:"romanian",label:"\u7F57\u9A6C\u5C3C\u4E9A\u8BED"},{key:"russian",label:"\u4FC4\u8BED"},{key:"slovak",label:"\u65AF\u6D1B\u4F10\u514B\u8BED"},{key:"spanish",label:"\u897F\u73ED\u7259\u8BED"},{key:"swedish",label:"\u745E\u5178\u8BED"},{key:"tagalog",label:"\u4ED6\u52A0\u7984\u8BED"},{key:"thai",label:"\u6CF0\u8BED"},{key:"turkish",label:"\u571F\u8033\u5176\u8BED"},{key:"ukrainian",label:"\u4E4C\u514B\u5170\u8BED"},{key:"unspecified",label:"\u672A\u6307\u5B9A"},{key:"vietnamese",label:"\u8D8A\u5357\u8BED"}],Qn=["https://easylist.to/easylist/easylist.txt","https://filters.adtidy.org/extension/chromium/filters/2.txt","https://pgl.yoyo.org/adservers/serverlist.php?hostformat=plain&showintro=0&mimetype=plaintext"],F={enabled:!0,filter:{enabled:!1,types:[],languages:[],minPages:0,maxPages:0,blacklist:[],autoNext:!1},highlight:{favorite:[],disliked:[],blocked:[],picking:"off",chipOpen:!1},enhance:{expandTags:!0,showPages:!0,openGalleryInNewTab:!1,pageJump:!0,seamless:!0,seamlessPages:10,readerOverlay:!0},download:{format:"webp",concurrency:8,archive:"zip",volumeMB:0,resume:!0,historyLimit:20},translate:{ui:!0,tags:!0,titles:!0,target:"zh-Hans",provider:"auto",offlineDict:!0},adblock:{enabled:!0,useSubscriptions:!0,subscriptions:[...Qn],subsUpdatedAt:0},reader:{mode:"scroll",fit:"page",preload:10,shortcuts:!0},ui:{sidebarOpen:!0,navMerge:!0,showHints:!0},toolbar:{quick:["adblock","translateUi","translateTags","seamless","readerOverlay"]},bridge:{enabled:!0,inject:"detail",autoJump:!1,language:"chinese"}};var er="dl:job:",Wt="dl:history",xe="ehtag:dict",tr="adblock:subs",Kt="tagAuto";function B(e,t,n){return Math.min(Math.max(e,t),n)}function oa(e,t){if(!t||typeof t!="object")return e;let n={...e};for(let[r,a]of Object.entries(t)){let o=e[r];Array.isArray(o)?n[r]=Array.isArray(a)?a:o:o&&typeof o=="object"?n[r]=oa(o,a):a!==void 0&&(n[r]=a)}return n}function kl(e){let t=e.filter??{};return{...structuredClone(F),filter:{...F.filter,enabled:!!t.enabled,blacklist:[],types:[]},highlight:{...F.highlight,blocked:Array.isArray(t.blacklist)?t.blacklist.filter(n=>typeof n=="string"):[]},download:{...F.download,format:e.preferFormat==="avif"?"avif":"webp",concurrency:B(Number(e.concurrency)||8,1,512),archive:"zip",volumeMB:0}}}function st(e){if(!e||typeof e!="object")return structuredClone(F);let t=e;if(t.preferFormat!==void 0||t.concurrency!==void 0||t.filter&&"hideTypes"in t.filter)return kl(t);let n=oa(structuredClone(F),t);n.enabled=n.enabled!==!1,n.download.concurrency=B(Number(n.download.concurrency)||8,1,512),n.download.volumeMB=B(Number(n.download.volumeMB)||0,0,4096),n.download.historyLimit=B(Number(n.download.historyLimit)||0,0,100),n.reader.preload=B(Number(n.reader.preload)||10,1,50),n.reader.mode!=="scroll"&&(n.reader.mode="paged"),["page","width","height","original"].includes(n.reader.fit)||(n.reader.fit="page"),n.enhance.seamless=n.enhance.seamless!==!1,n.enhance.seamlessPages=B(Number(n.enhance.seamlessPages)||10,1,50),["off","favorite","disliked","blocked"].includes(n.highlight.picking)||(n.highlight.picking="off"),n.highlight.chipOpen=n.highlight.chipOpen===!0;for(let r of["favorite","disliked","blocked"]){let a=n.highlight[r];n.highlight[r]=(Array.isArray(a)?a:[]).filter(o=>typeof o=="string"&&o.trim().length>0).map(o=>o.trim())}return n.filter.minPages=Math.max(0,Number(n.filter.minPages)||0),n.filter.maxPages=Math.max(0,Number(n.filter.maxPages)||0),n.adblock.enabled=n.adblock.enabled!==!1,n.adblock.useSubscriptions=n.adblock.useSubscriptions!==!1,n.adblock.subscriptions=(Array.isArray(n.adblock.subscriptions)?n.adblock.subscriptions:[]).filter(r=>typeof r=="string"&&/^https?:\/\/\S+$/i.test(r.trim())).map(r=>r.trim()).slice(0,10),n.adblock.subscriptions.length===0&&(n.adblock.subscriptions=[...Qn]),n.adblock.subsUpdatedAt=Math.max(0,Number(n.adblock.subsUpdatedAt)||0),n.ui.navMerge=n.ui.navMerge!==!1,n.ui.showHints=n.ui.showHints!==!1,n.bridge.inject!=="detailList"&&(n.bridge.inject="detail"),n.bridge.autoJump=n.bridge.autoJump===!0,n.bridge.language!=="all"&&(n.bridge.language="chinese"),n.bridge.enabled=n.bridge.enabled!==!1,n.toolbar.quick=[...new Set((Array.isArray(n.toolbar.quick)?n.toolbar.quick:[]).filter(r=>typeof r=="string"&&r.trim().length>0))].slice(0,20),n.toolbar.quick.length===0&&(n.toolbar.quick=[...F.toolbar.quick]),n}var nr="readerScrollMigrated",rr="readerFitMigrated",or="highlightBlockedMigrated";async function Fe(){try{let e=await chrome.storage.local.get(["settings",nr,rr,or]),t=st(e.settings),n=!1;if(e[nr]||(t.reader.mode==="paged"&&(t={...t,reader:{...t.reader,mode:"scroll"}}),n=!0),e[rr]||(t.reader.fit==="width"&&(t={...t,reader:{...t.reader,fit:"page"}}),n=!0),!e[or]){let r=t.filter.blacklist??[],a=[...new Set([...t.highlight.blocked,...r])];t={...t,filter:{...t.filter,blacklist:[]},highlight:{...t.highlight,blocked:a}},n=!0}return n&&await chrome.storage.local.set({settings:t,[nr]:!0,[rr]:!0,[or]:!0}),t}catch{return structuredClone(F)}}async function Ae(e){try{await chrome.storage.local.set({settings:e})}catch{}}var ar="title:";function re(e){return typeof e=="string"&&e.startsWith(ar)}function Yt(e){return re(e)?e.slice(ar.length):e}function ir(e){let t=(e??"").replace(/\s+/g," ").trim();return t?ar+t:""}var El=0,Lc=Array.isArray;function i(e,t,n,r,a,o){t||(t={});var s,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?s=t[c]:u[c]=t[c];var d={type:e,props:u,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--El,__i:-1,__u:0,__source:a,__self:o};if(typeof e=="function"&&(s=e.defaultProps))for(c in s)u[c]===void 0&&(u[c]=s[c]);return A.vnode&&A.vnode(d),d}var Tl=[{id:"filter",label:"\u7B5B\u9009"},{id:"highlight",label:"\u9AD8\u4EAE"},{id:"enhance",label:"\u589E\u5F3A"},{id:"translate",label:"\u7FFB\u8BD1"},{id:"download",label:"\u4E0B\u8F7D"},{id:"config",label:"\u914D\u7F6E"}],Sl={running:"\u8FDB\u884C\u4E2D",done:"\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u53D6\u6D88"},lr=[{key:"favorite",title:"\u6536\u85CF\u6807\u7B7E",note:"\u7EFF\u8272\u9AD8\u4EAE",cls:"fav"},{key:"disliked",title:"\u538C\u6076\u6807\u7B7E",note:"\u7EA2\u8272\u9AD8\u4EAE",cls:"dis"},{key:"blocked",title:"\u5C4F\u853D\u6807\u7B7E",note:"\u9690\u85CF\u4F5C\u54C1 \xB7 \u4F18\u5148\u7EA7\u6700\u9AD8",cls:"blk"}],le=null;function q({checked:e,onChange:t}){return i("label",{class:"sw",children:[i("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),i("i",{})]})}function Ll(e,t,n){return Math.min(n,Math.max(t,Math.round(e)))}function aa(e){return e.replace(/[\uFF10-\uFF19]/g,t=>String.fromCharCode(t.charCodeAt(0)-65296+48)).replace(/[\uFF0D\u2212\u2013\u2014]/g,"-")}function Pe(e){let[t,n]=R(String(e.value)),r=lt(!1),a=lt(!1),o=lt(!1);it(()=>{r.current||n(String(e.value))},[e.value]);let s=c=>{let u=c.trim(),d=u===""?NaN:Number(u);if(!Number.isFinite(d)){n(String(e.value));return}let g=Ll(d,e.min,e.max);n(String(g)),g!==e.value&&e.onChange(g)};return i("span",{class:"num",children:[i("input",{type:"text",inputMode:"numeric",value:t,onFocus:()=>{r.current=!0},onInput:c=>{let u=c.target;if(c.isComposing)return;let d=aa(u.value);/^-?\d*$/.test(d)?(d!==u.value&&(u.value=d),a.current=!0,n(d)):u.value=t},onCompositionEnd:c=>{let u=c.target,d=aa(u.value).replace(/\D/g,"");u.value=d,a.current=!0,n(d)},onBlur:c=>{r.current=!1;let u=c.target,d=a.current;if(a.current=!1,o.current){o.current=!1,n(String(e.value));return}if(!d){n(String(e.value));return}s(u.value)},onKeyDown:c=>{let u=c.target;c.key==="Enter"?u.blur():c.key==="Escape"&&(o.current=!0,u.blur())}}),e.suffix?i("em",{children:e.suffix}):null]})}function ia(e){return i("div",{class:"chips",children:e.options.map(t=>{let n=e.selected.includes(t.key),r=e.counts?.[t.key];return i("button",{class:n?"chip on":"chip",title:t.title??t.key,onClick:()=>e.onToggle(t.key),children:[t.label,r?i("em",{children:r}):null]},t.key)})})}function la(e){let[t,n]=R("filter"),[r,a]=R(""),[o,s]=R(!1),c=lt(null),[u,d]=R(""),[g,y]=R(!1),[h,m]=R(""),[E,C]=R("\u8BFB\u53D6\u4E2D\u2026"),[H,$]=R([]),[L,U]=R(null),[ge,Z]=R(""),[pe,et]=R(!1),[Se,me]=R(""),[K,te]=R("\u8BFB\u53D6\u4E2D\u2026"),Ui=l=>l?`${l.count} \u6761 \xB7 ${new Date(l.updatedAt).toLocaleDateString("zh-CN")}`:"\u672A\u5B89\u88C5",Wi=l=>l&&l.count?`${l.count} \u6761\u57DF\u540D \xB7 ${new Date(l.updatedAt??0).toLocaleDateString("zh-CN")}`:"\u672A\u66F4\u65B0";it(()=>{(async()=>{try{let l=await chrome.storage.local.get(xe);C(Ui(l[xe]))}catch{C("\u8BFB\u53D6\u5931\u8D25")}})()},[]),it(()=>{(async()=>{try{let l=await chrome.storage.local.get(tr);te(Wi(l[tr]))}catch{te("\u8BFB\u53D6\u5931\u8D25")}})()},[]),it(()=>{(async()=>{try{let l=[Wt];e.gallery&&l.push(`${er}${e.gallery.galleryid}`);let f=await chrome.storage.local.get(l),p=f[Wt];$(Array.isArray(p)?p:[]);let _=e.gallery?f[`${er}${e.gallery.galleryid}`]:void 0;U(_??null)}catch{$([]),U(null)}})()},[e.progress,e.gallery]);async function Ki(){if(e.gallery){Z("");try{await chrome.runtime.sendMessage({type:`${ye}:retry-failed`,galleryid:e.gallery.galleryid}),Z("\u5DF2\u63D0\u4EA4\u5931\u8D25\u9875\u91CD\u8BD5\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u3002")}catch(l){Z(`\u91CD\u8BD5\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}}}async function Yi(){y(!0),m("");try{let l=await chrome.runtime.sendMessage({type:`${ye}:dict-update`});l?.ok?(m(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u8BCD\u6761`),C(`${l.count??0} \u6761 \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){m(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{y(!1)}}async function Ji(){try{await chrome.storage.local.set({[Wt]:[]}),$([])}catch{}}async function Xi(){et(!0),me("");try{let l=await chrome.runtime.sendMessage({type:`${ye}:subs-update`});l?.ok?(me(`\u5DF2\u66F4\u65B0 ${l.count??0} \u6761\u62E6\u622A\u57DF\u540D`),te(`${l.count??0} \u6761\u57DF\u540D \xB7 ${new Date().toLocaleDateString("zh-CN")}`)):me(`\u66F4\u65B0\u5931\u8D25\uFF1A${l?.error??"\u540E\u53F0\u65E0\u54CD\u5E94"}`)}catch(l){me(`\u66F4\u65B0\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{et(!1)}}function Vi(){let l={app:"hitomi-enhancer",version:1,exportedAt:new Date().toISOString(),settings:e.settings},f=new Blob([JSON.stringify(l,null,2)],{type:"application/json"}),p=URL.createObjectURL(f),_=document.createElement("a");_.href=p,_.download=`hitomi-enhancer-${new Date().toISOString().slice(0,10)}.json`,_.click(),window.setTimeout(()=>URL.revokeObjectURL(p),4e3),d("\u5DF2\u5BFC\u51FA\u914D\u7F6E\u3002")}async function Zi(l){let f=l.target,p=f.files?.[0];if(f.value="",!!p)try{let _=JSON.parse(await p.text()),P=st(_.settings??_);e.onReplace(P),d("\u914D\u7F6E\u5DF2\u5BFC\u5165\u5E76\u751F\u6548\u3002")}catch{d("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684\u914D\u7F6E JSON\u3002")}}let b=e.settings,{stats:Ct,gallery:Mt,progress:O}=e,go=O&&O.total>0?Math.round(O.done/O.total*100):0,qe=(l,f)=>e.onPatch(p=>({...p,filter:{...p.filter,[l]:f}})),Le=(l,f)=>e.onPatch(p=>({...p,enhance:{...p.enhance,[l]:f}})),be=(l,f)=>e.onPatch(p=>({...p,reader:{...p.reader,[l]:f}})),po=(l,f)=>e.onPatch(p=>({...p,adblock:{...p.adblock,[l]:f}})),Pn=(l,f)=>e.onPatch(p=>({...p,highlight:{...p.highlight,[l]:f}})),mo=(l,f)=>l.includes(f)?l.filter(p=>p!==f):[...l,f],Qi=async()=>{(await chrome.runtime.sendMessage({type:"hitomi-enhancer:open-options"}).catch(f=>({ok:!1,error:String(f)})))?.ok||window.open(chrome.runtime.getURL("options.html"),"_blank","noopener")},[ae,At]=R(null),[bo,Hn]=R(""),[Pt,el]=R(!1),[tl,$n]=R(!1),[vo,Ce]=R(null),tt=e.pageTags,yo=l=>re(l)?Yt(l):e.labelTag(l),nt=l=>re(l)?"":e.tagPath(l),xo=l=>{let f=new Map;for(let p of l){let _=re(p)?"title":e.kindOf(p)||"tag",P=f.get(_);P?P.push(p):f.set(_,[p])}return[...f.entries()].sort((p,_)=>$t(p[0])-$t(_[0])||_[1].length-p[1].length).map(([p,_])=>({kind:p,slugs:_}))},[Dn,_o]=R({}),nl=new Set([...b.highlight.favorite,...b.highlight.disliked,...b.highlight.blocked]),Ht=tt.filter(l=>!nl.has(l.slug)),wo=["tag","title","artist","series","character","type","language","group","circle"],ko={tag:"\u6807\u7B7E",title:"\u4F5C\u54C1\u6807\u9898",artist:"\u753B\u5E08",series:"\u7CFB\u5217",character:"\u89D2\u8272",type:"\u7C7B\u578B",language:"\u8BED\u8A00",group:"\u793E\u56E2",circle:"\u5708\u5B50"},$t=l=>{let f=wo.indexOf(l);return f<0?wo.length:f},Rn=[...Ht].sort((l,f)=>$t(l.kind)-$t(f.kind)||f.count-l.count||l.slug.localeCompare(f.slug)).reduce((l,f)=>{let p=l[l.length-1];return p&&p.kind===f.kind?p.tags.push(f):l.push({kind:f.kind,tags:[f]}),l},[]),Nn=Rn.filter(l=>l.kind==="tag"),rl=Rn.length>Nn.length,Eo=l=>!le&&!!l.dataTransfer&&[...l.dataTransfer.types].some(f=>f==="text/uri-list"||f==="application/x-he-title"||f==="text/plain"),ol=/\/(?:tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i,To=l=>{let f=l.dataTransfer;if(!f)return null;let p=f.getData("application/x-he-title");if(p)return p.trim()||null;for(let Y of["text/plain","text/uri-list"]){let ne=f.getData(Y);if(ne&&re(ne.trim()))return ne.trim()}let _=f.getData("text/uri-list")||f.getData("text/plain");if(!_)return null;let P=ol.exec(_.trim());if(!P)return null;try{return decodeURIComponent(P[1])}catch{return P[1]}},Dt=(l,f,p)=>{e.onPatch(_=>{let P={..._.highlight};for(let Y of["favorite","disliked","blocked"]){let ne=P[Y].filter(zn=>zn!==f);P[Y]=Y===l&&p?[...ne,f]:ne}return{..._,highlight:P}})},In=(l,f)=>Dt(l,f,!1),So=(l,f)=>{let p=f||le?.slug||null;if(le=null,Ce(null),!!p){if(l==="page"){e.onPatch(_=>{let P={..._.highlight};for(let Y of["favorite","disliked","blocked"])P[Y]=P[Y].filter(ne=>ne!==p);return{..._,highlight:P}});return}Dt(l,p,!0)}},rt=b.highlight.picking,Lo=tt.filter(l=>{let f=bo.trim().toLowerCase();return f?l.slug.toLowerCase().includes(f)||l.label.toLowerCase().includes(f):!0}),al=ae?lr.find(l=>l.key===ae).title:"",Co=l=>Pn("picking",rt===l?"off":l),il=l=>{let f=b.highlight[l].length;f!==0&&confirm(`\u786E\u5B9A\u6E05\u7A7A${lr.find(p=>p.key===l).title}\u5417\uFF1F\u5171 ${f} \u4E2A\uFF0C\u6E05\u7A7A\u540E\u4E0D\u53EF\u6062\u590D\u3002`)&&Pn(l,[])},On=r.trim().toLowerCase(),qn=ra.filter(l=>!On||l.label.toLowerCase().includes(On)||l.key.includes(On)),ll=o||r?qn:qn.slice(0,8);return i("div",{class:`${e.mode==="embedded"?"panel embedded":"panel drawer"}${b.ui.showHints?"":" no-hints"}`,style:e.mode==="drawer"&&e.position?{top:`${e.position.top}px`,left:`${e.position.left}px`}:void 0,children:[i("div",{class:"hd",children:[i("h2",{children:"Hitomi \u589E\u5F3A"}),i("div",{class:"hd-right",children:[i("button",{class:b.enabled?"master on":"master off",onClick:()=>e.onPatch(l=>({...l,enabled:!l.enabled})),title:"\u5DE5\u5177\u680F\u9762\u677F\uFF08\u70B9\u6269\u5C55\u56FE\u6807\uFF09\u91CC\u4E5F\u6709\u540C\u4E00\u4E2A\u603B\u5F00\u5173",children:b.enabled?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED"}),i("button",{class:"x",onClick:()=>e.onClose?.(),title:e.mode==="embedded"?"\u6536\u8D77\u4FA7\u680F":"\u5173\u95ED",children:"\xD7"})]})]}),i("div",{class:"tabs",children:Tl.map(l=>i("button",{class:t===l.id?"tab on":"tab",onClick:()=>n(l.id),children:l.label},l.id))}),e.siteNav.length>0?i("div",{class:"sitenav",children:[i("div",{class:"sec",children:["\u7AD9\u5185\u5BFC\u822A",i("em",{children:"\u9876\u680F\u5DF2\u6536\u8FDB\u8FD9\u91CC"})]}),i("div",{class:"sitenav-links",children:e.siteNav.map(l=>l.href?i("a",{class:"sitenav-link",href:l.href,title:l.href,children:l.label},l.label):i("span",{class:"sitenav-link static",title:"\u7AD9\u70B9\u7528\u4E0B\u62C9\u83DC\u5355\u5C55\u793A\uFF0C\u8BF7\u5728\u5BBD\u5C4F\u4E0B\u4F7F\u7528",children:l.label},l.label))})]}):null,t==="filter"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u542F\u7528\u7B5B\u9009"}),i(q,{checked:b.filter.enabled,onChange:l=>qe("enabled",l)})]}),i("div",{class:"stat",children:["\u663E\u793A ",Ct.visible," / ",Ct.total]}),i("div",{class:"sec",children:["\u4F5C\u54C1\u7C7B\u578B",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i(ia,{options:na.map(l=>({key:l.key,label:l.label,title:`${l.key} \xB7 ${l.en}`})),selected:b.filter.types,counts:Ct.types,onToggle:l=>qe("types",mo(b.filter.types,l))}),i("div",{class:"sec",children:["\u8BED\u8A00",i("em",{children:"\u4E0D\u9009 = \u5168\u90E8"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u8BED\u8A00\uFF08\u4E2D\u6587/English\uFF09\u2026",value:r,onInput:l=>a(l.target.value)}),i(ia,{options:ll.map(l=>({key:l.key,label:l.label,title:l.key})),selected:b.filter.languages,counts:Ct.languages,onToggle:l=>qe("languages",mo(b.filter.languages,l))}),!o&&!r?i("button",{class:"more",onClick:()=>s(!0),children:["\u5C55\u5F00\u5168\u90E8 ",qn.length," \u79CD\u8BED\u8A00"]}):null,i("div",{class:"sec",children:["\u9875\u6570\u8303\u56F4",i("em",{children:"0 = \u4E0D\u9650"})]}),i("div",{class:"row",children:[i(Pe,{value:b.filter.minPages,min:0,max:9999,onChange:l=>qe("minPages",l)}),i("span",{class:"dash",children:"\u2014"}),i(Pe,{value:b.filter.maxPages,min:0,max:9999,onChange:l=>qe("maxPages",l)})]}),i("div",{class:"hint hint-desc",children:"0 \u8868\u793A\u4E0D\u9650\u3002\u9875\u6570\u672A\u77E5\u7684\u4F5C\u54C1\u4E0D\u4F1A\u88AB\u8FC7\u6EE4\uFF0C\u9875\u6570\u4E00\u5230\u4F4D\u5C31\u7ACB\u5373\u6309\u533A\u95F4\u88C1\u526A\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5168\u90E8\u88AB\u8FC7\u6EE4\u65F6\u81EA\u52A8\u4E0B\u4E00\u9875"}),i(q,{checked:b.filter.autoNext,onChange:l=>qe("autoNext",l)})]})]}):null,t==="highlight"?i("div",{class:"bd",children:[i("div",{class:vo==="page"?"tagzone drop":"tagzone",onDragOver:l=>{!le&&!Eo(l)||(l.preventDefault(),Ce("page"))},onDragLeave:()=>Ce(l=>l==="page"?null:l),onDrop:l=>{l.preventDefault(),So("page",To(l))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u9875\u9762\u6807\u7B7E",i("em",{children:Ht.length})]}),i("span",{class:"meta",children:"\u672A\u5F52\u7C7B\uFF1B\u4ECE\u7F51\u9875\u62D6\u8FDB\u6765\u6216\u62D6\u5230\u4E0B\u9762\u67D0\u4E00\u680F\u5373\u53EF\u5F52\u7C7B"})]}),Ht.length===0?i("div",{class:"hint",children:tt.length===0?"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u53EF\u7528\u7684\u6807\u7B7E\uFF08\u5217\u8868\u9875\u8BF7\u7B49\u5361\u7247\u6E32\u67D3\u5B8C\uFF0C\u6216\u6EDA\u5230\u5E95\u52A0\u8F7D\u66F4\u591A\uFF09\u3002":`\u672C\u9875 ${tt.length} \u4E2A\u6807\u7B7E\u90FD\u5DF2\u5F52\u7C7B\u3002`}):i(J,{children:[(Pt?Rn:Nn).map(l=>i("div",{class:"taggroups",children:[i("div",{class:"taggroup-hd",children:ko[l.kind]??l.kind}),i("div",{class:"chips",children:(Pt?l.tags:l.tags.slice(0,40)).map(f=>i("button",{class:"chip page",title:`${f.slug}${f.kind?` \xB7 ${f.kind}`:""}${f.count>1?` \xB7 \u51FA\u73B0 ${f.count} \u6B21`:""}`,draggable:!0,onDragStart:()=>{le={from:"page",slug:f.slug}},onDragEnd:()=>{le=null,Ce(null)},onClick:()=>Dt("favorite",f.slug,!0),children:[f.label,f.count>1?i("em",{children:f.count}):null]},`${f.kind}:${f.slug}`))})]},l.kind)),Pt||rl||Nn.some(l=>l.tags.length>40)?i("button",{class:"more",onClick:()=>el(l=>!l),children:Pt?"\u6536\u8D77":`\u5C55\u5F00\u5168\u90E8 ${Ht.length} \u4E2A\uFF08\u542B\u753B\u5E08/\u7CFB\u5217\u7B49\uFF09`}):null]})]}),lr.map(l=>{let f=b.highlight[l.key];return i("div",{class:vo===l.key?`tagzone drop ${l.cls}`:"tagzone",onDragOver:p=>{!le&&!Eo(p)||(p.preventDefault(),Ce(l.key))},onDragLeave:()=>Ce(p=>p===l.key?null:p),onDrop:p=>{p.preventDefault(),So(l.key,To(p))},children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:[l.title,i("em",{children:f.length})]}),i("span",{class:"row-actions",children:[i("button",{class:rt===l.key?"mini on":"mini",onClick:()=>Co(l.key),title:rt===l.key?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u5373\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09\uFF0C\u518D\u70B9\u4E00\u6B21\u5173\u95ED":"\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u76F4\u63A5\u52A0\u5165\u672C\u680F\uFF08\u4E0D\u4F1A\u8DF3\u8F6C\uFF09",children:"\u62FE\u53D6"}),i("button",{class:"mini",onClick:()=>At(l.key),title:"\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009",children:"\uFF0B"}),i("button",{class:"mini danger",disabled:f.length===0,onClick:()=>il(l.key),children:"\u6E05\u7A7A"})]})]}),f.length===0?i("div",{class:"hint",children:"\u8FD8\u6CA1\u6709\u6807\u7B7E\u3002\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u6807\u7B7E\uFF0C\u6216\u7528\u300C\uFF0B\u300D\u4ECE\u9875\u9762\u6807\u7B7E\u680F\u91CC\u9009\u3002"}):i("div",{class:"chips",children:[(Dn[l.key]?xo(f):xo(f).filter(p=>p.kind==="tag"||p.kind==="title")).map(p=>i("div",{class:"chipgroup",children:[i("div",{class:"taggroup-hd",children:[ko[p.kind]??p.kind,i("em",{children:p.slugs.length})]}),i("div",{class:"chips",children:p.slugs.map(_=>i("div",{class:`chip on ${l.cls}`,title:b.highlight.chipOpen?`${_} \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868\uFF0C\u70B9 \xD7 \u79FB\u9664`:`${_} \xB7 \u70B9\u51FB\u79FB\u9664 \xB7 \u53F3\u952E\uFF08\u624B\u673A\u957F\u6309\uFF09\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868`,draggable:!0,onDragStart:()=>{le={from:l.key,slug:_}},onDragEnd:()=>{le=null,Ce(null)},onClick:()=>{b.highlight.chipOpen||In(l.key,_)},onContextMenu:P=>{nt(_)&&(P.preventDefault(),P.stopPropagation(),window.open(nt(_),"_blank","noopener"))},onTouchStart:P=>{if(!nt(_))return;let Y=P.touches[0];if(!Y)return;let ne=Y.clientX,zn=Y.clientY,ze=P.currentTarget,Ge=()=>{window.clearTimeout(sl),ze.removeEventListener("touchmove",Mo),ze.removeEventListener("touchend",Ge),ze.removeEventListener("touchcancel",Ge)},Mo=cl=>{let Gn=cl.touches[0];(!Gn||Math.abs(Gn.clientX-ne)>10||Math.abs(Gn.clientY-zn)>10)&&Ge()},sl=window.setTimeout(()=>{Ge(),window.open(nt(_),"_blank","noopener")},500);ze.addEventListener("touchmove",Mo,{passive:!0}),ze.addEventListener("touchend",Ge),ze.addEventListener("touchcancel",Ge)},children:b.highlight.chipOpen?i(J,{children:[i("a",{class:"chip-main",href:nt(_)||void 0,target:"_blank",rel:"noopener",onClick:P=>P.stopPropagation(),children:yo(_)}),i("button",{class:"chip-x",title:"\u4ECE\u672C\u680F\u79FB\u9664",onClick:P=>{P.stopPropagation(),In(l.key,_)},children:"\xD7"})]}):i(J,{children:[yo(_),i("em",{children:"\xD7"})]})},_))})]},p.kind)),!Dn[l.key]&&f.some(p=>!re(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>_o(p=>({...p,[l.key]:!0})),children:["\u5C55\u5F00\u5168\u90E8 ",f.length," \u4E2A\uFF08\u542B\u753B\u5E08/\u89D2\u8272\u7B49\uFF09"]}):null,Dn[l.key]&&f.some(p=>!re(p)&&(e.kindOf(p)||"tag")!=="tag")?i("button",{class:"more",onClick:()=>_o(p=>({...p,[l.key]:!1})),children:"\u6536\u8D77\u975E\u6807\u7B7E\u7EC4"}):null]}),i("div",{class:"hint hint-desc",children:[l.note,"\uFF1B\u652F\u6301 ",i("code",{children:"a & b"})," \u4E0E ",i("code",{children:"a | b"}),"\u3002"]})]},l.key)}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u70B9\u6807\u7B7E\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868"}),i(q,{checked:b.highlight.chipOpen,onChange:l=>Pn("chipOpen",l)})]}),i("div",{class:"hint hint-desc",children:[b.highlight.chipOpen?"\u5DF2\u5F00\u542F\uFF1A\u70B9\u5C3E\u90E8 \xD7 \u624D\u4ECE\u672C\u680F\u79FB\u9664\u3002":"\u5173\u95ED\u65F6\u70B9\u4E00\u4E0B chip \u5C31\u4ECE\u672C\u680F\u79FB\u9664\uFF08\u9ED8\u8BA4\u884C\u4E3A\uFF09\u3002"," ","\u65E0\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C**\u53F3\u952E chip\uFF08\u624B\u673A\u957F\u6309\uFF09\u90FD\u4F1A\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u5B83\u7684\u753B\u5ECA\u5217\u8868**\uFF1B \u6D4F\u89C8\u5668\u53F3\u952E\u83DC\u5355\u91CC\u53E6\u6709\u300C\u6253\u5F00\u8FD9\u4E2A\u6807\u7B7E\u7684\u753B\u5ECA\u5217\u8868\u300D\u4E00\u9879\uFF0C\u5728\u7F51\u9875\u4EFB\u610F\u4F4D\u7F6E\u90FD\u80FD\u7528\u3002"]}),i("div",{class:"hint err",children:"\u4F18\u5148\u7EA7\uFF1A\u5C4F\u853D > \u538C\u6076 > \u6536\u85CF\u3002\u540C\u4E00\u6807\u7B7E\u540C\u65F6\u5728\u300C\u538C\u6076\u300D\u4E0E\u300C\u5C4F\u853D\u300D\u65F6\u6309\u5C4F\u853D\u5904\u7406\uFF08\u4F5C\u54C1\u88AB\u9690\u85CF\uFF09\u3002"})]}):null,t==="enhance"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C55\u5F00\u88AB\u7701\u7565\u7684\u6807\u7B7E"}),i(q,{checked:b.enhance.expandTags,onChange:l=>Le("expandTags",l)})]}),i("div",{class:"hint hint-desc",children:"\u7AD9\u70B9\u9ED8\u8BA4\u4ECE\u7B2C 11 \u4E2A\u6807\u7B7E\u8D77\u9690\u85CF\u3002\u5173\u95ED\u65F6\u5728\u5361\u7247\u672B\u5C3E\u663E\u793A\u300C\u5C55\u5F00 +N\u300D\u6309\u94AE\uFF08\u53EA\u6709\u771F\u7684\u85CF\u4E86\u6807\u7B7E\u624D\u663E\u793A\uFF09\uFF1B\u5F00\u542F\u540E\u76F4\u63A5\u644A\u5F00\uFF0C\u4E0D\u518D\u9700\u8981\u70B9\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u663E\u793A\u603B\u9875\u6570"}),i(q,{checked:b.enhance.showPages,onChange:l=>Le("showPages",l)})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u8BF7\u6C42\u4F5C\u54C1\u5143\u6570\u636E\uFF08\u61D2\u52A0\u8F7D\uFF0C\u6EDA\u52A8\u5230\u53EF\u89C1\u624D\u53D6\uFF09\uFF0C\u6BCF\u9875\u6700\u591A\u989D\u5916 25 \u4E2A\u8BF7\u6C42\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5217\u8868\u70B9\u753B\u5ECA\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00"}),i(q,{checked:b.enhance.openGalleryInNewTab,onChange:l=>Le("openGalleryInNewTab",l)})]}),i("div",{class:"hint hint-desc",children:"\u5C01\u9762\u548C\u6807\u9898\u90FD\u7B97\u3002\u6253\u5F00\u540E\u5DE6\u952E\u70B9\u5361\u7247\u91CC\u7684\u4F5C\u54C1\u94FE\u63A5\u4F1A\u65B0\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\uFF0C\u4E0D\u518D\u9876\u6389\u5F53\u524D\u5217\u8868\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u975E\u641C\u7D22\u9875\u663E\u793A\u9009\u9875\u5668"}),i(q,{checked:b.enhance.pageJump,onChange:l=>Le("pageJump",l)})]}),i("div",{class:"hint hint-desc",children:"\u5728\u5206\u9875\u6761\u63D2\u5165\u9875\u7801\u8F93\u5165\u6846\uFF0C\u56DE\u8F66\u76F4\u8FBE\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65E0\u7F1D\u52A0\u8F7D\uFF08\u6EDA\u5230\u5E95\u90E8\u81EA\u52A8\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF09"}),i(q,{checked:b.enhance.seamless,onChange:l=>Le("seamless",l)})]}),i("div",{class:"hint hint-desc",children:"\u66FF\u4EE3\u539F\u6765\u7684\u6EDA\u8F6E\u5FEB\u6ED1\u7FFB\u9875\uFF1B\u5217\u8868\u9875\u6EDA\u5230\u63A5\u8FD1\u5E95\u90E8\u65F6\u81EA\u52A8\u6293\u53D6\u4E0B\u4E00\u9875\u5E76\u8FFD\u52A0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u81EA\u52A8\u52A0\u8F7D\u9875\u6570"}),i(Pe,{value:b.enhance.seamlessPages,min:1,max:50,onChange:l=>Le("seamlessPages",l)})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8\u52A0\u8F7D\u5230\u7B2C\u51E0\u9875\u4E3A\u6B62\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF0C\u542B\u5F53\u524D\u8FD9\u4E00\u9875\uFF09\u3002\u5230\u8FBE\u4E0A\u9650\u540E\u5217\u8868\u672B\u5C3E\u4F1A\u51FA\u73B0\u300C\u52A0\u8F7D\u4E0B\u4E00\u9875\u300D\u6309\u94AE\uFF0C \u70B9\u4E00\u6B21\u591A\u52A0\u8F7D\u4E00\u9875\uFF0C\u4E0D\u53D7\u8FD9\u91CC\u9650\u5236\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u63A5\u7BA1\u5728\u7EBF\u9605\u8BFB"}),i(q,{checked:b.enhance.readerOverlay,onChange:l=>Le("readerOverlay",l)})]}),i("div",{class:"hint hint-desc",children:"\u5F00\u542F\u540E\u7528\u6269\u5C55\u7684\u6D6E\u5C42\u9605\u8BFB\u5668\u66FF\u4EE3\u7AD9\u70B9\u539F\u59CB\u9605\u8BFB\u9875\uFF0C\u652F\u6301\u7FFB\u9875 / \u7F29\u653E / \u9884\u52A0\u8F7D\u3002"}),i("div",{class:"sec",children:["\u5E7F\u544A\u62E6\u622A",i("em",{children:"\u7B2C\u4E09\u65B9\u6574\u57DF"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5C4F\u853D\u7AD9\u70B9\u5E7F\u544A"}),i(q,{checked:b.adblock.enabled,onChange:l=>po("enabled",l)})]}),i("div",{class:"hint hint-desc",children:"\u7528 declarativeNetRequest \u62E6\u6389 hitomi.la \u9875\u9762\u4E0A\u6240\u6709\u7B2C\u4E09\u65B9\u811A\u672C / \u5E7F\u544A\u4F4D\uFF0C\u5E76\u6E05\u7406\u5DF2\u63D2\u5165\u7684\u5360\u4F4D\u8282\u70B9\u3002 \u7AD9\u5185\u8D44\u6E90\uFF08hitomi.la \u4E0E\u56FE\u7247 CDN\uFF09\u4E0D\u53D7\u5F71\u54CD\uFF0C\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548\u3001\u65E0\u9700\u5237\u65B0\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u53E0\u52A0\u516C\u7528\u8BA2\u9605\u6E05\u5355"}),i(q,{checked:b.adblock.useSubscriptions,onChange:l=>po("useSubscriptions",l)})]}),i("div",{class:"hint hint-desc",children:"\u590D\u7528 uBlock / AdBlock / AdGuard \u90A3\u6279\u516C\u5F00\u8BA2\u9605\uFF08EasyList\u3001AdGuard Base\u3001Peter Lowe\uFF09\uFF0C \u53EA\u53D6\u5176\u4E2D\u7684\u57DF\u540D\u89C4\u5219\u2014\u2014\u5143\u7D20\u9690\u85CF\u7C7B\u89C4\u5219 DNR \u7528\u4E0D\u4E86\u3002\u548C\u4E0A\u9762\u7684\u6574\u57DF\u62E6\u622A\u53E0\u52A0\uFF0C\u80FD\u591A\u62E6\u7AD9\u5916\u8DF3\u8F6C\u9875\u4E0E\u516C\u5171\u7EDF\u8BA1\u57DF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BA2\u9605\u72B6\u6001"}),i("span",{class:"meta",children:K})]}),i("div",{class:"row",children:i("button",{class:"btn",disabled:pe,onClick:Xi,children:pe?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BA2\u9605"})}),Se?i("div",{class:"hint",children:Se}):null,i("div",{class:"sec",children:["\u9605\u8BFB\u5668",i("em",{children:"\u63A5\u7BA1\u540E\u751F\u6548"})]}),i("div",{class:"seg",children:[i("button",{class:b.reader.mode==="paged"?"on":"",onClick:()=>be("mode","paged"),children:"\u5206\u9875"}),i("button",{class:b.reader.mode==="scroll"?"on":"",onClick:()=>be("mode","scroll"),children:"\u957F\u6761\u6EDA\u52A8"})]}),i("div",{class:"row between",style:{paddingTop:"8px"},children:[i("span",{class:"lbl",children:"\u56FE\u7247\u9002\u914D"}),i("div",{class:"seg",children:[i("button",{class:b.reader.fit==="page"?"on":"",onClick:()=>be("fit","page"),children:"\u6574\u9875"}),i("button",{class:b.reader.fit==="width"?"on":"",onClick:()=>be("fit","width"),children:"\u5BBD\u5EA6"}),i("button",{class:b.reader.fit==="height"?"on":"",onClick:()=>be("fit","height"),children:"\u9AD8\u5EA6"}),i("button",{class:b.reader.fit==="original"?"on":"",onClick:()=>be("fit","original"),children:"\u539F\u59CB"})]})]}),i("div",{class:"hint hint-desc",children:"\u300C\u6574\u9875\u300D\u8BA9\u4E00\u5C4F\u653E\u5F97\u4E0B\u5B8C\u6574\u4E00\u9875\uFF08\u684C\u9762\u7AEF\u6ED1\u52A8\u9605\u8BFB\u63A8\u8350\uFF09\uFF1B\u300C\u5BBD\u5EA6\u300D\u6309\u680F\u5BBD\u94FA\u6EE1\uFF0C\u957F\u9875\u9700\u4E0A\u4E0B\u6EDA\u52A8\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9884\u52A0\u8F7D\u9875\u6570"}),i(Pe,{value:b.reader.preload,min:1,max:50,onChange:l=>be("preload",l),suffix:"\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u9884\u52A0\u8F7D\u524D\u540E\u5404 N \u9875\uFF081\u201350\uFF0C\u9ED8\u8BA4 10\uFF09\u3002\u6570\u503C\u8D8A\u5927\u8D8A\u6D41\u7545\u3001\u8D8A\u8D39\u6D41\u91CF\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u952E\u76D8\u5FEB\u6377\u952E"}),i(q,{checked:b.reader.shortcuts,onChange:l=>be("shortcuts",l)})]}),i("div",{class:"hint hint-desc",children:"\u2190 \u2192 \u7FFB\u9875\uFF0C+ \u2212 \u7F29\u653E\uFF0CEsc \u5173\u95ED\uFF0CF \u5168\u5C4F\u3002"})]}):null,t==="translate"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u7F51\u9875\u754C\u9762\u6587\u6848"}),i(q,{checked:b.translate.ui,onChange:l=>e.onPatch(f=>({...f,translate:{...f.translate,ui:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u5185\u7F6E\u5B57\u5178\uFF08Order by / Search / tags\u2026\uFF09\uFF0C\u4E0D\u8D70\u7F51\u7EDC\uFF0C\u5373\u65F6\u751F\u6548\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E / \u753B\u5E08 / \u7CFB\u5217"}),i(q,{checked:b.translate.tags,onChange:l=>e.onPatch(f=>({...f,translate:{...f.translate,tags:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u6309\u9700\u7FFB\u8BD1\u5E76\u672C\u5730\u7F13\u5B58\uFF0C\u540C\u4E00\u6807\u7B7E\u53EA\u8BF7\u6C42\u4E00\u6B21\uFF1B\u9F20\u6807\u60AC\u505C\u663E\u793A\u539F\u6587\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4F5C\u54C1\u6807\u9898"}),i(q,{checked:b.translate.titles,onChange:l=>e.onPatch(f=>({...f,translate:{...f.translate,titles:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u663E\u793A\u5728\u539F\u7248\u6807\u9898\u4E0B\u65B9\uFF1B\u5217\u8868\u9875\u6700\u591A\u5904\u7406\u5F53\u524D\u9875\u524D 15 \u4E2A\u5361\u7247\u3002"}),i("div",{class:"sec",children:"\u76EE\u6807\u8BED\u8A00"}),i("div",{class:"seg",children:[i("button",{class:b.translate.target==="zh-Hans"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hans"}})),children:"\u7B80\u4E2D"}),i("button",{class:b.translate.target==="zh-Hant"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"zh-Hant"}})),children:"\u7E41\u4E2D"}),i("button",{class:b.translate.target==="en"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,target:"en"}})),children:"English"})]}),i("div",{class:"sec",children:"\u7FFB\u8BD1\u670D\u52A1"}),i("div",{class:"seg",children:[i("button",{class:b.translate.provider==="auto"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"auto"}})),children:"\u81EA\u52A8"}),i("button",{class:b.translate.provider==="bing"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"bing"}})),children:"Bing"}),i("button",{class:b.translate.provider==="google"?"on":"",onClick:()=>e.onPatch(l=>({...l,translate:{...l.translate,provider:"google"}})),children:"Google"})]}),i("div",{class:"hint hint-desc",children:"\u81EA\u52A8 = Bing \u4F18\u5148\uFF0C\u5931\u8D25\u8F6C Google\u3002Google \u5728\u90E8\u5206\u7F51\u7EDC\u4E0B\u4F1A\u8981\u6C42\u4EBA\u673A\u9A8C\u8BC1\uFF08302\uFF09\uFF0C\u6B64\u65F6\u8BF7\u7528 Bing \u6216\u81EA\u5907\u4EE3\u7406\u3002"}),i("div",{class:"sec",children:["\u79BB\u7EBF\u8BCD\u5E93",i("em",{children:"EhTagTranslation"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u6807\u7B7E\u4F18\u5148\u67E5\u672C\u5730\u8BCD\u5E93"}),i(q,{checked:b.translate.offlineDict,onChange:l=>e.onPatch(f=>({...f,translate:{...f.translate,offlineDict:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u547D\u4E2D\u672C\u5730\u8BCD\u5E93\u7684\u6807\u7B7E\u76F4\u63A5\u663E\u793A\u4E2D\u6587\uFF0C\u96F6\u7F51\u7EDC\u8BF7\u6C42\uFF1B\u672A\u547D\u4E2D\u624D\u8D70\u5728\u7EBF\u673A\u7FFB\u3002\u8BCD\u5E93\u7EA6 1.5 \u4E07\u6761\uFF0C \u9996\u6B21\u9700\u624B\u52A8\u66F4\u65B0\u4E00\u6B21\uFF0C\u4E4B\u540E\u968F\u6269\u5C55\u7F13\u5B58\u957F\u671F\u53EF\u7528\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u8BCD\u5E93\u72B6\u6001"}),i("span",{class:"meta",children:E})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:i("button",{class:"btn",disabled:g,onClick:Yi,children:g?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u8BCD\u5E93"})}),h?i("div",{class:"hint",children:h}):null]}):null,t==="download"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5F53\u524D\u4F5C\u54C1"}),i("span",{class:"meta",children:Mt?`${Mt.fileCount} \u9875`:"\u975E\u8BE6\u60C5\u9875"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u683C\u5F0F"}),i("div",{class:"seg",children:[i("button",{class:b.download.format==="webp"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"webp"}})),children:"webp"}),i("button",{class:b.download.format==="avif"?"on":"",onClick:()=>e.onPatch(l=>({...l,download:{...l.download,format:"avif"}})),children:"avif"})]})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u9759\u9ED8\u6253\u5305\u6210 ZIP"}),i(q,{checked:b.download.archive==="zip",onChange:l=>e.onPatch(f=>({...f,download:{...f.download,archive:l?"zip":"none"}}))})]}),i("div",{class:"hint hint-desc",children:["\u5F00\u542F\u540E\u4E0D\u5728\u4E0B\u8F7D\u5217\u8868\u91CC\u51FA\u73B0\u6563\u56FE\uFF1A\u540E\u53F0\u9759\u9ED8\u53D6\u5B8C\u5168\u90E8\u56FE\u7247\uFF0C\u6253\u5305\u6210\u5355\u4E2A",i("code",{children:"\u4F5C\u54C1\u540D.zip"})," \u843D\u76D8\u3002\u8D85\u5927\u56FE\u96C6\u5185\u5B58\u5360\u7528\u7EA6\u7B49\u4E8E\u4F5C\u54C1\u603B\u4F53\u79EF\u3002"]}),i("div",{class:"hint hint-desc",children:["\u5173\u95ED\u65F6\u9010\u5F20\u843D\u76D8\u5230 ",i("code",{children:"\u4E0B\u8F7D/hitomi/<\u4F5C\u54C1\u540D>/001.webp"}),"\uFF0C\u91CD\u540D\u8986\u76D6\u3002"]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5E76\u53D1\u7EBF\u7A0B"}),i(Pe,{value:b.download.concurrency,min:1,max:512,onChange:l=>e.onPatch(f=>({...f,download:{...f.download,concurrency:l}}))})]}),i("div",{class:"hint hint-desc",children:"1\u2013512\u3002\u6162\u542F\u52A8\u4ECE 4 \u722C\u5761\uFF0C\u8D34\u4F4F\u670D\u52A1\u7AEF\u9650\u6D41\u7EBF\u8DD1\u6EE1\u5E26\u5BBD\uFF1B\u9047\u5230 503 \u81EA\u52A8\u51CF\u534A\u5E76\u6307\u6570\u9000\u907F\uFF0C\u4E0D\u4F1A\u4E22\u5355\u3002"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5206\u5377\u4F53\u79EF\uFF08MB\uFF09"}),i(Pe,{value:b.download.volumeMB,min:0,max:4096,onChange:l=>e.onPatch(f=>({...f,download:{...f.download,volumeMB:l}}))})]}),i("div",{class:"hint hint-desc",children:["0 = \u4E0D\u5206\u5377\u3002\u8BBE\u4E3A 100\u20132048 \u65F6\u6309\u4F53\u79EF\u5207\u6210 ",i("code",{children:"\u4F5C\u54C1\u540D.part1.zip"}),"\u3001",i("code",{children:".part2.zip"}),"\u2026 \u5377\u5185\u4E0D\u62C6\u5206\u5355\u4E2A\u6587\u4EF6\uFF0C\u9002\u5408\u51E0\u767E\u9875\u7684\u5927\u56FE\u96C6\u3002"]}),i("div",{class:"row",style:{paddingTop:"6px"},children:O?.active?i("button",{class:"btn danger",onClick:e.onCancel,children:"\u53D6\u6D88\u4E0B\u8F7D"}):i("button",{class:"btn",disabled:!Mt||Mt.fileCount===0,onClick:e.onDownload,children:"\u5F00\u59CB\u4E0B\u8F7D"})}),O&&(O.active||O.done+O.failed>0)?i(J,{children:[i("div",{class:"bar",children:i("i",{style:{width:`${go}%`}})}),i("div",{class:"row between",children:[i("span",{class:"meta",children:[O.phase==="zipping"?"\u6253\u5305\u4E2D\u2026":`\u5B8C\u6210 ${O.done} \xB7 \u5931\u8D25 ${O.failed} \xB7 \u5171 ${O.total}`,O.cancelled?" \xB7 \u5DF2\u53D6\u6D88":""]}),i("span",{class:"meta",children:[go,"%"]})]}),O.effectiveConcurrency?i("div",{class:"meta",children:["\u5F53\u524D\u5E76\u53D1 ",O.effectiveConcurrency]}):null,O.lastError?i("div",{class:"hint err",children:O.lastError}):null]}):null,i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u65AD\u70B9\u7EED\u4F20"}),i(q,{checked:b.download.resume,onChange:l=>e.onPatch(f=>({...f,download:{...f.download,resume:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u91CD\u8DD1\u540C\u4E00\u4F5C\u54C1\u65F6\u8DF3\u8FC7\u4E0A\u6B21\u5DF2\u6210\u529F\u7684\u9875\uFF0C\u53EA\u8865\u5931\u8D25\u7684\uFF1B\u914D\u5408\u5931\u8D25\u91CD\u8BD5\u53EF\u7EED\u4F20\u88AB\u6253\u65AD\u7684\u5927\u56FE\u96C6\u3002"}),i("div",{class:"sec",children:"\u4EFB\u52A1\u5386\u53F2"}),(L?.failedNames?.length??0)>0&&!O?.active?i("div",{class:"row",style:{paddingBottom:"6px"},children:i("button",{class:"btn",onClick:Ki,children:["\u91CD\u8BD5\u5931\u8D25\u9875\uFF08",L?.failedNames?.length,"\uFF09"]})}):null,ge?i("div",{class:"hint",children:ge}):null,H.length===0?i("div",{class:"hint",children:"\u6682\u65E0\u8BB0\u5F55\u3002"}):i("ul",{class:"hist",children:H.map(l=>i("li",{children:[i("span",{class:"t",title:l.title,children:l.title}),i("span",{class:"m",children:[l.done,"/",l.total,l.failed>0?` \xB7 \u5931\u8D25 ${l.failed}`:""," \xB7 ",Sl[l.status]]})]},`${l.galleryid}-${l.startedAt}`))}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u4FDD\u7559\u6761\u6570"}),i(Pe,{value:b.download.historyLimit,min:0,max:100,onChange:l=>e.onPatch(f=>({...f,download:{...f.download,historyLimit:l}}))})]}),H.length>0?i("button",{class:"btn",onClick:Ji,children:"\u6E05\u7A7A\u5386\u53F2"}):null]}):null,t==="config"?i("div",{class:"bd",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u5907\u4EFD"}),i("span",{class:"meta",children:"\u7B5B\u9009 / \u9AD8\u4EAE / \u7FFB\u8BD1 / \u4E0B\u8F7D"})]}),i("div",{class:"row",style:{paddingTop:"6px"},children:[i("button",{class:"btn",onClick:Vi,children:"\u5BFC\u51FA JSON"}),i("button",{class:"btn",onClick:()=>c.current?.click(),children:"\u5BFC\u5165 JSON"})]}),i("input",{ref:c,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Zi}),i("div",{class:"hint hint-desc",children:"\u5BFC\u51FA\u6587\u4EF6\u540D\u5E26\u65E5\u671F\uFF1B\u5BFC\u5165\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u914D\u7F6E\uFF0C\u65E7\u7248 0.1.x \u914D\u7F6E\u4E5F\u80FD\u8FC1\u79FB\u3002"}),i("div",{class:"sec",children:"\u4E91\u540C\u6B65"}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u591A\u8BBE\u5907\u540C\u6B65"}),i("button",{class:"btn",onClick:()=>void Qi(),children:"\u6253\u5F00\u8BBE\u7F6E\u9875"})]}),i("div",{class:"hint hint-desc",children:"\u5728\u72EC\u7ACB\u6807\u7B7E\u9875\u91CC\u914D\u7F6E WebDAV \u6216\u767E\u5EA6\u7F51\u76D8\uFF0C\u540C\u6B65\u300C\u8BBE\u7F6E + \u4E09\u4E2A\u6807\u7B7E\u680F + \u81EA\u52A8\u7FFB\u8BD1\u7684\u6807\u7B7E\u8BD1\u6587\u300D\u3002\u5DE5\u5177\u680F\u56FE\u6807\u4E0D\u80FD\u505A\u5F39\u7A97\uFF0C\u5426\u5219\u603B\u5F00\u5173\u5C31\u5931\u6548\u4E86\u3002"}),i("div",{class:"sec",children:["\u754C\u9762",i("em",{children:"\u770B\u677F"})]}),i("div",{class:"row between",children:[i("span",{class:"lbl",children:"\u663E\u793A\u529F\u80FD\u8BF4\u660E"}),i(q,{checked:b.ui.showHints,onChange:l=>e.onPatch(f=>({...f,ui:{...f.ui,showHints:l}}))})]}),i("div",{class:"hint hint-desc",children:"\u5173\u95ED\u540E\u8BBE\u7F6E\u9762\u677F\u3001\u5DE5\u5177\u680F\u9762\u677F\u3001\u8BBE\u7F6E\u9875\u91CC\u6BCF\u9879\u529F\u80FD\u4E0B\u9762\u7684\u89E3\u91CA\u6587\u5B57\u90FD\u4F1A\u9690\u85CF\uFF0C\u53EA\u7559\u5F00\u5173\u672C\u8EAB\u3002 \u9519\u8BEF\u63D0\u793A\u3001\u7A7A\u72B6\u6001\u3001\u8FDB\u5EA6\u8FD9\u7C7B\u52A8\u6001\u6587\u6848\u4E0D\u53D7\u5F71\u54CD \u2014\u2014 \u5173\u8BF4\u660E\u4E0D\u8BE5\u8BA9\u4EBA\u770B\u4E0D\u5230\u300C\u540C\u6B65\u5931\u8D25\u300D\u3002"}),i("div",{class:"sec",children:"\u7EF4\u62A4"}),tl?i(J,{children:[i("div",{class:"resetwarn",children:[i("b",{children:"\u786E\u8BA4\u6062\u590D\u9ED8\u8BA4\uFF1F"}),"\u8FD9\u4E00\u6B65\u4E0D\u53EF\u64A4\u9500\u3002",i("br",{}),i("b",{children:"\u9AD8\u4EAE / \u559C\u6B22 / \u5C4F\u853D\u7684\u6807\u7B7E\u6E05\u5355\u4F1A\u88AB\u6E05\u7A7A"}),"\uFF0C\u7B5B\u9009\u9879\u3001\u9605\u8BFB\u5668\u504F\u597D\u3001\u754C\u9762\u5F00\u5173\u4E5F\u4E00\u5E76\u56DE\u5230\u51FA\u5382\u503C\u3002 \u7FFB\u8BD1\u7F13\u5B58\u3001\u4E0B\u8F7D\u8BB0\u5F55\u3001\u4E91\u540C\u6B65\u51ED\u636E\u4E0D\u53D7\u5F71\u54CD\u3002"]}),i("div",{class:"confirm-actions",children:[i("button",{class:"btn danger",onClick:()=>{$n(!1),e.onReplace(structuredClone(F))},children:"\u786E\u8BA4\u6062\u590D"}),i("button",{class:"btn",onClick:()=>$n(!1),children:"\u53D6\u6D88"})]})]}):i("button",{class:"btn danger",onClick:()=>$n(!0),children:"\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E"}),i("div",{class:"hint hint-desc",children:"\u53EA\u91CD\u7F6E\u8BBE\u7F6E\uFF0C\u4E0D\u6E05\u7A7A\u6807\u7B7E\u4E0E\u6807\u9898\u7684\u7FFB\u8BD1\u7F13\u5B58\u3002"}),u?i("div",{class:"hint",children:u}):null]}):null,ae?i("div",{class:"addmask",onClick:l=>{l.target===l.currentTarget&&(At(null),Hn(""))},children:i("div",{class:"addbox",children:[i("div",{class:"row between",children:[i("span",{class:"lbl",children:["\u6DFB\u52A0\u5230\u300C",al,"\u300D"]}),i("button",{class:"x",title:"\u5173\u95ED",onClick:()=>{At(null),Hn("")},children:"\xD7"})]}),i("input",{class:"search",type:"text",placeholder:"\u641C\u7D22\u9875\u9762\u6807\u7B7E\uFF08\u4E2D\u6587\u6216\u82F1\u6587\uFF09\u2026",value:bo,onInput:l=>Hn(l.target.value)}),tt.length===0?i("div",{class:"hint",children:"\u5F53\u524D\u9875\u9762\u6CA1\u6709\u6807\u7B7E\uFF0C\u53EF\u5148\u70B9\u300C\u62FE\u53D6\u300D\u518D\u70B9\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u3002"}):Lo.length===0?i("div",{class:"hint",children:"\u6CA1\u6709\u5339\u914D\u7684\u6807\u7B7E\u3002"}):i("div",{class:"chips addchips",children:Lo.map(l=>{let f=b.highlight[ae].includes(l.slug);return i("button",{class:f?"chip on":"chip",title:l.slug,onClick:()=>{f?In(ae,l.slug):Dt(ae,l.slug,!0)},children:l.label},`${l.kind}:${l.slug}`)})}),i("div",{class:"row",style:{paddingTop:"8px"},children:i("button",{class:rt===ae?"btn":"mini",onClick:()=>{Co(ae),At(null)},children:rt===ae?"\u62FE\u53D6\u5DF2\u5F00\u542F\uFF1A\u53BB\u70B9\u7F51\u9875\u6807\u7B7E":"\u6539\u4E3A\u4ECE\u7F51\u9875\u4E0A\u62FE\u53D6"})}),i("div",{class:"hint hint-desc",children:"\u70B9\u4E00\u4E0B\u5373\u52A0\u5165\uFF0C\u518D\u70B9\u4E00\u4E0B\u79FB\u9664\u3002\u540C\u4E00\u6807\u7B7E\u53EA\u4F1A\u4FDD\u5B58\u5728\u4E00\u680F\u91CC\u3002\u684C\u9762\u7AEF\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u7F51\u9875\u4E0A\u7684\u6807\u7B7E\u62D6\u8FDB\u4EFB\u610F\u4E00\u680F\u3002"})]})}):null]})}var sa=`:host {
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
`;var da=".gallery-content > .dj, .gallery-content > .manga, .gallery-content > .acg, .gallery-content > .cg, .gallery-content > .imageset, .gallery-content > .anime",Ml=["dj","manga","acg","cg","imageset","anime"],Zt=/\/(tag|artist|series|character|type|language|group|circle)\/(.+?)-all\.html/i;function Qt(e){try{return decodeURIComponent(e).toLowerCase()}catch{return e.toLowerCase()}}function Al(e){let t=new Set;return e.querySelectorAll("a[href]").forEach(n=>{let r=Zt.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=Qt(r[2]);t.add(o),t.add(`${a}:${o}`),a==="tag"&&o.includes(":")&&t.add(o.slice(o.indexOf(":")+1))}),[...t]}function Pl(e){let t=Ml.find(o=>e.classList.contains(o))??"",n=e.querySelector('a[href^="/index-"]'),r=n?/\/index-(.+)\.html/.exec(n.getAttribute("href")??"")?.[1]??"":"",a=Number(e.dataset.hePages)||0;return{el:e,type:t,language:r,slugs:Al(e),pages:a}}function ua(e,t){if(t.includes(e))return!0;let n=e.includes(":")?e.slice(e.indexOf(":")+1):e;return t.includes(n)}function Jt(e,t){return e.split("|").some(n=>n.split("&").map(r=>r.trim().toLowerCase()).filter(Boolean).every(r=>t.some(a=>a===r||a.endsWith(":"+r))))}function Hl(e,t){return t.length===0?!1:$l(e.slugs,t)||t.some(n=>Jt(n,e.slugs))}function $l(e,t){return e.some(n=>ua(n,t))}function Dl(e,t){return!(t.types.length>0&&!t.types.includes(e.type)||t.languages.length>0&&e.language&&!t.languages.includes(e.language)||e.pages>0&&(t.minPages>0&&e.pages<t.minPages||t.maxPages>0&&e.pages>t.maxPages)||t.blacklist.length>0&&e.slugs.some(n=>ua(n,t.blacklist)))}function fr(e,t){let n=[...e.querySelectorAll(da)],r=t.filter,a=t.highlight?.blocked??[];ur=t;let o={total:n.length,visible:0,types:{},languages:{}},s=0;return n.forEach(c=>{let u=Pl(c);u.type&&(o.types[u.type]=(o.types[u.type]??0)+1),u.language&&(o.languages[u.language]=(o.languages[u.language]??0)+1);let d=!Hl(u,a)&&!Bl(c,a)&&(!r.enabled||Dl(u,r)),g=d?"":"none";c.style.display!==g&&(c.style.display=g),d?o.visible++:s++}),{stats:o,hidden:s,allHidden:n.length>0&&o.visible===0}}var Rl=250,ur=null,sr=0;function ha(){let e=ur?.filter;!e||e.minPages<=0&&e.maxPages<=0||sr||(sr=window.setTimeout(()=>{sr=0;let t=ur;if(t){fr(document,t);try{document.documentElement.dataset.heRefilter=String(Date.now())}catch{}}},Rl))}var fa=".relatedtags a, .artist-list a, .series-list a, #related-content a, .gallery-content .relatedtags a",gr=".gallery-content > div > h1.lillie > a, #gallery-brand > a",Vt=null,ca=!1,cr=!1;function Nl(e){let t=Zt.exec(e.getAttribute("href")??"");if(!t)return null;let n=t[1].toLowerCase(),r=Qt(t[2]);return{slug:r,kind:n,name:r}}function Il(e){e.classList.add("he-pick-flash"),window.setTimeout(()=>e.classList.remove("he-pick-flash"),320)}async function Ol(e){let t=Vt?.picking??"off";if(t==="off"||cr)return;let n=e.target,r=n?.closest?.(fa),a=r?null:n?.closest?.(gr);if(!r&&!a)return;let o=null;if(r){let c=Nl(r);c&&(o=c.slug)}else if(a){let c=a.cloneNode(!0);c.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages").forEach(d=>d.remove());let u=ir(c.textContent??"");u&&(o=u)}if(!o)return;e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();let s=o;cr=!0;try{let c=await Fe(),u=t==="favorite"?"favorite":t==="disliked"?"disliked":"blocked",d=[...c.highlight[u]],g=d.indexOf(s);g>=0?d.splice(g,1):d.push(s);let y={...c,highlight:{...c.highlight,[u]:d}};await Ae(y),Vt=y.highlight,en(document,y.highlight),Il(r??a)}catch(c){console.warn("[hitomi-enhancer] \u6807\u7B7E\u62FE\u53D6\u5931\u8D25",c)}finally{cr=!1}}var ql="application/x-he-title";function pr(){ca||(ca=!0,document.addEventListener("click",e=>void Ol(e),!0),document.addEventListener("dragstart",e=>{let t=e.dataTransfer;if(!t)return;let r=e.target?.closest?.(gr);if(!r)return;let a=ir(br(r));if(a)try{t.setData(ql,a),t.setData("text/plain",a)}catch{}},!0))}function zl(e){document.documentElement.dataset.hePicking=e;let t=e!=="off",n=r=>{r.classList.toggle("he-pick",t),r.classList.toggle("he-pick-fav",e==="favorite"),r.classList.toggle("he-pick-dis",e==="disliked"),r.classList.toggle("he-pick-blk",e==="blocked")};document.querySelectorAll(fa).forEach(n),document.querySelectorAll(gr).forEach(n)}var hr=["he-fav","he-dis","he-blk"],ga=".relatedtags, .artist-list, .series-list, #related-content, .gallery-info ul.tags, .gallery-info ul.comma-list, .dj-desc .he-chars",Gl=ga.split(", ").map(e=>`${e} a`).join(", "),mr=".gallery-content > div > h1.lillie > a, #gallery-brand > a";function en(e,t){Vt=t;let n=e.querySelectorAll(Gl);zl(t.picking??"off");let r=t.blocked??[];if(t.favorite.length===0&&t.disliked.length===0&&r.length===0){n.forEach(c=>c.classList.remove(...hr)),e.querySelectorAll(mr).forEach(c=>c.classList.remove(...hr));return}let a=dr(r),o=dr(t.disliked??[]),s=dr(t.favorite??[]);n.forEach(c=>{let u=Zt.exec(c.getAttribute("href")??"");if(!u)return;let d=u[1].toLowerCase(),g=Qt(u[2]),y=[g,d==="tag"&&g.includes(":")?g.slice(g.indexOf(":")+1):g],h=a.some(C=>Jt(C,y)),m=o.some(C=>Jt(C,y)),E=s.some(C=>Jt(C,y));c.classList.toggle("he-blk",h),c.classList.toggle("he-dis",!h&&m),c.classList.toggle("he-fav",!h&&!m&&E),(h||m||E)&&(c.title=c.title||c.textContent?.trim()||"")}),Fl(e,t)}function dr(e){return e.filter(t=>!re(t))}function Xt(e){return e.map(Yt)}function Fl(e,t){let n=e.querySelectorAll(mr);if(n.length===0)return;let r=Xt(t.favorite??[]),a=Xt(t.disliked??[]),o=Xt(t.blocked??[]);n.forEach(s=>{let c=br(s).toLowerCase();if(!c)return;let u=h=>h.some(m=>m.toLowerCase().split("|").map(C=>C.split("&").map(H=>H.trim()).filter(Boolean)).some(C=>C.length>0&&C.every(H=>c.includes(H)))),d=u(o),g=!d&&u(a),y=!d&&!g&&u(r);s.classList.toggle("he-blk",d),s.classList.toggle("he-dis",g),s.classList.toggle("he-fav",y)})}function br(e){let t=e.cloneNode(!0);return t.querySelectorAll(".he-tr-title, .he-pages, .he-detail-pages, img").forEach(n=>n.remove()),(t.textContent??"").replace(/\s+/g," ").trim()}function Bl(e,t){let n=Xt(t);if(n.length===0)return!1;let r=e.querySelector(mr),a=r?br(r).toLowerCase():"";return a?n.some(o=>o.toLowerCase().split("|").map(s=>s.split("&").map(c=>c.trim()).filter(Boolean)).some(s=>s.length>0&&s.every(c=>a.includes(c)))):!1}function pa(e=document){let t=new Map;return e.querySelectorAll("a[href]").forEach(n=>{let r=Zt.exec(n.getAttribute("href")??"");if(!r)return;let a=r[1].toLowerCase(),o=Qt(r[2]);if(!o||!n.closest(ga))return;let s=t.get(o);s?s.count+=1:t.set(o,{slug:o,kind:a,count:1})}),[...t.values()].sort((n,r)=>r.count-n.count||n.slug.localeCompare(r.slug))}var jl=`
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
`;function tn(){if(document.getElementById("hitomi-enhancer-css"))return;let e=document.createElement("style");e.id="hitomi-enhancer-css",e.textContent=jl,document.head.appendChild(e)}function ma(){document.getElementById("hitomi-enhancer-css")?.remove()}var Ul=["he-pick","he-pick-fav","he-pick-dis","he-pick-blk","he-pick-flash"];function ba(e=document){e.querySelectorAll(".he-fav, .he-dis, .he-blk, .he-pick, .he-pick-flash").forEach(t=>{t.classList.remove(...hr,...Ul)}),Vt=null,delete document.documentElement.dataset.hePicking}var Wl=40;function va(){try{let e=document.documentElement,t=[...document.querySelectorAll(da)].slice(0,3);if(t.length===0){delete e.dataset.heLayoutWarn;return}let n=[];t.forEach((r,a)=>{let o=r.querySelector("h1.lillie");if(!o)return;let s=r.getBoundingClientRect(),c=o.getBoundingClientRect(),u=Math.round(c.left-s.left);u>Wl&&n.push(`#${a} h1\u504F\u79FB${u}px`);let d=r.querySelectorAll(".dj-img-cont").length;d>1&&n.push(`#${a} \u5C01\u9762\u5BB9\u5668${d}\u4E2A`)}),n.length>0?e.dataset.heLayoutWarn=n.join(" | "):delete e.dataset.heLayoutWarn}catch{}}var Kl=/-(\d+)\.html$/,Yl=".relatedtags ul, .artist-list ul, .series-list ul";function vr(e){let t=e.querySelectorAll("li.hidden-list-item");return t.forEach(n=>{n.classList.remove("hidden-list-item"),n.dataset.heWasHidden="1"}),t.length}function wr(e){e.querySelectorAll("li[data-he-was-hidden]").forEach(t=>{t.classList.add("hidden-list-item"),delete t.dataset.heWasHidden})}function Jl(e,t){e.querySelectorAll(Yl).forEach(n=>{if(!t&&n.dataset.heFold==="auto"&&(wr(n),delete n.dataset.heFold,n.querySelector(".he-tag-toggle")?.remove()),t&&n.dataset.heFold==="1"){vr(n),n.dataset.heFold="auto",n.querySelector(".he-tag-toggle")?.remove();return}let r=[...n.children],a=r.find(g=>(g.textContent??"").trim().replace(/\./g,"")===""&&(g.textContent??"").includes(".")),o=r.filter(g=>g.classList.contains("hidden-list-item"));if(t){if(n.dataset.heFold==="auto")return;n.dataset.heFold="auto",a&&a.classList.add("he-dots-hidden"),vr(n);return}if(n.dataset.heFold==="1"||o.length===0)return;n.dataset.heFold="1";let s=o.length;a&&a.classList.add("he-dots-hidden");let c=document.createElement("li");c.className="he-tag-toggle";let u=document.createElement("a");u.setAttribute("role","button"),u.tabIndex=0,u.textContent=`\u5C55\u5F00 +${s}`;let d=g=>{g?vr(n):wr(n),u.textContent=g?"\u6536\u8D77 \u2212":`\u5C55\u5F00 +${s}`};u.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation();let y=n.dataset.heOpen!=="1";n.dataset.heOpen=y?"1":"0",d(y)}),c.appendChild(u),n.appendChild(c)})}var Xl=".gallery-content > div > a.lillie, .gallery-content > div > h1.lillie > a";function Vl(e,t){e.querySelectorAll(Xl).forEach(n=>{t?(n.target="_blank",n.rel="noopener"):(n.removeAttribute("target"),n.removeAttribute("rel"))})}function Zl(e,t){let n=e.querySelector(".he-jump");if(!t){n?.remove();return}if(n||location.pathname.includes("search"))return;let r=e.querySelector(".page-container");if(!r)return;let a=document.createElement("input");a.className="he-jump",a.type="number",a.min="1",a.placeholder="\u8DF3\u9875",a.title="\u8F93\u5165\u9875\u7801\u540E\u56DE\u8F66",a.addEventListener("keydown",o=>{if(o.key!=="Enter")return;let s=Number(a.value);if(!s||s<1)return;let c=new URL(location.href);c.searchParams.set("page",String(s)),location.href=c.toString()}),r.appendChild(a)}function Ql(e){let t=e.querySelector('a[href$=".html"]'),n=t?Kl.exec(t.getAttribute("href")??""):null;return n?Number(n[1]):0}function _a(e,t){if(e.dataset.hePages=String(t),ha(),e.querySelector(".he-pages"))return;let n=e.querySelector("h1.lillie");if(!n)return;let r=document.createElement("em");r.className="he-pages",r.textContent=`(${t})`,n.insertBefore(r,n.firstChild)}var kr=new Map,ya=new Set,Er=!1,_e=null,ct=[],yr=!1,Tr=new WeakSet;function es(e,t){if(t.length===0||Tr.has(e))return;let n=e.querySelector(".dj-desc"),r=n?.querySelector("tbody")??n;if(!r)return;Tr.add(e);let a=document.createElement("tr");a.className="he-chars-row";let o=document.createElement("td");o.textContent="\u89D2\u8272";let s=document.createElement("td");s.className="he-chars";let c=document.createElement("ul");for(let u of t){let d=document.createElement("li"),g=document.createElement("a");g.href=u.url,g.textContent=u.name,d.appendChild(g),c.appendChild(d)}s.appendChild(c),a.appendChild(o),a.appendChild(s),r.appendChild(a),nn=!0}var nn=!1;function ts(){let e=nn;return nn=!1,e}async function wa(){if(yr||ct.length===0)return;yr=!0;let e=ct.splice(0,30),t=[...new Set(e.map(n=>n.id))];try{let n=await chrome.runtime.sendMessage({type:"hitomi-enhancer:fetch-pages",ids:t,withChars:Er}),r=n?.pages??{},a=n?.chars??{};for(let{id:o,card:s}of e){let c=r[String(o)];c&&c>0&&(kr.set(o,c),_a(s,c),rn>0&&!document.documentElement.dataset.hePagesMs&&(document.documentElement.dataset.hePagesMs=String(Math.round(performance.now()-rn))));let u=a[String(o)];u&&u.length>0&&es(s,u)}}catch{}finally{yr=!1,ct.length>0&&wa()}}function xa(e){let t=Ql(e);if(!(!t||ya.has(t))){if(kr.has(t)){_a(e,kr.get(t));return}ya.add(t),ct.push({id:t,card:e}),wa()}}function Sr(){_e?.disconnect(),_e=null,ct=[]}function ka(){Sr(),ns(),document.querySelectorAll(".he-pages, .he-detail-pages, .he-tag-toggle, .he-jump").forEach(e=>e.remove()),document.querySelectorAll(".he-chars-row").forEach(e=>e.remove()),document.querySelectorAll(".relatedtags ul, .artist-list ul, .series-list ul").forEach(e=>{wr(e),delete e.dataset.heFold,delete e.dataset.heOpen}),document.querySelectorAll(".he-dots-hidden").forEach(e=>e.classList.remove("he-dots-hidden"))}function ns(){Tr=new WeakSet,nn=!1}var rn=0;function rs(e,t){if(Er=t,!t){_e?.disconnect(),_e=null;return}_e||(_e=new IntersectionObserver(a=>{for(let o of a)o.isIntersecting&&(xa(o.target),_e?.unobserve(o.target))},{rootMargin:"1200px"}));let n=[...e.querySelectorAll(".gallery-content > *")].filter(a=>a.querySelector('a[href$=".html"]'));n.forEach(a=>_e.observe(a)),!!document.querySelector("#gallery-brand")||(n.length>0&&rn===0&&(rn=performance.now()),n.forEach(a=>xa(a)),Er&&os())}var xr=null,_r=0;function os(){xr||(xr=new MutationObserver(()=>{_r||(_r=window.setTimeout(()=>{_r=0,ts()&&Ea?.()},120))}),xr.observe(document.body,{childList:!0,subtree:!0}))}var Ea=null;function Ta(e){Ea=e}function Sa(e,t){if(!t||t.fileCount<=0)return;let n=e.querySelector("#gallery-brand");if(!n||n.dataset.hePages)return;n.dataset.hePages="1";let r=document.createElement("span");r.className="he-detail-pages",r.textContent=`(${t.fileCount})`,n.prepend(r)}function La(e,t){Jl(e,t.expandTags),Vl(e,t.openGalleryInNewTab),Zl(e,t.pageJump),rs(e,t.showPages)}var as=new Set(["female","male","mixed","other","language","parody","series","character","artist","group","cosplayer","location"]);function is(e){return e.replace(/[♀♂]/g,"").replace(/[\u00a0\t\r\n]+/g," ").replace(/\s+/g," ").trim().toLowerCase()}function Ca(e){if(!e)return;let t=e;try{t=decodeURIComponent(e)}catch{}let n=/\/tag\/([a-z]+):/i.exec(t);if(n)return n[1].toLowerCase();let r=/\/([a-z]+)\/[^/?#]+\.html(?:[?#]|$)/i.exec(t);if(r){let a=r[1].toLowerCase();if(a==="series")return"parody";if(as.has(a))return a}}function Ma(e){let t=e;for(let n=0;n<2;n++)t=t.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," "),t=t.replace(/<[^>]*>/g,"");return t.replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function on(e){return e?e.includes("<")||e.includes("&lt;")?Ma(e):e:""}function an(e,t,n){if(!e?.map)return;let r=is(t);if(!r)return;let a=o=>o===void 0?void 0:o.includes("<")||o.includes("&lt;")?Ma(o):o;if(n){let o=a(e.map[`${n.toLowerCase()}:${r}`]);if(o)return o}return a(e.map[r])}var ls={female:"tag",male:"tag",mixed:"tag",other:"tag",language:"tag",type:"tag",parody:"series",series:"series",artist:"artist",group:"group",circle:"group",character:"character"},Pa=["female","male","mixed","other","language","type","parody","character","artist","group"];function Aa(e){return e==="parody"||e==="series"?"series":e==="circle"||e==="group"?"group":e==="artist"||e==="character"?e:"tag"}function Lr(e,t){let n=(e??"").trim();if(!n)return"tag";let r=Ha(n);if(r)return Aa(r.ns);if(t){for(let a of Pa)if(t[`${a}:${n.toLowerCase()}`]!==void 0)return Aa(a)}return"tag"}function Ha(e){let t=e.indexOf(":");return t<=0||t>=e.length-1?null:{ns:e.slice(0,t).toLowerCase(),name:e.slice(t+1)}}function Cr(e,t){let n=(e??"").trim();if(!n)return"";let r=Ha(n),a,o;if(r)a=r.ns,o=r.name;else{o=n;let d="";if(t){for(let g of Pa)if(t[`${g}:${o.toLowerCase()}`]!==void 0){d=g;break}}a=d||"tag"}let s=ls[a]??"tag",u=s==="tag"&&(a==="female"||a==="male")?`${a}:${o}`:o;return`/${s}/${encodeURIComponent(u)}-all.html`}var Mr={"Order by":"\u6392\u5E8F","Date Added":"\u6DFB\u52A0\u65F6\u95F4","Date Published":"\u53D1\u5E03\u65F6\u95F4","Popular: Today":"\u70ED\u95E8\uFF1A\u4ECA\u65E5","Popular: Week":"\u70ED\u95E8\uFF1A\u672C\u5468","Popular: Month":"\u70ED\u95E8\uFF1A\u672C\u6708","Popular: Year":"\u70ED\u95E8\uFF1A\u4ECA\u5E74",Random:"\u968F\u673A",Search:"\u641C\u7D22",tags:"\u6807\u7B7E",artists:"\u753B\u5E08",series:"\u7CFB\u5217",characters:"\u89D2\u8272",language:"\u8BED\u8A00",Download:"\u4E0B\u8F7D","Read Online":"\u5728\u7EBF\u9605\u8BFB","Read online":"\u5728\u7EBF\u9605\u8BFB","Gallery Info":"\u4F5C\u54C1\u4FE1\u606F",Type:"\u7C7B\u578B",Language:"\u8BED\u8A00",Series:"\u7CFB\u5217",Artist:"\u753B\u5E08",Group:"\u793E\u56E2",Character:"\u89D2\u8272",Date:"\u65E5\u671F",Pages:"\u9875\u6570",All:"\u5168\u90E8",None:"\u65E0",all:"\u5168\u90E8"},Be=(e,t)=>`${t}|${e}`,Ar="translateCache",ce={},$a=!1,Da=0;async function Oa(){if(!$a){try{ce=(await chrome.storage.local.get(Ar))[Ar]??{}}catch{ce={}}$a=!0}}function ss(){window.clearTimeout(Da),Da=window.setTimeout(()=>{chrome.storage.local.set({[Ar]:ce}).catch(()=>{})},1500)}var se={},Ra=!1,Na=0,Pr=(e,t)=>`${t}|${e.toLowerCase()}`;async function cs(){if(!Ra){try{se=(await chrome.storage.local.get(Kt))[Kt]??{}}catch{se={}}Ra=!0}}function qa(){window.clearTimeout(Na),Na=window.setTimeout(()=>{chrome.storage.local.set({[Kt]:se}).catch(()=>{})},1200)}function ds(e){if(!e?.map)return;let t=0;for(let n of Object.keys(se)){let r=n.indexOf("|"),a=r<0?"":n.slice(0,r),o=r<0?n:n.slice(r+1);o&&a==="zh-Hans"&&an(e,o)&&(delete se[n],t+=1)}t>0&&(qa(),document.documentElement.dataset.heAutoTags=`pruned:${t}`)}var He=null,cn=null,Hr=null;function za(){return cn||(cn=(async()=>{try{He=(await chrome.storage.local.get(xe))[xe]??null}catch{He=null}})()),cn}za();function Ga(e){return e.offlineDict&&e.target==="zh-Hans"?He:null}function dn(e,t,n){let r=Ga(n);if(r){let o=an(r,e,t==="series"?"parody":t);if(o)return o}return on(se[Pr(e,n.target)])||e}function un(e,t){return t.offlineDict?Cr(e,He?.map??null):Cr(e,null)}function Fa(e,t){return t.offlineDict?Lr(e,He?.map??null):Lr(e,null)}async function Ba(e,t){let n=[...new Set(e)].filter(a=>!ce[Be(a,t.target)]);if(n.length===0)return;let r=document.documentElement;r.dataset.heTrLog=`req:${n.length}`;try{let a=await chrome.runtime.sendMessage({type:"hitomi-enhancer:translate",texts:n,to:t.target,provider:t.provider});if(r.dataset.heTrLog+=`|res:${a?a.ok?"ok":"fail:"+(a.error??""):"undef"}`,a?.ok&&a.map){let o=Object.entries(a.map).filter(([,s])=>s);for(let[s,c]of o)ce[Be(s,t.target)]=c;ss(),o.length===0&&n.length>0?r.dataset.heMt="off":delete r.dataset.heMt}}catch(a){r.dataset.heTrLog+=`|err:${a instanceof Error?a.message:String(a)}`}}function us(e){if(!e)return;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){let o=a.parentElement;if(!o)return NodeFilter.FILTER_REJECT;let s=o.tagName;if(s==="SCRIPT"||s==="STYLE"||s==="TEXTAREA"||s==="INPUT"||o.closest("#hitomi-enhancer-sidebar"))return NodeFilter.FILTER_REJECT;let c=(a.nodeValue??"").trim();return!c||c.length>40?NodeFilter.FILTER_REJECT:Mr[c]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),n=[],r;for(;r=t.nextNode();)n.push(r);for(let a of n){let o=a.nodeValue??"",s=o.trim(),c=Mr[s];if(!c)continue;let u=/^\s*/.exec(o)?.[0]??"",d=/\s*$/.exec(o)?.[0]??"";a.nodeValue=u+c+d}}var ja='.relatedtags a, .artist-list a, .series-list a, #tags a, .gallery-info a[href*="/tag/"], .gallery-info a[href*="/character/"], .gallery-info a[href*="/artist/"], .gallery-info a[href*="/group/"], .gallery-info a[href*="/series/"], .gallery-info a[href*="/circle/"], .dj-desc .he-chars a';chrome.storage.onChanged.addListener((e,t)=>{if(!(t!=="local"||!e[xe])){He=e[xe].newValue??null,cn=Promise.resolve(),ds(He);for(let n of document.querySelectorAll(ja))delete n.dataset.heTr,delete n.dataset.hePending;Hr?.tags&&Wa(document,Hr)}});function ln(e,t){e.dataset.heOrig||(e.dataset.heOrig=t)}function Ua(e=document){e.querySelectorAll("a[data-he-orig]").forEach(o=>{let s=o.dataset.heOrig??"";s&&(o.textContent=s),delete o.dataset.heOrig,delete o.dataset.heTr,delete o.dataset.hePending,o.title&&o.removeAttribute("title")}),e.querySelectorAll(".he-tr-title").forEach(o=>o.remove()),e.querySelectorAll("[data-he-tr]").forEach(o=>{delete o.dataset.heTr,delete o.dataset.hePending});let t={};for(let[o,s]of Object.entries(Mr))s in t||(t[s]=o);let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(o){let s=o.parentElement;if(!s)return NodeFilter.FILTER_REJECT;let c=s.tagName;return c==="SCRIPT"||c==="STYLE"||c==="TEXTAREA"||c==="INPUT"||s.closest("#hitomi-enhancer-sidebar, .he-reader")?NodeFilter.FILTER_REJECT:t[(o.nodeValue??"").trim()]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),r=[],a;for(;a=n.nextNode();)r.push(a);for(let o of r){let s=o.nodeValue??"",c=t[s.trim()];if(!c)continue;let u=/^\s*/.exec(s)?.[0]??"",d=/\s*$/.exec(s)?.[0]??"";o.nodeValue=u+c+d}}function sn(e){return e.includes("\u2642")?" \u2642":e.includes("\u2640")?" \u2640":""}async function Wa(e,t){if(!t.tags)return;await Oa(),await za(),await cs(),Hr=t;let n=Ga(t),r=[...e.querySelectorAll(ja)],a=[];for(let u of r){if(u.dataset.heTr||u.dataset.hePending)continue;let d=(u.textContent??"").trim();if(!d)continue;let g=d.replace(/[♂♀]/g,"").trim();if(!g||!/[a-zA-Z]/.test(g))continue;u.dataset.hePending="1";let y=an(n,g,Ca(u.getAttribute("href")??""));if(y){ln(u,d),u.textContent=y+sn(d),u.title=d,u.dataset.heTr="dict",delete u.dataset.hePending;continue}let h=on(se[Pr(g,t.target)]);if(h){ln(u,d),u.textContent=h+sn(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending;continue}let m=ce[Be(g,t.target)];m?(ln(u,d),u.textContent=m+sn(d),u.title=d,u.dataset.heTr="auto",delete u.dataset.hePending):a.push({el:u,text:g,mark:sn(d)})}let o=0,s=0;for(let u of r)u.dataset.heTr==="dict"?o+=1:u.dataset.heTr==="auto"&&(s+=1);if(document.documentElement.dataset.heDict=n?`hit:${o}`:"off",document.documentElement.dataset.heAutoTags=`hit:${s}`,a.length===0)return;chrome.runtime.sendMessage({type:"hitomi-enhancer:dict-ensure"}).catch(()=>{}),await Ba(a.map(u=>u.text),t);let c=0;for(let{el:u,text:d,mark:g}of a){let y=on(ce[Be(d,t.target)]);if(y){ln(u,(u.textContent??"").trim()),u.textContent=y+g,u.title=d,u.dataset.heTr="auto";let h=Pr(d,t.target);se[h]!==y&&(se[h]=y,c+=1)}delete u.dataset.hePending}c>0&&(qa(),document.documentElement.dataset.heAutoTags=`added:${c}`)}var hs=15;function fs(e){return!!e.querySelector(":scope > .he-tr-title")}function gs(e){let t=document.createElement("span");return t.className="he-tr-title",t.textContent=e,t}function Ia(e,t){fs(e)||!e.isConnected||e.appendChild(gs(t))}async function ps(e,t){if(!t.titles)return;await Oa();let n=[],r=document.querySelector("#gallery-brand")??document.querySelector(".gallery-info h1")??document.querySelector(".cover h1")??null;if(r&&!r.dataset.heTr&&!r.dataset.hePending){let s=r.cloneNode(!0);s.querySelector(".he-detail-pages")?.remove();let c=(s.textContent??"").trim();c.length>2&&(r.dataset.hePending="1",n.push({host:r,text:c}))}let a=[...e.querySelectorAll(".gallery-content h1.lillie")].slice(0,hs);for(let s of a){if(s.dataset.heTr||s.dataset.hePending)continue;let c=s.cloneNode(!0);c.querySelector(".he-pages")?.remove();let u=(c.textContent??"").trim();u.length<2||(s.dataset.hePending="1",n.push({host:s,text:u}))}if(n.length===0)return;let o=[];for(let s of n){let c=ce[Be(s.text,t.target)];c?(Ia(s.host,c),s.host.dataset.heTr="1",delete s.host.dataset.hePending):o.push(s)}if(o.length!==0){await Ba(o.map(s=>s.text),t);for(let s of o){let c=ce[Be(s.text,t.target)];c&&s.host.isConnected&&(Ia(s.host,c),s.host.dataset.heTr="1"),delete s.host.dataset.hePending}}}async function $r(e,t){us(t.ui),await Promise.all([Wa(e,t),ps(e,t)])}var Ka=".nozomi",ms="galleryblock",bs=".html";var hn=!1,Rr=!1,dt=!1,Va=0,j=0,fn=0,Ya="",Ja=0,oe=10,Dr=-1,Ue=!1,Nr=[],je=null,gn=new Set,Xa=new Map;function Za(){let e=document.querySelector(".gallery-content img[data-src], .gallery-content img[src]"),t=e?.getAttribute("data-src")??e?.getAttribute("src")??"",n=/^\/\/([^/]+)\//.exec(t);if(n)return n[1];for(let r of document.querySelectorAll("script[src]")){let a=/^\/\/([^/]+)\//.exec(r.getAttribute("src")??"");if(a&&/gold-usergeneratedcontent\.net$/.test(a[1]))return a[1]}return"ltn.hitomi.la"}function Ir(e){let t=e.replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/^\/+/,"");try{t=decodeURIComponent(t)}catch{}if(!t)return{tag:"index",language:"all",area:"",popular:"",page:1};let n=1,r=/[?&]page=(\d+)$/.exec(t);if(r&&(n=Math.max(1,Number(r[1])||1),t=t.slice(0,r.index)),!t)return{tag:"index",language:"all",area:"",popular:"",page:n};if(/^search(\.html)?$/i.test(t))return null;let a=t.replace(/\.html$/i,"").split("-");if(a.length<2)return null;for(;a.length>2;)a[1]=`${a[0]}-${a[1]}`,a.shift();let o=a[0],s="",c="";if(o.includes("/")){let d=o.split("/");if(d[1]==="popular"&&(d.splice(1,1),c="popular"),d.length!==2||(s=d[0],!s||/[^A-Za-z0-9_]/.test(s)))return null;o=d[1]}let u=a[1];return!u||/[^A-Za-z]/.test(u)?null:{tag:o,language:u,area:s,popular:c,page:n}}function vs(e,t){let n=Za(),r=[e.tag,e.language].join("-");if(!e.area)return`//${n}/${r}${Ka}`;let a=[n,e.area];return e.popular&&a.push(e.popular),a.push(r),`//${a.join("/")}${Ka}`}function ys(e){let t=new DataView(e),n=[];for(let r=0;r+3<t.byteLength;r+=4){let a=t.getInt32(r,!1);a>0&&n.push(String(a))}return n}async function xs(e,t){let n=(t-1)*25*4,r=n+25*4-1,a=await fetch(vs(e,t),{headers:{Range:`bytes=${n}-${r}`},cache:"no-store"});if(a.status===416)return[];if(a.status!==200&&a.status!==206)throw new Error(`nozomi HTTP ${a.status}`);let o=await a.arrayBuffer(),s=ys(o);return a.status===200&&s.length>25?s.slice((t-1)*25,t*25):s}async function _s(e,t){let n=Xa.get(t);if(n!=null)return n;let r=await fetch(`//${e}/${ms}/${t}${bs}`,{cache:"force-cache"});if(!r.ok)throw new Error(`galleryblock HTTP ${r.status}`);let a=await r.text();return Xa.set(t,a),a}function ws(){for(let e of document.querySelectorAll(".gallery-content a[href]")){let t=/-(\d+)\.html$/.exec(e.getAttribute("href")??"");t&&gn.add(t[1])}}function Qa(){return document.querySelector(".gallery-content")}var Or=0;function pn(){let e=Or;for(let t of document.querySelectorAll(".page-container ul"))for(let n of t.querySelectorAll("li")){let r=Number((n.textContent??"").trim());Number.isFinite(r)&&r>e&&(e=r);let a=n.querySelector('a[href*="page="]'),o=a&&/[?&]page=(\d+)/.exec(a.getAttribute("href")??"");o&&Number(o[1])>e&&(e=Number(o[1]))}return Or=e,e}function ks(e){let t=location.pathname||"/";return e===1?t:`${t}?page=${e}`}function ei(){return document.querySelector(".page-container:not(.page-top) ul")}var mn="",bn="";function Es(e){return e.querySelectorAll("li").length===0?!1:[...e.querySelectorAll("li")].some(t=>t.textContent.trim()==="...")?!0:[...e.querySelectorAll('a[href*="page="]')].some(t=>{let n=/[?&]page=(\d+)/.exec(t.getAttribute("href")??"");return!!n&&Number(n[1])>=3})}function qr(e,t){let n=ei();if(!n)return;je===null&&n.innerHTML!==bn&&Es(n)&&(je=n.innerHTML);let r=s=>`<li><a href="${ks(s)}">${s}</a></li>`,a=[];e>1&&a.push(r(1)),e>4&&a.push("<li>...</li>"),e>3&&a.push(r(e-2)),e>2&&a.push(r(e-1)),a.push(`<li>${e}</li>`),t>0?(e+1<=t&&a.push(r(e+1)),e+2<=t&&a.push(r(e+2)),e+3<=t&&(e+4<=t&&a.push("<li>...</li>"),a.push(r(t)))):(a.push(r(e+1)),a.push(r(e+2)));let o=a.join("");o!==mn&&(n.innerHTML=o,mn=o,bn=o),document.documentElement.dataset.heSeamlessPager=String(e)}function Ts(){let e=ei();e&&je!==null&&(e.innerHTML=je),je=null,mn="",bn="",delete document.documentElement.dataset.heSeamlessPager}function zr(){document.querySelector(".he-more")?.remove()}function Ss(){if(Nr.length===0){j=0;return}for(let e of Nr.splice(0)){e.remove();let t=e.querySelector("a[href]"),n=t&&/-(\d+)\.html$/.exec(t.getAttribute("href")??"");n&&gn.delete(n[1])}j=0,fn=0,Ue=!1,delete document.documentElement.dataset.heSeamlessAdded,delete document.documentElement.dataset.heSeamlessImg,delete document.documentElement.dataset.heSeamless}function $e(e){let t=Qa();if(!t)return;let n=pn(),r=e+j,a=n>0&&r>=n,o=j>=oe;if(!a&&!o){zr();return}let s=document.querySelector(".he-more");s||(s=document.createElement("div"),s.className="he-more",t.insertAdjacentElement("afterend",s));let c=t.children.length,u=a?`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1 \xB7 \u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875`:`\u5DF2\u52A0\u8F7D ${r}${n>0?` / ${n}`:""} \u9875 \xB7 ${c} \u4E2A\u4F5C\u54C1`,d=Ue?"\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5":a?"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875":`\u52A0\u8F7D\u4E0B\u4E00\u9875\uFF08\u7B2C ${r+1} \u9875\uFF09`,g=`${d}|${u}`;s.dataset.heSig!==g&&(s.dataset.heSig=g,s.innerHTML=`<button type="button" class="he-more-btn"${a?" disabled":""}>${d}</button><span class="he-more-meta">${u}</span>`)}function Ls(e){let t=e.target?.closest?.(".he-more-btn");!t||t.disabled||(e.preventDefault(),oe=j+1,document.documentElement.dataset.heSeamlessCap=String(oe+1),Ue=!1,Gr(!0))}function Cs(e){let t=0;return e.querySelectorAll("source.picturelazyload[data-srcset]").forEach(n=>{let r=n.getAttribute("data-srcset");r&&n.getAttribute("srcset")!==r&&(n.setAttribute("srcset",r),t++)}),e.querySelectorAll("img.lazyload[data-src]").forEach(n=>{let r=n.getAttribute("data-src");r&&n.getAttribute("src")!==r&&(n.setAttribute("src",r),t++)}),t}async function Gr(e=!1){if(!hn||dt)return;let t=Qa();if(!t)return;let n=Ir(location.href);if(!n)return;let r=pn();if(r>0&&n.page+j>=r){document.documentElement.dataset.heSeamless="end",$e(n.page);return}if(!e&&j>=oe){document.documentElement.dataset.heSeamless="cap",$e(n.page);return}dt=!0,Va=Date.now();try{let o=n.page+j+1,s=await xs(n,o);if(s.length===0){document.documentElement.dataset.heSeamless="end",fn=o;return}let c=Za(),u=s.filter(m=>!gn.has(m));if(u.length===0){j++,document.documentElement.dataset.heSeamless=j>=oe?"cap":"dup",$e(n.page);return}let d=await Promise.all(u.map(m=>_s(c,m).catch(()=>""))),g=document.createElement("div");g.innerHTML=d.join("");let y=[...g.children];for(let m of y){t.appendChild(m),m instanceof HTMLElement&&Nr.push(m);let E=m.querySelector("a[href]"),C=E&&/-(\d+)\.html$/.exec(E.getAttribute("href")??"");C&&gn.add(C[1])}let h=y.reduce((m,E)=>m+Cs(E),0);j++,fn=o,Ue=!1,document.documentElement.dataset.heSeamless=j>=oe?"cap":`page:${o}`,document.documentElement.dataset.heSeamlessAdded=String(Number(document.documentElement.dataset.heSeamlessAdded??"0")+y.length),document.documentElement.dataset.heSeamlessImg=String(Number(document.documentElement.dataset.heSeamlessImg??"0")+h),qr(o,r),$e(n.page)}catch(o){Ue=!0,document.documentElement.dataset.heSeamless="error",$e(n.page),console.warn("[hitomi-enhancer] \u65E0\u7F1D\u52A0\u8F7D\u5931\u8D25",o)}finally{dt=!1}}function ti(){let e=document.documentElement,t=window.scrollY+window.innerHeight;return Math.max(e.scrollHeight,document.body?.scrollHeight??0)-t<=900}function Ms(){!hn||dt||Date.now()-Va<700||ti()&&(window.clearTimeout(Ja),Ja=window.setTimeout(()=>void Gr(),120))}function As(){Rr||(Rr=!0,window.addEventListener("scroll",Ms,{passive:!0}),document.addEventListener("click",Ls,!0))}function Fr(e,t=10){if(hn=e,!e){document.documentElement.dataset.heSeamless="off",zr(),Ts(),Ss();return}Rr||As(),ws();let n=Math.max(1,Math.min(50,Math.round(t)||10)),r=a=>Math.max(0,a-1);if(n!==Dr&&(Dr=n,oe=r(n)),document.documentElement.dataset.heSeamlessCap=String(oe+1),Ya!==location.href){Ya=location.href;let a=Ir(location.href);j=0,Ue=!1,oe=r(n),Dr=n,fn=a?.page??1,document.documentElement.dataset.heSeamless="on",document.documentElement.dataset.heSeamlessCap=String(oe+1),je=null,mn="",bn="",Or=0,zr(),a&&(qr(a.page,pn()),$e(a.page));for(let o of[600,1600,3200])window.setTimeout(()=>{hn&&!dt&&ti()&&document.documentElement.dataset.heSeamless!=="cap"&&Gr()},o)}else{let a=document.documentElement.dataset.heSeamless;(!a||a==="off")&&(document.documentElement.dataset.heSeamless="on");let o=Ir(location.href);o&&(qr(o.page+j,pn()),$e(o.page))}}var ni=['a[href*="/reader/"]',"#read-online-button",".cover a","#gallery-brand > a",".gallery-preview a",".thumbnail-list a",".thumbnail-container a"].join(", ");function Br(e){return e.closest(".simplePagerNav, .pagination, .pager")?!0:(e.getAttribute("href")??"").startsWith("#")&&e.querySelector("img")===null}function ri(e){let t=e.closest("ul, ol");if(!t)return 0;let n=e.closest("li")??e;if(n.parentElement!==t)return 0;let r=Array.from(t.children).indexOf(n);return r>0?r:0}var ut=new Map,jr=[],oi="";function Ps(e){let t=e.files??[],n=t[0]?.url??"",r=t[t.length-1]?.url??"";return`${e.title??""}|${t.length}|${n}|${r}`}function Hs(e){for(let t of e){if(ut.has(t))continue;let n=new Image;n.decoding="async",n.src=t,ut.set(t,n),jr.push(t)}for(;jr.length>12;){let t=jr.shift();t&&ut.delete(t)}try{document.documentElement.dataset.heWarm=String(ut.size)}catch{}}function ai(e,t=6){let n=e?.files??[];if(n.length===0)return;let r=Ps(e);if(r===oi)return;oi=r;let a=Math.max(1,Math.min(12,Math.floor(t)||6)),o=[];for(let c=0;c<a&&c<n.length;c++){let u=n[c]?.url;u&&o.push(u)}if(o.length===0)return;let s=()=>Hs(o);typeof window.requestIdleCallback=="function"?window.requestIdleCallback(s,{timeout:2e3}):window.setTimeout(s,200)}function ii(e){return ut.has(e)}var x="he-reader",li="hitomi-enhancer-reader-css",si=.5,ci=4,yn=.1,$s=380,Ds=40,xn=[300,600,1200,2400,5e3],fi=5e3,Ie=new Map,Ee=new Map;function Jr(e){let t=Ee.get(e);t&&window.clearTimeout(t),Ee.delete(e)}function gi(){for(let e of Ee.values())window.clearTimeout(e);Ee.clear(),Ie.clear()}function pi(e,t){return t<=0?e:e+(e.includes("?")?"&":"?")+`he_retry=${t}`}var T=null,ke=null,w=null,z=null,Q=null,Ke=null,G=[],pt=[],bt="",M=0,W=1,S={...F.reader},Ye=null,Re=null,Ne=null,ft=null,gt=0,vn=0,Oe=null,_n=0,Wr=0,De=!1,Je=0,mi=0,We=new Map,Rs=`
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
.${x} .he-reader-stage{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;overscroll-behavior:contain;cursor:pointer;touch-action:pan-y}
.${x} .he-reader-img{display:block;margin:auto;max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.${x}[data-fit="width"] .he-reader-img{max-width:none;max-height:none;width:calc(100% * var(--he-zoom));height:auto}
.${x}[data-fit="height"] .he-reader-img{max-width:none;max-height:none;width:auto;height:calc(100% * var(--he-zoom))}
.${x}[data-fit="original"] .he-reader-img{max-width:none;max-height:none;width:calc(var(--he-nat-w,100%) * var(--he-zoom));height:auto}
/* \u6574\u9875\u9002\u914D\uFF1A\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u7F29\u653E\u901A\u8FC7 max-width/max-height \u7684\u500D\u6570\u8868\u8FBE\uFF0C\u56FE\u7247\u6C38\u8FDC\u5B8C\u6574\u53EF\u89C1 */
.${x}[data-fit="page"] .he-reader-img{max-width:calc(100% * var(--he-zoom));max-height:calc(100% * var(--he-zoom));width:auto;height:auto}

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
.${x} .he-reader-page{position:relative;margin:0 auto;display:flex;align-items:center;justify-content:center;min-height:200px;background:rgba(255,255,255,.035);overflow:hidden}
/* \u6709\u539F\u59CB\u5BBD\u9AD8\u65F6\u7531 JS \u5199 aspect-ratio + data-ar \u9501\u4F4F\u9AD8\u5EA6\uFF0C\u56FE\u7247\u6CA1\u5230\u4E5F\u4E0D\u4F1A\u4ECE 200px \u8DF3\u5230\u771F\u5B9E\u9AD8\u5EA6\uFF08\u65AD\u5C42\u7684\u6839\u56E0\uFF09 */
.${x} .he-reader-page[data-ar]{min-height:0}
.${x} .he-reader-ph{color:#8b98a8;font-size:13px;padding:28px 12px;text-align:center}
.${x} .he-reader-page.err .he-reader-ph{color:#ffb3b3;cursor:pointer}
.${x} .he-reader-simg{display:block;max-width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.${x}[data-mode="scroll"][data-fit="width"] .he-reader-simg{width:calc(100% * var(--he-zoom));max-width:none}
/* \u9AD8\u5EA6\u57FA\u51C6\u7528 --he-page-h\uFF08\u5DF2\u6263\u6389\u9876\u90E8\u5DE5\u5177\u6761\uFF09\u800C\u4E0D\u662F 100vh\uFF1A\u5426\u5219\u56FE\u9AD8\u6BD4\u53EF\u89C6\u533A\u9AD8\u4E00\u622A\u3001\u88AB\u88C1\u6389\uFF1B
   \u5BB9\u5668\u5141\u8BB8\u6A2A\u5411\u6EDA\u52A8\uFF0C\u8DE8\u9875\u5BBD\u56FE\u4E0D\u518D\u88AB overflow:hidden \u5207\u6389\u3002 */
.${x}[data-mode="scroll"][data-fit="height"] .he-reader-page{overflow-x:auto;overflow-y:hidden;min-height:0}
.${x}[data-mode="scroll"][data-fit="height"] .he-reader-simg{height:calc(var(--he-page-h,100vh) * var(--he-zoom));width:auto;max-width:none;object-fit:contain}
.${x}[data-mode="scroll"][data-fit="original"] .he-reader-simg{width:auto;max-width:none}
/* \u6574\u9875\u9002\u914D\uFF08\u6EDA\u52A8\u6A21\u5F0F\uFF09\uFF1A\u6BCF\u9875\u5360\u6EE1\u4E00\u5C4F\uFF08--he-page-h \u7531 JS \u6309\u6D41\u5BB9\u5668\u5B9E\u6D4B\u9AD8\u5EA6\u5199\u5165\uFF09\uFF0C
   \u56FE\u7247\u5BBD\u9AD8\u540C\u65F6\u53D7\u9650\uFF0C\u4E00\u5C4F\u6B63\u597D\u770B\u5B8C\u6574\u4E00\u9875\uFF1B\u653E\u5927\u540E\u5355\u9875\u9AD8\u5EA6\u8DDF\u7740\u957F\uFF0C\u4E0D\u4F1A\u88C1\u5207\u3002 */
.${x}[data-mode="scroll"][data-fit="page"] .he-reader-page{height:auto;min-height:var(--he-page-h,100vh);content-visibility:auto;contain-intrinsic-size:auto var(--he-page-h,100vh)}
.${x}[data-mode="scroll"][data-fit="page"] .he-reader-simg{width:auto;height:auto;max-width:calc(100% * var(--he-zoom));max-height:calc(var(--he-page-h,100vh) * var(--he-zoom));object-fit:contain}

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
`;function Ns(){if(document.getElementById(li))return;let e=document.createElement("style");e.id=li,e.textContent=Rs,(document.head||document.documentElement).appendChild(e)}function Is(){if(Ns(),T)return T;let e=document.createElement("div");return e.className=x,e.dataset.mode=S.mode,e.dataset.fit=S.fit,e.style.setProperty("--he-zoom",String(W)),e.innerHTML=`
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
  `,document.body.appendChild(e),T=e,ke=e.querySelector(".he-reader-stage"),w=e.querySelector(".he-reader-stream"),z=e.querySelector(".he-reader-img"),Q=e.querySelector(".he-reader-state"),Ke=e.querySelector(".he-reader-hint"),e.querySelector(".he-reader-x")?.addEventListener("click",t=>{t.stopPropagation(),Xr()}),e.querySelector(".prev")?.addEventListener("click",t=>{t.stopPropagation(),we(-1)}),e.querySelector(".next")?.addEventListener("click",t=>{t.stopPropagation(),we(1)}),e.querySelector(".zoom-in")?.addEventListener("click",t=>{t.stopPropagation(),kn(W+yn)}),e.querySelector(".zoom-out")?.addEventListener("click",t=>{t.stopPropagation(),kn(W-yn)}),e.querySelector(".fs")?.addEventListener("click",t=>{t.stopPropagation(),_i()}),z&&Os(z),ke&&qs(ke),w&&zs(w),e}function Os(e){e.addEventListener("load",()=>{!T||e.dataset.want!==String(M)||(e.style.visibility="",Xe("none"),vi())}),e.addEventListener("error",()=>{if(!T||e.dataset.want!==String(M))return;e.style.visibility="hidden";let t=G[M]??"";if(!t){Xe("error");return}let n=Ie.get(t)??0;Ie.set(t,n+1);let r=xn[Math.min(n,xn.length-1)]??fi;Xe("loading"),Q&&n>0&&(Q.innerHTML=`<div class="he-reader-spin"></div><div>\u7B2C ${M+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${n} \u6B21\u2026</div>`),Jr(t),Ee.set(t,window.setTimeout(()=>{Ee.delete(t),!(!T||t!==G[M])&&(e.dataset.want="",e.dataset.want=String(M),e.src=pi(t,n+1))},r))})}function qs(e){let t=0,n=0,r=0,a=!1,o=!1,s=0,c=0,u=()=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;e.addEventListener("pointerdown",d=>{De=!1,!(d.pointerType==="mouse"&&d.button!==0)&&(d.target?.closest?.("button")||(o=!0,a=!1,t=d.clientX,n=d.clientY,r=Date.now(),s=e.scrollLeft,c=e.scrollTop))}),e.addEventListener("pointermove",d=>{if(!o||d.pointerType!=="mouse"||!u())return;let g=d.clientX-t,y=d.clientY-n;!a&&Math.abs(g)+Math.abs(y)>6&&(a=!0),a&&(e.scrollLeft=s-g,e.scrollTop=c-y)}),e.addEventListener("pointercancel",()=>{o=!1,a=!1}),e.addEventListener("pointerup",d=>{let g=o;if(o=!1,!g)return;let y=d.clientX-t,h=d.clientY-n,m=Date.now()-r<600;if(d.pointerType==="mouse"){a&&(De=!0);return}if(S.mode==="paged"){if(Math.abs(y)>Math.abs(h)*1.2&&Math.abs(y)>40&&m){De=!0,we(y<0?1:-1);return}if(!a&&m){De=!0;let E=e.getBoundingClientRect();we(d.clientX-E.left<E.width/2?-1:1)}}}),e.addEventListener("click",d=>{if(De){De=!1;return}if(d.target?.closest?.("button"))return;if(Q?.classList.contains("err")){Ws();return}if(S.mode!=="paged")return;let g=e.getBoundingClientRect();we(d.clientX-g.left<g.width/2?-1:1)}),e.addEventListener("wheel",d=>{if(S.mode!=="paged")return;let g=Math.abs(d.deltaY)>=Math.abs(d.deltaX)?d.deltaY:d.deltaX;if(!g)return;if(e.scrollHeight>e.clientHeight+1){let m=e.scrollTop<=0,E=e.scrollTop+e.clientHeight>=e.scrollHeight-1;if(g>0&&!E||g<0&&!m)return}d.preventDefault();let h=Date.now();h-Wr<$s||(Wr=h,we(g>0?1:-1))},{passive:!1})}function zs(e){e.addEventListener("click",t=>{let n=t.target?.closest?.(".he-reader-page");if(!n||n.dataset.state!=="error")return;n.dataset.state="",n.classList.remove("err"),n.querySelector("img")?.remove();let r=n.querySelector(".he-reader-ph");r&&(r.textContent=`\u7B2C ${Number(n.dataset.index)+1} \u9875`),Sn(n)}),e.addEventListener("scroll",()=>{Je||(Je=window.requestAnimationFrame(()=>{Je=0,Us()}))})}function di(){if(!w)return;Oe?.disconnect();let e=Math.round(600*B(S.preload,1,50));Oe=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&Sn(n.target)},{root:w,rootMargin:`${e}px 0px`,threshold:0});for(let t of w.querySelectorAll(".he-reader-page"))Oe.observe(t)}function Sn(e){let t=e.dataset.state;if(t==="loaded"||t==="loading")return;let n=Number(e.dataset.index),r=G[n];if(!r)return;e.dataset.state="loading";let a=e.querySelector(".he-reader-ph");a&&!ii(r)&&(a.textContent=`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u4E2D\u2026`);let o=document.createElement("img");o.className="he-reader-simg",o.alt=`${bt} ${n+1}`,o.decoding="async";let s=pt[n];s&&s.w>0&&s.h>0&&(o.style.aspectRatio=`${s.w} / ${s.h}`),o.addEventListener("load",()=>{if(e.dataset.state="loaded",Fs(n),e.classList.remove("err"),e.querySelector(".he-reader-ph")?.remove(),e.dataset.ar)delete e.dataset.ar,e.style.removeProperty("aspect-ratio");else if(S.fit!=="original"){let u=o.naturalWidth||0,d=o.naturalHeight||0;u>0&&d>0&&(pt[n]={w:u,h:d})}if(S.fit==="original"){let u=o.naturalWidth||0;u>0&&(o.dataset.natw=String(u),o.style.width=`${Math.round(u*W)}px`)}}),o.addEventListener("error",()=>{o.remove();let u=Ie.get(r)??0;Ie.set(r,u+1);let d=xn[Math.min(u,xn.length-1)]??fi;e.dataset.state="loading",e.classList.remove("err");let g=e.querySelector(".he-reader-ph");g||(g=document.createElement("span"),g.className="he-reader-ph",e.appendChild(g)),g.textContent=u===0?`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C${Math.round(d/100)/10}s \u540E\u91CD\u8BD5\u2026`:`\u7B2C ${n+1} \u9875\u52A0\u8F7D\u5931\u8D25\uFF0C\u5DF2\u91CD\u8BD5 ${u} \u6B21\uFF0C${Math.round(d/100)/10}s \u540E\u518D\u8BD5\u2026`,Jr(r),Ee.set(r,window.setTimeout(()=>{Ee.delete(r),e.dataset.state="",Sn(e)},d))});let c=Ie.get(r)??0;o.src=pi(r,c),e.insertBefore(o,e.firstChild)}var Gs=120,de=[];function Fs(e){let t=de.indexOf(e);if(t>=0&&de.splice(t,1),de.push(e),de.length<=Gs)return;let n=Math.max(4,S.preload*3),r=-1,a=-1;for(let s=0;s<de.length;s++){let c=Math.abs(de[s]-M);c<=n||c>a&&(a=c,r=s)}if(r<0)return;let o=de.splice(r,1)[0];Bs(o)}function Bs(e){let t=w?.querySelector(`.he-reader-page[data-index="${e}"]`);if(t&&t.dataset.state==="loaded"&&(mt(t,e),t.querySelector(".he-reader-simg")?.remove(),t.dataset.state="",!t.querySelector(".he-reader-ph"))){let n=document.createElement("span");n.className="he-reader-ph",n.textContent=`\u7B2C ${e+1} \u9875`,t.appendChild(n)}}function Kr(e){if(!w)return;let t=Math.max(1,Math.round(B(S.preload,1,50)));for(let n=-t;n<=t;n++){let r=w.querySelector(`.he-reader-page[data-index="${e+n}"]`);r&&Sn(r)}}function js(){if(!w)return;let e=M;if(Oe?.disconnect(),Oe=null,G.length>0&&w.children.length===G.length){for(let r of w.querySelectorAll(".he-reader-page"))mt(r,Number(r.dataset.index));di();let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),Kr(e);return}w.innerHTML="",de.length=0;let t=document.createDocumentFragment();for(let n=0;n<G.length;n++){let r=document.createElement("figure");r.className="he-reader-page",r.dataset.index=String(n),mt(r,n);let a=document.createElement("span");a.className="he-reader-ph",a.textContent=`\u7B2C ${n+1} \u9875`,r.appendChild(a),t.appendChild(r)}w.appendChild(t),di(),window.requestAnimationFrame(()=>{if(!w)return;let n=w.querySelector(`.he-reader-page[data-index="${e}"]`);n&&(w.scrollTop=Math.max(0,n.offsetTop-8)),Kr(e)})}function Us(){if(!w||S.mode!=="scroll"||Date.now()<mi)return;let e=w.children,t=e.length;if(t===0)return;let n=w.scrollTop+w.clientHeight/2,r=0,a=t-1,o=0;for(;r<=a;){let s=r+a>>1;e[s].offsetTop<=n?(o=s,r=s+1):a=s-1}o!==M&&(M=o,vt())}function bi(e=0){if(!w)return;let t=w.querySelector(`.he-reader-page[data-index="${M}"]`);if(!t)return;mi=Date.now()+160;let n=e>0?t.offsetTop+e*t.offsetHeight:Math.max(0,t.offsetTop-8);Math.abs(w.scrollTop-n)>4&&(w.scrollTop=n)}function Xe(e){Q&&(Q.classList.toggle("on",e!=="none"),Q.classList.toggle("err",e==="error"),e==="loading"?Q.innerHTML='<div class="he-reader-spin"></div><div>\u52A0\u8F7D\u4E2D\u2026</div>':e==="error"?Q.innerHTML=`<div>\u7B2C ${M+1} \u9875\u52A0\u8F7D\u5931\u8D25</div><div class="he-reader-tip">\u70B9\u51FB\u91CD\u8BD5 \xB7 \u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u539F\u4F5C\u662F\u5426\u88AB\u5220\u9664</div>`:Q.innerHTML="")}function vi(){if(!T||!z||S.fit!=="original")return;let e=z.naturalWidth||0;e>0&&T.style.setProperty("--he-nat-w",`${e}px`)}function yi(){if(!T)return;let e=w?.clientHeight||ke?.clientHeight||window.innerHeight;e>0&&T.style.setProperty("--he-page-h",`${Math.round(e)}px`)}function ui(){return Math.round(window.visualViewport?.width||window.innerWidth||0)}function mt(e,t){let n=pt[t];if(S.fit!=="width"||!n||n.w<=0||n.h<=0){e.dataset.ar&&(delete e.dataset.ar,e.style.removeProperty("aspect-ratio"));return}e.dataset.ar="1",e.style.aspectRatio=`${n.w} / ${n.h*W}`}function xi(){if(!T||!z||M<0||M>=G.length)return;let e=G[M];z.dataset.want=String(M),z.alt=`${bt} ${M+1}`,T.style.setProperty("--he-nat-w","100%"),z.getAttribute("src")===e&&z.complete&&z.naturalWidth>0?(Xe("none"),vi()):(Xe("loading"),z.src=e),ke&&(ke.scrollTop=0,ke.scrollLeft=0),vt(),Ks(M)}function Ws(){if(!z)return;let e=G[M]??"";Ie.delete(e),Jr(e),z.removeAttribute("src"),z.dataset.want="",Xe("loading"),z.dataset.want=String(M),z.src=e}function Ks(e){if(!T)return;let t=B(S.preload,1,50);for(let n=1;n<=t;n++)for(let r of[e+n,e-n]){if(r<0||r>=G.length)continue;let a=G[r];if(!a||We.has(a))continue;let o=new Image;o.decoding="async",o.src=a,We.set(a,o)}for(;We.size>Ds;){let n=We.keys().next();if(n.done)break;We.delete(n.value)}}function vt(){if(!T)return;let e=T.querySelector(".he-reader-count");e&&(e.textContent=`${M+1} / ${G.length}`);let t=T.querySelector(".he-reader-title");t&&(t.textContent=bt);let n=T.querySelector(".he-reader-badge");if(n){let o=S.fit==="page"?"\u6574\u9875":S.fit==="width"?"\u5BBD\u5EA6":S.fit==="height"?"\u9AD8\u5EA6":"\u539F\u59CB";n.textContent=`${S.mode==="paged"?"\u5206\u9875":"\u6EDA\u52A8"} \xB7 ${o} \xB7 ${Math.round(W*100)}%`}let r=T.querySelector(".he-reader-nav.prev"),a=T.querySelector(".he-reader-nav.next");r&&(r.disabled=M<=0),a&&(a.disabled=M>=G.length-1)}function wn(e){Ke&&(Ke.textContent=e,Ke.classList.add("on"),window.clearTimeout(_n),_n=window.setTimeout(()=>Ke?.classList.remove("on"),1200))}function Yr(e,t=!1){if(G.length===0)return!1;let n=B(e,0,G.length-1);return n===M?(t||wn(e<=0?"\u5DF2\u7ECF\u662F\u7B2C\u4E00\u9875":"\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u9875"),!1):(M=n,S.mode==="scroll"?(bi(),vt(),Kr(M)):xi(),!0)}function we(e){Yr(M+e)}function kn(e){let t=B(Math.round(e*10)/10,si,ci);if(t===W){e>ci?wn("\u6700\u5927 4 \u500D"):e<si&&wn("\u6700\u5C0F 0.5 \u500D");return}if(W=t,T?.style.setProperty("--he-zoom",String(W)),S.mode==="scroll"&&S.fit==="width"&&w)for(let n of w.querySelectorAll(".he-reader-page"))mt(n,Number(n.dataset.index));if(S.mode==="scroll"&&S.fit==="original"&&w)for(let n of w.querySelectorAll(".he-reader-simg[data-natw]")){let r=Number(n.dataset.natw||"0");r>0&&(n.style.width=`${Math.round(r*W)}px`)}vt()}async function _i(){let e=T;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{wn("\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5168\u5C4F")}}function wi(){if(T){if(T.dataset.mode=S.mode,T.dataset.fit=S.fit,T.style.setProperty("--he-zoom",String(W)),S.mode==="scroll"?js():xi(),yi(),S.mode==="scroll"&&w)for(let e of w.querySelectorAll(".he-reader-page"))mt(e,Number(e.dataset.index));vt()}}async function En(){try{let e=await Fe();S={mode:e.reader.mode==="scroll"?"scroll":"paged",fit:e.reader.fit,preload:B(Number(e.reader.preload)||10,1,50),shortcuts:!!e.reader.shortcuts}}catch{}T&&wi()}function Xr(){if(Ye&&(window.removeEventListener("keydown",Ye,!0),Ye=null),Re){try{chrome.storage.onChanged.removeListener(Re)}catch{}Re=null}Oe?.disconnect(),Oe=null,window.clearTimeout(_n),_n=0,Je&&(window.cancelAnimationFrame(Je),Je=0),Ne&&(window.removeEventListener("resize",Ne),Ne=null),ft&&(window.visualViewport?.removeEventListener("resize",ft),ft=null),window.clearTimeout(gt),gt=0,We.clear(),de.length=0,gi(),T?.remove(),T=null,ke=null,w=null,z=null,Q=null,Ke=null,G=[],pt=[],M=0,bt="",vn=0,De=!1,Wr=0,document.documentElement.classList.remove("he-reading"),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}function Ys(e,t=0){let n=e.files.filter(o=>o.url),r=n.map(o=>o.url);if(r.length===0)return;if(G=r,pt=n.map(o=>o.width&&o.height&&o.width>0&&o.height>0?{w:o.width,h:o.height}:void 0),bt=e.title,M=B(t,0,r.length-1),gi(),Is().classList.add("on"),document.documentElement.classList.add("he-reading"),vn=ui(),wi(),En(),Ye||(Ye=o=>{if(!T)return;let s=o.target;if(!(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable))){if(o.key==="Escape"){o.preventDefault(),Xr();return}if(S.shortcuts)switch(o.key){case"ArrowRight":case"PageDown":case" ":o.preventDefault(),S.mode==="scroll"?w?.scrollBy({top:window.innerHeight*.9}):we(1);break;case"ArrowLeft":case"PageUp":o.preventDefault(),S.mode==="scroll"?w?.scrollBy({top:-window.innerHeight*.9}):we(-1);break;case"Home":o.preventDefault(),Yr(0);break;case"End":o.preventDefault(),Yr(G.length-1);break;case"+":case"=":o.preventDefault(),kn(W+yn);break;case"-":case"_":o.preventDefault(),kn(W-yn);break;case"f":case"F":o.preventDefault(),_i();break;default:break}}},window.addEventListener("keydown",Ye,!0)),!Re){Re=(o,s)=>{s!=="local"||!o.settings||!T||En()};try{chrome.storage.onChanged.addListener(Re)}catch{Re=null}}Ne||(Ne=()=>{T&&(window.clearTimeout(gt),gt=window.setTimeout(()=>{if(gt=0,!T)return;let o=ui(),s=Math.abs(o-vn)>1;if(vn=o,!s)return;let c=w?.querySelector(`.he-reader-page[data-index="${M}"]`),u=c&&c.offsetHeight>0?B((w.scrollTop-c.offsetTop)/c.offsetHeight,0,1):0;yi(),S.mode==="scroll"&&bi(u)},150))},window.addEventListener("resize",Ne),window.visualViewport&&(ft=Ne,window.visualViewport.addEventListener("resize",ft)))}var ki=ni,Tn=!1,ht=null;function Ei(e){ht=e}var Ur=!1;async function Ti(e){if(!Ur){Ur=!0;try{let t=window.__heGallery;if((!t||t.files.length===0)&&(ht?t=await ht():t=await new Promise(r=>{let a=Date.now(),o=window.setInterval(()=>{let s=window.__heGallery;s&&s.files.length>0?(window.clearInterval(o),r(s)):ht?(window.clearInterval(o),r(null),ht().then(r)):Date.now()-a>1500&&(window.clearInterval(o),r(null))},50)})),t&&t.files.length>0){Ys(t,ri(e));return}let n=e.getAttribute("href");n&&(location.href=n)}finally{Ur=!1}}}function hi(e){try{document.documentElement.dataset.heReaderLast=e}catch{}try{sessionStorage.setItem("heReaderLast",e)}catch{}}function Si(e){if(!Vr||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let n=e.target?.closest?.(ki);if(n){if(Br(n)){hi("pager:"+(n.closest(".simplePagerNav")?"nav":"other"));return}hi("hit:"+(n.getAttribute("href")??"")),e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),Ti(n)}}var Vr=!1;function Js(){let e=window.__heGallery;return!!e&&e.files.length>0}function Li(){Vr=F.enhance.readerOverlay;let e=window.__heReaderGuard;if(e){e.mainReady=!0;let t=e.pending;e.pending=void 0,t?.el&&Ti(t.el)}Tn||(document.addEventListener("click",Si,!0),Tn=!0,En())}function yt(e){Vr=e,Tn||(document.addEventListener("click",Si,!0),Tn=!0,En()),!e&&T&&Xr();let t=e&&Js();for(let n of document.querySelectorAll(ki))Br(n)||(t?n.dataset.heReaderHooked="1":delete n.dataset.heReaderHooked,e&&!t?n.dataset.heReaderPending="1":delete n.dataset.heReaderPending)}var Xs=/(^|\.)(hitomi\.la|gold-usergeneratedcontent\.net)$/i,Vs=/\/lv\/esnk\/|adManager\.js|ad-provider\.js|exdynsrv\.com/i,Zr=/__clb|adsbyexoclick|eas6a|popunder|ad-slot|advert/i,Zs=new Set(["hitomi-enhancer-worker","hitomi-enhancer-sidebar"]);function Ci(e){try{let t=new URL(e,location.href);return t.protocol!=="http:"&&t.protocol!=="https:"?!1:!Xs.test(t.hostname)}catch{return!1}}function Ln(e){return e.id&&Zs.has(e.id)?!0:!!e.closest("#hitomi-enhancer-sidebar, #hitomi-enhancer-worker")}function Qs(e){let t=e.tagName;if(t==="SCRIPT"){let r=e.src||e.getAttribute("src")||"";return r?Vs.test(r)?!0:Ci(r):!1}if(t==="IFRAME"){let r=e;if(Ln(r))return!1;if(r.id&&/__clb|ad/i.test(r.id)||r.title&&/offer|ad|sponsor|promo/i.test(r.title))return!0;let a=r.src||r.getAttribute("src")||r.getAttribute("data-src")||"";if(a&&Ci(a))return!0;let o=r.getBoundingClientRect();return!a&&(o.width<=1||o.height<=1)||!a&&o.width===0&&o.height===0}if(t==="INS")return!0;let n=typeof e.className=="string"?e.className:"";if(Zr.test(n)||Zr.test(e.id))return!0;for(let r of["data-clocid","data-clipid","data-admpid","data-zoneid"])if(e.hasAttribute(r))return!0;return!1}function ec(e){let t=e;for(let n=0;t&&n<3;n+=1){if(t===document.body||t===document.documentElement||t.children.length>0||(t.textContent??"").trim().length>0||Ln(t))return;let r=t.parentElement;t.remove(),t=r}}function Mi(e=document){let t=[];e.querySelectorAll("script[src], iframe, ins, [data-clocid], [data-clipid], [data-admpid]").forEach(r=>{Ln(r)||Qs(r)&&t.push(r)}),e.querySelectorAll("div, section, aside").forEach(r=>{if(Ln(r))return;let a=typeof r.className=="string"?r.className:"";a&&Zr.test(a)&&r.querySelector("iframe, script, ins")&&t.push(r)});let n=0;for(let r of t){if(!r.isConnected)continue;let a=r.parentElement;r.remove(),n+=1,a&&ec(a)}return{removed:n}}function Qr(e,t){let n=document.documentElement;n.dataset.heAds=e?"on":"off",t>0&&(n.dataset.heAdsRemoved=String(t))}var _t="hitomi-enhancer-sidebar",Qe="hitomi-enh-btn",eo="hitomi-enhancer-page-css",Hi=1460,Cn=360,Tt=960,v=structuredClone(F),N=null,k=null,ao={total:0,visible:0,types:{},languages:{}},$i=!1,X=null,Te=null,V=!1,Di={top:0,left:0},tc=null,wt=[],io=[],Ri=[],he=()=>window.innerWidth>=Hi,nc=()=>/\/(reader|vreader)\//.test(location.pathname)||!!document.querySelector("#comicImages");window.addEventListener("message",e=>{if(e.source!==window)return;let t=e.data;t?.channel!==ye||t?.type!=="hitomi-enhancer:gallery"||(N=t,window.__heGallery=N,Ri.splice(0).forEach(n=>n(N)),Sa(document,N),yt(v.enhance.readerOverlay),v.enabled&&ai(N,Math.min(12,v.reader.preload+3)))});function An(e=1500){return N&&N.fileCount>0?Promise.resolve(N):(window.postMessage({channel:ye,type:"hitomi-enhancer:query"},"*"),new Promise(t=>{let n=window.setTimeout(()=>t(N),e);Ri.push(r=>{window.clearTimeout(n),t(r)})}))}function to(){if(document.getElementById(eo))return;let e=document.createElement("style");e.id=eo,e.textContent=`
#${_t}{position:fixed;z-index:1000;display:none;background:#fff}
#${_t}.he-embedded{display:block;top:0;right:0;width:${Cn}px;height:100vh}
#${_t}.he-drawer{display:block;top:48px;left:8px;right:8px;height:auto;max-height:calc(100vh - 60px);border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.22)}
body.he-sidebar-on{box-sizing:border-box;padding-right:${Cn}px}
@media (max-width:${Hi-1}px){body.he-sidebar-on{padding-right:0}}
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
`,document.head.appendChild(e)}function rc(e){let t=getComputedStyle(document.body).fontFamily||"Arial, Helvetica, sans-serif",n=document.createElement("style");n.textContent=`:host{--he-font:${t}}`,e.appendChild(n)}function oc(){for(let e of document.querySelectorAll(`#${_t}`))if(e!==X)return e;return null}function lo(){if(X?.isConnected&&Te)return;if(oc()){document.documentElement.dataset.heDup="sidebar",console.warn("[hitomi-enhancer] \u68C0\u6D4B\u5230\u540C\u4E00\u9875\u9762\u8FD8\u6709\u53E6\u4E00\u4EFD\u672C\u6269\u5C55\u5728\u8FD0\u884C\uFF08\u591A\u534A\u662F\u65E7\u7248\u672C\u6CA1\u5378\u6389\uFF09");return}X=document.createElement("aside"),X.id=_t,document.body.appendChild(X);let t=X.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(sa),t.adoptedStyleSheets=[n],rc(t),Te=document.createElement("div"),Te.style.height="100%",t.appendChild(Te)}function fe(){if(!X)return;let e=he(),t=e?v.ui.sidebarOpen:V;X.className=t?e?"he-embedded":"he-drawer":"",document.body.classList.toggle("he-sidebar-on",t&&e),document.body.classList.toggle("he-sticky",!nc())}function ac(){let e=[];for(let t of document.querySelectorAll(".navbar nav > ul > li")){let n=t.querySelector(":scope > a");if(!n)continue;let r=(n.textContent??"").trim();r&&e.push({label:r,href:n.getAttribute("href")??""})}return e}function kt(){let e=document.documentElement,t=window.innerWidth<Tt,n=e.classList.contains("he-compact-nav")!==t;return e.classList.toggle("he-compact-nav",t),e.classList.toggle("he-nav-merged",t&&v.ui.navMerge),io=t&&v.ui.navMerge?ac():[],e.classList.toggle("he-fluid",window.innerWidth>=Tt),n}function ee(){if(!Te)return;let e=he();if(!(e?v.ui.sidebarOpen:V)){Jn(null,Te);return}Jn(i(la,{settings:v,stats:ao,gallery:N,pageTags:wt,siteNav:io,labelTag:n=>dn(n,"tag",v.translate),tagPath:n=>un(n,v.translate),kindOf:n=>Fa(n,v.translate),progress:k,mode:e?"embedded":"drawer",position:Di,onPatch:n=>{v=n(v),Ae(v),fe(),Lt(),ee()},onReplace:n=>{v=n,Ae(v),fe(),Lt(),ee()},onDownload:()=>void ji(),onCancel:()=>void chrome.runtime.sendMessage({type:"hitomi-enhancer:cancel-download"}).catch(()=>{}),onClose:()=>{e?(v={...v,ui:{...v.ui,sidebarOpen:!1}},Ae(v)):V=!1,fe(),ee()}}),Te)}function Mn(e){if(lo(),he())v={...v,ui:{...v.ui,sidebarOpen:!v.ui.sidebarOpen}},Ae(v);else{let t=e.getBoundingClientRect();Di={top:Math.round(t.bottom+6),left:Math.round(Math.min(Math.max(8,t.right-Cn),window.innerWidth-Cn-8))},V=!V}fe(),ee(),!N&&no()&&An().then(()=>ee())}function Ni(){let e=document.querySelector("#lang > a")?.textContent??"";return/中文|简体|繁體|语言|言語/i.test(e)?!0:/^zh/i.test(navigator.language)}function no(){return/-\d+\.html$/.test(location.pathname)}function Ze(){let e=window.innerWidth<Tt,t=document.querySelector(".navbar nav > ul"),n=document.querySelector(".navbar .drop-button");if(e&&!n||!e&&!t||document.documentElement.dataset.heDup==="sidebar")return;let r=document.getElementById(Qe);if(r){if(e?r.previousElementSibling===n:r.parentElement===t){r.dataset.heMine!=="1"&&(document.documentElement.dataset.heDup="button");return}r.remove()}let a=document.createElement("li");a.id=Qe,a.dataset.heMine="1";let o=document.createElement("a");if(o.textContent=Ni()?"\u589E\u5F3A":"enhance",o.setAttribute("role","button"),o.tabIndex=0,o.style.cursor="pointer",o.addEventListener("click",s=>{s.preventDefault(),Mn(o)}),a.appendChild(o),e){ic(n);return}so(),t.appendChild(a),a.style.cssText="display:inline-block;",o.style.cssText="padding:0 12px;line-height:40px;color:#fff;text-decoration:none;display:block;"}var ue=null,Et=null;function so(){ue&&Et&&(ue.removeEventListener("click",Et,!0),ue.style.cursor="",delete ue.dataset.hePanel),ue=null,Et=null}function ic(e){ue!==e&&(so(),ue=e,Et=t=>{t.preventDefault(),t.stopPropagation(),Mn(e)},e.dataset.hePanel="1",e.style.cursor="pointer",e.addEventListener("click",Et,!0))}function Ii(){if(document.getElementById("hitomi-enhancer-worker"))return;let e=document.createElement("iframe");e.id="hitomi-enhancer-worker",e.src=chrome.runtime.getURL("worker.html"),e.style.cssText="display:none;width:0;height:0;border:0;",(document.body??document.documentElement).appendChild(e)}function lc(){return Ni()?"\u4E0B\u8F7D":"Download"}function Oi(e,t){e.textContent!==t&&(e.textContent=t)}function ro(e){let t=document.querySelector("#dl-button");t&&Oi(t.querySelector("h1")??t,e)}var Ai=0,St=!1,Ve="";function co(){return k?`${k.active?1:0}|${k.cancelled?1:0}|${k.total}|${k.done}|${k.failed}|${k.phase??""}`:""}function sc(e){window.clearTimeout(Ai),St=!0,ro(e),Ai=window.setTimeout(()=>{St=!1,Ve=co(),uo(),fo()},3e3)}function uo(){if(!document.querySelector("#dl-button")?.dataset.heHooked)return;let t=co();if(k?.active){Ve=t,ro("\u53D6\u6D88\u4E0B\u8F7D");return}if(!St){if(k&&k.total>0&&t!==Ve){Ve=t,sc(k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713");return}Ve=t,ro(lc())}}function cc(e){let n=e.classList.contains("ui-progressbar")?e:e.querySelector(":scope > .ui-progressbar");n||(e.querySelectorAll(":scope > .he-track, :scope > .he-fill, :scope > .he-text").forEach(o=>o.remove()),n=document.createElement("div"),n.className="ui-progressbar ui-widget ui-widget-content ui-corner-all",e.prepend(n));let r=n.querySelector(":scope > .ui-progressbar-value");r||(r=document.createElement("div"),r.className="ui-progressbar-value ui-corner-left ui-widget-header",n.appendChild(r));let a=e.querySelector(":scope > .he-dlt");return a||(a=document.createElement("span"),a.className="he-dlt",e.appendChild(a)),{wrap:n,fill:r,text:a}}function qi(e,t,n){e.classList.contains("ui-progressbar-indeterminate")!==n&&e.classList.toggle("ui-progressbar-indeterminate",n);let r=t.querySelector(":scope > .ui-progressbar-overlay");if(n){if(!r){let a=document.createElement("div");a.className="ui-progressbar-overlay",t.appendChild(a)}}else r&&r.remove()}function dc(e){return!e.active||e.cancelled?!1:e.phase==="zipping"?!0:e.done===0}function ho(){k?.active&&chrome.runtime.sendMessage({type:`${ye}:cancel-download`}).catch(()=>{})}function zi(){return!!k?.active||St}function Gi(e){let t=document.querySelector("#dl-button");t&&t.classList.contains("he-dl-hidden")!==e&&t.classList.toggle("he-dl-hidden",e)}function Pi(e,t){let n=e.querySelector(":scope > .he-dl-cancel");t?n||(n=document.createElement("button"),n.type="button",n.className="he-dl-cancel",n.textContent="\u53D6\u6D88\u4E0B\u8F7D",n.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation(),ho()}),e.appendChild(n)):n&&n.remove(),e.classList.contains("he-dl-active")!==t&&e.classList.toggle("he-dl-active",t)}function uc(e){return e.pointerType?e.pointerType==="touch":!window.matchMedia("(hover: hover)").matches}function hc(){let e=document.querySelector("#progressbar");!e||e.dataset.heHooked==="1"||(e.dataset.heHooked="1",e.addEventListener("click",t=>{k?.active&&(t.target?.closest?.(".he-dl-cancel")||uc(t)&&(t.preventDefault(),ho()))},!0))}function fo(){let e=document.querySelector("#progressbar");if(!e)return;hc();let t=!!k?.active;if(Gi(zi()),!(!!k&&(t||St))){e.style.display!=="none"&&(e.style.display="none"),Pi(e,!1);return}e.style.display!=="block"&&(e.style.display="block");let r=cc(e);if(!r||!k)return;let a=k.total?Math.round(k.done/k.total*100):0,o=dc(k),s=o||!k.active&&!k.cancelled?"100%":`${a}%`,c=`${k.done}/${k.total}`,u=k.active?k.phase==="zipping"?`${c} \u6253\u5305\u4E2D\u2026`:c:k.cancelled?"\u5DF2\u53D6\u6D88":k.failed>0?`\u5931\u8D25 ${k.failed} \u9875`:"\u4E0B\u8F7D\u5B8C\u6210 \u2713";r.fill.style.width!==s&&(r.fill.style.width=s),qi(r.wrap,r.fill,o),Pi(e,t),Oi(r.text,u),k.lastError?e.title!==k.lastError&&(e.title=k.lastError):e.title&&e.removeAttribute("title")}function fc(e){if(!(!v.enabled||!document.querySelector("#dl-button")?.dataset.heHooked)){if(e.preventDefault(),e.stopImmediatePropagation(),k?.active){ho();return}ji()}}function oo(){let e=document.querySelector("#dl-button");if(!(!e||!v.enabled)){if(e.dataset.heHooked!=="1"){e.dataset.heHooked="1";let t=e.getAttribute("href");t&&(e.dataset.heHref=t),e.removeAttribute("href"),e.style.cursor="pointer",e.style.userSelect="none",e.addEventListener("click",fc,!0)}uo(),Gi(zi())}}function Fi(){if(!v.adblock.enabled){Qr(!1,0);return}try{let t=Mi(document);Qr(!0,t.removed)}catch(t){console.error("[hitomi-enhancer] \u5E7F\u544A\u6E05\u7406\u5931\u8D25",t)}}function gc(){document.querySelector("#dl-button")?.classList.remove("he-dl-hidden");let t=document.querySelector("#progressbar");if(!t)return;t.classList.remove("he-dl-active"),t.querySelectorAll(":scope > .he-dl-cancel").forEach(r=>r.remove());let n=t.querySelector(".ui-progressbar");n&&qi(n,n.querySelector(".ui-progressbar-value")??n,!1),t.style.display!=="none"&&(t.style.display="none"),t.title&&t.removeAttribute("title")}function Bi(){let e=document.documentElement;try{ma(),document.getElementById(eo)?.remove()}catch{}document.getElementById(Qe)?.remove(),X?.remove(),X=null,Te=null,document.getElementById("hitomi-enhancer-worker")?.remove();try{yt(!1)}catch{}try{Fr(!1)}catch{}try{ka()}catch{}try{ba(document)}catch{}try{Ua(document)}catch{}try{gc()}catch{}let t=document.querySelector("#dl-button");t&&(t.dataset.heHref&&(t.setAttribute("href",t.dataset.heHref),delete t.dataset.heHref),delete t.dataset.heHooked,t.style.cursor="",t.style.userSelect=""),document.querySelectorAll(".gallery-content > div").forEach(n=>{n.style.display&&(n.style.display="")}),so(),e.classList.remove("he-reading","he-compact-nav","he-fluid","he-nav-merged"),document.body.classList.remove("he-sidebar-on","he-sticky"),wt=[],io=[],V=!1,["heOff","heDup","heLayoutWarn","hePicking","heTr","heTrLog","heMt","heReaderHooked","heReaderPending","heSeamlessAdded","heSeamlessImg","heError"].forEach(n=>delete e.dataset[n]),e.dataset.heOff="1"}var xt=!0;function Lt(){try{if(!v.enabled){xt&&(xt=!1,Bi());return}xt||(xt=!0,delete document.documentElement.dataset.heOff,tn(),to(),pr(),Ii(),lo(),kt(),Ze(),oo(),fe()),tn(),to(),kt()&&Ze(),Fi();let e=fr(document,v);ao=e.stats,$i=e.allHidden,en(document,v.highlight),La(document,v.enhance),wt=pa(document).map(t=>({...t,label:dn(t.slug,t.kind,v.translate)})),Fr(v.enhance.seamless,v.enhance.seamlessPages),yt(v.enhance.readerOverlay),$r(document,v.translate).then(()=>{wt=wt.map(t=>({...t,label:dn(t.slug,t.kind,v.translate)})),(he()?v.ui.sidebarOpen:V)&&ee()}),va(),(he()?v.ui.sidebarOpen:V)&&ee(),mc()}catch(e){let t=e instanceof Error?`${e.message} | ${(e.stack??"").split(`
`).slice(0,2).join(" ")}`:String(e);document.documentElement.dataset.heError=t,console.error("[hitomi-enhancer] runAll failed",e)}}function pc(){return!![...document.querySelectorAll(".page-container:not(.page-top) li")].find(r=>!r.querySelector("a"))?.nextElementSibling?.querySelector("a")}function mc(){if(!v.filter.enabled||!v.filter.autoNext||!$i||!pc())return;let e=Number(new URL(location.href).searchParams.get("page")??"1"),t="hitomi-enhancer:auto-next";if(Number(sessionStorage.getItem(t)??"0")===e)return;sessionStorage.setItem(t,String(e+1));let n=new URL(location.href);n.searchParams.set("page",String(e+1)),location.href=n.toString()}async function ji(){if(N||(N=await An(2e3)),!N)return;let t=(v.download.format==="avif"&&N.filesAvif.some(n=>n.url)?N.filesAvif:N.files).filter(n=>n.url);t.length!==0&&await chrome.runtime.sendMessage({type:"hitomi-enhancer:start-download",title:N.title,files:t,concurrency:v.download.concurrency,archive:v.download.archive}).catch(()=>{})}chrome.runtime.onMessage.addListener((e,t,n)=>{if(e?.type==="hitomi-enhancer:query-gallery")return(async()=>(no()&&!N&&(N=await An(2e3)),n({gallery:N,stats:ao,isDetail:no()})))(),!0;if(e?.type==="hitomi-enhancer:menu-open-tag"){let r=String(e.linkUrl??""),a=bc(r);return a&&window.open(a,"_blank","noopener"),n({ok:!!a,url:a}),!1}return!1});function bc(e){let t=o=>{let s=/\/(tag|artist|series|character|group|circle)\/(.+?)-all\.html/i.exec(o);if(!s)return null;try{return decodeURIComponent(s[2])}catch{return s[2]}},n=e?t(e):null;if(n)return un(n,v.translate);let r=document.querySelector('.gallery-info ul.comma-list a[href*="-all.html"]')??document.querySelector('.gallery-info a[href*="/series/"]')??document.querySelector('.gallery-info ul.tags a[href*="-all.html"]')??document.querySelector('.gallery-content .relatedtags a[href*="-all.html"]'),a=r?t(r.getAttribute("href")??""):null;return a?un(a,v.translate):null}chrome.storage.onChanged.addListener((e,t)=>{if(t==="local"&&(e.downloadProgress&&(k=e.downloadProgress.newValue??null,uo(),fo()),e.settings&&(v=st(e.settings.newValue),Lt(),fe()),e["ui:openPanelAt"])){let n=document.getElementById(Qe);if(n)Mn(n);else if(v.enabled){Ze();let r=document.getElementById(Qe);r&&Mn(r)}}});async function vc(){v=await Fe(),k=(await chrome.storage.local.get("downloadProgress")).downloadProgress??null,Ve=co(),chrome.runtime.sendMessage({type:"hitomi-enhancer:window-id"}).then(u=>{tc=u?.windowId??null}).catch(()=>{});let t=v.enabled;yt(t&&v.enhance.readerOverlay),t?(tn(),to(),pr(),Ii(),lo(),kt(),Ze(),oo(),fo(),fe(),ee()):(xt=!1,Bi()),Lt();let n=0,r=-1;new MutationObserver(()=>{n||v.enabled&&(n=window.setTimeout(()=>{if(n=0,!v.enabled)return;Ze(),oo(),Fi();let u=document.querySelector(".gallery-content");if(!u)return;let d=u.children.length;d!==r&&(r=d,Sr(),Lt())},250))}).observe(document.body,{childList:!0,subtree:!0});let o=0,s=he(),c=window.innerWidth<Tt;window.addEventListener("resize",()=>{window.clearTimeout(o),o=window.setTimeout(()=>{if(!v.enabled)return;let u=he(),d=window.innerWidth<Tt;u!==s&&(s=u,V=!1),(d!==c||u!==c)&&(c=d,kt(),Ze()),kt(),fe(),ee()},200)}),document.addEventListener("click",u=>{if(he()||!V)return;let d=u.composedPath();if(X&&d.includes(X))return;let g=document.getElementById(Qe);g&&d.includes(g)||ue&&d.includes(ue)||(V=!1,fe(),ee())},!0)}Ei(()=>An(1500));Li();Ta(()=>{try{en(document,v.highlight),$r(document,v.translate).then(()=>{(he()?v.ui.sidebarOpen:V)&&ee()})}catch(e){console.warn("[hitomi-enhancer] \u89D2\u8272\u884C\u8865\u8272\u5931\u8D25",e)}});vc();})();
