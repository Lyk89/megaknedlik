using Knedlik;
using System;
using System.Linq;

class Check
{
    static void Is(bool ok,string s) { if(!ok)throw new Exception(s); }
    static void Main()
    {
        const float dt=1f/60;
        int routes=0;
        foreach(var lot in District.Lots.Where(l=>l.Wall)){
            for(int axis=0;axis<4;axis++){
                V offset=axis%2==0?new V(lot.W*.5f+2,0):new V(0,lot.D*.5f+2);
                if(axis>=2)offset=offset*(-1);
                V from=lot.Pos+offset,p=lot.Pos-offset;
                Is(Street.Free(from,.6f)&&Street.Free(p,.6f),"test path endpoints");
                for(int j=0;j<600&&(from-p).Length>1;j++)
                    from=Street.Resolve(from+Street.Chase(from,p)*.14f,0,true);
                Is((from-p).Length<=1,"route around "+lot.Kind+" axis "+axis);
                routes++;
            }
        }
        Is(routes==80,"route count");
        var r=new Run();
        Is(r.HP==125&&r.Armor==4&&r.Need==12,"starting stats");
        Is(District.Lots.Count(l=>l.Kind==Kind.Flat)==18&&District.Lots.Count(l=>l.Kind==Kind.Car)==10,"map");
        var e=r.Add(Foe.Inspector,new V(0,3));
        r.Step(dt,new V());Is(e.HP<=0&&r.Kills==1,"swing");
        r.XP=12;r.Step(dt,new V());float before=r.Clock;
        r.Step(dt,new V(1,0));Is(r.Phase==Phase.Choice&&before==r.Clock,"choice pause");
        Is(r.Options.Distinct().Count()==3,"unique cards");
        r.Choose(0);Is(r.Bag==2&&r.Level==2,"upgrade");
        r.Step(dt,new V(1,0),true,true);Is(r.Slide>0&&r.Y>0,"slide jump");
        r.Step(dt,new V(),true);r.Step(dt,new V(),true);Is(r.Jumps==2,"max jumps");
        for(int i=0;i<100;i++)r.Step(dt,new V());
        Is(r.Jumps==0&&r.Y==0&&r.Slide==0,"landing");
        r=new Run();r.CartCd=.01f;e=r.Add(Foe.Inspector,new V(9,0));
        for(int i=0;i<25;i++)r.Step(dt,new V());
        Is(r.Kills==1&&e.CartHit==1&&r.CartCd>9,"cart");
        foreach(var l in District.Lots.Where(l=>l.Roof))
        {
            Is(Street.Floor(l.Pos,l.H)==l.H,"roof");
            r=new Run{P=l.Pos,Y=l.H,HP=200,MaxHP=200};e=r.Add(Foe.Inspector,l.Pos+new V(0,4));
            e.HP=99999;
            for(int i=0;i<210;i++)r.Step(dt,new V());
            Is(r.HP<200,"roof immunity "+l.Kind);
        }
        foreach(var l in District.Lots.Where(l=>l.Kind==Kind.Ramp))
        {
            r=new Run{P=l.Pos-new V(3.6f,0)};
            for(int i=0;i<65;i++)r.Step(dt,new V(1,0));
            Is(Math.Abs(r.Y-2.8f)<.1f,"ramp to garage");
        }
        r=new Run{Clock=119.99f};r.Step(dt,new V());
        Is(r.Boss!=null&&r.Boss.HP==640,"boss");
        r.Boss.HP=300;Is(r.Enraged,"phase");
        for(int i=0;i<182;i++)r.Step(dt,new V());
        Is(r.Rain.Count==4,"telegraph");
        r=new Run();e=r.Add(Foe.Giant,new V(0,3));e.HP=1;
        r.Step(dt,new V());Is(r.Phase==Phase.Won,"victory");
        r=new Run{HP=1};r.Add(Foe.Giant,new V(0,1));r.Step(dt,new V());
        Is(r.Phase==Phase.Lost,"loss");
        Console.WriteLine("Smoke tests OK");
        int wins=0;
        for(int seed=1;seed<=10;seed++)
        {
            r=new Run(seed);
            var priority=new[]{Card.Bag,Card.Leech,Card.Gloves,Card.Power,Card.Helmet,Card.Sausage,Card.Magnet,Card.Boots};
            for(int tick=0;tick<240*30&&r.Phase!=Phase.Lost&&r.Phase!=Phase.Won;tick++)
            {
                if(r.Phase==Phase.Choice)r.Choose(Array.IndexOf(r.Options,priority.First(c=>r.Options.Contains(c))));
                V target=V.Angle(r.Clock*.55)*9;
                if(r.Boss!=null){ V d=r.P-r.Boss.P,u=d.Unit;target=r.Boss.P+u*5.2f+new V(-u.Z,u.X)*1.25f; }
                r.Step(1f/30,(target-r.P).Unit);
            }
            if(r.Phase==Phase.Won)wins++;
            Console.WriteLine("{0}: {1} {2:0.0}s, level {3}, kills {4}, hp {5:0}, boss {6:0}",seed,r.Phase,r.Clock,r.Level,r.Kills,r.HP,r.Boss==null?-1:r.Boss.HP);
        }
        Is(wins>0,"No winning build in 10 runs");
    }
}
