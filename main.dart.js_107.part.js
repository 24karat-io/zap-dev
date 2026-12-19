((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={RE:function RE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=!1
_.w=!0
_.x=0},dHI:function dHI(d,e){this.a=d
this.b=e},dHJ:function dHJ(){},hxt:function hxt(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[50],B)
B.RE.prototype={
an(){var x=0,w=A.o(y.H),v,u=this
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:v=u.Zf(!0)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$an,w)},
bq(){var x=0,w=A.o(y.H),v,u=this,t
var $async$bq=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
if(!(!t.b&&(t.a.a.a.a&30)===0)||u.r||!u.w){x=1
break}++u.x
u.d0A()
case 1:return A.m(v,w)}})
return A.n($async$bq,w)},
aJo(d){return this.e8J(d)},
e8J(d){var x=0,w=A.o(y.H),v=this
var $async$aJo=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(v.a.aY("  mutation MapV2RemoveEvent($eventId: String!) {\n    mapV2RemoveEvent(eventId: $eventId) {\n      id\n    }\n  }\n",A.t(["eventId",d],y.N,y.z)),$async$aJo)
case 2:return A.m(null,w)}})
return A.n($async$aJo,w)},
Zf(d){return this.cCQ(d)},
d0A(){return this.Zf(!1)},
cCQ(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Zf=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=s.b
if(!(!l.b&&(l.a.a.a.a&30)===0)||s.r){x=1
break}s.r=!0
if(d){s.x=0
s.w=!0
C.c.a4(s.f)}u=4
x=7
return A.e(l.bf(new B.dHI(s,d),y.P),$async$Zf)
case 7:r=f
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2MyEvents")!=null){o=J.aw(y.j.a(r.h(0,"mapV2MyEvents")),new B.dHJ(),y.t)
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
return A.n($async$Zf,w)},
l(){this.b.l()
this.e.O()}}
var z=a.updateTypes(["~()","RE(b1,cJ)"])
B.dHI.prototype={
$0(){var x,w,v=this.a,u=y.N,t=A.Q(u,y.K),s="tokenId",r=v.c
if(r!=null)J.c1(t,s,r)
x="communityId"
w=v.d
if(w!=null)J.c1(t,x,w)
J.c1(t,"perPage",10)
J.c1(t,"page",v.x)
t=A.t(["params",t],u,y.z)
s=this.b?C.bt:null
return A.bS(v.a,"  query MapV2MyEvents($params: FindUserEventArgs!) {\n    mapV2MyEvents(params: $params) {\n      id\n      name\n      description\n      distance\n      token_id\n      community_id\n      bookmarked\n      updated_at\n      created_at\n      images\n      date_of_event {\n        end_time\n        start_time\n      }\n      location {\n        name\n        full_address\n        gmap_place_id\n        lat\n        lng\n      }\n      stats {\n        map {\n          user {\n            average_rating_score\n            comments_count\n          }\n        }\n      }\n    }\n  }\n",s,v.b,t)},
$S:7}
B.dHJ.prototype={
$1(d){return A.b7f(d)},
$S:381}
B.hxt.prototype={
$2(d,e){var x=d.P($.bf(),y.U),w=$.at,v=A.bh(null,null,y.f),u=J.cc(0,y.A),t=new B.RE(x,new A.dF(new A.dG(new A.ax(new A.ah(w,y.D),y.h))),e.a,e.b,v,u)
t.Zf(!0)
d.ci(t.gaR())
return t},
$S:z+1};(function installTearOffs(){var x=a._instance_0u
x(B.RE.prototype,"gaR","l",0)})();(function inheritance(){var x=a.inherit
x(B.RE,A.Z)
x(B.dHI,A.fd)
x(B.dHJ,A.f8)
x(B.hxt,A.hd)})()
var y=(function rtii(){var x=A.a8
return{U:x("lS"),j:x("F<@>"),f:x("F<hR?>"),t:x("hR"),P:x("S<q,@>"),K:x("Z"),N:x("q"),h:x("ax<~>"),D:x("ah<~>"),z:x("@"),A:x("hR?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"k4S","hDs",()=>C.ba.dN(new B.hxt(),A.a8("RE"),A.a8("cJ")))})()};
(a=>{a["p4XqNoMVtCOKrF2tJNQXt9M1wQU="]=a.current})($__dart_deferred_initializers__);