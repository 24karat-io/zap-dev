((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={LC:function LC(d,e){this.a=d
this.b=e},e2g:function e2g(){},
i_T(d){return A.u(["cover_img",d.a,"description",d.b,"public",d.c,"title",d.d,"id",d.e],y.N,y.z)},
ayd:function ayd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cAk:function cAk(){},
i22(d){var x,w,v,u,t,s,r=A.N(d.h(0,"id")),q=y.L,p=q.a(d.h(0,"collaborators"))
if(p==null)p=null
else{p=J.ax(p,new B.eoI(),y.g)
p=A.K(p,p.$ti.i("a8.E"))}x=A.N(d.h(0,"cover_img"))
w=A.N(d.h(0,"title"))
v=A.N(d.h(0,"description"))
u=q.a(d.h(0,"items"))
if(u==null)u=null
else{u=J.ax(u,new B.eoJ(),y.t)
u=A.K(u,u.$ti.i("a8.E"))}q=q.a(d.h(0,"likes"))
if(q==null)q=null
else{q=J.ax(q,new B.eoK(),y.g)
q=A.K(q,q.$ti.i("a8.E"))}t=A.N(d.h(0,"owner"))
s=A.c1(d.h(0,"public"))
return new B.aCg(r,p,x,w,v,u,q,t,s===!0)},
iZ_(d){var x,w,v=d.gCp()
if(v==null)v=null
else{v=J.ax(v,new B.eoL(),y.P)
v=A.K(v,v.$ti.i("a8.E"))}x=d.gjD()
if(x==null)x=null
else{x=J.ax(x,new B.eoM(),y.P)
x=A.K(x,x.$ti.i("a8.E"))}w=d.gaFk()
if(w==null)w=null
else{w=J.ax(w,new B.eoN(),y.P)
w=A.K(w,w.$ti.i("a8.E"))}return A.u(["id",d.a,"collaborators",v,"cover_img",d.c,"title",d.d,"description",d.e,"items",x,"likes",w,"owner",d.w,"public",d.x],y.N,y.z)},
aCg:function aCg(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
eoI:function eoI(){},
eoJ:function eoJ(){},
eoK:function eoK(){},
eoL:function eoL(){},
eoM:function eoM(){},
eoN:function eoN(){},
cGF:function cGF(){},
htQ:function htQ(){},
htP:function htP(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[86],B)
B.LC.prototype={
we(d){return this.dRX(d)},
hT(){return this.we(!1)},
dRX(d){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k
var $async$we=A.k(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
n=d?C.bm:C.dh
x=6
return A.e(t.b.Tc("  query MyShowrooms {\n    myShowrooms {\n      collaborators {\n        email\n        mobile\n        nickname\n        profile_img\n        uid\n        wallet_address\n      }\n      cover_img\n      description\n      id\n      items {\n        artist {\n          wallet_address\n          uid\n          profile_img\n          nickname\n          mobile\n          email\n          verified\n        }\n        brand {\n          id\n          img\n          name\n          description\n        }\n        created_at\n        desc\n        desc_pdf {\n          name\n          size\n          url\n        }\n        id\n        item_id\n        link\n        owner\n        supply\n        thumbnail\n        title\n        transaction_id\n        transferrable\n        type_id\n        unlockable\n        url\n      }\n      likes {\n        uid\n        wallet_address\n      }\n      owner\n      public\n      title\n    }\n  }\n",n),$async$we)
case 6:s=f
if(s!=null){r=s.h(0,"myShowrooms")
if(r!=null&&y.j.b(r)){n=J.ax(r,new B.e2g(),y.R)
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
return A.n($async$we,w)},
ajl(d){return this.bUS(d)},
bUS(d){var x=0,w=A.o(y.T),v,u=this,t,s
var $async$ajl=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=3
return A.e(u.b.eM("  query ShowroomInvitation($showroomId: ID!) {\n    showroom(id: $showroomId) {\n      id\n      invitation_code\n    }\n  }\n",C.bm,A.u(["showroomId",d],y.N,y.z)),$async$ajl)
case 3:s=f
if(s!=null){t=s.h(0,"showroom")
if(t!=null){v=J.Y(t,"invitation_code")
x=1
break}}v=null
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ajl,w)},
a0Y(d,e,f,g,h){return this.dQH(d,e,f,g,h)},
dQG(d,e,f){return this.a0Y(null,null,d,e,f)},
dQH(d,e,f,g,h){var x=0,w=A.o(y.H),v=this
var $async$a0Y=A.k(function(i,j){if(i===1)return A.l(j,w)
for(;;)switch(x){case 0:x=2
return A.e(v.b.aU("  mutation Showroom($params: AddShowroomParams!) {\n    showroom(params: $params)\n  }\n",A.u(["params",B.i_T(new B.ayd(d,e,g,h,f))],y.N,y.z)),$async$a0Y)
case 2:return A.m(null,w)}})
return A.n($async$a0Y,w)},
bE9(d,e){return this.b.aU("  mutation AddShowroomItems($items: [String!], $showroomId: ID!) {\n    addShowroomItems(items: $items, showroomId: $showroomId)\n  }\n",A.u(["items",d,"showroomId",e],y.N,y.z))}}
B.ayd.prototype={
E(){var x=this
return A.u(["cover_img",x.a,"description",x.b,"public",x.c,"title",x.d,"id",x.e],y.N,y.z)},
k(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(J.a6(e)===A.x(v))if(e instanceof B.ayd){w=e.a==v.a
if(w||w){w=e.b==v.b
if(w||w){w=e.c===v.c
if(w||w){w=e.d===v.d
if(w||w){x=e.e==v.e
x=x||x}}}}}}else x=!0
return x},
gn(d){var x=this
return A.a_(A.x(x),x.a,x.b,x.c,x.d,x.e,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return"AddShowroomParams(coverImg: "+A.d(x.a)+", description: "+A.d(x.b)+", public: "+x.c+", title: "+x.d+", id: "+A.d(x.e)+")"},
ghj(){return this.b},
gbp(){return this.d},
gb_(){return this.e}}
B.cAk.prototype={}
B.aCg.prototype={
gCp(){var x=this.b
if(x==null)return null
return new A.bm(x,x,y.Q)},
gjD(){var x=this.f
if(x==null)return null
return new A.bm(x,x,y.Z)},
gaFk(){var x=this.r
if(x==null)return null
return new A.bm(x,x,y.Q)},
E(){return B.iZ_(this)},
k(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(J.a6(e)===A.x(v))if(e instanceof B.aCg){w=e.a==v.a
if(w||w)if(C.J.aW(e.gCp(),v.b)){w=e.c==v.c
if(w||w){w=e.d==v.d
if(w||w){w=e.e==v.e
if(w||w)if(C.J.aW(e.gjD(),v.f))if(C.J.aW(e.gaFk(),v.r)){w=e.w==v.w
if(w||w){x=e.x===v.x
x=x||x}}}}}}}else x=!0
return x},
gn(d){var x=this
return A.a_(A.x(x),x.a,C.J.aX(x.b),x.c,x.d,x.e,C.J.aX(x.f),C.J.aX(x.r),x.w,x.x,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return"Showroom(id: "+A.d(x.a)+", collaborators: "+A.d(x.gCp())+", coverImg: "+A.d(x.c)+", title: "+A.d(x.d)+", description: "+A.d(x.e)+", items: "+A.d(x.gjD())+", likes: "+A.d(x.gaFk())+", owner: "+A.d(x.w)+", public: "+x.x+")"},
$iHD:1,
gb_(){return this.a},
gbp(){return this.d},
ghj(){return this.e}}
B.cGF.prototype={}
var z=a.updateTypes(["S<q,@>()","HD(@)","LC(b2)"])
B.e2g.prototype={
$1(d){return B.i22(d)},
$S:z+1}
B.eoI.prototype={
$1(d){return A.i7(y.P.a(d))},
$S:200}
B.eoJ.prototype={
$1(d){return A.my(y.P.a(d))},
$S:129}
B.eoK.prototype={
$1(d){return A.i7(y.P.a(d))},
$S:200}
B.eoL.prototype={
$1(d){return A.jb(d)},
$S:391}
B.eoM.prototype={
$1(d){return A.ps(d)},
$S:390}
B.eoN.prototype={
$1(d){return A.jb(d)},
$S:391}
B.htQ.prototype={
$1(d){var x=d.P($.bd(),y.U),w=new B.LC(A.be(null,null,y.W),x)
w.hT()
d.cj(new B.htP(w))
return w},
$S:z+2}
B.htP.prototype={
$0(){this.a.a.O()},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(B.ayd.prototype,"ga0","E",0)
x(B.aCg.prototype,"ga0","E",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.Z,[B.LC,B.cAk,B.cGF])
w(A.f0,[B.e2g,B.eoI,B.eoJ,B.eoK,B.eoL,B.eoM,B.eoN,B.htQ])
v(B.ayd,B.cAk)
v(B.aCg,B.cGF)
v(B.htP,A.f1)
x(B.cAk,A.aQ)
x(B.cGF,A.aQ)})()
A.fb(b.typeUniverse,JSON.parse('{"aCg":{"HD":[]}}'))
var y=(function rtii(){var x=A.a9
return{Z:x("bm<ig>"),Q:x("bm<fv>"),U:x("lw"),W:x("F<HD>"),j:x("F<@>"),P:x("S<q,@>"),t:x("ig"),R:x("HD"),N:x("q"),g:x("fv"),z:x("@"),L:x("F<@>?"),T:x("q?"),H:x("~")}})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jTD","AO",()=>A.jn(new B.htQ(),null,!1,null,null,A.a9("LC")))})()};
(a=>{a["KKVbA8lhmdkfkUK4V+TiBjsnKbM="]=a.current})($__dart_deferred_initializers__);