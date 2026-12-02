((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
i2D(d){return d},
c7g(d){var x,w,v,u,t,s,r,q=null,p="created_by",o=A.N(d.h(0,"id")),n=A.N(d.h(0,"content")),m=A.N(d.h(0,"created_at"))
m=m!=null?A.dL(m).cX():q
x=A.N(d.h(0,"updated_at"))
x=x!=null?A.dL(x).cX():q
w=A.bl(d.h(0,"rating_score"))
if(w==null)w=q
v=A.c1(d.h(0,"liked"))
u=A.bl(d.h(0,"user_like_count"))
u=u==null?q:B.j.Z(u)
if(u==null)u=0
t=y.d.a(d.h(0,"images"))
if(t==null)t=q
else{t=J.ax(t,new C.emP(),y.w)
t=A.K(t,t.$ti.i("a8.E"))}s=d.h(0,p)==null?q:A.i7(y.y.a(d.h(0,p)))
r=d.h(0,"event")==null?q:A.b4Q(y.y.a(d.h(0,"event")))
return new C.UB(o,n,m,x,w,v,u,t,s,r,d.h(0,"store")==null?q:A.U5(y.y.a(d.h(0,"store"))))},
UB:function UB(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
czM:function czM(d,e,f){this.a=d
this.b=e
this.$ti=f},
emP:function emP(){},
cDo:function cDo(){}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[103],C)
D=c[165]
C.UB.prototype={
gfG(){var x=this.w
if(x==null)return null
if(x instanceof A.bm)return x
return new A.bm(x,x,y.A)},
gce(){return new C.czM(this,D.aMq,y.s)},
E(){var x,w,v,u,t,s=this,r=null,q=s.c
q=q==null?r:q.c7()
x=s.d
x=x==null?r:x.c7()
w=s.gfG()
v=s.x
v=v==null?r:A.jb(v)
u=s.y
u=u==null?r:A.iY6(u)
t=s.z
t=t==null?r:A.i25(t)
return A.u(["id",s.a,"content",s.b,"created_at",q,"updated_at",x,"rating_score",s.e,"liked",s.f,"user_like_count",s.r,"images",w,"created_by",v,"event",u,"store",t],y.w,y.b)},
k(d,e){var x,w,v,u=this
if(e==null)return!1
if(u!==e){x=!1
if(J.a6(e)===A.x(u))if(e instanceof C.UB){w=e.a==u.a
if(w||w){w=e.b==u.b
if(w||w){w=e.c
v=u.c
if(w==v||J.t(w,v)){w=e.d
v=u.d
if(w==v||J.t(w,v)){w=e.e==u.e
if(w||w){w=e.f==u.f
if(w||w){w=e.r===u.r
if(w||w)if(B.J.aW(e.gfG(),u.w)){w=e.x
v=u.x
if(w==v||J.t(w,v)){w=e.y
v=u.y
if(w==v||J.t(w,v)){x=e.z
w=u.z
x=x==w||J.t(x,w)}}}}}}}}}}}else x=!0
return x},
gn(d){var x=this
return A.a_(A.x(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,B.J.aX(x.w),x.x,x.y,x.z,B.a,B.a,B.a,B.a,B.a,B.a,B.a,B.a)},
j(d){var x=this
return"MapUserFeedback(id: "+A.d(x.a)+", content: "+A.d(x.b)+", createdAt: "+A.d(x.c)+", updatedAt: "+A.d(x.d)+", ratingScore: "+A.d(x.e)+", isLiked: "+A.d(x.f)+", userLikeCount: "+x.r+", images: "+A.d(x.gfG())+", createdBy: "+A.d(x.x)+", event: "+A.d(x.y)+", store: "+A.d(x.z)+")"},
$iiN:1,
dKR(d){return this.gce().$1$store(d)},
dJL(d){return this.gce().$1$event(d)},
aCj(d,e){return this.gce().$2$isLiked$userLikeCount(d,e)},
gb_(){return this.a}}
C.czM.prototype={
$4$event$isLiked$store$userLikeCount(d,e,f,g){var x=this.a,w=B.U===e?x.f:A.c1(e),v=g==null?x.r:A.cd(g),u=B.U===d?x.y:y.g.a(d),t=B.U===f?x.z:y.c.a(f)
return this.b.$1(new C.UB(x.a,x.b,x.c,x.d,x.e,w,v,x.w,x.x,u,t))},
$0(){return this.$4$event$isLiked$store$userLikeCount(B.U,B.U,B.U,null)},
$1$store(d){return this.$4$event$isLiked$store$userLikeCount(B.U,B.U,d,null)},
$1$event(d){return this.$4$event$isLiked$store$userLikeCount(d,B.U,B.U,null)},
$2$isLiked$userLikeCount(d,e){return this.$4$event$isLiked$store$userLikeCount(B.U,d,B.U,e)},
$1$isLiked(d){return this.$4$event$isLiked$store$userLikeCount(B.U,d,B.U,null)}}
C.cDo.prototype={}
var z=a.updateTypes(["S<q,@>()","0^(0^)<Z?>"])
C.emP.prototype={
$1(d){return A.aY(d)},
$S:1};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"jfc",1,null,["$1$1","$1"],["i2D",function(d){return C.i2D(d,y.b)}],1,1)
w(C.UB.prototype,"ga0","E",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.Z,[C.cDo,C.czM])
v(C.UB,C.cDo)
v(C.emP,A.f0)
x(C.cDo,A.aQ)})()
A.fb(b.typeUniverse,JSON.parse('{"UB":{"iN":[]}}'))
var y={A:A.a9("bm<q>"),y:A.a9("S<q,@>"),w:A.a9("q"),s:A.a9("czM<UB>"),b:A.a9("@"),d:A.a9("F<@>?"),g:A.a9("hN?"),c:A.a9("fi?")};(function constants(){D.aMq=new A.dA(C.jfc(),A.a9("dA<UB>"))})()};
(a=>{a["QGFnE6NkdBANcebLj+tESngDeNw="]=a.current})($__dart_deferred_initializers__);