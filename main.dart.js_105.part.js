((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={RK:function RK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=!1
_.w=!0
_.x=0},dIy:function dIy(d,e){this.a=d
this.b=e},dIz:function dIz(){},hxF:function hxF(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[52],B)
B.RK.prototype={
an(){var x=0,w=A.o(y.H),v,u=this,t
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)){x=1
break}v=u.Y1(!0)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$an,w)},
bq(){var x=0,w=A.o(y.H),v,u=this,t
var $async$bq=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)){x=1
break}if(!u.r&&u.w){++u.x
u.cCP()}case 1:return A.m(v,w)}})
return A.n($async$bq,w)},
aJu(d){return this.e8S(d)},
e8S(d){var x=0,w=A.o(y.H),v=this
var $async$aJu=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(v.a.aY("  mutation MapV2RemoveStore($storeId: String!) {\n    mapV2RemoveStore(storeId: $storeId) {\n      id\n    }\n  }\n",A.t(["storeId",d],y.N,y.z)),$async$aJu)
case 2:return A.m(null,w)}})
return A.n($async$aJu,w)},
Y1(d){return this.cCR(d)},
cCP(){return this.Y1(!1)},
cCR(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Y1=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=s.b
if(!(!l.b&&(l.a.a.a.a&30)===0)||s.r){x=1
break}s.r=!0
if(d){s.x=0
s.w=!0
C.c.a4(s.f)}u=4
x=7
return A.e(l.bf(new B.dIy(s,d),y.P),$async$Y1)
case 7:r=f
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2MyStores")!=null){o=J.aw(y.j.a(r.h(0,"mapV2MyStores")),new B.dIz(),y.k)
n=A.J(o,o.$ti.i("a6.E"))
q=n
o=s.f
if(o.length!==0&&C.c.ga9(o)==null)o.pop()
if(J.aK(q)!==0)C.c.C(o,q)
if(J.aK(q)<10)s.w=!1
A.an(s.e,o,l)}u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.L(k)
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}A.am().$1(J.a4(p))
x=6
break
case 3:x=2
break
case 6:s.r=!1
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Y1,w)},
l(){this.b.l()
this.e.O()}}
var z=a.updateTypes(["~()","RK(b1,cJ)"])
B.dIy.prototype={
$0(){var x=this.a,w=y.N,v=A.Q(w,y.K),u=x.c
if(u!=null)J.c1(v,"tokenId",u)
u=x.d
if(u!=null)J.c1(v,"communityId",u)
J.c1(v,"perPage",10)
J.c1(v,"page",x.x)
v=A.t(["params",v],w,y.z)
w=this.b?C.bt:null
return A.bS(x.a,"  query MapV2MyStores($params: FindUserStoreArgs!) {\n    mapV2MyStores(params: $params) {\n      id\n      name\n      description\n      distance\n      token_id\n      community_id\n      images\n      created_at\n      updated_at\n      bookmarked\n      is_new\n      location {\n        name\n        full_address\n        gmap_place_id\n        lat\n        lng\n      }\n      business_hours {\n        closing_time\n        open_days\n        opening_time\n      }\n      stats {\n        map {\n          user {\n            average_rating_score\n            comments_count\n          }\n        }\n      }\n      categories {\n        code\n        title\n        children {\n          code\n          title\n        }\n      }\n    }\n  }\n",w,x.b,v)},
$S:7}
B.dIz.prototype={
$1(d){return A.UK(d)},
$S:267}
B.hxF.prototype={
$2(d,e){var x=d.P($.bf(),y.U),w=$.at,v=A.bh(null,null,y.e),u=J.cc(0,y.u),t=new B.RK(x,new A.dF(new A.dG(new A.ax(new A.ah(w,y.D),y.h))),e.a,e.b,v,u)
t.Y1(!0)
d.ci(t.gaR())
return t},
$S:z+1};(function installTearOffs(){var x=a._instance_0u
x(B.RK.prototype,"gaR","l",0)})();(function inheritance(){var x=a.inherit
x(B.RK,A.Z)
x(B.dIy,A.fd)
x(B.dIz,A.f8)
x(B.hxF,A.hd)})()
var y=(function rtii(){var x=A.a8
return{U:x("lS"),j:x("F<@>"),e:x("F<fv?>"),P:x("S<q,@>"),K:x("Z"),k:x("fv"),N:x("q"),h:x("ax<~>"),D:x("ah<~>"),z:x("@"),u:x("fv?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"k53","hDv",()=>C.ba.dN(new B.hxF(),A.a8("RK"),A.a8("cJ")))})()};
(a=>{a["EuC6XG9QmjJ+2DhUCSg3wLguAFk="]=a.current})($__dart_deferred_initializers__);