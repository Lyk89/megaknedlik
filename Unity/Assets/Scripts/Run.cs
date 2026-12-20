using System;
using System.Collections.Generic;

namespace Knedlik
{
    internal enum Phase { Playing, Choice, Lost, Won }
    internal enum Card { Bag, Gloves, Boots, Helmet, Sausage, Magnet, Power, Leech }
    internal enum Foe { Pigeon, Inspector, Giant }
    internal enum Cue { Start, Mine, Found, Change, Hurt, Cart, Boss, Lobby, Win }
    internal class Enemy
    {
        public Foe Type;
        public V P,Velocity;
        public float Y,HP,Max,Speed,Flash,Facing;
        public int CartHit;
        public bool Boss => Type==Foe.Giant;
        public float Radius => Boss?2.2f:.52f;
    }
    internal class Pickup { public V P; public int XP; public bool Flying; }
    internal class Warning { public V P; public float Y,Time=1.1f; }
    internal class Run
    {
        public const float BossTime=120;
        public readonly List<Enemy> Enemies=new List<Enemy>();
        public readonly List<Pickup> Coins=new List<Pickup>();
        public readonly List<Warning> Rain=new List<Warning>();
        public readonly Card[] Options=new Card[3];
        public readonly HashSet<int> Broken=new HashSet<int>();
        public V P,Face=new V(0,-1),Cart,CartDir,HitDir;
        public float Y,Clock,HP=125,MaxHP=125,Armor=4,Speed=8,Magnet=3.5f,Power=1,Tempo=1,Leech;
        public float Slide,SlideCd,CartCd=10,CartLife,Swing,Inv,DamageFlash;
        public int Kills,Level=1,XP,Bag=1,Jumps;
        public float Reach => 4+.28f*Bag;
        public int Need => (int)(6+Level*6+Level*Level*.9);
        public Enemy Boss;
        public Phase Phase;
        public Action<Cue> Speak;
        public Action<string> Sound;
        readonly Random rng;
        float vy,attack,spawn=1,voiceTime=18,rainTime=3,charge=5,momentum=1,cartY;
        V slideDir;
        int cartId;
        bool called,second,found;
        public float CartY => cartY;
        public bool Enraged => Boss!=null&&Boss.HP<Boss.Max*.5f;
        public bool Charging => Boss!=null&&charge<.9f;
        public Run(int seed=43) { rng=new Random(seed); }
        float Rnd(float a,float b) => a+(b-a)*(float)rng.NextDouble();
        public Enemy Add(Foe k,V p)
        {
            bool big=k==Foe.Giant,bird=k==Foe.Pigeon;
            float hp=big?640:(bird?6:16)*(1+Clock/85);
            var e=new Enemy { Type=k,P=p,HP=hp,Max=hp,Speed=big?4.4f:(bird?5.2f:4.3f)*Rnd(.9f,1.1f) };
            Enemies.Add(e);
            if(big){Boss=e;called=true;Speak?.Invoke(Cue.Boss);}
            return e;
        }
        void Spawn(Foe type,float distance)
        {
            for(int i=0;i<48;i++)
            {
                V at=P+V.Angle(Rnd(0,6.2832f))*distance;
                if(Street.Free(at,type==Foe.Giant?2.2f:.7f)){Add(type,at);return;}
            }
        }
        void Move(float dt,V input,bool jump,bool slide)
        {
            if(input.Sq>1)input=input.Unit;
            if(input.Sq>.001f&&Slide<=0) Face=input.Unit;
            if(slide&&SlideCd<=0){Slide=.35f;SlideCd=1.1f;slideDir=Face;momentum=1.9f;}
            if(jump&&Jumps<2){vy=Jumps==0?9.5f:8.6f;Jumps++;Sound?.Invoke("jump");}
            momentum=Math.Max(1,momentum-dt*(Jumps==0&&Slide<=0?2.5f:.8f));
            P=Street.Resolve(P+(Slide>0?slideDir:input)*(Math.Min(24,Speed*momentum)*dt),Y,false);
            float floor=Street.Floor(P,Y);
            vy-=26*dt;Y+=vy*dt;
            if(Y<=floor||(Jumps==0&&Y<floor+.6f)){Y=floor;vy=0;Jumps=0;}
            else if(Jumps==0)Jumps=1;
            Slide=Math.Max(0,Slide-dt);SlideCd=Math.Max(0,SlideCd-dt);
        }
        Enemy Near(float r)
        {
            float min=r*r;
            Enemy n=null;
            foreach(var e in Enemies){
                float d=(e.P-P).Sq;
                if(e.HP>0&&d<=min){n=e;min=d;}
            }
            return n;
        }
        void Hit(Enemy e,float dmg,V push)
        {
            if(e.HP<=0)return;
            e.HP-=dmg*Power;e.Flash=.1f;
            if(!e.Boss)e.Velocity=push*11;
            if(Leech>0)HP=Math.Min(MaxHP,HP+Math.Min(dmg*Power,Math.Max(0,e.HP+dmg*Power))*Leech);
            if(e.HP>0)return;
            Kills++;
            if(e.Boss){Phase=Phase.Won;Speak?.Invoke(Cue.Win);return;}
            Coins.Add(new Pickup{P=e.P,XP=e.Type==Foe.Pigeon?1:2});
        }
        void Weapons(float dt)
        {
            Swing=Math.Max(0,Swing-dt);
            attack-=dt;
            if(attack<=0)
            {
                Enemy target=Near(Reach+.52f);
                if(Boss!=null&&(Boss.P-P).Length<=Reach+Boss.Radius)target=Boss;
                int prop=-1;float min=Reach*Reach;
                for(int i=0;i<District.Lots.Length;i++)
                {
                    Lot l=District.Lots[i];if(l.Kind<Kind.Bin||Broken.Contains(i))continue;
                    float dist=(l.Pos-P).Sq;
                    if(dist<min){min=dist;prop=i;}
                }
                attack=.08f;
                if(target!=null||prop>=0)
                {
                    HitDir=((target!=null?target.P:District.Lots[prop].Pos)-P).Unit;
                    if(HitDir.Sq<.01f)HitDir=Face;
                    attack=(1.15f-.065f*Bag)*Tempo;Swing=.24f;Sound?.Invoke("hit");
                    foreach(var e in Enemies)
                    {
                        V d=e.P-P;float len=d.Length;
                        if(len<Reach+e.Radius&&(len<1.6f+e.Radius||d.Dot(HitDir)>.021f*len))
                            Hit(e,11+6*Bag,d.Unit);
                    }
                    if(prop>=0&&(District.Lots[prop].Pos-P).Unit.Dot(HitDir)>0)
                    {
                        Broken.Add(prop);HP=Math.Min(MaxHP,HP+8);
                        Coins.Add(new Pickup{P=District.Lots[prop].Pos,XP=5});
                        if(!found){Speak?.Invoke(Cue.Found);found=true;}
                    }
                }
            }
            if(Phase==Phase.Won)return;
            CartCd-=dt;
            if(CartCd<=0)
            {
                Enemy n=Near(24);CartDir=n==null?Face:(n.P-P).Unit;
                if(CartDir.Sq<.01f)CartDir=Face;
                Cart=P-CartDir*.6f;cartY=Y;CartLife=1.15f;CartCd=10;cartId++;
                Speak?.Invoke(Cue.Cart);Sound?.Invoke("cart");
            }
            if(CartLife>0)
            {
                Cart+=CartDir*(dt*20);CartLife-=dt;
                foreach(var e in Enemies)
                    if(e.CartHit!=cartId && (e.P-Cart).Length<1.45f+e.Radius){
                        e.CartHit=cartId;Hit(e,18+2*Level,CartDir);
                    }
            }
        }
        void Damage(float n)
        {
            if(Inv>0||Phase!=Phase.Playing)return;
            Inv=.5f;DamageFlash=.18f;HP=Math.Max(0,HP-Math.Max(1,n-Armor));
            Sound?.Invoke("hurt");Speak?.Invoke(Cue.Hurt);
            if(HP<=0) Phase=Phase.Lost;
        }
        void Horde(float dt)
        {
            spawn-=dt;
            if(spawn<=0){
                spawn=(called?2.3f:1f)/(1+Math.Min(Clock,120)*.031f);
                if(Enemies.Count<150)Spawn(rng.NextDouble()<.68?Foe.Pigeon:Foe.Inspector,Rnd(20,29));
            }
            if(!called&&Clock>=BossTime)Spawn(Foe.Giant,23);
            if(Boss==null)return;
            if(Enraged&&!second){second=true;Boss.Speed*=1.3f;Sound?.Invoke("cart");}
            charge-=dt;if(charge<=0)charge=6;
            rainTime-=dt;
            if(rainTime<=0)
            {
                rainTime=Enraged?3.3f:5;
                for(int i=0;i<(Enraged?4:3);i++)
                {
                    V pos=i==0?P:P+V.Angle(Rnd(0,6.284f))*Rnd(3,6);
                    Rain.Add(new Warning{P=pos,Y=Street.Floor(pos,Y)});
                }
                Sound?.Invoke("rain");
                for(int i=0;i<(Enraged?5:3)&&Enemies.Count<155;i++)Spawn(Foe.Pigeon,10);
            }
            for(int i=Rain.Count-1;i>=0;i--)
            {
                var h=Rain[i];h.Time-=dt;if(h.Time>0)continue;
                if(Math.Abs(Y-h.Y)<1.2f&&(P-h.P).Sq<9)Damage(14);
                Rain.RemoveAt(i);
            }
        }
        void Pursue(float dt)
        {
            for(int i=Enemies.Count-1;i>=0;i--)
            {
                Enemy e=Enemies[i];
                if(e.HP<=0||(!e.Boss&&(e.P-P).Sq>85*85)){Enemies.RemoveAt(i);continue;}
                e.Flash-=dt;
                e.P=Street.Resolve(e.P,e.Y,true);V dir=Street.Chase(e.P,P);
                e.Facing=(float)Math.Atan2(dir.X,dir.Z)*57.29578f;
                float speed=e.Speed*(e.Boss&&Charging?2.7f:1);
                V move=dir*speed+e.Velocity;
                e.Velocity*=Math.Max(0,1-dt*9);
                for(int j=0;j<i;j++)
                {
                    Enemy other=Enemies[j];V d=e.P-other.P;
                    float min=(other.Radius+e.Radius)*.9f;
                    if(d.Sq>=min*min||d.Sq<.00001f)continue;
                    V force=d.Unit*((min-d.Length)*.38f);
                    if(!e.Boss)e.P+=force;
                    if(!other.Boss)other.P-=force;
                }
                e.P=Street.Resolve(e.P+move*dt,e.Y,true);
                float y=Street.Floor(e.P,99);
                e.Y+=Street.Clamp(y-e.Y,-10*dt,7*dt);
                if((P-e.P).Length<e.Radius+.5f&&Math.Abs(Y-e.Y)<(e.Boss?4:e.Type==Foe.Pigeon?2:1.55f))
                    Damage(e.Boss?25:(e.Type==Foe.Pigeon?5:8)*(1+Clock/220));
            }
        }
        void Collect(float dt)
        {
            for(int i=Coins.Count-1;i>=0;i--)
            {
                var c=Coins[i];V d=P-c.P;
                if(d.Sq<Magnet*Magnet)c.Flying=true;
                if(!c.Flying)continue;
                if(d.Sq<.64f){XP+=c.XP;Coins.RemoveAt(i);}
                else c.P+=d.Unit*Math.Min(d.Length,dt*22);
            }
            if(XP>=Need)
            {
                XP-=Need;Level++;HP=Math.Min(MaxHP,HP+10);Phase=Phase.Choice;Sound?.Invoke("level");
                var pool=new List<Card>{Card.Power,Card.Sausage,Card.Helmet};
                if(Bag<6)pool.Add(Card.Bag);
                if(Tempo>.52f)pool.Add(Card.Gloves);
                if(Speed<12)pool.Add(Card.Boots);
                if(Magnet<12)pool.Add(Card.Magnet);
                if(Leech<.06f)pool.Add(Card.Leech);
                for(int i=0;i<3;i++)
                {
                    int n=(i==0&&Level==2)?pool.IndexOf(Card.Bag):rng.Next(pool.Count);
                    Options[i]=pool[n];pool.RemoveAt(n);
                }
            }
        }
        public void Choose(int n)
        {
            if(Phase!=Phase.Choice||n<0||n>2)return;
            switch(Options[n])
            {
                case Card.Bag:Bag++;break;
                case Card.Gloves:Tempo*=.87f;break;
                case Card.Boots:Speed+=1;break;
                case Card.Helmet:Armor++;break;
                case Card.Sausage:MaxHP+=20;HP=Math.Min(MaxHP,HP+45);break;
                case Card.Magnet:Magnet+=2;break;
                case Card.Power:Power+=.25f;break;
                case Card.Leech:Leech+=.02f;break;
            }
            Phase=Phase.Playing;
        }
        public void Step(float dt,V input,bool jump=false,bool slide=false)
        {
            if(Phase!=Phase.Playing)return;
            Clock+=dt;Inv-=dt;DamageFlash-=dt;
            Move(dt,input,jump,slide);
            Horde(dt);
            if(Phase!=Phase.Playing)return;
            Weapons(dt);
            if(Phase!=Phase.Playing)return;
            Pursue(dt);
            if(Phase!=Phase.Playing)return;
            Collect(dt);
            if(Clock>voiceTime){Speak?.Invoke(rng.Next(2)==0?Cue.Mine:Cue.Change);voiceTime=Clock+Rnd(18,30);}
        }
    }
}
