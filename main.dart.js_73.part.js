((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={C3:function C3(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=!1
_.z=!0
_.Q=0},dwu:function dwu(d){this.a=d},dwv:function dwv(d,e){this.a=d
this.b=e},dww:function dww(){},hwN:function hwN(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[92],B)
D=c[102]
B.C3.prototype={
aa8(){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$aa8=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=s.w
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}u=4
x=7
return A.e(l.bf(new B.dwu(s),y.P),$async$aa8)
case 7:r=e
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2Event")!=null){q=A.b7f(r.h(0,"mapV2Event"))
A.an(s.b,q,l)
n=s.a
if((n.a.a&30)===0)n.bN(q)}u=2
x=6
break
case 4:u=3
k=t.pop()
p=A.L(k)
o=A.aM(k)
if(!(!l.b&&(l.a.a.a.a&30)===0)){x=1
break}A.cW(p,o,"[GraphQL] "+("mapV2Event(id: "+s.x+")"))
A.fn(s.b,p,o,l)
l=s.a
if((l.a.a&30)===0)l.hF(p)
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$aa8,w)},
an(){var x=0,w=A.o(y.H),v,u=this,t
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.w
if(!(!t.b&&(t.a.a.a.a&30)===0)){x=1
break}x=3
return A.e(A.cC(A.a([u.aa8(),u.R0(!0)],y.M),!1,y.H),$async$an)
case 3:case 1:return A.m(v,w)}})
return A.n($async$an,w)},
Ah(){var x=0,w=A.o(y.H),v=this
var $async$Ah=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(v.f.aY("  mutation MapV2CreateEventBookmark($eventId: String!) {\n    mapV2CreateEventBookmark(eventId: $eventId)\n  }\n",A.t(["eventId",v.x],y.N,y.z)),$async$Ah)
case 2:return A.m(null,w)}})
return A.n($async$Ah,w)},
Bl(){var x=0,w=A.o(y.H),v=this
var $async$Bl=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(v.f.aY("  mutation MapV2RemoveEventBookmark($eventId: String!) {\n    mapV2RemoveEventBookmark(eventId: $eventId)\n  }\n",A.t(["eventId",v.x],y.N,y.z)),$async$Bl)
case 2:return A.m(null,w)}})
return A.n($async$Bl,w)},
aJz(d){return this.e9l(d)},
e9l(d){var x=0,w=A.o(y.H),v=this,u
var $async$aJz=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=y.N
x=2
return A.e(v.f.aY("  mutation MapV2ReportEvent($eventId: String!, $params: ReportMapInput!) {\n    mapV2ReportEvent(eventId: $eventId, params: $params)\n  }\n",A.t(["eventId",v.x,"params",A.t(["content",d],u,u)],u,y.z)),$async$aJz)
case 2:return A.m(null,w)}})
return A.n($async$aJz,w)},
afl(d,e){return this.dPW(d,e)},
dPW(d,e){var x=0,w=A.o(y.T),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$afl=A.k(function(f,a0){if(f===1)return A.l(a0,w)
for(;;)switch(x){case 0:j=new A.bq(Date.now(),0,!1)
i=A.e2("yyyyMMdd",null)
h=y.N
g=J.cc(0,h)
t=e.length,s="mapv2/events/"+u.x+"/",r=u.r,q=r.c,p=0
case 3:if(!(p<e.length)){x=5
break}o=e[p]
n=i.by(j)
m=A.n_(o.b,$.lJ().a).wf(1)[1]
x=6
return A.e(r.ye(o,null,s+n+"/"+q.oa()+m),$async$afl)
case 6:l=a0
if(l!=null)g.push(l)
case 4:e.length===t||(0,A.ac)(e),++p
x=3
break
case 5:t=A.Q(h,y.K)
t.m(0,"content",d)
if(g!=null&&g.length!==0)t.m(0,"images",g)
x=7
return A.e(u.f.aY("  mutation MapV2CreateEventComment($eventId: String!, $params: CreateMapEventCommentInput!) {\n    mapV2CreateEventComment(eventId: $eventId, params: $params) {\n      id\n    }\n  }\n",A.t(["eventId",u.x,"params",t],h,y.z)),$async$afl)
case 7:k=a0
if(k!=null&&k.h(0,"mapV2CreateEventComment")!=null){v=J.a_(k.h(0,"mapV2CreateEventComment"),"id")
x=1
break}v=null
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$afl,w)},
ajK(d,e,f){return this.ecq(d,e,f)},
ecq(d,e,f){var x=0,w=A.o(y.B),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$ajK=A.k(function(a0,a1){if(a0===1)return A.l(a1,w)
for(;;)switch(x){case 0:j=new A.bq(Date.now(),0,!1)
i=A.e2("yyyyMMdd",null)
h=y.N
g=J.cc(0,h)
t=f.length,s="mapv2/events/"+u.x+"/",r=u.r,q=r.c,p=0
case 3:if(!(p<f.length)){x=5
break}o=f[p]
x=o instanceof A.jU?6:8
break
case 6:n=i.by(j)
m=A.n_(o.b,$.lJ().a).wf(1)[1]
x=9
return A.e(r.ye(o,null,s+n+"/"+q.oa()+m),$async$ajK)
case 9:l=a1
if(l!=null)g.push(l)
x=7
break
case 8:if(typeof o=="string")g.push(o)
case 7:case 4:f.length===t||(0,A.ac)(f),++p
x=3
break
case 5:t=A.Q(h,y.K)
t.m(0,"content",d)
if(g!=null&&g.length!==0)t.m(0,"images",g)
x=10
return A.e(u.f.aY("  mutation MapV2UpdateEventComment(\n    $eventId: String!\n    $commentId: String!\n    $params: UpdateMapEventCommentInput!\n  ) {\n    mapV2UpdateEventComment(\n      eventId: $eventId\n      commentId: $commentId\n      params: $params\n    ) {\n      id\n      content\n      created_at\n      updated_at\n      rating_score\n      liked\n      user_like_count\n      images\n      created_by {\n        uid\n        wallet_address\n        mobile\n        nickname\n        email\n        profile_picture {\n          avatar_image\n          avatar_nft_item {\n            token {\n              id\n              symbol\n              img\n              name\n            }\n            title\n            thumbnail\n            type_id\n            url\n            serial_id\n            id\n            item_id\n            owner\n          }\n          cover_image\n        }\n      }\n    }\n  }\n",A.t(["eventId",u.x,"commentId",e,"params",t],h,y.z)),$async$ajK)
case 10:k=a1
if(k!=null&&k.h(0,"mapV2UpdateEventComment")!=null){v=D.caW(k.h(0,"mapV2UpdateEventComment"))
x=1
break}v=null
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ajK,w)},
Jy(){var x=0,w=A.o(y.H),v,u=this
var $async$Jy=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:v=u.R0(!0)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$Jy,w)},
Ox(d){var x,w,v,u,t=this,s=t.e,r=s.length
if(r===0)return
w=d.a
v=0
for(;;){if(!(v<r)){x=-1
break}u=s[v]
if(u!=null&&u.a==w){s[v]=d
x=v
break}++v}r=t.w
A.an(t.c,A.b9(s,!0,y.B),r)
if(x<10)A.an(t.d,C.c.bD(s,0,Math.min(s.length,10)),r)},
B4(){var x=0,w=A.o(y.H),v,u=this,t,s
var $async$B4=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=u.w
if(!(!s.b&&(s.a.a.a.a&30)===0)){x=1
break}x=u.z&&!u.y?3:4
break
case 3:++u.Q
t=u.e
t.push(null)
A.an(u.c,A.b9(t,!0,y.B),s)
x=5
return A.e(u.cXO(),$async$B4)
case 5:case 4:case 1:return A.m(v,w)}})
return A.n($async$B4,w)},
Du(d){return this.e_u(d)},
e_u(d){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$Du=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(v.f.aY("  mutation MapV2LikeComment($commentId: String!) {\n    mapV2LikeComment(commentId: $commentId)\n  }\n",A.t(["commentId",d],y.N,y.z)),$async$Du)
case 2:t=v.e
s=t.length
r=0
for(;;){if(!(r<s)){u=-1
break}q=t[r]
if((q==null?null:q.a)===d){t[r]=q.aDm(!0,q.r+1)
u=r
break}++r}s=v.w
A.an(v.c,A.b9(t,!0,y.B),s)
if(u<10)A.an(v.d,C.c.bD(t,0,Math.min(10,t.length)),s)
return A.m(null,w)}})
return A.n($async$Du,w)},
E1(d){return this.ebQ(d)},
ebQ(d){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$E1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.e(v.f.aY("  mutation MapV2UnlikeComment($commentId: String!) {\n    mapV2UnlikeComment(commentId: $commentId)\n  }\n",A.t(["commentId",d],y.N,y.z)),$async$E1)
case 2:t=v.e
s=t.length
r=0
for(;;){if(!(r<s)){u=-1
break}q=t[r]
if((q==null?null:q.a)===d){t[r]=q.aDm(!1,Math.max(q.r-1,0))
u=r
break}++r}s=v.w
A.an(v.c,A.b9(t,!0,y.B),s)
if(u<10)A.an(v.d,C.c.bD(t,0,Math.min(10,t.length)),s)
return A.m(null,w)}})
return A.n($async$E1,w)},
ag6(d,e,f,g,h,i,j,k,l,m,n){return this.dU2(d,e,f,g,h,i,j,k,l,m,n)},
dU2(d,e,f,a0,a1,a2,a3,a4,a5,a6,a7){var x=0,w=A.o(y.T),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$ag6=A.k(function(a8,a9){if(a8===1)return A.l(a9,w)
for(;;)switch(x){case 0:j=new A.bq(Date.now(),0,!1)
i=A.e2("yyyyMMdd",null)
h=y.N
g=J.cc(0,h)
t=a3.length,s="mapv2/events/"+a4+"/",r=u.r,q=r.c,p=0
case 3:if(!(p<a3.length)){x=5
break}o=a3[p]
x=o instanceof A.jU?6:8
break
case 6:n=i.by(j)
m=A.n_(o.b,$.lJ().a).wf(1)[1]
x=9
return A.e(r.ye(o,null,s+n+"/"+q.oa()+m),$async$ag6)
case 9:l=a9
if(l!=null)g.push(l)
x=7
break
case 8:if(typeof o=="string")g.push(o)
case 7:case 4:a3.length===t||(0,A.ac)(a3),++p
x=3
break
case 5:t=A.Q(h,y.K)
t.m(0,"token_id",a7)
t.m(0,"location",A.t(["gmap_place_id",a4,"lat",a0,"lng",a1,"full_address",d,"name",a5],h,y.X))
t.m(0,"name",a2)
t.m(0,"description",e)
if(g!=null&&g.length!==0)t.m(0,"images",g)
t.m(0,"date_of_event",A.t(["start_time",a6.bW(),"end_time",f.bW()],h,h))
x=10
return A.e(u.f.aY("  mutation MapV2UpdateEvent($eventId: String!, $params: CreateMapEventInput!) {\n    mapV2UpdateEvent(eventId: $eventId, params: $params) {\n      id\n    }\n  }\n",A.t(["eventId",u.x,"params",t],h,y.z)),$async$ag6)
case 10:k=a9
if(k!=null){h=k.h(0,"mapV2UpdateEvent")
h=(h==null?null:J.a_(h,"id"))!=null}else h=!1
if(h){h=k.h(0,"mapV2UpdateEvent")
v=h==null?null:J.a_(h,"id")
x=1
break}v=null
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ag6,w)},
R0(d){return this.cVf(d)},
cXO(){return this.R0(!1)},
cVf(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$R0=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=s.w
if(!(!k.b&&(k.a.a.a.a&30)===0)||s.y){x=1
break}s.y=!0
if(d){s.Q=0
s.z=!0
C.c.a4(s.e)}u=4
x=7
return A.e(k.bf(new B.dwv(s,d),y.P),$async$R0)
case 7:r=f
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"mapV2EventComments")!=null){n=J.aw(y.j.a(r.h(0,"mapV2EventComments")),new B.dww(),y.i)
m=A.J(n,n.$ti.i("a6.E"))
q=m
n=s.e
if(n.length!==0&&C.c.ga9(n)==null)n.pop()
if(J.aK(q)!==0)C.c.C(n,q)
if(J.aK(q)<10)s.z=!1
A.an(s.c,A.b9(n,!0,y.B),k)
if(s.Q===0)A.an(s.d,q,k)
if(s.Q===0&&s.z&&!k.b&&(k.a.a.a.a&30)===0){s.y=!1
s.B4()
x=1
break}}u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.L(j)
o=A.aM(j)
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}A.am().$1(J.a4(p))
A.fn(s.c,p,o,k)
x=6
break
case 3:x=2
break
case 6:s.y=!1
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$R0,w)},
l(){var x=this
x.w.l()
x.b.O()
x.c.O()
x.d.O()}}
var z=a.updateTypes(["~()","iV(@)","C3(b1,q)"])
B.dwu.prototype={
$0(){var x=this.a
return A.bS(x.f,"  query MapV2Event($mapV2EventId: String!) {\n    mapV2Event(id: $mapV2EventId) {\n      id\n      name\n      description\n      distance\n      token_id\n      community_id\n      bookmarked\n      updated_at\n      created_at\n      images\n      date_of_event {\n        end_time\n        start_time\n      }\n      location {\n        name\n        full_address\n        gmap_place_id\n        lat\n        lng\n      }\n      stats {\n        map {\n          user {\n            average_rating_score\n            comments_count\n          }\n        }\n      }\n      created_by {\n        uid\n        wallet_address\n        mobile\n        nickname\n        email\n        profile_picture {\n          avatar_image\n          avatar_nft_item {\n            title\n            thumbnail\n            type_id\n            url\n            serial_id\n            id\n            item_id\n            owner\n          }\n        }\n      }\n    }\n  }\n",C.bt,x.w,A.t(["mapV2EventId",x.x],y.N,y.z))},
$S:7}
B.dwv.prototype={
$0(){var x,w=this.a,v=y.N
v=A.t(["params",A.t(["eventId",w.x,"perPage",10,"page",w.Q],v,y.K)],v,y.z)
x=this.b?C.bt:null
return A.bS(w.f,"  query MapV2EventComments($params: FindMapEventCommentArgs!) {\n    mapV2EventComments(params: $params) {\n      id\n      content\n      created_at\n      updated_at\n      rating_score\n      liked\n      user_like_count\n      images\n      created_by {\n        uid\n        wallet_address\n        mobile\n        nickname\n        email\n        profile_picture {\n          avatar_image\n          avatar_nft_item {\n            title\n            thumbnail\n            type_id\n            url\n            serial_id\n            id\n            item_id\n            owner\n          }\n        }\n      }\n    }\n  }\n",x,w.w,v)},
$S:7}
B.dww.prototype={
$1(d){return D.caW(d)},
$S:z+1}
B.hwN.prototype={
$2(d,e){var x,w,v=null,u=d.P($.bf(),y.U),t=$.at,s=d.P($.r6(),y.F),r=$.at,q=A.bh(v,v,y.t),p=y.v,o=A.bh(v,v,p)
p=A.bh(v,v,p)
x=J.cc(0,y.B)
w=new B.C3(new A.ax(new A.ah(r,y._),y.R),q,o,p,x,u,s,new A.dF(new A.dG(new A.ax(new A.ah(t,y.D),y.h))),e)
w.aa8()
w.R0(!0)
d.ci(w.gaR())
return w},
$S:z+2};(function installTearOffs(){var x=a._instance_0u
x(B.C3.prototype,"gaR","l",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.C3,A.Z)
w(A.fd,[B.dwu,B.dwv])
x(B.dww,A.f8)
x(B.hwN,A.hd)})()
var y=(function rtii(){var x=A.a8
return{F:x("GJ"),U:x("lS"),M:x("R<aF<~>>"),j:x("F<@>"),v:x("F<iV?>"),t:x("hR"),i:x("iV"),P:x("S<q,@>"),K:x("Z"),N:x("q"),R:x("ax<hR>"),h:x("ax<~>"),_:x("ah<hR>"),D:x("ah<~>"),z:x("@"),B:x("iV?"),X:x("Z?"),T:x("q?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"k4n","uP",()=>C.ba.dN(new B.hwN(),A.a8("C3"),y.N))})()};
(a=>{a["ZWVldPVoxJMdGWOmq3YZzX2nAQ0="]=a.current})($__dart_deferred_initializers__);