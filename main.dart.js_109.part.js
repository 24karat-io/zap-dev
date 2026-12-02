((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={R1:function R1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=!1
_.w=!0
_.x=0},dCM:function dCM(d,e){this.a=d
this.b=e},dCN:function dCN(){},hqW:function hqW(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
B.R1.prototype={
an(){var x=0,w=A.o(y.H),v,u=this
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:v=u.Yv(!0)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$an,w)},
bs(){var x=0,w=A.o(y.H),v,u=this,t
var $async$bs=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)||u.r||!u.w){x=1
break}++u.x
u.cZ5()
case 1:return A.m(v,w)}})
return A.n($async$bs,w)},
aIb(d){return this.e4U(d)},
e4U(d){var x=0,w=A.o(y.H),v=this
var $async$aIb=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(v.a.aU("  mutation MapV2RemoveEvent($eventId: String!) {\n    mapV2RemoveEvent(eventId: $eventId) {\n      id\n    }\n  }\n",A.u(["eventId",d],y.N,y.z)),$async$aIb)
case 2:return A.m(null,w)}})
return A.n($async$aIb,w)},
Yv(d){return this.cAp(d)},
cZ5(){return this.Yv(!1)},
cAp(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Yv=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=s.b
if(!(!l.b&&(l.a.a.a.a&30)===0)||s.r){x=1
break}s.r=!0
if(d){s.x=0
s.w=!0
C.c.a6(s.f)}u=4
x=7
return A.e(l.bl(new B.dCM(s,d),y.P),$async$Yv)
case 7:r=f
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2MyEvents")!=null){o=J.ax(y.j.a(r.h(0,"mapV2MyEvents")),new B.dCN(),y.t)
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
break}A.aq().$1(J.a4(p))
x=6
break
case 3:x=2
break
case 6:s.r=!1
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Yv,w)},
l(){this.b.l()
this.e.O()}}
var z=a.updateTypes(["~()","R1(b2,cM)"])
B.dCM.prototype={
$0(){var x,w,v=this.a,u=y.N,t=A.P(u,y.K),s="tokenId",r=v.c
if(r!=null)J.bX(t,s,r)
x="communityId"
w=v.d
if(w!=null)J.bX(t,x,w)
J.bX(t,"perPage",10)
J.bX(t,"page",v.x)
t=A.u(["params",t],u,y.z)
s=this.b?C.bm:null
return A.bU(v.a,"  query MapV2MyEvents($params: FindUserEventArgs!) {\n    mapV2MyEvents(params: $params) {\n      id\n      name\n      description\n      distance\n      token_id\n      community_id\n      bookmarked\n      updated_at\n      created_at\n      images\n      date_of_event {\n        end_time\n        start_time\n      }\n      location {\n        name\n        full_address\n        gmap_place_id\n        lat\n        lng\n      }\n      stats {\n        map {\n          user {\n            average_rating_score\n            comments_count\n          }\n        }\n      }\n    }\n  }\n",s,v.b,t)},
$S:7}
B.dCN.prototype={
$1(d){return A.b4Q(d)},
$S:349}
B.hqW.prototype={
$2(d,e){var x=d.P($.bd(),y.U),w=$.at,v=A.be(null,null,y.f),u=J.c7(0,y.A),t=new B.R1(x,new A.dF(new A.dH(new A.aw(new A.ah(w,y.D),y.h))),e.a,e.b,v,u)
t.Yv(!0)
d.cj(t.gaQ())
return t},
$S:z+1};(function installTearOffs(){var x=a._instance_0u
x(B.R1.prototype,"gaQ","l",0)})();(function inheritance(){var x=a.inherit
x(B.R1,A.Z)
x(B.dCM,A.f1)
x(B.dCN,A.f0)
x(B.hqW,A.h9)})()
var y=(function rtii(){var x=A.a9
return{U:x("lw"),j:x("F<@>"),f:x("F<hN?>"),t:x("hN"),P:x("S<q,@>"),K:x("Z"),N:x("q"),h:x("aw<~>"),D:x("ah<~>"),z:x("@"),A:x("hN?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jSv","hwH",()=>C.b7.dM(new B.hqW(),A.a9("R1"),A.a9("cM")))})()};
(a=>{a["FgDeQUXMAC+c+cpJJjrqq7R9a7A="]=a.current})($__dart_deferred_initializers__);