using UnityEngine;
using System.Collections.Generic;

namespace Knedlik
{
    internal sealed class Stage
    {
        readonly Transform root;
        readonly Camera cam;
        readonly Material paint,flash,city;
        readonly Dictionary<string,Mesh> meshes=new Dictionary<string,Mesh>();
        readonly Dictionary<int,Transform> props=new Dictionary<int,Transform>();
        readonly Transform player,left,right,bag,arm,cart,arc,marker;
        readonly List<Transform> shadows=new List<Transform>(),money=new List<Transform>(),warnings=new List<Transform>();
        readonly List<Actor>[] actors={new List<Actor>(),new List<Actor>(),new List<Actor>()};
        readonly int[] active=new int[3];
        float stride;
        sealed class Actor
        {
            public Transform Body,A,B;
            public MeshRenderer Renderer;
        }
        void MeshFor(string id,System.Action<Shapes> draw)
        {
            var shapes=new Shapes();draw(shapes);meshes[id]=shapes.Finish(id);
        }
        Transform Place(string id,Transform parent=null,float x=0,float y=0,float z=0)
        {
            var o=new GameObject(id,typeof(MeshFilter),typeof(MeshRenderer));
            o.transform.SetParent(parent==null?root:parent,false);
            o.transform.localPosition=new Vector3(x,y,z);
            o.GetComponent<MeshFilter>().sharedMesh=meshes[id];o.GetComponent<MeshRenderer>().sharedMaterial=paint;
            return o.transform;
        }
        static Vector3 Point(V p,float y) => new Vector3(p.X,y,p.Z);
        static Quaternion Aim(V d) => Quaternion.Euler(0,Mathf.Atan2(d.X,d.Z)*Mathf.Rad2Deg,0);
        static void Set(Transform t,Vector3 p,float scale)
        {
            t.position=p;t.localScale=Vector3.one*scale;
        }
        void Sign(Lot l)
        {
            var o=new GameObject("Štít");o.transform.SetParent(root,false);
            var t=o.AddComponent<TextMesh>();
            t.font=Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
            o.GetComponent<MeshRenderer>().sharedMaterial=t.font.material;
            t.anchor=TextAnchor.MiddleCenter;t.characterSize=.105f;t.fontSize=70;
            t.text=l.Kind==Kind.Pub?"HOSPODA U KNEDLÍKU":"VEČERKA NONSTOP";
            t.color=new Color(1,.94f,.7f);
            o.transform.position=Point(l.Pos,l.H-.97f)-Vector3.forward*(l.D*.5f+.13f);
            float width=o.GetComponent<MeshRenderer>().bounds.size.x;
            if(width>0)o.transform.localScale=Vector3.one*Mathf.Min(1,l.W*.9f/width);
        }
        public Stage(Transform parent,Camera camera)
        {
            root=parent;cam=camera;
            paint=new Material(Resources.Load<Shader>("Sidliste"));
            flash=new Material(paint);flash.SetColor("_Tint",new Color(3,2,2,1));
            city=new Material(paint);city.SetFloat("_Cutaway",1);
            MeshFor("Sídliště",Scenery.Build);Place("Sídliště").GetComponent<MeshRenderer>().sharedMaterial=city;
            MeshFor("Popelnice",Models.Bin);MeshFor("Květináč",Models.Pot);
            for(int i=0;i<District.Lots.Length;i++){
                var l=District.Lots[i];
                if(l.Kind==Kind.Pub||l.Kind==Kind.Shop)Sign(l);
                if(l.Kind==Kind.Pot||l.Kind==Kind.Bin)
                    props[i]=Place(l.Kind==Kind.Pot?"Květináč":"Popelnice",root,l.Pos.X,0,l.Pos.Z);
            }
            MeshFor("Král laviček",Models.King);MeshFor("Rukáv",Models.Arm);
            MeshFor("Igelitka",m=>{
                Models.Bag(m);
                m.Ball(.13f,-.97f,.15f,.59f,.61f,.41f,0x3070be);
                for(int i=0;i<3;i++){
                    m.Cylinder(.02f+i*.12f,-.68f,.13f,.106f,.31f,.1f,i==0?0x499849:0x7d4827);
                    m.Cylinder(.02f+i*.12f,-.52f,.13f,.078f,.043f,.078f,0xf5bd38);
                }
            });
            MeshFor("Bota",m=>{m.Box(0,-.4f,0,.31f,.8f,.3f,0x434b54);m.Box(0,-.72f,.08f,.36f,.18f,.46f,0x282639);});
            MeshFor("Holub",Models.Bird);MeshFor("Křídlo",Models.Wing);
            MeshFor("Obří holub",m=>{
                Models.Bird(m);
                m.Cylinder(0,1.23f,.4f,.42f,.09f,.42f,0xffac20);
                for(int i=0;i<7;i++){
                    var n=V.Angle(i*6.283/7);
                    m.Box(.16f*n.X,1.3f,.4f+.16f*n.Z,.067f,.13f,.067f,0xffcd30);
                }
            });
            MeshFor("Revizor",Models.Inspector);MeshFor("Vozík",Models.Cart);
            MeshFor("Koruna",m=>{
                m.Cylinder(0,0,0,.51f,.135f,.51f,0xffb012,90);
                m.Cylinder(0,0,0,.4f,.151f,.4f,0xffe270,90);
                m.Box(0,0,0,.06f,.25f,.176f,0xb87505);
            });
            MeshFor("Stín",m=>m.Cylinder(0,0,0,1.14f,.014f,.92f,0x486039));
            MeshFor("Zásah",m=>m.Arc(.925f,3.1f,0x88eeff));
            MeshFor("Hráč",m=>m.Arc(.934f,Mathf.PI*2,0xffffa7));
            MeshFor("Pozor",m=>m.Arc(.91f,Mathf.PI*2,0xff4029));
            MeshFor("Dopad",m=>m.Arc(.83f,Mathf.PI*2,0xffbd19));
            player=Place("Král laviček");left=Place("Bota",player,-.17f,.8f);right=Place("Bota",player,.17f,.8f);
            bag=Place("Igelitka",player,.5f,1.55f);arm=Place("Rukáv",player,-.5f,1.55f);
            cart=Place("Vozík");arc=Place("Zásah");marker=Place("Hráč");
        }
        Actor Make(Foe type)
        {
            var a=new Actor();
            a.Body=Place(type==Foe.Inspector?"Revizor":type==Foe.Giant?"Obří holub":"Holub");
            a.Renderer=a.Body.GetComponent<MeshRenderer>();
            if(type!=Foe.Inspector){
                a.A=Place("Křídlo",a.Body,-.26f,.72f);a.B=Place("Křídlo",a.Body,.26f,.72f);
                a.A.localRotation=Quaternion.Euler(0,180,0);
            }
            return a;
        }
        Transform Pool(List<Transform> list,string id,int i)
        {
            if(i==list.Count)list.Add(Place(id));
            var item=list[i];if(!item.gameObject.activeSelf)item.gameObject.SetActive(true);
            return item;
        }
        static void Hide(List<Transform> list,int from)
        {
            for(int i=from;i<list.Count&&list[i].gameObject.activeSelf;i++)list[i].gameObject.SetActive(false);
        }
        public void Draw(Run r,float yaw,float dt,bool moving,bool title)
        {
            float t=r.Clock;
            Vector3 p=Point(r.P,r.Y);
            if(moving)stride+=dt*13;
            float walk=moving?Mathf.Sin(stride)*31:0;
            player.position=p+Vector3.up*(Mathf.Abs(walk)*.002f);
            player.rotation=title?Quaternion.Euler(0,164,0):Aim(r.Swing>0?r.HitDir:r.Face);
            player.localScale=r.Slide>0?new Vector3(1,.63f,1):Vector3.one;
            left.localRotation=Quaternion.Euler(walk,0,0);right.localRotation=Quaternion.Euler(-walk,0,0);
            arm.localRotation=Quaternion.Euler(-walk,0,-7);
            bag.localRotation=r.Swing>0?Quaternion.Euler(-75,150*r.Swing/.24f-85,0):Quaternion.Euler(walk,0,9);
            arc.gameObject.SetActive(r.Swing>0);
            if(r.Swing>0){Set(arc,p+Vector3.up*.68f,r.Reach*(1-r.Swing*.72f));arc.rotation=Aim(r.HitDir);}
            cart.gameObject.SetActive(r.CartLife>0);
            if(r.CartLife>0){cart.position=Point(r.Cart,r.CartY);cart.rotation=Aim(r.CartDir);}
            float floor=Street.Floor(r.P,r.Y);
            Set(marker,Point(r.P,floor+.075f),.88f);
            Set(Pool(shadows,"Stín",0),Point(r.P,floor+.055f),1);
            foreach(var pair in props)if(pair.Value.gameObject.activeSelf==r.Broken.Contains(pair.Key))
                pair.Value.gameObject.SetActive(!pair.Value.gameObject.activeSelf);
            for(int i=0;i<3;i++)active[i]=0;
            int k=1;
            foreach(var e in r.Enemies)
            {
                if(e.HP<=0)continue;
                int type=(int)e.Type,i=active[type]++;
                var list=actors[type];if(i==list.Count)list.Add(Make(e.Type));
                var a=list[i];if(!a.Body.gameObject.activeSelf)a.Body.gameObject.SetActive(true);
                float size=e.Boss?4.5f:1,beat=t*(e.Boss?7:13)+i;
                Set(a.Body,Point(e.P,e.Y+Mathf.Abs(Mathf.Sin(beat))*.115f*size),size);
                a.Body.rotation=Quaternion.Euler(0,e.Facing,Mathf.Sin(beat)*4);
                a.Renderer.sharedMaterial=e.Flash>0||e.Boss&&r.Charging?flash:paint;
                if(a.A!=null){
                    float roll=35+Mathf.Sin(beat)*38;
                    a.A.localRotation=Quaternion.Euler(0,180,roll);a.B.localRotation=Quaternion.Euler(0,0,roll);
                }
                Set(Pool(shadows,"Stín",k++),Point(e.P,e.Y+.058f),size);
            }
            Hide(shadows,k);
            for(int i=0;i<3;i++)for(int j=active[i];j<actors[i].Count&&actors[i][j].Body.gameObject.activeSelf;j++)
                actors[i][j].Body.gameObject.SetActive(false);
            int c=0;
            foreach(var coin in r.Coins){
                if((coin.P-r.P).Sq>45*45)continue;
                var m=Pool(money,"Koruna",c++);
                Set(m,Point(coin.P,Street.Floor(coin.P,99)+.47f+.12f*Mathf.Sin(4*t+c)),coin.XP>1?1.32f:1);
                m.rotation=Quaternion.Euler(0,150*t+c*17,0);
            }
            Hide(money,c);
            int w=0;
            foreach(var h in r.Rain){
                var pos=Point(h.P,h.Y+.11f);
                Set(Pool(warnings,"Pozor",w++),pos,3);
                Set(Pool(warnings,"Dopad",w++),pos+Vector3.up*.01f,3*(1-h.Time/1.1f)+.01f);
            }
            Hide(warnings,w);
            Vector3 focus=p+Vector3.up*(title?1.13f:1);
            cam.orthographic=false;cam.fieldOfView=title?37:52;
            cam.transform.position=focus+Quaternion.Euler(0,yaw,0)*(title?new Vector3(0,1.23f,-5.7f):new Vector3(0,13,-13));
            cam.transform.LookAt(focus);
            var offset=cam.transform.position-focus;
            Shader.SetGlobalVector("_Focus",new Vector4(focus.x,focus.y,focus.z,offset.magnitude));
        }
        public void Release()
        {
            foreach(var mesh in meshes.Values)Object.Destroy(mesh);
            Object.Destroy(city);Object.Destroy(paint);Object.Destroy(flash);
        }
    }
}
