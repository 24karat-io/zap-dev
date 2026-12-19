((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
i62(d,e){if(d==="failed"||d==="error"||d==="cancelled"||e!=null)return D.Lo
if(d==="submitted")return D.aFc
if(d==="completed")return D.XQ
return null},
In:function In(d,e){this.a=d
this.b=e},
ayD:function ayD(d){this.a=d},
j4V(d){switch(d){case"BUY":return D.d3_
case"SELL":return D.d30
default:throw A.A(A.bM("Invalid TradeType value: "+d,null))}},
c65:function c65(d,e){this.a=d
this.b=e},
jI5(d){if(d==null)return null
return B.j4V(d)},
bnk:function bnk(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cMg:function cMg(){},
hBz:function hBz(){},
hBy:function hBy(d){this.a=d},
j4U(d,e,f){return new B.a1A(e,f,d)},
a1A:function a1A(d,e,f){this.d=d
this.e=e
this.a=f},
cBx:function cBx(){var _=this
_.w=null
_.d=$
_.c=_.a=null},
hex:function hex(){},
hey:function hey(d,e){this.a=d
this.b=e},
hew:function hew(d){this.a=d},
hev:function hev(){},
hO7(d){var x=d.split("."),w=x.length,v=w!==0?x[0]:"0",u=w>=2?x[1]:null,t=A.cp(v,null),s=A.c8(t==null?0:t)
if(u!=null)return s+"."+C.e.ar(u,0,Math.min(u.length,9))
else return s}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[42],B)
D=c[156]
B.In.prototype={
T(){return"TradeTransactionState."+this.b}}
B.ayD.prototype={}
B.c65.prototype={
T(){return"TradeType."+this.b},
j(d){switch(this.a){case 0:return"BUY"
case 1:return"SELL"}}}
B.bnk.prototype={
B(){var x,w,v=this,u=v.f
u=u==null?null:u.j(0)
x=v.r
x=x==null?null:x.bW()
w=v.w
w=w==null?null:A.q9(w)
return A.t(["id",v.a,"user_id",v.b,"unit_price",v.c,"amount_fiat",v.d,"qty_token",v.e,"side",u,"created_at",x,"token",w],y.N,y.z)},
k(d,e){var x,w,v,u=this
if(e==null)return!1
if(u!==e){x=!1
if(J.a5(e)===A.w(u))if(e instanceof B.bnk){w=e.a==u.a
if(w||w){w=e.b==u.b
if(w||w){w=e.c==u.c
if(w||w){w=e.d==u.d
if(w||w){w=e.e==u.e
if(w||w){w=e.f==u.f
if(w||w){w=e.r
v=u.r
if(w==v||J.u(w,v)){x=e.w
w=u.w
x=x==w||J.u(x,w)}}}}}}}}}else x=!0
return x},
gn(d){var x=this
return A.Y(A.w(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return"TradingTransaction(id: "+A.c(x.a)+", userId: "+A.c(x.b)+", unitPrice: "+A.c(x.c)+", amountFiat: "+A.c(x.d)+", qtyToken: "+A.c(x.e)+", side: "+A.c(x.f)+", createdAt: "+A.c(x.r)+", token: "+A.c(x.w)+")"},
gaQ(){return this.a}}
B.cMg.prototype={}
B.a1A.prototype={
H(){return new B.cBx()},
gbA(){return this.e}}
B.cBx.prototype={
M(){this.S()
this.a8D()},
a8D(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$a8D=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:j=u.gA()
i=j.v($.hSS().$1(u.a.d),y.S).a.x
x=3
return A.e(new A.U(i,i.$ti.i("U<1>")).hg(0,new B.hex()),$async$a8D)
case 3:if(e===D.Lo){x=1
break}x=4
return A.e(j.v($.bf(),y.U).mC("  query TradingTradeByTransactionId($transactionId: String!) {\n    tradingTradeByTransactionId(transaction_id: $transactionId) {\n      id\n      user_id\n      unit_price\n      amount_fiat\n      qty_token\n      side\n      created_at\n      token {\n        id\n        symbol\n        name\n        img\n        community {\n          id\n        }\n      }\n    }\n  }\n",A.t(["transactionId",u.a.d],y.N,y.z)),$async$a8D)
case 4:t=e
if(t!=null&&t.h(0,"tradingTradeByTransactionId")!=null){i=t.h(0,"tradingTradeByTransactionId")
s=A.N(i.h(0,"id"))
r=A.N(i.h(0,"user_id"))
q=A.N(i.h(0,"unit_price"))
p=A.N(i.h(0,"amount_fiat"))
o=A.N(i.h(0,"qty_token"))
n=B.jI5(A.N(i.h(0,"side")))
m=A.N(i.h(0,"created_at"))
m=m!=null?A.dI(m).cS():null
i=i.h(0,"token")==null?null:A.rG(y.P.a(i.h(0,"token")))
if(i==null)l=null
else{k=i.w
l=k==null?null:k.a}if(l!=null)j.v($.btF().$1(l),y.o).an()
u.t(new B.hey(u,new B.bnk(s,r,q,p,o,n,m,i)))}case 1:return A.m(v,w)}})
return A.n($async$a8D,w)},
p(d){var x,w,v,u=this,t=null
u.gA().P($.hSS().$1(u.a.d),y.S)
x=C.fx.nU(t)
w=A.a([A.f9(0,A.bx("assets/images/bg_trade_transaction.svg",t,t,t,C.an,t,t,t),t,0,0,0)],y.p)
v=u.w
if(v!=null)w.push(u.dBC(v))
else w.push(u.dgk())
return A.lM(A.ij(!1,A.br(t,t,new A.aQ(C.a2,t,C.W,C.t,w,t),t,t,t,!0,!1,!0,t,t,t,t),t,y.z),x,y.I)},
dgk(){var x,w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
o=A.a9(o,p,y.w).w
switch(q.a.e.a){case 0:x=q.c
x.toString
w=y.t
A.h(x,C.b,w).toString
x=y.f
v=A.f("Processing your purchase...",p,"titleTradeBuyTransactionProcessing",A.a([],x),p)
u=q.c
u.toString
A.h(u,C.b,w).toString
t=A.f("Hang tight! We\u2019re securing your tokens.",p,"messageTradeBuyTransactionProcessing",A.a([],x),p)
break
case 1:x=q.c
x.toString
w=y.t
A.h(x,C.b,w).toString
x=y.f
v=A.f("Selling your tokens...",p,"titleTradeSellTransactionProcessing",A.a([],x),p)
u=q.c
u.toString
A.h(u,C.b,w).toString
t=A.f("We\u2019re processing your sale and adding the funds to your wallet.",p,"messageTradeSellTransactionProcessing",A.a([],x),p)
break
default:t=p
v=t}o=Math.min(350,0.8*o.a.a)
x=A.C(16)
w=A.a([new A.cg(3,C.aq,A.aS(218103808),new A.I(0,4),18),new A.cg(1,C.aq,A.aS(436207616),new A.I(0,10),14)],y.V)
u=A.cs("assets/anims/anim_card_paying.json",p,p,p,p,p,p,!0,250)
s=q.c
s.toString
s=A.j(v,p,p,p,p,p,p,p,p,A.i(s).ok.a.D(C.y,28),C.w,p,p,p,p,p)
r=q.c
r.toString
return A.aB(A.z(p,new A.G(1/0,p,A.D(A.a([u,C.a1,s,C.A,A.j(t,p,p,p,p,p,p,p,p,A.i(r).ok.z.D(C.a7,14),C.w,p,p,p,p,p),C.aD],y.p),C.h,p,C.d,C.m,0,C.k),p),C.f,p,new A.aI(0,o,0,1/0),new A.H(C.n,p,p,x,w,p,p,C.p),p,p,p,C.ag,C.ag,p,p,p),p,p)},
dBC(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
n=A.a9(n,o,y.w).w
switch(p.a.e.a){case 0:x=p.c
x.toString
w=y.t
A.h(x,C.b,w).toString
x=y.f
v=A.f("Purchase Complete!",o,"titleTradeBuyTransactionCompleted",A.a([],x),o)
u=p.c
u.toString
A.h(u,C.b,w).toString
w=d.e
w=B.hO7(w==null?"0":w)
u=d.w
u=u==null?o:u.c
if(u==null)u=""
t=A.f(w+" "+u+" tokens have been added to your wallet.",o,"messageTradeBuyTransactionCompleted",A.a([w,u],x),o)
break
case 1:x=p.c
x.toString
w=y.t
A.h(x,C.b,w).toString
x=y.f
v=A.f("Sale Complete!",o,"titleTradeSellTransactionCompleted",A.a([],x),o)
u=p.c
u.toString
A.h(u,C.b,w).toString
w=d.e
w=B.hO7(w==null?"0":w)
u=d.w
u=u==null?o:u.c
if(u==null)u=""
s=d.d
s="\xa5"+B.hO7(s==null?"0":s)
t=A.f(w+" "+u+" sold. "+s+" has been added to your wallet.",o,"messageTradeSellTransactionCompleted",A.a([w,u,s],x),o)
break
default:t=o
v=t}n=Math.min(350,0.8*n.a.a)
x=A.C(16)
w=A.a([new A.cg(3,C.aq,A.aS(218103808),new A.I(0,4),18),new A.cg(1,C.aq,A.aS(436207616),new A.I(0,10),14)],y.V)
u=A.cs("assets/anims/anim_success.json",o,o,o,o,o,o,!1,150)
s=p.c
s.toString
s=A.j(v,o,o,o,o,o,o,o,o,A.i(s).ok.a.D(C.y,28),C.w,o,o,o,o,o)
r=p.c
r.toString
r=A.j(t,o,o,o,o,o,o,o,o,A.i(r).ok.z.D(C.a7,14),C.w,o,o,o,o,o)
q=p.c
q.toString
A.h(q,C.b,y.t).toString
return A.aB(A.z(o,new A.G(1/0,o,A.D(A.a([u,C.a1,s,C.A,r,C.eN,new A.G(1/0,o,A.bu(A.j(A.f("Back to community",o,"buttonBackToCommunity",A.a([],y.f),o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new B.hew(p),o),o)],y.p),C.h,o,C.d,C.m,0,C.k),o),C.f,o,new A.aI(0,n,0,1/0),new A.H(C.n,o,o,x,w,o,o,C.p),o,o,o,C.ag,C.ag,o,o,o),o,o)}}
var z=a.updateTypes(["S<q,@>()","ayD(b1,q)","T(In)","In?(q?{errorCode:@})"])
B.hBz.prototype={
$2(d,e){var x=new B.ayD(A.c2B(d.P($.bf(),y.U),D.XQ,D.Lo,B.jI4(),d.P($.NE(),y.k),D.aFc,e,D.d2X,y.c))
d.ci(new B.hBy(x))
return x},
$S:z+1}
B.hBy.prototype={
$0(){this.a.a.l()},
$S:0}
B.hex.prototype={
$1(d){return d===D.XQ||d===D.Lo},
$S:z+2}
B.hey.prototype={
$0(){this.a.w=this.b},
$S:0}
B.hew.prototype={
$0(){var x=this.a.c
x.toString
A.au(x).fp(new B.hev())},
$S:0}
B.hev.prototype={
$1(d){return d.c.a==="BrandCommunityDetailRoute"||d.ge1()},
$S:13};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(B,"jI4",1,function(){return{errorCode:null}},["$2$errorCode","$1"],["i62",function(d){return B.i62(d,null)}],3,0)
w(B.bnk.prototype,"ga_","B",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.qb,[B.In,B.c65])
w(A.Z,[B.ayD,B.cMg])
v(B.bnk,B.cMg)
v(B.hBz,A.hd)
w(A.fd,[B.hBy,B.hey,B.hew])
v(B.a1A,A.iS)
v(B.cBx,A.j_)
w(A.f8,[B.hex,B.hev])
x(B.cMg,A.aN)})()
A.fi(b.typeUniverse,JSON.parse('{"a1A":{"E":[],"p":[]},"cBx":{"K":["a1A"]}}'))
var y=(function rtii(){var x=A.a8
return{U:x("lS"),V:x("R<cg>"),f:x("R<Z>"),p:x("R<p>"),P:x("S<q,@>"),w:x("iu"),t:x("hs"),N:x("q"),I:x("vH"),S:x("ayD"),c:x("In"),o:x("Mt"),k:x("Ug"),z:x("@"),H:x("~")}})();(function constants(){D.d2X=new B.In(0,"waiting")
D.aFc=new B.In(1,"submitted")
D.XQ=new B.In(2,"completed")
D.Lo=new B.In(3,"failed")
D.d3_=new B.c65(0,"buy")
D.d30=new B.c65(1,"sell")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"k6H","hSS",()=>C.ey.II(new B.hBz(),y.S,y.N))})()};
(a=>{a["2DJG5nYRBU85VPARNXumArBCAgI="]=a.current})($__dart_deferred_initializers__);