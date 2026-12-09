((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ra:function Ra(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=!1
_.w=!0
_.x=0},dDH:function dDH(d,e){this.a=d
this.b=e},dDI:function dDI(){},hry:function hry(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[52],B)
B.Ra.prototype={
an(){var x=0,w=A.o(y.H),v,u=this,t
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)){x=1
break}v=u.Xr(!0)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$an,w)},
bs(){var x=0,w=A.o(y.H),v,u=this,t
var $async$bs=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)){x=1
break}if(!u.r&&u.w){++u.x
u.cAR()}case 1:return A.m(v,w)}})
return A.n($async$bs,w)},
aIr(d){return this.e5O(d)},
e5O(d){var x=0,w=A.o(y.H),v=this
var $async$aIr=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(v.a.aV("  mutation MapV2RemoveStore($storeId: String!) {\n    mapV2RemoveStore(storeId: $storeId) {\n      id\n    }\n  }\n",A.u(["storeId",d],y.N,y.z)),$async$aIr)
case 2:return A.m(null,w)}})
return A.n($async$aIr,w)},
Xr(d){return this.cAT(d)},
cAR(){return this.Xr(!1)},
cAT(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Xr=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=s.b
if(!(!l.b&&(l.a.a.a.a&30)===0)||s.r){x=1
break}s.r=!0
if(d){s.x=0
s.w=!0
C.c.a6(s.f)}u=4
x=7
return A.e(l.bl(new B.dDH(s,d),y.P),$async$Xr)
case 7:r=f
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2MyStores")!=null){o=J.ax(y.j.a(r.h(0,"mapV2MyStores")),new B.dDI(),y.k)
n=A.K(o,o.$ti.i("a8.E"))
q=n
o=s.f
if(o.length!==0&&C.c.gaa(o)==null)o.pop()
if(J.aK(q)!==0)C.c.D(o,q)
if(J.aK(q)<10)s.w=!1
A.an(s.e,o,l)}u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.M(k)
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}A.ap().$1(J.a4(p))
x=6
break
case 3:x=2
break
case 6:s.r=!1
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Xr,w)},
l(){this.b.l()
this.e.O()}}
var z=a.updateTypes(["~()","Ra(b2,cM)"])
B.dDH.prototype={
$0(){var x=this.a,w=y.N,v=A.P(w,y.K),u=x.c
if(u!=null)J.bR(v,"tokenId",u)
u=x.d
if(u!=null)J.bR(v,"communityId",u)
J.bR(v,"perPage",10)
J.bR(v,"page",x.x)
v=A.u(["params",v],w,y.z)
w=this.b?C.bl:null
return A.bV(x.a,"  query MapV2MyStores($params: FindUserStoreArgs!) {\n    mapV2MyStores(params: $params) {\n      id\n      name\n      description\n      distance\n      token_id\n      community_id\n      images\n      created_at\n      updated_at\n      bookmarked\n      is_new\n      location {\n        name\n        full_address\n        gmap_place_id\n        lat\n        lng\n      }\n      business_hours {\n        closing_time\n        open_days\n        opening_time\n      }\n      stats {\n        map {\n          user {\n            average_rating_score\n            comments_count\n          }\n        }\n      }\n      categories {\n        code\n        title\n        children {\n          code\n          title\n        }\n      }\n    }\n  }\n",w,x.b,v)},
$S:7}
B.dDI.prototype={
$1(d){return A.U5(d)},
$S:192}
B.hry.prototype={
$2(d,e){var x=d.P($.be(),y.U),w=$.at,v=A.bf(null,null,y.e),u=J.c8(0,y.u),t=new B.Ra(x,new A.dG(new A.dI(new A.aw(new A.ah(w,y.D),y.h))),e.a,e.b,v,u)
t.Xr(!0)
d.cj(t.gaQ())
return t},
$S:z+1};(function installTearOffs(){var x=a._instance_0u
x(B.Ra.prototype,"gaQ","l",0)})();(function inheritance(){var x=a.inherit
x(B.Ra,A.a_)
x(B.dDH,A.f3)
x(B.dDI,A.f2)
x(B.hry,A.h9)})()
var y=(function rtii(){var x=A.a9
return{U:x("lw"),j:x("F<@>"),e:x("F<fk?>"),P:x("S<q,@>"),K:x("a_"),k:x("fk"),N:x("q"),h:x("aw<~>"),D:x("ah<~>"),z:x("@"),u:x("fk?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jTy","hxa",()=>C.b8.dM(new B.hry(),A.a9("Ra"),A.a9("cM")))})()};
(a=>{a["xifl81TmncpAwVpQi45WsM6DTU0="]=a.current})($__dart_deferred_initializers__);