((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={xT:function xT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},dsw:function dsw(d,e,f){this.a=d
this.b=e
this.c=f},dst:function dst(d,e){this.a=d
this.b=e},dsu:function dsu(d,e){this.a=d
this.b=e},dsv:function dsv(d,e){this.a=d
this.b=e},a1T:function a1T(d,e){this.a=d
this.b=e},cDj:function cDj(){},hqi:function hqi(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[96],B)
B.xT.prototype={
ath(d,e){return this.cB_(d,e)},
cB_(d,e){var x=0,w=A.o(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$ath=A.k(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:k=s.d
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}u=4
o=y.y
x=7
return A.e(k.bl(new B.dsw(s,d,e),o),$async$ath)
case 7:r=g
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}n=r
if(n==null)n=null
else{n=J.Y(n,"userPermission")
n=n==null?null:J.Y(n,"map")}if(n!=null){n=r
n.toString
n=J.Y(J.Y(n,"userPermission"),"map")
m=n.h(0,"event")==null?null:A.emL(o.a(n.h(0,"event")))
q=new B.a1T(m,n.h(0,"store")==null?null:A.emL(o.a(n.h(0,"store"))))
A.an(s.a,q,k)}u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.M(j)
if(!(!k.b&&(k.a.a.a.a&30)===0)){x=1
break}A.aq().$1(J.a4(p))
A.an(s.a,new B.a1T(null,null),k)
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$ath,w)},
Xl(d,e){return this.cAw(d,e)},
cAw(a1,a2){var x=0,w=A.o(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Xl=A.k(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e={}
d=s.d
if(!(!d.b&&(d.a.a.a.a&30)===0)){x=1
break}e.a=null
u=4
j=null
x=a1!=null?7:9
break
case 7:x=10
return A.e(d.bl(new B.dst(s,a1),y.y),$async$Xl)
case 10:r=a4
if(!(!d.b&&(d.a.a.a.a&30)===0)){x=1
break}i=r
h=null
if(i==null)i=h
else{i=J.Y(i,"community")
if(i==null)i=h
else{i=J.Y(i,"brand")
i=i==null?null:J.Y(i,"id")}}if(i!=null){j=r
j.toString
g=J.Y(J.Y(J.Y(j,"community"),"brand"),"id")
e.a=g
j=g}x=8
break
case 9:x=a2!=null?11:12
break
case 11:x=13
return A.e(d.bl(new B.dsu(s,a2),y.y),$async$Xl)
case 13:q=a4
if(!(!d.b&&(d.a.a.a.a&30)===0)){x=1
break}i=q
h=null
if(i==null)i=h
else{i=J.Y(i,"token")
if(i==null)i=h
else{i=J.Y(i,"brand")
i=i==null?null:J.Y(i,"id")}}if(i!=null){j=q
j.toString
g=J.Y(J.Y(J.Y(j,"token"),"brand"),"id")
e.a=g
j=g}case 12:case 8:if(j==null){A.an(s.b,!1,d)
x=1
break}j=y.y
x=14
return A.e(d.bl(new B.dsv(e,s),j),$async$Xl)
case 14:p=a4
if(!(!d.b&&(d.a.a.a.a&30)===0)){x=1
break}if(p!=null&&p.h(0,"brand")!=null){o=p.h(0,"brand")
n=j.a(J.Y(o,"roles"))
m=J.t(J.Y(n,"admin"),!0)
if(m)A.an(s.b,!0,d)}u=2
x=6
break
case 4:u=3
a0=t.pop()
l=A.M(a0)
k=A.aM(a0)
if(!(!d.b&&(d.a.a.a.a&30)===0)){x=1
break}A.cX(l,k,"[GraphQL] "+("brand(id: "+A.d(e.a)))
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Xl,w)},
l(){this.d.l()
this.a.O()
this.b.O()}}
B.a1T.prototype={
E(){var x,w=this.a
w=w==null?null:A.b4R(w)
x=this.b
return A.u(["event",w,"store",x==null?null:A.b4R(x)],y.w,y.b)},
k(d,e){var x,w,v,u=this
if(e==null)return!1
if(u!==e){x=!1
if(J.a6(e)===A.x(u))if(e instanceof B.a1T){w=e.a
v=u.a
if(w==v||J.t(w,v)){x=e.b
w=u.b
x=x==w||J.t(x,w)}}}else x=!0
return x},
gn(d){return A.a_(A.x(this),this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)},
j(d){return"MapPermissionConfig(event: "+A.d(this.a)+", store: "+A.d(this.b)+")"},
$im7:1}
B.cDj.prototype={}
var z=a.updateTypes(["~()","S<q,@>()","xT(b2,cM)"])
B.dsw.prototype={
$0(){var x=this.a
return A.bU(x.c,"  query UserPermission($communityId: String, $tokenId: String) {\n    userPermission(community_id: $communityId, token_id: $tokenId) {\n      map {\n        event {\n          comment\n          create\n          view\n          vote\n        }\n        store {\n          comment\n          create\n          view\n          vote\n        }\n      }\n    }\n  }\n",C.ap,x.d,A.u(["communityId",this.b,"tokenId",this.c],y.w,y.b))},
$S:7}
B.dst.prototype={
$0(){var x=this.a
return A.bU(x.c,"  query Community($communityId: String!) {\n    community(id: $communityId) {\n      brand {\n        id\n        img\n        name\n      }\n    }\n  }\n",null,x.d,A.u(["communityId",this.b],y.w,y.b))},
$S:7}
B.dsu.prototype={
$0(){var x=this.a
return A.bU(x.c,"  query Token($tokenId: ID) {\n    token(id: $tokenId) {\n      brand {\n        id\n        img\n        name\n      }\n    }\n  }\n",null,x.d,A.u(["tokenId",this.b],y.w,y.b))},
$S:7}
B.dsv.prototype={
$0(){var x=this.b
return A.bU(x.c,"  query Brand($brandId: String!) {\n    brand(id: $brandId) {\n      roles {\n        admin\n        creator\n        tester\n      }\n    }\n  }\n",C.ap,x.d,A.u(["brandId",this.a.a],y.w,y.b))},
$S:7}
B.hqi.prototype={
$2(d,e){var x=d.P($.bd(),y.A),w=$.at,v=e.b,u=e.a,t=new B.xT(A.be(null,null,y.C),A.c3(!1,!1,y.e),x,new A.dF(new A.dH(new A.aw(new A.ah(w,y.E),y.D))))
t.ath(v,u)
t.Xl(v,u)
d.cj(t.gaQ())
return t},
$S:z+2};(function installTearOffs(){var x=a._instance_0u
x(B.xT.prototype,"gaQ","l",0)
x(B.a1T.prototype,"ga0","E",1)})();(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(A.Z,[B.xT,B.cDj])
w(A.f1,[B.dsw,B.dst,B.dsu,B.dsv])
v(B.a1T,B.cDj)
v(B.hqi,A.h9)
x(B.cDj,A.aQ)})()
A.fb(b.typeUniverse,JSON.parse('{"a1T":{"m7":[]}}'))
var y={A:A.a9("lw"),C:A.a9("m7"),y:A.a9("S<q,@>"),w:A.a9("q"),D:A.a9("aw<~>"),E:A.a9("ah<~>"),e:A.a9("T"),b:A.a9("@"),v:A.a9("~")};(function lazyInitializers(){var x=a.lazyFinal
x($,"jS3","z4",()=>C.b7.dM(new B.hqi(),A.a9("xT"),A.a9("cM")))})()};
(a=>{a["xBRumZLSn8ly3xxQq6G0BkehwgM="]=a.current})($__dart_deferred_initializers__);