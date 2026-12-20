using UnityEngine;
using System.Collections.Generic;

namespace Knedlik
{
    // One vertex-coloured mesh per moving part. No third-party model loader.
    internal class Shapes
    {
        readonly List<Vector3> pos=new List<Vector3>();
        readonly List<Color32> colors=new List<Color32>();
        readonly List<int> triangles=new List<int>();
        public Mesh Finish(string name)
        {
            var mesh=new Mesh{name=name};
            if(pos.Count>65534)mesh.indexFormat=UnityEngine.Rendering.IndexFormat.UInt32;
            mesh.SetVertices(pos);mesh.SetColors(colors);mesh.SetTriangles(triangles,0);
            mesh.RecalculateNormals();mesh.RecalculateBounds();return mesh;
        }
        void Face(Vector3 a,Vector3 b,Vector3 c,Vector3 d,int rgb)
        {
            int n=pos.Count;
            pos.Add(a);pos.Add(b);pos.Add(c);pos.Add(d);
            for(int i=0;i<4;i++) colors.Add(new Color32((byte)(rgb>>16),(byte)(rgb>>8),(byte)rgb,255));
            triangles.Add(n);triangles.Add(n+1);triangles.Add(n+2);
            triangles.Add(n);triangles.Add(n+2);triangles.Add(n+3);
        }
        public void Box(float x,float y,float z,float w,float h,float d,int rgb,float rx=0,float ry=0,float rz=0)
        {
            var p=new Vector3(x,y,z);
            var q=Quaternion.Euler(rx,ry,rz);
            var a=q*Vector3.right*(w*.5f);var b=q*Vector3.up*(h*.5f);var c=q*Vector3.forward*(d*.5f);
            for(int i=0;i<3;i++){
                Face(p+c-a-b,p+c+a-b,p+c+a+b,p+c-a+b,rgb);
                Face(p-c+a-b,p-c-a-b,p-c-a+b,p-c+a+b,rgb);
                var temp=a;a=b;b=c;c=temp;
            }
        }
        public void Cylinder(float x,float y,float z,float w,float h,float d,int rgb,float rx=0,float ry=0,float rz=0)
        { Round(x,y,z,w,h,d,rgb,Quaternion.Euler(rx,ry,rz),1); }
        public void Ball(float x,float y,float z,float w,float h,float d,int rgb,float rx=0,float ry=0,float rz=0)
        { Round(x,y,z,w,h,d,rgb,Quaternion.Euler(rx,ry,rz),6); }
        void Round(float x,float y,float z,float w,float h,float d,int col,Quaternion rot,int rings)
        {
            var p=new Vector3(x,y,z);
            for(int i=0;i<10;i++)
            {
                float a=i*Mathf.PI/5,b=(i+1)*Mathf.PI/5;
                Vector3 l=rot*new Vector3(Mathf.Sin(a)*w*.5f,0,Mathf.Cos(a)*d*.5f);
                Vector3 r=rot*new Vector3(Mathf.Sin(b)*w*.5f,0,Mathf.Cos(b)*d*.5f);
                Vector3 up=rot*Vector3.up*h*.5f;
                if(rings==1){
                    Face(p+l-up,p+r-up,p+r+up,p+l+up,col);
                    Face(p+up,p+l+up,p+r+up,p+up,col);
                    Face(p-up,p+r-up,p+l-up,p-up,col);
                }else for(int j=0;j<rings;j++){
                    float u=(j/(float)rings-.5f)*Mathf.PI,v=((j+1)/(float)rings-.5f)*Mathf.PI;
                    Vector3 low=p+up*Mathf.Sin(u),high=p+up*Mathf.Sin(v);
                    Face(low+l*Mathf.Cos(u),low+r*Mathf.Cos(u),high+r*Mathf.Cos(v),high+l*Mathf.Cos(v),col);
                }
            }
        }
        public void Arc(float inner,float angle,int color)
        {
            for(int i=0;i<48;i++){
                float a=(i/48f-.5f)*angle,b=((i+1)/48f-.5f)*angle;
                Vector3 l=new Vector3(Mathf.Sin(a),0,Mathf.Cos(a)),r=new Vector3(Mathf.Sin(b),0,Mathf.Cos(b));
                Face(l*inner,l,r,r*inner,color);
            }
        }
    }
}
