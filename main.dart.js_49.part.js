((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,D,B={bUB:function bUB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},asu:function asu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
izr(d,e,f){return new B.Ws(f,d,e)},
Ws:function Ws(d,e,f){this.d=d
this.e=e
this.a=f},
b7B:function b7B(){this.d=$
this.c=this.a=null},
ewJ:function ewJ(d,e){this.a=d
this.b=e},
ewG:function ewG(){},
ewH:function ewH(d){this.a=d},
ewI:function ewI(d){this.a=d}},E
J=c[1]
A=c[0]
C=c[2]
D=c[67]
B=a.updateHolder(c[4],B)
E=c[68]
B.bUB.prototype={}
B.asu.prototype={
j(d){var x=this
return"NewMapStoreEditRouteArgs{key: "+A.c(x.a)+", place: "+x.b.j(0)+", tokenId: "+A.c(x.c)+", communityId: "+A.c(x.d)+"}"},
k(d,e){var x=this
if(e==null)return!1
if(x===e)return!0
if(!(e instanceof B.asu))return!1
return x.b.k(0,e.b)&&x.c==e.c&&x.d==e.d},
gn(d){var x=this
return C.ac.gn(x.a)^x.b.gn(0)^J.av(x.c)^J.av(x.d)},
gbc(){return this.a}}
B.Ws.prototype={
H(){return new B.b7B()}}
B.b7B.prototype={
p(d){return new D.aem(this.gdbo(),new B.ewJ(this,d),this.gcpL(),null)},
KM(d,e,f){return this.cpM(d,e,f)},
cpM(d,e,f){var x=0,w=A.o(y.e),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$KM=A.k(function(g,a0){if(g===1){t.push(a0)
x=u}for(;;)switch(x){case 0:m=e.a
l=e.d
k=l==null
j=k?null:l.a
i=k?null:l.b
x=m!=null&&j!=null&&i!=null?3:5
break
case 3:r=s.a.e
x=r==null?6:7
break
case 6:x=f?8:9
break
case 8:x=10
return A.e(A.aU(),$async$KM)
case 10:case 9:v=!0
x=1
break
case 7:q=s.gA().v($.hSF(),y.m)
if(!f)A.cf(d)
u=12
x=15
return A.e(q.Fw(r,m),$async$KM)
case 15:p=a0
x=16
return A.e(A.aU(),$async$KM)
case 16:if(d.e==null){v=!1
x=1
break}if(p!=null){A.aJ(null,!1,new B.ewG(),d,!1,!0,y.b)
v=!1
x=1
break}v=!0
x=1
break
u=2
x=14
break
case 12:u=11
h=t.pop()
o=A.L(h)
x=17
return A.e(A.aU(),$async$KM)
case 17:if(d.e==null){v=!1
x=1
break}A.aJ(null,!0,new B.ewH(o),d,!1,!0,y.b)
v=!1
x=1
break
x=14
break
case 11:x=2
break
case 14:x=4
break
case 5:x=f?18:19
break
case 18:x=20
return A.e(A.aU(),$async$KM)
case 20:case 19:if(d.e==null){v=!1
x=1
break}A.aJ(null,!0,new B.ewI(d),d,!1,!0,y.b)
v=!1
x=1
break
case 4:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$KM,w)},
bvF(d){var x,w,v=this.c
v.toString
v=A.au(v)
x=this.a
w=x.d
x=x.e
v.ah(new B.bUB("NewMapStoreEditRoute",new B.asu(null,d,w,x),C.P,C.P,null,"",null),y.x)}}
var z=a.updateTypes(["aF<T>(y,mT,T)","~(mT)","E2(y)"])
B.ewJ.prototype={
$0(){var x=0,w=A.o(y.v),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.e(A.au(v.b).ah(D.hHq(),y.F),$async$$0)
case 2:u=e
if(u!=null)v.a.bvF(u)
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:5}
B.ewG.prototype={
$1(d){return new E.E2(null)},
$S:z+2}
B.ewH.prototype={
$1(d){var x=null
return new A.c6(x,J.a4(this.a),x,x,x,x,x)},
$S:8}
B.ewI.prototype={
$1(d){var x,w,v=null,u=this.a,t=y.q
A.h(u,C.b,t).toString
x=y.h
w=A.f("Invalid Address",v,"titleInvalidAddress",A.a([],x),v)
A.h(u,C.b,t).toString
return new A.c6(w,A.f("This address doesn\u2019t seem valid. Please choose a different location.",v,"messageInvalidAddress",A.a([],x),v),v,v,v,v,v)},
$S:8};(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_1u
var v
x(v=B.b7B.prototype,"gcpL",0,3,null,["$3"],["KM"],0,0,0)
w(v,"gdbo","bvF",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bUB,A.bH)
x(B.asu,A.Z)
x(B.Ws,A.iS)
x(B.b7B,A.j_)
x(B.ewJ,A.fd)
w(A.f8,[B.ewG,B.ewH,B.ewI])})()
A.fi(b.typeUniverse,JSON.parse('{"bUB":{"bH":["asu"]},"Ws":{"E":[],"p":[]},"b7B":{"K":["Ws"]}}'))
var y={F:A.a8("mT"),h:A.a8("R<Z>"),m:A.a8("a_j"),q:A.a8("hs"),e:A.a8("T"),b:A.a8("@"),x:A.a8("Z?"),v:A.a8("~")}};
(a=>{a["n2KNFNKAkReBjL1NLn3Z2bLzoAA="]=a.current})($__dart_deferred_initializers__);