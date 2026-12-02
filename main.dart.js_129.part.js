((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
hZw(d,e){if(d==="failed"||d==="error"||d==="cancelled"||e!=null)return D.Kw
if(d==="submitted")return D.aDf
if(d==="completed")return D.Wy
return null},
HZ:function HZ(d,e){this.a=d
this.b=e},
ax4:function ax4(d){this.a=d},
iVn(d){switch(d){case"BUY":return D.cZ8
case"SELL":return D.cZ9
default:throw A.B(A.bK("Invalid TradeType value: "+d,null))}},
c2s:function c2s(d,e){this.a=d
this.b=e},
jv3(d){if(d==null)return null
return B.iVn(d)},
bku:function bku(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cHS:function cHS(){},
huP:function huP(){},
huO:function huO(d){this.a=d},
iVm(d,e,f){return new B.a0O(e,f,d)},
a0O:function a0O(d,e,f){this.d=d
this.e=e
this.a=f},
cxm:function cxm(){var _=this
_.w=null
_.d=$
_.c=_.a=null},
h8u:function h8u(){},
h8v:function h8v(d,e){this.a=d
this.b=e},
h8t:function h8t(d){this.a=d},
h8s:function h8s(){},
hGY(d){var x=d.split("."),w=x.length,v=w!==0?x[0]:"0",u=w>=2?x[1]:null,t=A.co(v,null),s=A.c4(t==null?0:t)
if(u!=null)return s+"."+C.e.ar(u,0,Math.min(u.length,9))
else return s}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[42],B)
D=c[157]
B.HZ.prototype={
U(){return"TradeTransactionState."+this.b}}
B.ax4.prototype={}
B.c2s.prototype={
U(){return"TradeType."+this.b},
j(d){switch(this.a){case 0:return"BUY"
case 1:return"SELL"}}}
B.bku.prototype={
E(){var x,w,v=this,u=v.f
u=u==null?null:u.j(0)
x=v.r
x=x==null?null:x.c7()
w=v.w
w=w==null?null:A.q7(w)
return A.u(["id",v.a,"user_id",v.b,"unit_price",v.c,"amount_fiat",v.d,"qty_token",v.e,"side",u,"created_at",x,"token",w],y.N,y.z)},
k(d,e){var x,w,v,u=this
if(e==null)return!1
if(u!==e){x=!1
if(J.a6(e)===A.x(u))if(e instanceof B.bku){w=e.a==u.a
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
return A.a_(A.x(x),x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){var x=this
return"TradingTransaction(id: "+A.d(x.a)+", userId: "+A.d(x.b)+", unitPrice: "+A.d(x.c)+", amountFiat: "+A.d(x.d)+", qtyToken: "+A.d(x.e)+", side: "+A.d(x.f)+", createdAt: "+A.d(x.r)+", token: "+A.d(x.w)+")"},
gb_(){return this.a}}
B.cHS.prototype={}
B.a0O.prototype={
H(){return new B.cxm()},
gbC(){return this.e}}
B.cxm.prototype={
M(){this.S()
this.a7N()},
a7N(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$a7N=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:j=u.gu()
i=j.v($.hLA().$1(u.a.d),y.S).a.x
x=3
return A.e(new A.U(i,i.$ti.i("U<1>")).hl(0,new B.h8u()),$async$a7N)
case 3:if(e===D.Kw){x=1
break}x=4
return A.e(j.v($.bd(),y.U).mv("  query TradingTradeByTransactionId($transactionId: String!) {\n    tradingTradeByTransactionId(transaction_id: $transactionId) {\n      id\n      user_id\n      unit_price\n      amount_fiat\n      qty_token\n      side\n      created_at\n      token {\n        id\n        symbol\n        name\n        img\n        community {\n          id\n        }\n      }\n    }\n  }\n",A.u(["transactionId",u.a.d],y.N,y.z)),$async$a7N)
case 4:t=e
if(t!=null&&t.h(0,"tradingTradeByTransactionId")!=null){i=t.h(0,"tradingTradeByTransactionId")
s=A.N(i.h(0,"id"))
r=A.N(i.h(0,"user_id"))
q=A.N(i.h(0,"unit_price"))
p=A.N(i.h(0,"amount_fiat"))
o=A.N(i.h(0,"qty_token"))
n=B.jv3(A.N(i.h(0,"side")))
m=A.N(i.h(0,"created_at"))
m=m!=null?A.dL(m).cX():null
i=i.h(0,"token")==null?null:A.rw(y.P.a(i.h(0,"token")))
if(i==null)l=null
else{k=i.w
l=k==null?null:k.a}if(l!=null)j.v($.bqB().$1(l),y.o).an()
u.t(new B.h8v(u,new B.bku(s,r,q,p,o,n,m,i)))}case 1:return A.m(v,w)}})
return A.n($async$a7N,w)},
p(d){var x,w,v,u=this,t=null
u.gu().P($.hLA().$1(u.a.d),y.S)
x=C.fx.ne(t)
w=A.a([A.f8(0,A.bv("assets/images/bg_trade_transaction.svg",t,t,t,C.al,t,t,t),t,0,0,0)],y.p)
v=u.w
if(v!=null)w.push(u.dyk(v))
else w.push(u.ddq())
return A.lo(A.iP(!1,A.bs(t,t,new A.aN(C.a2,t,C.X,C.t,w,t),t,t,t,!0,!1,!0,t,t,t,t),t,y.z),x,y.I)},
ddq(){var x,w,v,u,t,s,r,q=this,p=null,o=q.c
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
return A.aA(A.z(p,new A.G(1/0,p,A.D(A.a([u,C.a1,s,C.A,A.j(t,p,p,p,p,p,p,p,p,A.i(r).ok.z.B(C.a6,14),C.w,p,p,p,p,p),C.at],y.p),C.h,p,C.d,C.l,0,C.k),p),C.f,p,new A.aI(0,o,0,1/0),new A.H(C.n,p,p,x,w,p,p,C.p),p,p,p,C.ah,C.ah,p,p,p),p,p)},
dyk(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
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
w=B.hGY(w==null?"0":w)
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
w=B.hGY(w==null?"0":w)
u=d.w
u=u==null?o:u.c
if(u==null)u=""
s=d.d
s="\xa5"+B.hGY(s==null?"0":s)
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
return A.aA(A.z(o,new A.G(1/0,o,A.D(A.a([u,C.a1,s,C.A,r,C.eH,new A.G(1/0,o,A.br(A.j(A.h("Back to community",o,"buttonBackToCommunity",A.a([],y.f),o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new B.h8t(p),o),o)],y.p),C.h,o,C.d,C.l,0,C.k),o),C.f,o,new A.aI(0,n,0,1/0),new A.H(C.n,o,o,x,w,o,o,C.p),o,o,o,C.ah,C.ah,o,o,o),o,o)}}
var z=a.updateTypes(["S<q,@>()","ax4(b2,q)","T(HZ)","HZ?(q?{errorCode:@})"])
B.huP.prototype={
$2(d,e){var x=new B.ax4(A.c_2(d.P($.bd(),y.U),D.Wy,D.Kw,B.jv2(),d.P($.N6(),y.k),D.aDf,e,D.cZ5,y.c))
d.cj(new B.huO(x))
return x},
$S:z+1}
B.huO.prototype={
$0(){this.a.a.l()},
$S:0}
B.h8u.prototype={
$1(d){return d===D.Wy||d===D.Kw},
$S:z+2}
B.h8v.prototype={
$0(){this.a.w=this.b},
$S:0}
B.h8t.prototype={
$0(){var x=this.a.c
x.toString
A.ao(x).fm(new B.h8s())},
$S:0}
B.h8s.prototype={
$1(d){return d.c.a==="BrandCommunityDetailRoute"||d.gdX()},
$S:12};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(B,"jv2",1,function(){return{errorCode:null}},["$2$errorCode","$1"],["hZw",function(d){return B.hZw(d,null)}],3,0)
w(B.bku.prototype,"ga0","E",0)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.q8,[B.HZ,B.c2s])
w(A.Z,[B.ax4,B.cHS])
v(B.bku,B.cHS)
v(B.huP,A.h9)
w(A.f1,[B.huO,B.h8v,B.h8t])
v(B.a0O,A.iJ)
v(B.cxm,A.iU)
w(A.f0,[B.h8u,B.h8s])
x(B.cHS,A.aQ)})()
A.fb(b.typeUniverse,JSON.parse('{"a0O":{"E":[],"p":[]},"cxm":{"J":["a0O"]}}'))
var y=(function rtii(){var x=A.a9
return{U:x("lw"),V:x("R<ci>"),f:x("R<Z>"),p:x("R<p>"),P:x("S<q,@>"),w:x("ie"),t:x("hs"),N:x("q"),I:x("vp"),S:x("ax4"),c:x("HZ"),o:x("LU"),k:x("TC"),z:x("@"),H:x("~")}})();(function constants(){D.cZ5=new B.HZ(0,"waiting")
D.aDf=new B.HZ(1,"submitted")
D.Wy=new B.HZ(2,"completed")
D.Kw=new B.HZ(3,"failed")
D.cZ8=new B.c2s(0,"buy")
D.cZ9=new B.c2s(1,"sell")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jUh","hLA",()=>C.eu.Iq(new B.huP(),y.S,y.N))})()};
(a=>{a["a232/ywl1o825J87wNcvosunXJc="]=a.current})($__dart_deferred_initializers__);