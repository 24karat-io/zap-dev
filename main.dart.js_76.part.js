((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
i38(d){return d},
c7n(d){var x,w,v,u,t,s,r,q=null,p="created_by",o=A.N(d.h(0,"id")),n=A.N(d.h(0,"content")),m=A.N(d.h(0,"created_at"))
m=m!=null?A.dL(m).cX():q
x=A.N(d.h(0,"updated_at"))
x=x!=null?A.dL(x).cX():q
w=A.bk(d.h(0,"rating_score"))
if(w==null)w=q
v=A.c_(d.h(0,"liked"))
u=A.bk(d.h(0,"user_like_count"))
u=u==null?q:B.j.Z(u)
if(u==null)u=0
t=y.d.a(d.h(0,"images"))
if(t==null)t=q
else{t=J.ax(t,new C.emX(),y.w)
t=A.K(t,t.$ti.i("a8.E"))}s=d.h(0,p)==null?q:A.i7(y.y.a(d.h(0,p)))
r=d.h(0,"event")==null?q:A.b4V(y.y.a(d.h(0,"event")))
return new C.UC(o,n,m,x,w,v,u,t,s,r,d.h(0,"store")==null?q:A.U5(y.y.a(d.h(0,"store"))))},
UC:function UC(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
czV:function czV(d,e,f){this.a=d
this.b=e
this.$ti=f},
emX:function emX(){},
cDx:function cDx(){}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[103],C)
D=c[165]
C.UC.prototype={
gfH(){var x=this.w
if(x==null)return null
if(x instanceof A.bm)return x
return new A.bm(x,x,y.A)},
gce(){return new C.czV(this,D.aMC,y.s)},
E(){var x,w,v,u,t,s=this,r=null,q=s.c
q=q==null?r:q.c8()
x=s.d
x=x==null?r:x.c8()
w=s.gfH()
v=s.x
v=v==null?r:A.jd(v)
u=s.y
u=u==null?r:A.iYN(u)
t=s.z
t=t==null?r:A.i2B(t)
return A.u(["id",s.a,"content",s.b,"created_at",q,"updated_at",x,"rating_score",s.e,"liked",s.f,"user_like_count",s.r,"images",w,"created_by",v,"event",u,"store",t],y.w,y.b)},
k(d,e){var x,w,v,u=this
if(e==null)return!1
if(u!==e){x=!1
if(J.a6(e)===A.w(u))if(e instanceof C.UC){w=e.a==u.a
if(w||w){w=e.b==u.b
if(w||w){w=e.c
v=u.c
if(w==v||J.t(w,v)){w=e.d
v=u.d
if(w==v||J.t(w,v)){w=e.e==u.e
if(w||w){w=e.f==u.f
if(w||w){w=e.r===u.r
if(w||w)if(B.K.aW(e.gfH(),u.w)){w=e.x
v=u.x
if(w==v||J.t(w,v)){w=e.y
v=u.y
if(w==v||J.t(w,v)){x=e.z
w=u.z
x=x==w||J.t(x,w)}}}}}}}}}}}else x=!0
return x},
gn(d){var x=this
return A.Z(A.w(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,B.K.aX(x.w),x.x,x.y,x.z,B.a,B.a,B.a,B.a,B.a,B.a,B.a,B.a)},
j(d){var x=this
return"MapUserFeedback(id: "+A.d(x.a)+", content: "+A.d(x.b)+", createdAt: "+A.d(x.c)+", updatedAt: "+A.d(x.d)+", ratingScore: "+A.d(x.e)+", isLiked: "+A.d(x.f)+", userLikeCount: "+x.r+", images: "+A.d(x.gfH())+", createdBy: "+A.d(x.x)+", event: "+A.d(x.y)+", store: "+A.d(x.z)+")"},
$iiN:1,
dLB(d){return this.gce().$1$store(d)},
dKv(d){return this.gce().$1$event(d)},
aCs(d,e){return this.gce().$2$isLiked$userLikeCount(d,e)},
gb_(){return this.a}}
C.czV.prototype={
$4$event$isLiked$store$userLikeCount(d,e,f,g){var x=this.a,w=B.U===e?x.f:A.c_(e),v=g==null?x.r:A.cd(g),u=B.U===d?x.y:y.g.a(d),t=B.U===f?x.z:y.c.a(f)
return this.b.$1(new C.UC(x.a,x.b,x.c,x.d,x.e,w,v,x.w,x.x,u,t))},
$0(){return this.$4$event$isLiked$store$userLikeCount(B.U,B.U,B.U,null)},
$1$store(d){return this.$4$event$isLiked$store$userLikeCount(B.U,B.U,d,null)},
$1$event(d){return this.$4$event$isLiked$store$userLikeCount(d,B.U,B.U,null)},
$2$isLiked$userLikeCount(d,e){return this.$4$event$isLiked$store$userLikeCount(B.U,d,B.U,e)},
$1$isLiked(d){return this.$4$event$isLiked$store$userLikeCount(B.U,d,B.U,null)}}
C.cDx.prototype={}
var z=a.updateTypes(["S<q,@>()","0^(0^)<a_?>"])
C.emX.prototype={
$1(d){return A.aY(d)},
$S:1};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"jfW",1,null,["$1$1","$1"],["i38",function(d){return C.i38(d,y.b)}],1,1)
w(C.UC.prototype,"ga0","E",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.a_,[C.cDx,C.czV])
v(C.UC,C.cDx)
v(C.emX,A.f2)
x(C.cDx,A.aQ)})()
A.fc(b.typeUniverse,JSON.parse('{"UC":{"iN":[]}}'))
var y={A:A.a9("bm<q>"),y:A.a9("S<q,@>"),w:A.a9("q"),s:A.a9("czV<UC>"),b:A.a9("@"),d:A.a9("F<@>?"),g:A.a9("hM?"),c:A.a9("fk?")};(function constants(){D.aMC=new A.dA(C.jfW(),A.a9("dA<UC>"))})()};
(a=>{a["HDoSUfkJMI0nnzhSFz7dzSHAhmY="]=a.current})($__dart_deferred_initializers__);