((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,D,B={bRo:function bRo(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},arm:function arm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
irx(d,e,f){return new B.VM(f,d,e)},
VM:function VM(d,e,f){this.d=d
this.e=e
this.a=f},
b5f:function b5f(){this.d=$
this.c=this.a=null},
eqO:function eqO(d,e){this.a=d
this.b=e},
eqL:function eqL(){},
eqM:function eqM(d){this.a=d},
eqN:function eqN(d){this.a=d}},E
J=c[1]
A=c[0]
C=c[2]
D=c[67]
B=a.updateHolder(c[4],B)
E=c[68]
B.bRo.prototype={}
B.arm.prototype={
j(d){var x=this
return"NewMapStoreEditRouteArgs{key: "+A.d(x.a)+", place: "+x.b.j(0)+", tokenId: "+A.d(x.c)+", communityId: "+A.d(x.d)+"}"},
k(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(!(e instanceof B.arm))return!1
return x.b.k(0,e.b)&&x.c==e.c&&x.d==e.d},
gn(d){var x=this
return C.a9.gn(x.a)^x.b.gn(0)^J.av(x.c)^J.av(x.d)},
gbe(){return this.a}}
B.VM.prototype={
H(){return new B.b5f()}}
B.b5f.prototype={
p(d){return new D.adx(this.gd9g(),new B.eqO(this,d),this.gcnA(),null)},
Pf(d,e,f){return this.cnB(d,e,f)},
cnB(d,e,f){var x=0,w=A.o(y.e),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Pf=A.k(function(g,a0){if(g===1){t.push(a0)
x=u}for(;;)switch(x){case 0:m=e.a
l=e.d
k=l==null
j=k?null:l.a
i=k?null:l.b
x=m!=null&&j!=null&&i!=null?3:5
break
case 3:r=s.gv().A($.hLT(),y.m)
if(!f)A.cg(d)
u=7
l=A.jt(j,i)
k=s.a
o=k.d
x=10
return A.e(r.Ff(l,m,k.e,o),$async$Pf)
case 10:q=a0
x=11
return A.e(A.aU(),$async$Pf)
case 11:if(J.bB(q)){A.aI(null,!1,new B.eqL(),d,!1,!0,y.b)
v=!1
x=1
break}else{v=!0
x=1
break}u=2
x=9
break
case 7:u=6
h=t.pop()
p=A.M(h)
x=12
return A.e(A.aU(),$async$Pf)
case 12:A.aI(null,!0,new B.eqM(p),d,!1,!0,y.b)
v=!1
x=1
break
x=9
break
case 6:x=2
break
case 9:x=4
break
case 5:x=f?13:14
break
case 13:x=15
return A.e(A.aU(),$async$Pf)
case 15:case 14:A.aI(null,!0,new B.eqN(d),d,!1,!0,y.b)
v=!1
x=1
break
case 4:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Pf,w)},
btQ(d){var x,w,v=this.c
v.toString
v=A.ao(v)
x=this.a
w=x.d
x=x.e
v.ah(new B.bRo("NewMapStoreEditRoute",new B.arm(null,d,w,x),C.P,C.P,null,"",null),y.x)}}
var z=a.updateTypes(["aF<T>(y,mO,T)","~(mO)","DC(y)"])
B.eqO.prototype={
$0(){var x=0,w=A.o(y.v),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(A.ao(v.b).ah(D.hAY(),y.F),$async$$0)
case 2:u=e
if(u!=null)v.a.btQ(u)
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:5}
B.eqL.prototype={
$1(d){return new E.DC(null)},
$S:z+2}
B.eqM.prototype={
$1(d){var x=null
return new A.c6(x,J.a4(this.a),x,x,x,x,x)},
$S:8}
B.eqN.prototype={
$1(d){var x,w,v=null,u=this.a,t=y.q
A.f(u,C.b,t).toString
x=y.h
w=A.h("Invalid Address",v,"titleInvalidAddress",A.a([],x),v)
A.f(u,C.b,t).toString
return new A.c6(w,A.h("This address doesn\u2019t seem valid. Please choose a different location.",v,"messageInvalidAddress",A.a([],x),v),v,v,v,v,v)},
$S:8};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_1u
var v
x(v=B.b5f.prototype,"gcnA",0,3,null,["$3"],["Pf"],0,0,0)
w(v,"gd9g","btQ",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bRo,A.bD)
x(B.arm,A.a_)
x(B.VM,A.iK)
x(B.b5f,A.iU)
x(B.eqO,A.f3)
w(A.f2,[B.eqL,B.eqM,B.eqN])})()
A.fc(b.typeUniverse,JSON.parse('{"bRo":{"bD":["arm"]},"VM":{"E":[],"p":[]},"b5f":{"J":["VM"]}}'))
var y={F:A.a9("mO"),h:A.a9("R<a_>"),m:A.a9("ZE"),q:A.a9("ht"),e:A.a9("T"),b:A.a9("@"),x:A.a9("a_?"),v:A.a9("~")}};
(a=>{a["zS3zKuD2PclkHXXgEr627Rze2Z0="]=a.current})($__dart_deferred_initializers__);