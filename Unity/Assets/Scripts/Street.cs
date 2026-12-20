using System;

namespace Knedlik
{
    internal struct V
    {
        public float X, Z;
        public V(float x, float z) { X=x; Z=z; }
        public float Sq => X*X+Z*Z;
        public float Length => (float)Math.Sqrt(Sq);
        public V Unit => Sq>0.000001f ? this*(1/Length) : new V();
        public static V operator +(V a,V b) => new V(a.X+b.X,a.Z+b.Z);
        public static V operator -(V a,V b) => new V(a.X-b.X,a.Z-b.Z);
        public static V operator *(V a,float n) => new V(a.X*n,a.Z*n);
        public float Dot(V b) => X*b.X+Z*b.Z;
        public static V Angle(double a) => new V((float)Math.Sin(a),(float)Math.Cos(a));
    }

    internal enum Kind { Pub, Shop, Flat, Tree, Car, Garage, Ramp, Bin, Pot }
    internal struct Lot
    {
        public Kind Kind;
        public V Pos;
        public float W,D,H;
        public int Color;
        public Lot(Kind k,float x,float z,float w,float d,float h,int col)
        { Kind=k;Pos=new V(x,z);W=w;D=d;H=h;Color=col; }
        public bool Contains(V p,float pad=0) =>
            Math.Abs(p.X-Pos.X)<W*.5f+pad && Math.Abs(p.Z-Pos.Z)<D*.5f+pad;
        public bool Wall => Kind<=Kind.Flat;
        public bool Roof => Kind==Kind.Car || Kind==Kind.Garage;
    }

    internal static class Street
    {
        public const int Limit=145;
        public static float Clamp(float x,float min,float max) => Math.Max(min,Math.Min(max,x));
        public static float Floor(V p, float feet)
        {
            float h=0;
            foreach(var l in District.Lots)
            {
                if(l.Roof && l.Contains(p,.28f) && feet>=l.H-.26f) h=Math.Max(h,l.H);
                if(l.Kind==Kind.Ramp && l.Contains(p,.06f))
                {
                    float top=Clamp((p.X-l.Pos.X)/l.W+.5f,0,1)*l.H;
                    if(feet>=top-.36f) h=Math.Max(h,top);
                }
            }
            return h;
        }
        public static V Resolve(V p,float y,bool foe)
        {
            foreach(var l in District.Lots)
            {
                if(!l.Wall && l.Kind!=Kind.Tree && !(l.Roof&&!foe&&y<l.H-.3f)) continue;
                float r=l.Roof?.23f:.44f;
                V d=p-l.Pos;
                float x=l.W*.5f+r-Math.Abs(d.X),z=l.D*.5f+r-Math.Abs(d.Z);
                if(x<=0 || z<=0) continue;
                if(x<z) p.X+=d.X<0?-x:x;
                else p.Z+=d.Z<0?-z:z;
            }
            return new V(Clamp(p.X,-Limit,Limit),Clamp(p.Z,-Limit,Limit));
        }
        public static bool Free(V p,float radius)
        {
            if(Math.Abs(p.X)>Limit-radius || Math.Abs(p.Z)>Limit-radius)return false;
            foreach(var l in District.Lots)
                if((l.Wall||l.Roof||l.Kind==Kind.Tree)&&l.Contains(p,radius))return false;
            return true;
        }

        // A shared breadth-first field avoids local minima at corners. Build it
        // only for a blocked ray and only when the hero changes grid cells.
        const int N=Limit*2+3;
        static readonly int[] next=new int[N*N],queue=new int[N*N];
        static readonly bool[] blocked=new bool[N*N];
        static int destination=-1;
        static Street()
        {
            for(int i=0;i<blocked.Length;i++){
                V p=Centre(i);
                blocked[i]=Math.Abs(p.X)>Limit||Math.Abs(p.Z)>Limit;
                foreach(var l in District.Lots)
                    if((l.Wall||l.Kind==Kind.Tree)&&l.Contains(p,.48f)){blocked[i]=true;break;}
            }
        }
        static V Centre(int i)=>new V(i%N-Limit-1,i/N-Limit-1);
        static int Cell(V p)
        {
            int id=((int)Math.Round(p.Z)+Limit+1)*N+(int)Math.Round(p.X)+Limit+1;
            if(!blocked[id])return id;
            float best=float.MaxValue;int result=-1;
            for(int z=-1;z<=1;z++)for(int x=-1;x<=1;x++){
                int k=id+x+z*N;float dist=(Centre(k)-p).Sq;
                if(!blocked[k]&&dist<best){best=dist;result=k;}
            }
            return result;
        }
        static void Visit(int cell,int parent,ref int end)
        {
            if(blocked[cell]||next[cell]!=0)return;
            queue[end++]=cell;next[cell]=parent;
        }
        static void MapTo(int goal)
        {
            Array.Clear(next,0,next.Length);
            destination=goal;next[goal]=goal;queue[0]=goal;
            int end=1;
            for(int i=0;i<end;i++){
                int k=queue[i];
                Visit(k-1,k,ref end);Visit(k+1,k,ref end);
                Visit(k-N,k,ref end);Visit(k+N,k,ref end);
            }
        }
        static bool Clear(V from,V to)
        {
            V delta=to-from;
            foreach(var l in District.Lots){
                if(!l.Wall&&l.Kind!=Kind.Tree)continue;
                V d=l.Pos-from;
                float a=0,b=1;
                if(Slab(d.X,delta.X,l.W*.5f+.42f,ref a,ref b)&&
                   Slab(d.Z,delta.Z,l.D*.5f+.42f,ref a,ref b))return false;
            }
            return true;
        }
        public static V Chase(V from,V target)
        {
            V delta=target-from;
            if(delta.Sq<1||Clear(from,target))return delta.Unit;
            int goal=Cell(target),here=Cell(from);
            if(goal<0||here<0)return delta.Unit;
            if(goal!=destination)MapTo(goal);
            V waypoint=Centre(here);
            for(int i=0;i<6&&here!=goal;i++){
                here=next[here];if(here==0)break;
                V candidate=Centre(here);
                if(Clear(from,candidate))waypoint=candidate;
            }
            return (waypoint-from).Unit;
        }
        static bool Slab(float d,float v,float span,ref float a,ref float b)
        {
            if(Math.Abs(v)<.00001f)return Math.Abs(d)<span;
            float t=(d-span)/v,u=(d+span)/v;
            a=Math.Max(a,Math.Min(t,u)); b=Math.Min(b,Math.Max(t,u));return a<=b;
        }
    }
}
