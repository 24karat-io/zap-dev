((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={ads:function ads(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=!1
_.w=!0
_.x=0
_.y=""},dZt:function dZt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},dZu:function dZu(){},hsH:function hsH(){},
iTj(){return new B.a0e(null)},
a0e:function a0e(d){this.a=d},
bif:function bif(d,e){var _=this
_.w=d
_.x=e
_.d=_.y=$
_.c=_.a=null},
fUv:function fUv(d,e){this.a=d
this.b=e},
fUu:function fUu(d,e){this.a=d
this.b=e},
fUp:function fUp(d){this.a=d},
fUr:function fUr(d){this.a=d},
fUs:function fUs(d){this.a=d},
fUt:function fUt(d,e){this.a=d
this.b=e},
fUq:function fUq(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[40],B)
D=c[154]
B.ads.prototype={
a4g(d,e){var x=!1
return this.bYj(d,e)},
a4f(d){return this.a4g(d,!1)},
bYj(d,a0){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$a4g=A.k(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=!1
f=s.e
if(!f.b&&(f.a.a.a.a&30)===0)k=s.r&&!g
else k=!0
if(k){x=1
break}s.r=!0
k=s.a
A.an(k,!0,f)
s.y=d
if(a0||g){s.x=0
s.w=!0}u=4
x=7
return A.e(f.bl(new B.dZt(s,d,g,a0),y.P),$async$a4g)
case 7:r=a2
if(!(!f.b&&(f.a.a.a.a&30)===0)){x=1
break}if(r!=null&&r.h(0,"searchUsers")!=null){q=r.h(0,"searchUsers")
p=y.j.a(q)
j=y.L
i=J.ax(p,new B.dZu(),j)
i=A.K(i,i.$ti.i("a8.E"))
i.$flags=1
o=i
i=s.b
if(i.length!==0&&C.c.gaa(i)==null)i.pop()
if(J.aK(o)!==0)C.c.D(i,o)
else s.w=!1
A.an(s.c,A.b7(i,!0,j),f)}u=2
x=6
break
case 4:u=3
e=t.pop()
n=A.M(e)
m=A.aM(e)
if(!(!f.b&&(f.a.a.a.a&30)===0)){x=1
break}l="{ keyword: "+d+", page: "+s.x+", perPage: 20 }"
A.cX(n,m,"[GraphQL] "+("searchUsers(params: "+A.d(l)+")"))
A.fh(s.c,n,m,f)
x=6
break
case 3:x=2
break
case 6:s.r=!1
A.an(k,!1,f)
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$a4g,w)},
an(){var x=0,w=A.o(y.H),v,u=this,t
var $async$an=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.e
if(!(!t.b&&(t.a.a.a.a&30)===0)){x=1
break}C.c.a6(u.b)
x=3
return A.e(u.a4g(u.y,!0),$async$an)
case 3:case 1:return A.m(v,w)}})
return A.n($async$an,w)},
bs(){var x,w=this,v=w.e
if(!(!v.b&&(v.a.a.a.a&30)===0)||!w.w||w.r)return;++w.x
x=w.b
x.push(null)
A.an(w.c,A.b7(x,!0,y.g),v)
w.a4f(w.y)},
l(){this.e.l()
this.c.O()
this.a.O()}}
B.a0e.prototype={
H(){var x=A.be(null,null,y.N)
return new B.bif(x,new A.dR(C.bc,$.ar()))}}
B.bif.prototype={
M(){var x=this
x.S()
x.y=A.dS(x.w,C.a8,y.N).bv(x.gdq6())},
dq7(d){this.gu().v($.hLt(),y.p).a4f(d)},
p(d){var x=this.gu().P($.hLt(),y.p),w=x.a,v=w.$ti.i("U<1>")
return A.al(new B.fUv(this,x),null,new A.aS(null,new A.U(w,v),v.i("aS<aW.T>")),y.y)},
l(){var x=this,w=x.y
w===$&&A.c()
w.X()
w=x.x
w.fr$=$.ar()
w.dy$=0
x.w.O()
x.V()},
dq3(d){var x,w,v,u=this,t=null,s=u.c
s.toString
x=y.t
A.f(s,C.b,x).toString
s=y.f
w=A.h("Add collaborator",t,"titleAddCollaborator",A.a([],s),t)
v=u.c
v.toString
A.f(v,C.b,x).toString
return A.ejK(0,t,A.h("Search",t,"searchHintSearch",A.a([],s),t),d,C.aD,new B.fUp(u),u.x,w)},
dq8(d,e){var x=null
return new A.cG(new B.fUr(e),A.cu(C.t,x,C.x,C.a7,x,C.jR,x,!1,x,C.H,!1,A.a([new A.hQ(100,60,A.jp(),new B.fUs(e),x),new A.ba(C.kE,A.Ep(new A.oj(new B.fUt(this,d),J.aK(d),!0,!0,!0,0,A.rD(),x)),x)],y.D)),x,y.R)},
dq5(d){var x,w,v=this,u=null,t=d.b
if(!(t!=null&&C.e.am(t).length!==0)){t=v.c
t.toString
A.f(t,C.b,y.t).toString
t=A.h("no username",u,"profileNoUsername",A.a([],y.f),u)}x=v.c
x.toString
x=A.j(t,u,u,u,u,u,u,u,u,A.i(x).ok.y,u,u,u,u,u,u)
t=d.c
t=A.j(t==null?"":t,u,u,u,u,u,u,u,u,C.aCK,u,u,u,u,u,u)
w=v.c
w.toString
return A.z(u,A.fO(!1,u,u,u,!0,u,u,!0,u,u,v.dq4(w,d.w),u,u,u,u,new B.fUq(v,d),!1,u,u,u,u,u,t,u,u,x,u,u,u,u),C.f,u,u,u,u,u,u,D.b3S,u,u,u,u)},
dq4(d,e){if(e!=null)return A.eY(e,10,C.bn,null,!0,50)
else return A.fz(null,new A.aJ(A.aP(4293914607),1,C.L,-1),50)}}
var z=a.updateTypes(["~()","ads(b2)","~(q)"])
B.dZt.prototype={
$0(){var x,w=this,v=w.a,u=y.N
u=A.u(["params",A.u(["keyword",w.b,"page",v.x,"perPage",20],u,y.K)],u,y.z)
x=w.c||w.d?C.bm:C.dh
return A.bU(v.d,"  query SearchUsers($params: SearchParams) {\n    searchUsers(params: $params) {\n      address\n      email\n      uid\n      wallet_address\n      verified\n      profile_img\n      nickname\n      mobile\n      profile_picture {\n        avatar_image\n        avatar_nft_item {\n          id\n          token {\n            id\n            symbol\n            img\n            name\n          }\n          url\n          type_id\n          thumbnail\n          title\n          item_id\n          owner\n          serial_id\n        }\n        cover_image\n      }\n    }\n  }\n",x,v.e,u)},
$S:7}
B.dZu.prototype={
$1(d){return A.i7(d)},
$S:200}
B.hsH.prototype={
$1(d){var x=d.P($.bd(),y.U),w=$.at,v=A.c3(!1,!1,y.y),u=J.c7(0,y.g),t=new B.ads(v,u,A.c3(null,!1,y.x),x,new A.dF(new A.dH(new A.aw(new A.ah(w,y.V),y.h))))
t.a4f("")
d.cj(t.gaQ())
return t},
$S:z+1}
B.fUv.prototype={
$2(d,e){var x=null,w=this.a,v=this.b,u=v.c
return A.bs(w.dq3(e.b===!0),x,A.al(new B.fUu(w,v),x,new A.U(u,u.$ti.i("U<1>")),y.x),x,x,x,!0,!1,!1,x,x,x,x)},
$S:562}
B.fUu.prototype={
$2(d,e){var x,w,v,u=null,t=e.b
if(t!=null)if(J.bB(t))return this.a.dq8(t,this.b)
else if(this.a.x.a.a.length!==0){t=A.cs("assets/anims/anim_searching.json",u,u,u,u,u,u,u,160)
x=y.t
A.f(d,C.b,x).toString
w=y.f
v=A.j(A.h("Sorry! No result found :(",u,"titleSearchNotFound",A.a([],w),u),u,u,u,u,u,u,u,u,A.i(d).ok.y,u,u,u,u,u,u)
A.f(d,C.b,x).toString
return A.aA(A.eq(A.D(A.a([t,C.z,v,C.A,new A.G(330,u,A.j(A.h("We are sorry we could not find your result. Please refine your search and try again.",u,"messageSearchNotFound",A.a([],w),u),u,u,u,u,u,u,u,u,A.i(d).ok.z,C.w,u,u,u,u,u),u),C.xd],y.D),C.h,u,C.d,C.l,0,C.k),u,C.x,u,u,u,!1,C.H),u,u)}else return C.er
else return C.aM},
$S:563}
B.fUp.prototype={
$1(d){this.a.w.C(0,d)},
$S:45}
B.fUr.prototype={
$1(d){var x=d.a,w=x.c
w.toString
x=x.b
x.toString
if(w>=x-48&&!this.a.r)this.a.bs()
return!1},
$S:17}
B.fUs.prototype={
$0(){var x=y.z
return A.cx(A.a([this.a.an(),A.ce(C.ca,null,x)],y.T),!1,x)},
$S:70}
B.fUt.prototype={
$2(d,e){var x=this.b,w=J.aC(x)
if(w.h(x,e)!=null){x=w.h(x,e)
x.toString
x=this.a.dq5(x)}else x=C.Vs
return x},
$S:20}
B.fUq.prototype={
$0(){var x=this.a.c
x.toString
A.af(x,!1).au(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
x(B.ads.prototype,"gaQ","l",0)
w(B.bif.prototype,"gdq6","dq7",2)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.ads,A.Z)
w(A.f1,[B.dZt,B.fUs,B.fUq])
w(A.f0,[B.dZu,B.hsH,B.fUp,B.fUr])
x(B.a0e,A.iJ)
x(B.bif,A.iU)
w(A.h9,[B.fUv,B.fUu,B.fUt])})()
A.fb(b.typeUniverse,JSON.parse('{"a0e":{"E":[],"p":[]},"bif":{"J":["a0e"]}}'))
var y=(function rtii(){var x=A.a9
return{U:x("lw"),T:x("R<aF<@>>"),f:x("R<Z>"),D:x("R<p>"),j:x("F<@>"),P:x("S<q,@>"),R:x("cG<fx>"),K:x("Z"),t:x("hs"),p:x("ads"),N:x("q"),L:x("fv"),h:x("aw<~>"),V:x("ah<~>"),y:x("T"),z:x("@"),x:x("F<fv?>?"),g:x("fv?"),H:x("~")}})();(function constants(){D.b3S=new A.W(0,9,0,0)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jTo","hLt",()=>C.eu.$1$1(new B.hsH(),y.p))})()};
(a=>{a["JY/k4eH5mE7Uu3OoUX+5NeXr8Lk="]=a.current})($__dart_deferred_initializers__);