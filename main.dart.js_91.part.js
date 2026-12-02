((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dsx(d,e){return new B.bL1("MapPhotoViewerRoute",new B.aqe(null,d,e),C.P,C.P,null,"",null)},
bL1:function bL1(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aqe:function aqe(d,e,f){this.a=d
this.b=e
this.c=f},
jss(d){var x=null
return A.kE(A.kE(A.kE(A.kE(d,$.ilx(),new B.hsr(),x),$.ibM(),new B.hss(),x),$.ily(),new B.hst(),x),$.ibN(),new B.hsu(),x)},
jcK(d,e){var x,w,v,u
for(x=0;w=$.ipz(),x<4;++x){v=w[x]
if(C.e.bm(d,v)){if(e.length!==0){v=C.c.gaa(e)
u=w[x]
v=v===u}else{u=v
v=!1}if(v)e.pop()
else e.push(u)
return w[x]}}return null},
jvd(d,e,f){var x,w={}
w.a=0
x=new B.huY(w,e).$1(d)
w=x.length
return w<d.length?x+"...":x},
bq4(d,e,f){var x,w,v
if(f<=0||d.length<=f)return d
x=B.jvd(B.jss(d),f,!0)
w=$.hw4()
w=A.cr(x,w,"__")
v=$.hvs()
w=A.cr(w,v,"**")
v=$.hw5()
w=A.cr(w,v,"_")
v=$.hvt()
return A.cr(w,v,"*")},
hsr:function hsr(){},
hss:function hss(){},
hst:function hst(){},
hsu:function hsu(){},
huY:function huY(d,e){this.a=d
this.b=e},
aRq:function aRq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[89],B)
D=c[141]
E=c[139]
B.bL1.prototype={}
B.aqe.prototype={
j(d){return"MapPhotoViewerRouteArgs{key: "+A.d(this.a)+", images: "+A.d(this.b)+", initialPage: "+this.c+"}"},
k(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.aqe))return!1
return C.mT.aW(this.b,e.b)&&this.c===e.c},
gn(d){return C.a9.gn(this.a)^C.mT.aX(this.b)^C.m.gn(this.c)},
gbe(){return this.a}}
B.aRq.prototype={
p(d){var x=null,w=A.C(4)
return A.z(x,A.eQ(new A.c6(A.bo().at).c3(this.c,200),C.B,x,C.V,C.V,x,x,x,x,x,x,x),C.T,x,x,new A.H(C.aX,x,x,w,x,x,x,C.p),x,this.e,x,x,x,x,x,this.d)}}
var z=a.updateTypes([])
B.hsr.prototype={
$1(d){var x=$.hw4().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.hss.prototype={
$1(d){var x=$.hvs().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.hst.prototype={
$1(d){var x=$.hw5().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.hsu.prototype={
$1(d){var x=$.hvt().a
return x+A.d(d.h(0,2))+x},
$S:39}
B.huY.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.d),o=this.a,n=this.b,m=d.length,l="",k=0
for(;;){if(!(o.a<n&&k<m))break
x=B.jcK(C.e.bA(d,k),p)
w=x==null
v=!w
if(v){l+=x
k+=x.length}u=A.aL($.ifB().a,!0,!1,!1,!1).h7(C.e.bA(d,k))
t=u==null
if(!t){s=u.b
r=s[1]
r.toString
q=s[2]
q.toString
l+="["+A.d(this.$1(r))+"]("+q+")"
k+=s[0].length
v=!0}if(w&&t){l+=d[k];++k}if(!v)++o.a}l=C.e.xU(l)
while(p.length!==0)l+=p.pop()
return l},
$S:22};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bL1,A.bD)
x(B.aqe,A.Z)
w(A.f0,[B.hsr,B.hss,B.hst,B.hsu,B.huY])
x(B.aRq,A.X)})()
A.fb(b.typeUniverse,JSON.parse('{"bL1":{"bD":["aqe"]},"aRq":{"X":[],"p":[]}}'))
var y={d:A.a9("R<q>")};(function constants(){D.bbB=new A.bf(E.a55,null,null,null,null)
D.arT=new A.v(C.hw,D.bbB,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jK9","hw4",()=>A.aL("UNDERSCOREBOLDPLACEHOLDER",!0,!1,!0,!1))
x($,"jKa","ilx",()=>A.aL("(__)(.*?)(__)",!0,!1,!0,!1))
x($,"jvT","hvs",()=>A.aL("ASTERISKBOLDPLACEHOLDER",!0,!1,!0,!1))
x($,"jvU","ibM",()=>A.aL("(\\*\\*)(.*?)(\\*\\*)",!0,!1,!0,!1))
x($,"jKb","hw5",()=>A.aL("UNDERSCOREITALICPLACEHOLDER",!0,!1,!0,!1))
x($,"jKc","ily",()=>A.aL("(_)(.*?)(_)",!0,!1,!0,!1))
x($,"jvV","hvt",()=>A.aL("ASTERISKITALICPLACEHOLDER",!0,!1,!0,!1))
x($,"jvW","ibN",()=>A.aL("(\\*)(.*?)(\\*)",!0,!1,!0,!1))
x($,"jBb","ifB",()=>A.aL("^\\[([^\\[]+)\\]\\(([^)]+)\\)",!0,!1,!1,!1))
x($,"jRp","ipz",()=>A.a([$.hvs().a,$.hw4().a,$.hvt().a,$.hw5().a],y.d))})()};
(a=>{a["X0X07r3bKH652vBYX+DLWgXupGY="]=a.current})($__dart_deferred_initializers__);