Shader "Knedlik/Sidliste"
{
    Properties
    {
        _Tint ("Tint", Color) = (1,1,1,1)
        _Cutaway ("Occluding scenery", Float) = 0
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            float4 _Tint;
            float4 _Focus;
            float _Cutaway;
            struct Input { float4 vertex : POSITION; float3 normal : NORMAL; float4 color : COLOR; };
            struct Data { float4 pos : SV_POSITION; float3 rgb : COLOR; float3 world : TEXCOORD0; };
            Data vert(Input i)
            {
                Data o;
                o.pos = UnityObjectToClipPos(i.vertex);
                o.world = mul(unity_ObjectToWorld, i.vertex).xyz;
                float3 n = UnityObjectToWorldNormal(i.normal);
                float key = saturate(dot(n, float3(-0.49,0.78,-0.39)));
                float sky = saturate(n.y * .5 + .5);
                float3 ambient = lerp(float3(.51,.48,.56), float3(.8,.87,.96),sky);
                o.rgb = i.color.rgb * (ambient + key * float3(.39,.32,.21)) * _Tint.rgb;
                return o;
            }
            fixed4 frag(Data i) : SV_Target
            {
                float dist = distance(i.world, _WorldSpaceCameraPos);
                // Open a sight line through roofs between camera and player.
                if (_Cutaway > .5 && i.world.y > _Focus.y + 2.45 && dist < _Focus.w-.7)
                {
                    float3 ray = normalize(_Focus.xyz - _WorldSpaceCameraPos);
                    float off = length(cross(i.world-_WorldSpaceCameraPos,ray));
                    clip(off - 4.6);
                }
                float fog = smoothstep(32,105,dist);
                return fixed4(lerp(i.rgb,float3(.65,.84,.97),fog),1);
            }
            ENDCG
        }
    }
}
