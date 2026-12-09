((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={LF:function LF(d,e){this.a=d
this.b=e},e2n:function e2n(){},
i0o(d){return A.u(["cover_img",d.a,"description",d.b,"public",d.c,"title",d.d,"id",d.e],y.N,y.z)},
ayk:function ayk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cAt:function cAt(){},
i2y(d){var x,w,v,u,t,s,r=A.N(d.h(0,"id")),q=y.L,p=q.a(d.h(0,"collaborators"))
if(p==null)p=null
else{p=J.ax(p,new B.eoS(),y.g)
p=A.K(p,p.$ti.i("a8.E"))}x=A.N(d.h(0,"cover_img"))
w=A.N(d.h(0,"title"))
v=A.N(d.h(0,"description"))
u=q.a(d.h(0,"items"))
if(u==null)u=null
else{u=J.ax(u,new B.eoT(),y.t)
u=A.K(u,u.$ti.i("a8.E"))}q=q.a(d.h(0,"likes"))
if(q==null)q=null
else{q=J.ax(q,new B.eoU(),y.g)
q=A.K(q,q.$ti.i("a8.E"))}t=A.N(d.h(0,"owner"))
s=A.c_(d.h(0,"public"))
return new B.aCn(r,p,x,w,v,u,q,t,s===!0)},
iZG(d){var x,w,v=d.gCr()
if(v==null)v=null
else{v=J.ax(v,new B.eoV(),y.P)
v=A.K(v,v.$ti.i("a8.E"))}x=d.gjI()
if(x==null)x=null
else{x=J.ax(x,new B.eoW(),y.P)
x=A.K(x,x.$ti.i("a8.E"))}w=d.gaFt()
if(w==null)w=null
else{w=J.ax(w,new B.eoX(),y.P)
w=A.K(w,w.$ti.i("a8.E"))}return A.u(["id",d.a,"collaborators",v,"cover_img",d.c,"title",d.d,"description",d.e,"items",x,"likes",w,"owner",d.w,"public",d.x],y.N,y.z)},
aCn:function aCn(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
eoS:function eoS(){},
eoT:function eoT(){},
eoU:function eoU(){},
eoV:function eoV(){},
eoW:function eoW(){},
eoX:function eoX(){},
cGO:function cGO(){},
hug:function hug(){},
huf:function huf(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[86],B)
B.LF.prototype={
wh(d){return this.dSH(d)},
hW(){return this.wh(!1)},
dSH(d){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k
var $async$wh=A.k(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
n=d?C.bl:C.di
x=6
return A.e(t.b.Tg("  query MyShowrooms {\n    myShowrooms {\n      collaborators {\n        email\n        mobile\n        nickname\n        profile_img\n        uid\n        wallet_address\n      }\n      cover_img\n      description\n      id\n      items {\n        artist {\n          wallet_address\n          uid\n          profile_img\n          nickname\n          mobile\n          email\n          verified\n        }\n        brand {\n          id\n          img\n          name\n          description\n        }\n        created_at\n        desc\n        desc_pdf {\n          name\n          size\n          url\n        }\n        id\n        item_id\n        link\n        owner\n        supply\n        thumbnail\n        title\n        transaction_id\n        transferrable\n        type_id\n        unlockable\n        url\n      }\n      likes {\n        uid\n        wallet_address\n      }\n      owner\n      public\n      title\n    }\n  }\n",n),$async$wh)
case 6:s=f
if(s!=null){r=s.h(0,"myShowrooms")
if(r!=null&&y.j.b(r)){n=J.ax(r,new B.e2n(),y.R)
m=A.K(n,n.$ti.i("a8.E"))
q=m
t.a.C(0,q)}}v=1
x=5
break
case 3:v=2
k=u.pop()
p=A.M(k)
o=A.aM(k)
A.cX(p,o,"[GraphQL] myShowrooms")
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$wh,w)},
aju(d){return this.bVf(d)},
bVf(d){var x=0,w=A.o(y.T),v,u=this,t,s
var $async$aju=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=3
return A.e(u.b.eK("  query ShowroomInvitation($showroomId: ID!) {\n    showroom(id: $showroomId) {\n      id\n      invitation_code\n    }\n  }\n",C.bl,A.u(["showroomId",d],y.N,y.z)),$async$aju)
case 3:s=f
if(s!=null){t=s.h(0,"showroom")
if(t!=null){v=J.Y(t,"invitation_code")
x=1
break}}v=null
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aju,w)},
a14(d,e,f,g,h){return this.dRr(d,e,f,g,h)},
dRq(d,e,f){return this.a14(null,null,d,e,f)},
dRr(d,e,f,g,h){var x=0,w=A.o(y.H),v=this
var $async$a14=A.k(function(i,j){if(i===1)return A.l(j,w)
for(;;)switch(x){case 0:x=2
return A.e(v.b.aV("  mutation Showroom($params: AddShowroomParams!) {\n    showroom(params: $params)\n  }\n",A.u(["params",B.i0o(new B.ayk(d,e,g,h,f))],y.N,y.z)),$async$a14)
case 2:return A.m(null,w)}})
return A.n($async$a14,w)},
bEv(d,e){return this.b.aV("  mutation AddShowroomItems($items: [String!], $showroomId: ID!) {\n    addShowroomItems(items: $items, showroomId: $showroomId)\n  }\n",A.u(["items",d,"showroomId",e],y.N,y.z))}}
B.ayk.prototype={
E(){var x=this
return A.u(["cover_img",x.a,"description",x.b,"public",x.c,"title",x.d,"id",x.e],y.N,y.z)},
k(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(J.a6(e)===A.w(v))if(e instanceof B.ayk){w=e.a==v.a
if(w||w){w=e.b==v.b
if(w||w){w=e.c===v.c
if(w||w){w=e.d===v.d
if(w||w){x=e.e==v.e
x=x||x}}}}}}else x=!0
return x},
gn(d){var x=this
return A.Z(A.w(x),x.a,x.b,x.c,x.d,x.e,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return"AddShowroomParams(coverImg: "+A.d(x.a)+", description: "+A.d(x.b)+", public: "+x.c+", title: "+x.d+", id: "+A.d(x.e)+")"},
ghl(){return this.b},
gbp(){return this.d},
gb_(){return this.e}}
B.cAt.prototype={}
B.aCn.prototype={
gCr(){var x=this.b
if(x==null)return null
return new A.bm(x,x,y.Q)},
gjI(){var x=this.f
if(x==null)return null
return new A.bm(x,x,y.Z)},
gaFt(){var x=this.r
if(x==null)return null
return new A.bm(x,x,y.Q)},
E(){return B.iZG(this)},
k(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(J.a6(e)===A.w(v))if(e instanceof B.aCn){w=e.a==v.a
if(w||w)if(C.K.aW(e.gCr(),v.b)){w=e.c==v.c
if(w||w){w=e.d==v.d
if(w||w){w=e.e==v.e
if(w||w)if(C.K.aW(e.gjI(),v.f))if(C.K.aW(e.gaFt(),v.r)){w=e.w==v.w
if(w||w){x=e.x===v.x
x=x||x}}}}}}}else x=!0
return x},
gn(d){var x=this
return A.Z(A.w(x),x.a,C.K.aX(x.b),x.c,x.d,x.e,C.K.aX(x.f),C.K.aX(x.r),x.w,x.x,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return"Showroom(id: "+A.d(x.a)+", collaborators: "+A.d(x.gCr())+", coverImg: "+A.d(x.c)+", title: "+A.d(x.d)+", description: "+A.d(x.e)+", items: "+A.d(x.gjI())+", likes: "+A.d(x.gaFt())+", owner: "+A.d(x.w)+", public: "+x.x+")"},
$iHE:1,
gb_(){return this.a},
gbp(){return this.d},
ghl(){return this.e}}
B.cGO.prototype={}
var z=a.updateTypes(["S<q,@>()","HE(@)","LF(b2)"])
B.e2n.prototype={
$1(d){return B.i2y(d)},
$S:z+1}
B.eoS.prototype={
$1(d){return A.i7(y.P.a(d))},
$S:231}
B.eoT.prototype={
$1(d){return A.my(y.P.a(d))},
$S:134}
B.eoU.prototype={
$1(d){return A.i7(y.P.a(d))},
$S:231}
B.eoV.prototype={
$1(d){return A.jd(d)},
$S:508}
B.eoW.prototype={
$1(d){return A.ps(d)},
$S:507}
B.eoX.prototype={
$1(d){return A.jd(d)},
$S:508}
B.hug.prototype={
$1(d){var x=d.P($.be(),y.U),w=new B.LF(A.bf(null,null,y.W),x)
w.hW()
d.cj(new B.huf(w))
return w},
$S:z+2}
B.huf.prototype={
$0(){this.a.a.O()},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(B.ayk.prototype,"ga0","E",0)
x(B.aCn.prototype,"ga0","E",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.a_,[B.LF,B.cAt,B.cGO])
w(A.f2,[B.e2n,B.eoS,B.eoT,B.eoU,B.eoV,B.eoW,B.eoX,B.hug])
v(B.ayk,B.cAt)
v(B.aCn,B.cGO)
v(B.huf,A.f3)
x(B.cAt,A.aQ)
x(B.cGO,A.aQ)})()
A.fc(b.typeUniverse,JSON.parse('{"aCn":{"HE":[]}}'))
var y=(function rtii(){var x=A.a9
return{Z:x("bm<iP>"),Q:x("bm<fv>"),U:x("lw"),W:x("F<HE>"),j:x("F<@>"),P:x("S<q,@>"),t:x("iP"),R:x("HE"),N:x("q"),g:x("fv"),z:x("@"),L:x("F<@>?"),T:x("q?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jUu","AP",()=>A.jn(new B.hug(),null,!1,null,null,A.a9("LF")))})()};
(a=>{a["np/gOsW1q/OqR6ge677U+6ZeXN4="]=a.current})($__dart_deferred_initializers__);