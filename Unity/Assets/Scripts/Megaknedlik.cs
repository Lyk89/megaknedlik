using UnityEngine;
using System.Collections.Generic;

namespace Knedlik
{
    public sealed class Megaknedlik : MonoBehaviour
    {
        Stage stage;
        Camera eye;
        Run game;
        Texture2D portrait;
        AudioSource voice,effects;
        readonly Dictionary<string,AudioClip> sounds=new Dictionary<string,AudioClip>();
        readonly float[] lines={0,2.2f,3.84f,5.08f,6.24f,8.65f,11.35f,13.93f,18.14f,20.23f};
        readonly string[] subtitles={
            "Já tu nespím. Já držím místo.","Tahle lavička je moje!","To se ještě bude hodit!",
            "Nemáš pár drobnejch?","Bacha na ty flašky! Ty jsou vratný!",
            "Vozík je můj! Mám v něm desetikorunu!","Takovej velkej chlap… a taky nemá kam jít.",
            "Klidně si sedni. Ale tu igelitku nech. Ta tu bydlí dýl než ty.","Tak. A teď bych si konečně sednul."
        };
        bool title=true,paused,muted,look;
        float yaw,until,cooldown;
        int line=-1,runIndex;
        Vector3 lastMouse;
        static readonly Color Ink=Hex(0x151b32),Cream=Hex(0xfff3d9),Gold=Hex(0xffcc3c),Mint=Hex(0x66edc4),Red=Hex(0xff554b);
        static Color Hex(int rgb) => new Color32((byte)(rgb>>16),(byte)(rgb>>8),(byte)rgb,255);
        static string Stamp(float seconds){int s=Mathf.Max(0,Mathf.FloorToInt(seconds));return (s/60).ToString("00")+":"+(s%60).ToString("00");}

