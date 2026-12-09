((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dsC(d,e){return new B.bLa("MapPhotoViewerRoute",new B.aqm(null,d,e),C.P,C.P,null,"",null)},
bLa:function bLa(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aqm:function aqm(d,e,f){this.a=d
this.b=e
this.c=f},
jtk(d){var x=null
return A.kE(A.kE(A.kE(A.kE(d,$.im1(),new B.hsS(),x),$.ich(),new B.hsT(),x),$.im2(),new B.hsU(),x),$.ici(),new B.hsV(),x)},
jds(d,e){var x,w,v,u
for(x=0;w=$.iq3(),x<4;++x){v=w[x]
if(C.e.bm(d,v)){if(e.length!==0){v=C.c.gaa(e)
u=w[x]
v=v===u}else{u=v
v=!1}if(v)e.pop()
else e.push(u)
return w[x]}}return null},
jw5(d,e,f){var x,w={}
w.a=0
x=new B.hvo(w,e).$1(d)
w=x.length
return w<d.length?x+"...":x},
bqc(d,e,f){var x,w,v
if(f<=0||d.length<=f)return d
x=B.jw5(B.jtk(d),f,!0)
w=$.hwv()
w=A.cr(x,w,"__")
v=$.hvT()
w=A.cr(w,v,"**")
v=$.hww()
w=A.cr(w,v,"_")
v=$.hvU()
return A.cr(w,v,"*")},
hsS:function hsS(){},
hsT:function hsT(){},
hsU:function hsU(){},
hsV:function hsV(){},
hvo:function hvo(d,e){this.a=d
this.b=e},
aRw:function aRw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[89],B)
D=c[141]
E=c[139]
B.bLa.prototype={}
B.aqm.prototype={
j(d){return"MapPhotoViewerRouteArgs{key: "+A.d(this.a)+", images: "+A.d(this.b)+", initialPage: "+this.c+"}"},
k(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.aqm))return!1
return C.mS.aW(this.b,e.b)&&this.c===e.c},
gn(d){return C.a9.gn(this.a)^C.mS.aX(this.b)^C.m.gn(this.c)},
gbe(){return this.a}}
B.aRw.prototype={
p(d){var x=null,w=A.C(4)
return A.z(x,A.eQ(new A.c7(A.bo().at).c3(this.c,200),C.B,x,C.V,C.V,x,x,x,x,x,x,x),C.T,x,x,new A.H(C.aX,x,x,w,x,x,x,C.p),x,this.e,x,x,x,x,x,this.d)}}
var z=a.updateTypes([])
B.hsS.prototype={
$1(d){var x=$.hwv().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.hsT.prototype={
$1(d){var x=$.hvT().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.hsU.prototype={
$1(d){var x=$.hww().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.hsV.prototype={
$1(d){var x=$.hvU().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.hvo.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.d),o=this.a,n=this.b,m=d.length,l="",k=0
for(;;){if(!(o.a<n&&k<m))break
x=B.jds(C.e.bA(d,k),p)
w=x==null
v=!w
if(v){l+=x
k+=x.length}u=A.aL($.ig6().a,!0,!1,!1,!1).h9(C.e.bA(d,k))
t=u==null
if(!t){s=u.b
r=s[1]
r.toString
q=s[2]
q.toString
l+="["+A.d(this.$1(r))+"]("+q+")"
k+=s[0].length
v=!0}if(w&&t){l+=d[k];++k}if(!v)++o.a}l=C.e.xZ(l)
while(p.length!==0)l+=p.pop()
return l},
$S:22};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bLa,A.bD)
x(B.aqm,A.a_)
w(A.f2,[B.hsS,B.hsT,B.hsU,B.hsV,B.hvo])
x(B.aRw,A.X)})()
A.fc(b.typeUniverse,JSON.parse('{"bLa":{"bD":["aqm"]},"aRw":{"X":[],"p":[]}}'))
var y={d:A.a9("R<q>")};(function constants(){D.bbW=new A.bd(E.a5d,null,null,null,null)
D.arZ=new A.v(C.hx,D.bbW,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jL0","hwv",()=>A.aL("UNDERSCOREBOLDPLACEHOLDER",!0,!1,!0,!1))
x($,"jL1","im1",()=>A.aL("(__)(.*?)(__)",!0,!1,!0,!1))
x($,"jwL","hvT",()=>A.aL("ASTERISKBOLDPLACEHOLDER",!0,!1,!0,!1))
x($,"jwM","ich",()=>A.aL("(\\*\\*)(.*?)(\\*\\*)",!0,!1,!0,!1))
x($,"jL2","hww",()=>A.aL("UNDERSCOREITALICPLACEHOLDER",!0,!1,!0,!1))
x($,"jL3","im2",()=>A.aL("(_)(.*?)(_)",!0,!1,!0,!1))
x($,"jwN","hvU",()=>A.aL("ASTERISKITALICPLACEHOLDER",!0,!1,!0,!1))
x($,"jwO","ici",()=>A.aL("(\\*)(.*?)(\\*)",!0,!1,!0,!1))
x($,"jC3","ig6",()=>A.aL("^\\[([^\\[]+)\\]\\(([^)]+)\\)",!0,!1,!1,!1))
x($,"jSg","iq3",()=>A.a([$.hvT().a,$.hwv().a,$.hvU().a,$.hww().a],y.d))})()};
(a=>{a["Yz31QXx4ZZxntv13jsF7ijNio0Q="]=a.current})($__dart_deferred_initializers__);