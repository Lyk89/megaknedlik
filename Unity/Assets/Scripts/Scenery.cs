using UnityEngine;

namespace Knedlik
{
    internal static class Scenery
    {
        public static void Build(Shapes m)
        {
            m.Box(0,-.15f,0,320,.29f,320,0x88b95b);
            for(int i=-1;i<=1;i++)
            {
                float v=i*70,w=i==0?6:5;
                m.Box(v,0,0,w,.04f,300,0xd7c9b2);
                m.Box(0,.01f,v,300,.04f,w,0xd7c9b2);
                for(int j=-145;j<146;j+=5){
                    m.Box(j,.036f,v,.055f,.012f,w,0xb3a99b);
                    m.Box(v,.025f,j,w,.012f,.055f,0xb3a99b);
                    if(j%20!=0)continue;
                    float x=v+3.45f;
                    m.Cylinder(x,1.9f,j,.11f,3.8f,.11f,0x324855);
                    m.Box(x-.35f,3.85f,j,.86f,.13f,.29f,0x394251);
                    m.Box(x-.54f,3.74f,j,.48f,.1f,.26f,0xffec98);
                    if(j==0)continue;
                    for(int t=0;t<3;t++)
                        m.Box(j,.52f,v+3.35f+t*.18f,2.4f,.12f,.15f,0xb86737);
                    for(int t=-1;t<=1;t+=2)
                        m.Box(j+t*.87f,.27f,v+3.52f,.14f,.54f,.53f,0x323742);
                    m.Box(j,.88f,v+3.8f,2.4f,.36f,.1f,0xd38248);
                }
            }
            for(int s=-1;s<=1;s+=2){
                m.Box(s*146,.11f,0,.4f,.3f,292,0xffbf32);
                m.Box(0,.11f,s*146,292,.3f,.4f,0xffbf32);
            }
            int[] doors={0xb55642,0x5587b6,0x779b95,0xbb9350};
            foreach(Lot l in District.Lots)
            {
                float x=l.Pos.X,z=l.Pos.Z,w=l.W,d=l.D,h=l.H;
                switch(l.Kind)
                {
                    case Kind.Tree:
                        m.Cylinder(x,1.25f,z,.46f,2.5f,.46f,0x76513a);
                        m.Ball(x,2.75f,z,2.85f,3,2.85f,0x327946);
                        m.Ball(x+.33f,3.68f,z,2.06f,2.13f,2.03f,0x60a440);
                        break;
                    case Kind.Ramp:m.Box(x,1.28f,z,7.54f,.22f,5,0xa9a5a1,0,0,21.8f);break;
                    case Kind.Garage:
                        m.Box(x,1.3f,z,w,2.6f,d,0xd4c9b6);
                        m.Box(x,2.7f,z,w+.2f,.2f,d+.2f,0x66687c);
                        for(int i=0;i<7;i++){
                            float cx=x-12+4*i;
                            m.Box(cx,1.1f,z-3,3.45f,2.2f,.16f,doors[i%4]);
                            m.Box(cx,1.1f,z-3.1f,.038f,2.2f,.05f,0x463f42);
                            m.Box(cx+.17f,1,z-3.16f,.22f,.065f,.07f,0xf5c071);
                        }
                        break;
                    case Kind.Car:
                        m.Box(x,.66f,z,w,.73f,d,l.Color);
                        m.Box(x-.2f,1.27f,z,2,.56f,1.58f,0x394761);
                        m.Box(x-.2f,1.57f,z,2.02f,.1f,1.64f,l.Color);
                        for(int s=-1;s<=1;s+=2){
                            m.Box(x+1.9f,.81f,z+s*.57f,.06f,.23f,.31f,0xfff1bb);
                            m.Box(x-1.9f,.81f,z+s*.57f,.06f,.23f,.31f,0xc3202d);
                            m.Cylinder(x+s*1.22f,.36f,z,.72f,2,.72f,0x292a34,90);
                        }
                        break;
                    case Kind.Flat:
                    case Kind.Pub:
                    case Kind.Shop:
                        m.Box(x,h/2,z,w,h,d,l.Color);
                        m.Box(x,h+.1f,z,w+.32f,.2f,d+.32f,0x58596b);
                        m.Box(x,1.14f,z-d/2,1.8f,2.28f,.13f,0x493537);
                        if(l.Kind!=Kind.Flat){
                            m.Box(x,h-.97f,z-d/2,w-.3f,1.6f,.2f,l.Kind==Kind.Pub?0x206444:0xb72d2e);
                            for(int s=-1;s<=1;s+=2)m.Box(x+s*w*.29f,1.8f,z-d/2,w*.29f,2,.09f,0x628699);
                            for(int k=0;k<14;k++)m.Box(x+w*((k+.5f)/14-.5f),3.1f,z-d/2-.57f,w/14,.13f,1.24f,k%2==0?0xffde81:0xd54d35,-12);
                            break;
                        }
                        for(int s=-1;s<=1;s+=2)
                        for(float y=3;y<h-1;y+=3){
                            for(float j=-w/2+1.6f;j<w/2-.9f;j+=3.1f){
                                m.Box(x+j,y,z+s*d/2,1.8f,1.72f,.13f,0xfcf0d7);
                                m.Box(x+j,y,z+s*(d/2+.065f),1.56f,1.51f,.08f,0x50687d);
                                m.Box(x+j,y,z+s*(d/2+.11f),.085f,1.51f,.08f,0xd6e0e0);
                                if(y>4&&j>0&&j<4)m.Box(x+j,y-.69f,z+s*(d/2+.4f),2.6f,.81f,.82f,0xfaf0d1);
                            }
                            for(float j=-d/2+1.6f;j<d/2-.9f;j+=3.1f)
                                m.Box(x+s*w/2,y,z+j,.16f,1.56f,1.57f,0x4c667b);
                        }
                        break;
                }
            }
        }
    }
}