        void Awake()
        {
            Application.targetFrameRate=120;
            eye=new GameObject("Kamera").AddComponent<Camera>();eye.transform.SetParent(transform);
            eye.gameObject.AddComponent<AudioListener>();
            eye.clearFlags=CameraClearFlags.SolidColor;eye.backgroundColor=Hex(0xa6d6f7);eye.farClipPlane=180;
            portrait=Resources.Load<Texture2D>("Portrait");
            voice=gameObject.AddComponent<AudioSource>();effects=gameObject.AddComponent<AudioSource>();
            voice.playOnAwake=false;voice.clip=Resources.Load<AudioClip>("Kral");voice.volume=.92f;
            effects.playOnAwake=false;effects.volume=.32f;
            Tone("hit",195,46,.11f);Tone("jump",215,530,.13f);Tone("level",480,990,.26f);
            Tone("hurt",152,52,.16f);Tone("cart",355,282,.3f);Tone("rain",820,400,.28f);
            stage=new Stage(transform,eye);ResetRun(true);
        }
        void Tone(string id,float a,float b,float duration)
        {
            int n=(int)(22050*duration);var samples=new float[n];
            float phase=0;
            for(int i=0;i<n;i++){
                float t=(float)i/n;phase+=Mathf.Lerp(a,b,t)*Mathf.PI*2/22050;
                samples[i]=(Mathf.Sin(phase)+.22f*Mathf.Sin(phase*2))*.55f*(1-t)*Mathf.Min(1,t*20);
            }
            var clip=AudioClip.Create(id,n,1,22050,false);clip.SetData(samples,0);sounds[id]=clip;
        }
        void Say(Cue cue)
        {
            bool important=cue==Cue.Win||cue==Cue.Boss||cue==Cue.Start||cue==Cue.Lobby;
            if(!important&&(Time.unscaledTime<until||Time.unscaledTime<cooldown))return;
            voice.Stop();line=(int)cue;
            until=Time.unscaledTime+lines[line+1]-lines[line];
            cooldown=until+(cue==Cue.Hurt?6:1);
            if(!muted&&voice.clip!=null){
                voice.time=lines[line];voice.Play();
                voice.SetScheduledEndTime(AudioSettings.dspTime+lines[line+1]-lines[line]);
            }
        }
        void ResetRun(bool menu)
        {
            title=menu;paused=look=false;yaw=0;
            game=new Run(43+runIndex);if(!menu)runIndex++;
            game.Speak=Say;game.Sound=id=>{if(!muted)effects.PlayOneShot(sounds[id]);};
            Say(menu?Cue.Lobby:Cue.Start);
            stage.Draw(game,0,0,false,title);
        }
        void OnDestroy()
        {
            if(stage!=null)stage.Release();
            foreach(var clip in sounds.Values)Destroy(clip);
        }
        void OnApplicationFocus(bool focus)
        {
            look=false;
            if(!focus&&!title&&game!=null&&game.Phase==Phase.Playing)paused=true;
        }
        static bool Key(KeyCode a,KeyCode b)=>Input.GetKey(a)||Input.GetKey(b);
        void Update()
        {
            if(Input.GetKeyDown(KeyCode.M)){muted=!muted;voice.mute=effects.mute=muted;}
            if(line>=0&&Time.unscaledTime>=until){line=-1;voice.Stop();}
            if(title){
                stage.Draw(game,Mathf.Sin(Time.unscaledTime*.36f)*11,0,false,true);
                if(Input.GetKeyDown(KeyCode.Return)||Input.GetKeyDown(KeyCode.Space))ResetRun(false);
                return;
            }
            if(game.Phase==Phase.Won||game.Phase==Phase.Lost){
                if(Input.GetKeyDown(KeyCode.R)||Input.GetKeyDown(KeyCode.Return))ResetRun(false);
                else if(Input.GetKeyDown(KeyCode.Escape))ResetRun(true);
                return;
            }
            if(game.Phase==Phase.Choice){
                if(Input.GetKeyDown(KeyCode.Alpha1))game.Choose(0);
                if(Input.GetKeyDown(KeyCode.Alpha2))game.Choose(1);
                if(Input.GetKeyDown(KeyCode.Alpha3))game.Choose(2);
                return;
            }
            if(Input.GetKeyDown(KeyCode.Escape)||Input.GetKeyDown(KeyCode.P)){paused=!paused;look=false;}
            if(paused)return;
            float dt=Mathf.Min(Time.deltaTime,.1f);
            if(Input.GetMouseButton(1)){
                if(look)yaw+=(Input.mousePosition.x-lastMouse.x)*.23f;
                lastMouse=Input.mousePosition;look=true;
            }else look=false;
            yaw+=((Input.GetKey(KeyCode.E)?1:0)-(Input.GetKey(KeyCode.Q)?1:0))*115*dt;
            Vector3 axis=Quaternion.Euler(0,yaw,0)*new Vector3(
                (Key(KeyCode.D,KeyCode.RightArrow)?1:0)-(Key(KeyCode.A,KeyCode.LeftArrow)?1:0),0,
                (Key(KeyCode.W,KeyCode.UpArrow)?1:0)-(Key(KeyCode.S,KeyCode.DownArrow)?1:0));
            V move=new V(axis.x,axis.z);
            bool jump=Input.GetKeyDown(KeyCode.Space),slide=Input.GetKeyDown(KeyCode.LeftShift)||Input.GetKeyDown(KeyCode.RightShift);
            int steps=Mathf.Max(1,Mathf.CeilToInt(dt*60));
            for(int i=0;i<steps;i++)game.Step(dt/steps,move,jump&&i==0,slide&&i==0);
            stage.Draw(game,yaw,dt,move.Sq>0,false);
        }

