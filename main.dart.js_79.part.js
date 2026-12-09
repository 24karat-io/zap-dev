((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={KM:function KM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},dsj:function dsj(d,e){this.a=d
this.b=e},dsk:function dsk(){},hqI:function hqI(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[70],B)
B.KM.prototype={
an(){var x=0,w=A.o(y.v),v,u=this,t
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)){x=1
break}v=u.a9v(!0)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$an,w)},
os(d,e){return this.e9c(d,e)},
e9c(d,e){var x=0,w=A.o(y.v),v,u=this,t,s,r,q,p
var $async$os=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:p=u.b
if(!(!p.b&&(p.a.a.a.a&30)===0)||u.f.length===0){x=1
break}s=u.f
r=s.length-1
for(;;){if(!(r>=0)){t=!1
break}q=s[r]
if(q.a===d){s[r]=q.aeu(e)
if(!e)C.c.dW(s,r)
t=!0
break}--r}if(t)A.an(u.e,s,p)
case 1:return A.m(v,w)}})
return A.n($async$os,w)},
a9v(d){return this.cBr(!0)},
cBr(d){var x=0,w=A.o(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$a9v=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=s.b
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}u=4
x=7
return A.e(k.bl(new B.dsj(s,!0),y.y),$async$a9v)
case 7:r=f
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2MyEventBookmarks")!=null){q=y.i.a(r.h(0,"mapV2MyEventBookmarks"))
n=J.ax(q,new B.dsk(),y.p)
m=A.K(n,n.$ti.i("a8.E"))
p=m
n=s.f
C.c.a6(n)
C.c.D(n,p)
A.an(s.e,n,k)}u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.M(j)
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}A.ap().$1(J.a4(o))
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$a9v,w)},
l(){this.b.l()
this.e.O()}}
var z=a.updateTypes(["~()","KM(b2,cM)"])
B.dsj.prototype={
$0(){var x=this.a,w=y.x,v=A.P(w,w),u=x.c
if(u!=null)J.bR(v,"tokenId",u)
u=x.d
if(u!=null)J.bR(v,"communityId",u)
v=A.u(["params",v],w,y.b)
return A.bV(x.a,"  query MapV2MyEventBookmarks($params: FindMyMapBookmarkArgs) {\n    mapV2MyEventBookmarks(params: $params) {\n      id\n      name\n      description\n      distance\n      token_id\n      community_id\n      bookmarked\n      updated_at\n      created_at\n      images\n      date_of_event {\n        end_time\n        start_time\n      }\n      location {\n        name\n        full_address\n        gmap_place_id\n        lat\n        lng\n      }\n      stats {\n        map {\n          user {\n            average_rating_score\n            comments_count\n          }\n        }\n      }\n    }\n  } \n",C.bl,x.b,v)},
$S:7}
B.dsk.prototype={
$1(d){return A.b4V(d)},
$S:306}
B.hqI.prototype={
$2(d,e){var x=d.P($.be(),y.A),w=$.at,v=A.bf(null,null,y.w),u=J.c8(0,y.p),t=new B.KM(x,new A.dG(new A.dI(new A.aw(new A.ah(w,y.E),y.D))),e.a,e.b,v,u)
t.a9v(!0)
d.cj(t.gaQ())
return t},
$S:z+1};(function installTearOffs(){var x=a._instance_0u
x(B.KM.prototype,"gaQ","l",0)})();(function inheritance(){var x=a.inherit
x(B.KM,A.a_)
x(B.dsj,A.f3)
x(B.dsk,A.f2)
x(B.hqI,A.h9)})()
var y=(function rtii(){var x=A.a9
return{A:x("lw"),w:x("F<hM>"),i:x("F<@>"),p:x("hM"),y:x("S<q,@>"),x:x("q"),D:x("aw<~>"),E:x("ah<~>"),b:x("@"),v:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jSU","aEq",()=>C.b8.dM(new B.hqI(),A.a9("KM"),A.a9("cM")))})()};
(a=>{a["EbvzajmJIZ3fRHzCWUyI60W2MpI="]=a.current})($__dart_deferred_initializers__);