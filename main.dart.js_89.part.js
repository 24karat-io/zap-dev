((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dxp(d,e){return new B.bOf("MapPhotoViewerRoute",new B.ars(null,d,e),C.P,C.P,null,"",null)},
bOf:function bOf(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ars:function ars(d,e,f){this.a=d
this.b=e
this.c=f},
jFs(d){var x=null
return A.kh(A.kh(A.kh(A.kh(d,$.itR(),new B.hz2(),x),$.ik2(),new B.hz3(),x),$.itS(),new B.hz4(),x),$.ik3(),new B.hz5(),x)},
jo1(d,e){var x,w,v,u
for(x=0;w=$.ixW(),x<4;++x){v=w[x]
if(C.e.be(d,v)){if(e.length!==0){v=C.c.ga9(e)
u=w[x]
v=v===u}else{u=v
v=!1}if(v)e.pop()
else e.push(u)
return w[x]}}return null},
jIf(d,e,f){var x,w={}
w.a=0
x=new B.hBI(w,e).$1(d)
w=x.length
return w<d.length?x+"...":x},
bt3(d,e,f){var x,w,v
if(f<=0||d.length<=f)return d
x=B.jIf(B.jFs(d),f,!0)
w=$.hCR()
w=A.cj(x,w,"__")
v=$.hCd()
w=A.cj(w,v,"**")
v=$.hCS()
w=A.cj(w,v,"_")
v=$.hCe()
return A.cj(w,v,"*")},
hz2:function hz2(){},
hz3:function hz3(){},
hz4:function hz4(){},
hz5:function hz5(){},
hBI:function hBI(d,e){this.a=d
this.b=e},
aTu:function aTu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[89],B)
D=c[140]
E=c[138]
B.bOf.prototype={}
B.ars.prototype={
j(d){return"MapPhotoViewerRouteArgs{key: "+A.c(this.a)+", images: "+A.c(this.b)+", initialPage: "+this.c+"}"},
k(d,e){if(e==null)return!1
if(this===e)return!0
if(!(e instanceof B.ars))return!1
return C.mW.aS(this.b,e.b)&&this.c===e.c},
gn(d){return C.ac.gn(this.a)^C.mW.aT(this.b)^C.l.gn(this.c)},
gbc(){return this.a}}
B.aTu.prototype={
p(d){var x=null,w=A.C(4)
return A.z(x,A.f5(new A.ci(A.bs().at).cd(this.c,200),C.B,x,C.V,C.V,x,x,x,x,x,x,x),C.S,x,x,new A.H(C.b3,x,x,w,x,x,x,C.p),x,this.e,x,x,x,x,x,this.d)}}
var z=a.updateTypes([])
B.hz2.prototype={
$1(d){var x=$.hCR().a
return x+A.c(d.h(0,2))+x},
$S:35}
B.hz3.prototype={
$1(d){var x=$.hCd().a
return x+A.c(d.h(0,2))+x},
$S:35}
B.hz4.prototype={
$1(d){var x=$.hCS().a
return x+A.c(d.h(0,2))+x},
$S:35}
B.hz5.prototype={
$1(d){var x=$.hCe().a
return x+A.c(d.h(0,2))+x},
$S:35}
B.hBI.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.d),o=this.a,n=this.b,m=d.length,l="",k=0
for(;;){if(!(o.a<n&&k<m))break
x=B.jo1(C.e.bB(d,k),p)
w=x==null
v=!w
if(v){l+=x
k+=x.length}u=A.aL($.inR().a,!0,!1,!1,!1).hu(C.e.bB(d,k))
t=u==null
if(!t){s=u.b
r=s[1]
r.toString
q=s[2]
q.toString
l+="["+A.c(this.$1(r))+"]("+q+")"
k+=s[0].length
v=!0}if(w&&t){l+=d[k];++k}if(!v)++o.a}l=C.e.wV(l)
while(p.length!==0)l+=p.pop()
return l},
$S:21};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.bOf,A.bH)
x(B.ars,A.Z)
w(A.f8,[B.hz2,B.hz3,B.hz4,B.hz5,B.hBI])
x(B.aTu,A.W)})()
A.fi(b.typeUniverse,JSON.parse('{"bOf":{"bH":["ars"]},"aTu":{"W":[],"p":[]}}'))
var y={d:A.a8("R<q>")};(function constants(){D.bfp=new A.bb(E.a6v,null,null,null,null,null)
D.ata=new A.v(C.hC,D.bfp,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"jXo","hCR",()=>A.aL("UNDERSCOREBOLDPLACEHOLDER",!0,!1,!0,!1))
x($,"jXp","itR",()=>A.aL("(__)(.*?)(__)",!0,!1,!0,!1))
x($,"jJ0","hCd",()=>A.aL("ASTERISKBOLDPLACEHOLDER",!0,!1,!0,!1))
x($,"jJ1","ik2",()=>A.aL("(\\*\\*)(.*?)(\\*\\*)",!0,!1,!0,!1))
x($,"jXq","hCS",()=>A.aL("UNDERSCOREITALICPLACEHOLDER",!0,!1,!0,!1))
x($,"jXr","itS",()=>A.aL("(_)(.*?)(_)",!0,!1,!0,!1))
x($,"jJ2","hCe",()=>A.aL("ASTERISKITALICPLACEHOLDER",!0,!1,!0,!1))
x($,"jJ3","ik3",()=>A.aL("(\\*)(.*?)(\\*)",!0,!1,!0,!1))
x($,"jOl","inR",()=>A.aL("^\\[([^\\[]+)\\]\\(([^)]+)\\)",!0,!1,!1,!1))
x($,"k3M","ixW",()=>A.a([$.hCd().a,$.hCR().a,$.hCe().a,$.hCS().a],y.d))})()};
(a=>{a["ykKGr024Y9e2DS4q2ONc8hvUS2E="]=a.current})($__dart_deferred_initializers__);