        static readonly string[] names={"Narvaná igelitka","Pracovní rukavice","Tenisky z tržnice","Stavební helma","Párek v rohlíku","Magnet z ledničky","Dvojité kafe","Vysávání života"};
        static readonly string[] desc={"+6 k poškození, delší dosah a rychlejší švih.","Čekání na další švih se zkrátí o 13 %.","Poběžíš o 1 m/s rychleji.","Každý zásah ubere o 1 život méně.","Přidá 20 k maximu a doplní až 45 životů.","Korunky přitáhneš o 2 metry dál.","Útoky získají 25 % základního poškození navíc.","Vrátí ti 2 % způsobeného poškození."};
        readonly Dictionary<int,GUIStyle> styles=new Dictionary<int,GUIStyle>();
        void Text(float x,float y,float w,float h,string text,int size,Color c,bool centered=false)
        {
            GUIStyle s;
            if(!styles.TryGetValue(size,out s)){
                s=new GUIStyle(GUI.skin.label){fontSize=size,fontStyle=FontStyle.Bold,wordWrap=true,padding=new RectOffset()};
                styles[size]=s;
            }
            s.alignment=centered?TextAnchor.MiddleCenter:TextAnchor.MiddleLeft;s.normal.textColor=c;
            GUI.Label(new Rect(x,y,w,h),text,s);
        }
        static void Fill(float x,float y,float w,float h,Color c)
        {
            var old=GUI.color;GUI.color=c;
            GUI.DrawTexture(new Rect(x,y,w,h),Texture2D.whiteTexture);
            GUI.color=old;
        }
        static void Panel(float x,float y,float w,float h)
        { Fill(x+5,y+6,w,h,new Color(0,0,0,.4f));Fill(x,y,w,h,Ink); }
        bool Button(float x,float y,float w,string label,Color c)
        {
            Rect r=new Rect(x,y,w,54);
            Fill(x,y+5,w,54,Color.black);Fill(x,y,w,54,r.Contains(Event.current.mousePosition)?Cream:c);
            Text(x,y,w,54,label,21,Ink,true);return GUI.Button(r,GUIContent.none,GUIStyle.none);
        }
        void Meter(float x,float y,float w,float pct,string label,Color c)
        {
            Fill(x,y,w,29,Color.black);Fill(x+3,y+3,(w-6)*Mathf.Clamp01(pct),23,c);
            Text(x+1,y+1,w,29,label,16,Color.black,true);Text(x,y,w,29,label,16,Color.white,true);
        }
        void OnGUI()
        {
            float scale=Mathf.Min(Screen.width/1280f,Screen.height/720f);
            if(scale<.001f)return;
            var old=GUI.matrix;
            GUI.matrix=Matrix4x4.TRS(new Vector3((Screen.width-1280*scale)/2,(Screen.height-720*scale)/2,0),Quaternion.identity,Vector3.one*scale);
            if(title)
            {
                Panel(42,65,412,539);Fill(42,65,412,7,Gold);
                Text(70,91,370,28,"SÍDLIŠTĚ SURVIVORS     /     UNITY",16,Mint);
                Text(68,125,373,60,"MEGAKNEDLÍK",47,Gold);
                if(portrait)GUI.DrawTexture(new Rect(69,210,106,106),portrait,ScaleMode.ScaleToFit);
                Text(194,213,252,42,"Král laviček",31,Cream);
                Text(195,254,232,58,"TANK    /    125 HP\nBrnění +4",18,Mint);
                Text(70,335,351,80,"Udrž si lavičku. Za dvě minuty přiletí Obří holub. Sraz ho igelitkou plnou vratných lahví.",20,Cream);
                Text(70,423,351,57,"Útočíš automaticky. Každých 10 sekund vyrazí nákupní vozík.",17,Mint);
                if(Button(70,508,355,"VYRAZIT NA SÍDLIŠTĚ    ›",Gold))ResetRun(false);
                Panel(918,241,319,226);
                Text(940,253,280,42,"OVLÁDÁNÍ",19,Gold);
                Text(940,299,282,150,"WASD / šipky    Pohyb\nMezerník    Dvojskok\nShift    Skluz\nQ / E nebo pravá myš    Kamera\n1 / 2 / 3    Výběr karty\nEsc    Pauza       M    Zvuk",16,Cream);
            }
            else
            {
                if(game.DamageFlash>0)Fill(0,0,1280,720,new Color(1,.1f,.04f,game.DamageFlash));
                Panel(24,22,302,83);Text(40,28,270,30,"KRÁL LAVIČEK    /    ÚR. "+game.Level,18,Cream);
                Meter(39,62,272,game.HP/game.MaxHP,Mathf.CeilToInt(game.HP)+" / "+game.MaxHP,Red);
                Panel(490,22,300,74);Text(490,24,300,42,Stamp(game.Clock),31,Gold,true);
                Text(490,65,300,23,"PORAŽENO   "+game.Kills,15,Cream,true);
                Panel(946,22,310,83);
                Text(962,31,280,28,"IGELITKA   "+game.Bag+" / 6     •     VOZÍK   "+Mathf.CeilToInt(game.CartCd)+" s",16,Gold);
                Text(962,62,280,28,game.SlideCd<=0?"SKLUZ   PŘIPRAVEN":"SKLUZ   "+game.SlideCd.ToString("0.0")+" s",16,Mint);
                Meter(24,666,296,(float)game.XP/game.Need,"XP    "+game.XP+" / "+game.Need,Hex(0x238881));
                if(game.Boss!=null)
                {
                    Meter(394,110,492,game.Boss.HP/game.Boss.Max,game.Enraged?"OBŘÍ HOLUB    /    ZUŘÍ":"OBŘÍ HOLUB",Hex(0xb72d4b));
                    Vector3 screen=eye.WorldToViewportPoint(new Vector3(game.Boss.P.X,game.Boss.Y+1,game.Boss.P.Z));
                    if(screen.z<0||screen.x<.04f||screen.x>.96f||screen.y<.03f||screen.y>.97f){
                        V v=game.Boss.P-game.P,dir=V.Angle(yaw*Mathf.Deg2Rad);
                        float right=v.X*dir.Z-v.Z*dir.X;
                        Panel(505,150,270,36);Text(505,150,270,36,"Holub  "+Mathf.RoundToInt(v.Length)+" m  /  "+(v.Dot(dir)<0?"za tebou":right>0?"vpravo":"vlevo"),17,Gold,true);
                    }
                }
                else{Panel(507,108,266,34);Text(507,108,266,34,"OBŘÍ HOLUB ZA   "+Stamp(Mathf.Ceil(Run.BossTime-game.Clock)),16,Cream,true);}
                if(game.Phase==Phase.Choice)
                {
                    Fill(0,0,1280,720,new Color(.04f,.05f,.12f,.76f));
                    Text(0,135,1280,57,"ÚROVEŇ "+game.Level+"   /   VYBER VYLEPŠENÍ",33,Gold,true);
                    Text(0,195,1280,35,"+10 životů při postupu na další úroveň",18,Cream,true);
                    for(int i=0;i<3;i++){
                        float x=82+380*i;int id=(int)game.Options[i];
                        Panel(x,260,350,259);Fill(x,260,350,6,i==0?Gold:Mint);
                        Text(x+22,277,304,68,names[id],25,Cream);
                        Text(x+22,345,304,75,desc[id],18,Mint);
                        if(Button(x+22,439,306,"[ "+(i+1)+" ]   VZÍT",Gold))game.Choose(i);
                    }
                }
                else if(paused||game.Phase!=Phase.Playing){
                    bool won=game.Phase==Phase.Won;
                    Panel(380,190,520,337);Text(395,213,490,62,paused?"PAUZA":won?"LAVIČKA JE TVOJE!":"DOŠLY FLAŠKY",33,Gold,true);
                    Text(404,277,472,50,"Čas "+Stamp(game.Clock)+"   /   Poraženo "+game.Kills+"   /   Úroveň "+game.Level,19,Cream,true);
                    if(Button(424,341,432,paused?"POKRAČOVAT":"HRÁT ZNOVU    [ R ]",Mint)){
                        if(paused)paused=false;else ResetRun(false);
                    }
                    if(Button(424,419,432,"HLAVNÍ NABÍDKA",Cream))ResetRun(true);
                }
            }
            if(line>=0&&!paused&&game.Phase!=Phase.Choice){
                Panel(336,613,608,55);Text(344,614,592,52,subtitles[line],17,Cream,true);
            }
            if(muted)Text(1110,650,145,36,"M   /   BEZ ZVUKU",15,Ink,true);
            GUI.matrix=old;
        }
    }
}
