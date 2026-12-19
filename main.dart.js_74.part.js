((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
iaq(d){return d},
caW(d){var x,w,v,u,t,s,r,q=null,p="created_by",o=A.N(d.h(0,"id")),n=A.N(d.h(0,"content")),m=A.N(d.h(0,"created_at"))
m=m!=null?A.dI(m).cS():q
x=A.N(d.h(0,"updated_at"))
x=x!=null?A.dI(x).cS():q
w=A.be(d.h(0,"rating_score"))
if(w==null)w=q
v=A.bV(d.h(0,"liked"))
u=A.be(d.h(0,"user_like_count"))
u=u==null?q:B.i.Z(u)
if(u==null)u=0
t=y.d.a(d.h(0,"images"))
if(t==null)t=q
else{t=J.aw(t,new C.esI(),y.w)
t=A.J(t,t.$ti.i("a6.E"))}s=d.h(0,p)==null?q:A.im(y.y.a(d.h(0,p)))
r=d.h(0,"event")==null?q:A.b7f(y.y.a(d.h(0,"event")))
return new C.Vh(o,n,m,x,w,v,u,t,s,r,d.h(0,"store")==null?q:A.UK(y.y.a(d.h(0,"store"))))},
Vh:function Vh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cDY:function cDY(d,e,f){this.a=d
this.b=e
this.$ti=f},
esI:function esI(){},
cHI:function cHI(){}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[102],C)
D=c[164]
C.Vh.prototype={
gfM(){var x=this.w
if(x==null)return null
if(x instanceof A.bg)return x
return new A.bg(x,x,y.A)},
gcb(){return new C.cDY(this,D.aOQ,y.s)},
B(){var x,w,v,u,t,s=this,r=null,q=s.c
q=q==null?r:q.bW()
x=s.d
x=x==null?r:x.bW()
w=s.gfM()
v=s.x
v=v==null?r:A.je(v)
u=s.y
u=u==null?r:A.j7T(u)
t=s.z
t=t==null?r:A.i9P(t)
return A.t(["id",s.a,"content",s.b,"created_at",q,"updated_at",x,"rating_score",s.e,"liked",s.f,"user_like_count",s.r,"images",w,"created_by",v,"event",u,"store",t],y.w,y.b)},
k(d,e){var x,w,v,u=this
if(e==null)return!1
if(u!==e){x=!1
if(J.a5(e)===A.w(u))if(e instanceof C.Vh){w=e.a==u.a
if(w||w){w=e.b==u.b
if(w||w){w=e.c
v=u.c
if(w==v||J.u(w,v)){w=e.d
v=u.d
if(w==v||J.u(w,v)){w=e.e==u.e
if(w||w){w=e.f==u.f
if(w||w){w=e.r===u.r
if(w||w)if(B.G.aS(e.gfM(),u.w)){w=e.x
v=u.x
if(w==v||J.u(w,v)){w=e.y
v=u.y
if(w==v||J.u(w,v)){x=e.z
w=u.z
x=x==w||J.u(x,w)}}}}}}}}}}}else x=!0
return x},
gn(d){var x=this
return A.Y(A.w(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,B.G.aT(x.w),x.x,x.y,x.z,B.a,B.a,B.a,B.a,B.a,B.a,B.a,B.a)},
j(d){var x=this
return"MapUserFeedback(id: "+A.c(x.a)+", content: "+A.c(x.b)+", createdAt: "+A.c(x.c)+", updatedAt: "+A.c(x.d)+", ratingScore: "+A.c(x.e)+", isLiked: "+A.c(x.f)+", userLikeCount: "+x.r+", images: "+A.c(x.gfM())+", createdBy: "+A.c(x.x)+", event: "+A.c(x.y)+", store: "+A.c(x.z)+")"},
$iiV:1,
dOd(d){return this.gcb().$1$store(d)},
dN6(d){return this.gcb().$1$event(d)},
aDm(d,e){return this.gcb().$2$isLiked$userLikeCount(d,e)},
gaQ(){return this.a}}
C.cDY.prototype={
$4$event$isLiked$store$userLikeCount(d,e,f,g){var x=this.a,w=B.T===e?x.f:A.bV(e),v=g==null?x.r:A.cb(g),u=B.T===d?x.y:y.g.a(d),t=B.T===f?x.z:y.c.a(f)
return this.b.$1(new C.Vh(x.a,x.b,x.c,x.d,x.e,w,v,x.w,x.x,u,t))},
$0(){return this.$4$event$isLiked$store$userLikeCount(B.T,B.T,B.T,null)},
$1$store(d){return this.$4$event$isLiked$store$userLikeCount(B.T,B.T,d,null)},
$1$event(d){return this.$4$event$isLiked$store$userLikeCount(d,B.T,B.T,null)},
$2$isLiked$userLikeCount(d,e){return this.$4$event$isLiked$store$userLikeCount(B.T,d,B.T,e)},
$1$isLiked(d){return this.$4$event$isLiked$store$userLikeCount(B.T,d,B.T,null)}}
C.cHI.prototype={}
var z=a.updateTypes(["S<q,@>()","0^(0^)<Z?>"])
C.esI.prototype={
$1(d){return A.aO(d)},
$S:1};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"jqA",1,null,["$1$1","$1"],["iaq",function(d){return C.iaq(d,y.b)}],1,1)
w(C.Vh.prototype,"ga_","B",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.Z,[C.cHI,C.cDY])
v(C.Vh,C.cHI)
v(C.esI,A.f8)
x(C.cHI,A.aN)})()
A.fi(b.typeUniverse,JSON.parse('{"Vh":{"iV":[]}}'))
var y={A:A.a8("bg<q>"),y:A.a8("S<q,@>"),w:A.a8("q"),s:A.a8("cDY<Vh>"),b:A.a8("@"),d:A.a8("F<@>?"),g:A.a8("hR?"),c:A.a8("fv?")};(function constants(){D.aOQ=new A.dz(C.jqA(),A.a8("dz<Vh>"))})()};
(a=>{a["GwbsD+LU6XHlp0IPODSUXP1nag0="]=a.current})($__dart_deferred_initializers__);