((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
i_1(d,e){if(d==="failed"||d==="error"||d==="cancelled"||e!=null)return D.Kw
if(d==="submitted")return D.aDq
if(d==="completed")return D.WH
return null},
I_:function I_(d,e){this.a=d
this.b=e},
axb:function axb(d){this.a=d},
iW3(d){switch(d){case"BUY":return D.cZx
case"SELL":return D.cZy
default:throw A.B(A.bL("Invalid TradeType value: "+d,null))}},
c2z:function c2z(d,e){this.a=d
this.b=e},
jvW(d){if(d==null)return null
return B.iW3(d)},
bkD:function bkD(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cI0:function cI0(){},
hvf:function hvf(){},
hve:function hve(d){this.a=d},
iW2(d,e,f){return new B.a0R(e,f,d)},
a0R:function a0R(d,e,f){this.d=d
this.e=e
this.a=f},
cxv:function cxv(){var _=this
_.w=null
_.d=$
_.c=_.a=null},
h8V:function h8V(){},
h8W:function h8W(d,e){this.a=d
this.b=e},
h8U:function h8U(d){this.a=d},
h8T:function h8T(){},
hHs(d){var x=d.split("."),w=x.length,v=w!==0?x[0]:"0",u=w>=2?x[1]:null,t=A.cl(v,null),s=A.c5(t==null?0:t)
if(u!=null)return s+"."+C.e.ar(u,0,Math.min(u.length,9))
else return s}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[42],B)
D=c[157]
B.I_.prototype={
U(){return"TradeTransactionState."+this.b}}
B.axb.prototype={}
B.c2z.prototype={
U(){return"TradeType."+this.b},
j(d){switch(this.a){case 0:return"BUY"
case 1:return"SELL"}}}
B.bkD.prototype={
E(){var x,w,v=this,u=v.f
u=u==null?null:u.j(0)
x=v.r
x=x==null?null:x.c8()
w=v.w
w=w==null?null:A.q7(w)
return A.u(["id",v.a,"user_id",v.b,"unit_price",v.c,"amount_fiat",v.d,"qty_token",v.e,"side",u,"created_at",x,"token",w],y.N,y.z)},
k(d,e){var x,w,v,u=this
if(e==null)return!1
if(u!==e){x=!1
if(J.a6(e)===A.w(u))if(e instanceof B.bkD){w=e.a==u.a
if(w||w){w=e.b==u.b
if(w||w){w=e.c==u.c
if(w||w){w=e.d==u.d
if(w||w){w=e.e==u.e
if(w||w){w=e.f==u.f
if(w||w){w=e.r
v=u.r
if(w==v||J.t(w,v)){x=e.w
w=u.w
x=x==w||J.t(x,w)}}}}}}}}}else x=!0
return x},
gn(d){var x=this
return A.Z(A.w(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return"TradingTransaction(id: "+A.d(x.a)+", userId: "+A.d(x.b)+", unitPrice: "+A.d(x.c)+", amountFiat: "+A.d(x.d)+", qtyToken: "+A.d(x.e)+", side: "+A.d(x.f)+", createdAt: "+A.d(x.r)+", token: "+A.d(x.w)+")"},
gb_(){return this.a}}
B.cI0.prototype={}
B.a0R.prototype={
H(){return new B.cxv()},
gbC(){return this.e}}
B.cxv.prototype={
M(){this.S()
this.a7U()},
a7U(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$a7U=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:j=u.gv()
i=j.A($.hM4().$1(u.a.d),y.S).a.x
x=3
return A.e(new A.U(i,i.$ti.i("U<1>")).hm(0,new B.h8V()),$async$a7U)
case 3:if(e===D.Kw){x=1
break}x=4
return A.e(j.A($.be(),y.U).my("  query TradingTradeByTransactionId($transactionId: String!) {\n    tradingTradeByTransactionId(transaction_id: $transactionId) {\n      id\n      user_id\n      unit_price\n      amount_fiat\n      qty_token\n      side\n      created_at\n      token {\n        id\n        symbol\n        name\n        img\n        community {\n          id\n        }\n      }\n    }\n  }\n",A.u(["transactionId",u.a.d],y.N,y.z)),$async$a7U)
case 4:t=e
if(t!=null&&t.h(0,"tradingTradeByTransactionId")!=null){i=t.h(0,"tradingTradeByTransactionId")
s=A.N(i.h(0,"id"))
r=A.N(i.h(0,"user_id"))
q=A.N(i.h(0,"unit_price"))
p=A.N(i.h(0,"amount_fiat"))
o=A.N(i.h(0,"qty_token"))
n=B.jvW(A.N(i.h(0,"side")))
m=A.N(i.h(0,"created_at"))
m=m!=null?A.dL(m).cX():null
i=i.h(0,"token")==null?null:A.rx(y.P.a(i.h(0,"token")))
if(i==null)l=null
else{k=i.w
l=k==null?null:k.a}if(l!=null)j.A($.bqJ().$1(l),y.o).an()
u.t(new B.h8W(u,new B.bkD(s,r,q,p,o,n,m,i)))}case 1:return A.m(v,w)}})
return A.n($async$a7U,w)},
p(d){var x,w,v,u=this,t=null
u.gv().P($.hM4().$1(u.a.d),y.S)
x=C.fy.ng(t)
w=A.a([A.f9(0,A.bv("assets/images/bg_trade_transaction.svg",t,t,t,C.al,t,t,t),t,0,0,0)],y.p)
v=u.w
if(v!=null)w.push(u.dz3(v))
else w.push(u.de4())
return A.lo(A.iQ(!1,A.bs(t,t,new A.aN(C.a1,t,C.X,C.t,w,t),t,t,t,!0,!1,!0,t,t,t,t),t,y.z),x,y.I)},
de4(){var x,w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
o=A.ab(o,p,y.w).w
switch(q.a.e.a){case 0:x=q.c
x.toString
w=y.t
A.f(x,C.b,w).toString
x=y.f
v=A.h("Processing your purchase...",p,"titleTradeBuyTransactionProcessing",A.a([],x),p)
u=q.c
u.toString
A.f(u,C.b,w).toString
t=A.h("Hang tight! We\u2019re securing your tokens.",p,"messageTradeBuyTransactionProcessing",A.a([],x),p)
break
case 1:x=q.c
x.toString
w=y.t
A.f(x,C.b,w).toString
x=y.f
v=A.h("Selling your tokens...",p,"titleTradeSellTransactionProcessing",A.a([],x),p)
u=q.c
u.toString
A.f(u,C.b,w).toString
t=A.h("We\u2019re processing your sale and adding the funds to your wallet.",p,"messageTradeSellTransactionProcessing",A.a([],x),p)
break
default:t=p
v=t}o=Math.min(350,0.8*o.a.a)
x=A.C(16)
w=A.a([new A.ci(3,C.an,A.aP(218103808),new A.I(0,4),18),new A.ci(1,C.an,A.aP(436207616),new A.I(0,10),14)],y.V)
u=A.cs("assets/anims/anim_card_paying.json",p,p,p,p,p,p,!0,250)
s=q.c
s.toString
s=A.j(v,p,p,p,p,p,p,p,p,A.i(s).ok.a.B(C.y,28),C.w,p,p,p,p,p)
r=q.c
r.toString
return A.aB(A.z(p,new A.G(1/0,p,A.D(A.a([u,C.a2,s,C.A,A.j(t,p,p,p,p,p,p,p,p,A.i(r).ok.z.B(C.a6,14),C.w,p,p,p,p,p),C.aw],y.p),C.h,p,C.d,C.l,0,C.k),p),C.f,p,new A.aJ(0,o,0,1/0),new A.H(C.n,p,p,x,w,p,p,C.p),p,p,p,C.ai,C.ai,p,p,p),p,p)},
dz3(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
n=A.ab(n,o,y.w).w
switch(p.a.e.a){case 0:x=p.c
x.toString
w=y.t
A.f(x,C.b,w).toString
x=y.f
v=A.h("Purchase Complete!",o,"titleTradeBuyTransactionCompleted",A.a([],x),o)
u=p.c
u.toString
A.f(u,C.b,w).toString
w=d.e
w=B.hHs(w==null?"0":w)
u=d.w
u=u==null?o:u.c
if(u==null)u=""
t=A.h(w+" "+u+" tokens have been added to your wallet.",o,"messageTradeBuyTransactionCompleted",A.a([w,u],x),o)
break
case 1:x=p.c
x.toString
w=y.t
A.f(x,C.b,w).toString
x=y.f
v=A.h("Sale Complete!",o,"titleTradeSellTransactionCompleted",A.a([],x),o)
u=p.c
u.toString
A.f(u,C.b,w).toString
w=d.e
w=B.hHs(w==null?"0":w)
u=d.w
u=u==null?o:u.c
if(u==null)u=""
s=d.d
s="\xa5"+B.hHs(s==null?"0":s)
t=A.h(w+" "+u+" sold. "+s+" has been added to your wallet.",o,"messageTradeSellTransactionCompleted",A.a([w,u,s],x),o)
break
default:t=o
v=t}n=Math.min(350,0.8*n.a.a)
x=A.C(16)
w=A.a([new A.ci(3,C.an,A.aP(218103808),new A.I(0,4),18),new A.ci(1,C.an,A.aP(436207616),new A.I(0,10),14)],y.V)
u=A.cs("assets/anims/anim_success.json",o,o,o,o,o,o,!1,150)
s=p.c
s.toString
s=A.j(v,o,o,o,o,o,o,o,o,A.i(s).ok.a.B(C.y,28),C.w,o,o,o,o,o)
r=p.c
r.toString
r=A.j(t,o,o,o,o,o,o,o,o,A.i(r).ok.z.B(C.a6,14),C.w,o,o,o,o,o)
q=p.c
q.toString
A.f(q,C.b,y.t).toString
return A.aB(A.z(o,new A.G(1/0,o,A.D(A.a([u,C.a2,s,C.A,r,C.eJ,new A.G(1/0,o,A.br(A.j(A.h("Back to community",o,"buttonBackToCommunity",A.a([],y.f),o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new B.h8U(p),o),o)],y.p),C.h,o,C.d,C.l,0,C.k),o),C.f,o,new A.aJ(0,n,0,1/0),new A.H(C.n,o,o,x,w,o,o,C.p),o,o,o,C.ai,C.ai,o,o,o),o,o)}}
var z=a.updateTypes(["S<q,@>()","axb(b2,q)","T(I_)","I_?(q?{errorCode:@})"])
B.hvf.prototype={
$2(d,e){var x=new B.axb(A.c_9(d.P($.be(),y.U),D.WH,D.Kw,B.jvV(),d.P($.Na(),y.k),D.aDq,e,D.cZu,y.c))
d.cj(new B.hve(x))
return x},
$S:z+1}
B.hve.prototype={
$0(){this.a.a.l()},
$S:0}
B.h8V.prototype={
$1(d){return d===D.WH||d===D.Kw},
$S:z+2}
B.h8W.prototype={
$0(){this.a.w=this.b},
$S:0}
B.h8U.prototype={
$0(){var x=this.a.c
x.toString
A.ao(x).fn(new B.h8T())},
$S:0}
B.h8T.prototype={
$1(d){return d.c.a==="BrandCommunityDetailRoute"||d.gdX()},
$S:12};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(B,"jvV",1,function(){return{errorCode:null}},["$2$errorCode","$1"],["i_1",function(d){return B.i_1(d,null)}],3,0)
w(B.bkD.prototype,"ga0","E",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.q8,[B.I_,B.c2z])
w(A.a_,[B.axb,B.cI0])
v(B.bkD,B.cI0)
v(B.hvf,A.h9)
w(A.f3,[B.hve,B.h8W,B.h8U])
v(B.a0R,A.iK)
v(B.cxv,A.iU)
w(A.f2,[B.h8V,B.h8T])
x(B.cI0,A.aQ)})()
A.fc(b.typeUniverse,JSON.parse('{"a0R":{"E":[],"p":[]},"cxv":{"J":["a0R"]}}'))
var y=(function rtii(){var x=A.a9
return{U:x("lw"),V:x("R<ci>"),f:x("R<a_>"),p:x("R<p>"),P:x("S<q,@>"),w:x("ie"),t:x("ht"),N:x("q"),I:x("vp"),S:x("axb"),c:x("I_"),o:x("LZ"),k:x("TC"),z:x("@"),H:x("~")}})();(function constants(){D.cZu=new B.I_(0,"waiting")
D.aDq=new B.I_(1,"submitted")
D.WH=new B.I_(2,"completed")
D.Kw=new B.I_(3,"failed")
D.cZx=new B.c2z(0,"buy")
D.cZy=new B.c2z(1,"sell")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jV8","hM4",()=>C.ev.Ir(new B.hvf(),y.S,y.N))})()};
(a=>{a["Aurqp6P35W/HcYt8U1IKagCopfk="]=a.current})($__dart_deferred_initializers__);