((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={M7:function M7(d,e,f){var _=this
_.a=d
_.b=e
_.c=null
_.dy$=0
_.fr$=f
_.fy$=_.fx$=0},hAy:function hAy(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[76],B)
D=c[86]
B.M7.prototype={
z9(d,e){return this.dVq(d,e)},
i1(){return this.z9(!1,!1)},
dVq(d,e){var x=0,w=A.o(y.f),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$z9=A.k(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
m=A.t(["showroomId",s.b],y.g,y.b)
l=e?C.bt:null
x=7
return A.e(s.a.eQ("  query Showroom($showroomId: ID!) {\n    showroom(id: $showroomId) {\n      collaborators {\n        email\n        id\n        mobile\n        nickname\n        profile_img\n        uid\n        wallet_address\n        profile_picture {\n          avatar_image\n          avatar_nft_item {\n            id\n            url\n            type_id\n            thumbnail\n            title\n            item_id\n            owner\n            serial_id\n          }\n        }\n      }\n      cover_img\n      description\n      id\n      items {\n        artist {\n          email\n          id\n          mobile\n          nickname\n          profile_img\n          uid\n          wallet_address\n          verified\n        }\n        brand {\n          id\n          img\n          name\n        }\n        created_at\n        desc\n        desc_pdf {\n          name\n          size\n          url\n        }\n        fee\n        id\n        item_id\n        link\n        owner\n        supply\n        thumbnail\n        title\n        transaction_id\n        transferrable\n        type_id\n        unlockable\n        url\n      }\n      likes {\n        uid\n        wallet_address\n      }\n      owner\n      public\n      title\n    }\n  }\n",l,m),$async$z9)
case 7:r=g
if(r!=null){q=r.h(0,"showroom")
if(q!=null){p=D.i9M(q)
s.c=p
if(d)s.aE()
v=p
x=1
break}}u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.L(j)
n=A.aM(j)
A.cW(o,n,"[GraphQL] "+("showroom(id: "+s.b+")"))
m=J.a4(o)
throw A.A(m)
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$z9,w)}}
var z=a.updateTypes(["M7(b1,q)"])
B.hAy.prototype={
$2(d,e){return new B.M7(d.P($.bf(),y.k),e,$.aq())},
$S:z+0};(function inheritance(){var x=a.inherit
x(B.M7,A.cK)
x(B.hAy,A.hd)})()
A.fi(b.typeUniverse,JSON.parse('{"M7":{"cK":[],"bd":[]}}'))
var y={k:A.a8("lS"),g:A.a8("q"),b:A.a8("@"),f:A.a8("I1?")};(function lazyInitializers(){var x=a.lazyFinal
x($,"k63","Jt",()=>C.a_V.dN(new B.hAy(),A.a8("M7"),y.g))})()};
(a=>{a["spgjuzMO4aO0HF1uIaMHcNRpKJQ="]=a.current})($__dart_deferred_initializers__);