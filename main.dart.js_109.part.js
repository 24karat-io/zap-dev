((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={R4:function R4(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=!1
_.w=!0
_.x=0},dCR:function dCR(d,e){this.a=d
this.b=e},dCS:function dCS(){},hrm:function hrm(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
B.R4.prototype={
an(){var x=0,w=A.o(y.H),v,u=this
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:v=u.YE(!0)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$an,w)},
bs(){var x=0,w=A.o(y.H),v,u=this,t
var $async$bs=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)||u.r||!u.w){x=1
break}++u.x
u.cZD()
case 1:return A.m(v,w)}})
return A.n($async$bs,w)},
aIl(d){return this.e5F(d)},
e5F(d){var x=0,w=A.o(y.H),v=this
var $async$aIl=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(v.a.aV("  mutation MapV2RemoveEvent($eventId: String!) {\n    mapV2RemoveEvent(eventId: $eventId) {\n      id\n    }\n  }\n",A.u(["eventId",d],y.N,y.z)),$async$aIl)
case 2:return A.m(null,w)}})
return A.n($async$aIl,w)},
YE(d){return this.cAS(d)},
cZD(){return this.YE(!1)},
cAS(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$YE=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=s.b
if(!(!l.b&&(l.a.a.a.a&30)===0)||s.r){x=1
break}s.r=!0
if(d){s.x=0
s.w=!0
C.c.a6(s.f)}u=4
x=7
return A.e(l.bl(new B.dCR(s,d),y.P),$async$YE)
case 7:r=f
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2MyEvents")!=null){o=J.ax(y.j.a(r.h(0,"mapV2MyEvents")),new B.dCS(),y.t)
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
return A.n($async$YE,w)},
l(){this.b.l()
this.e.O()}}
var z=a.updateTypes(["~()","R4(b2,cM)"])
B.dCR.prototype={
$0(){var x,w,v=this.a,u=y.N,t=A.P(u,y.K),s="tokenId",r=v.c
if(r!=null)J.bR(t,s,r)
x="communityId"
w=v.d
if(w!=null)J.bR(t,x,w)
J.bR(t,"perPage",10)
J.bR(t,"page",v.x)
t=A.u(["params",t],u,y.z)
s=this.b?C.bl:null
return A.bV(v.a,"  query MapV2MyEvents($params: FindUserEventArgs!) {\n    mapV2MyEvents(params: $params) {\n      id\n      name\n      description\n      distance\n      token_id\n      community_id\n      bookmarked\n      updated_at\n      created_at\n      images\n      date_of_event {\n        end_time\n        start_time\n      }\n      location {\n        name\n        full_address\n        gmap_place_id\n        lat\n        lng\n      }\n      stats {\n        map {\n          user {\n            average_rating_score\n            comments_count\n          }\n        }\n      }\n    }\n  }\n",s,v.b,t)},
$S:7}
B.dCS.prototype={
$1(d){return A.b4V(d)},
$S:306}
B.hrm.prototype={
$2(d,e){var x=d.P($.be(),y.U),w=$.at,v=A.bf(null,null,y.f),u=J.c8(0,y.A),t=new B.R4(x,new A.dG(new A.dI(new A.aw(new A.ah(w,y.D),y.h))),e.a,e.b,v,u)
t.YE(!0)
d.cj(t.gaQ())
return t},
$S:z+1};(function installTearOffs(){var x=a._instance_0u
x(B.R4.prototype,"gaQ","l",0)})();(function inheritance(){var x=a.inherit
x(B.R4,A.a_)
x(B.dCR,A.f3)
x(B.dCS,A.f2)
x(B.hrm,A.h9)})()
var y=(function rtii(){var x=A.a9
return{U:x("lw"),j:x("F<@>"),f:x("F<hM?>"),t:x("hM"),P:x("S<q,@>"),K:x("a_"),N:x("q"),h:x("aw<~>"),D:x("ah<~>"),z:x("@"),A:x("hM?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jTm","hx7",()=>C.b8.dM(new B.hrm(),A.a9("R4"),A.a9("cM")))})()};
(a=>{a["88ByGH3ysFi+63zdGr/usiCnsKc="]=a.current})($__dart_deferred_initializers__);