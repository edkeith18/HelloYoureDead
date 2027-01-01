using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using Microsoft.JSInterop;

var host = WebAssemblyHostBuilder.CreateDefault(args).Build();
await host.Services.GetRequiredService<IJSRuntime>().InvokeVoidAsync("jungleReady", BuildStamp.Utc);
await host.RunAsync();

static class Trail
{
    public const int End=5950;
    public static readonly (int foot,int top)[] climbs=[(2940,3100),(4300,4500),(5540,5660)];
    public static readonly (int left,int right,int sign)[] loops=[(1700,2060,1),(4660,4980,-1)];
    public static int Rise(int p) => Math.Clamp(p-2940,0,160)+Math.Clamp(p-4300,0,200)+Math.Clamp(p-5540,0,120);
    public static int X(int p) => p-Rise(p);
    public static int Y(int p) => 296-Rise(p)-Math.Clamp(Math.Min(p-415,735-p)/5,0,26);
    public static bool Vertical(int p) => p is >2940 and <3100 or >4300 and <4500 or >5540 and <5660;
}

class Explorer(int start)
{
    public int p=start, depth, face=1, jump, work, stride, crossing;
    public bool moving;
    public bool Climbing => Trail.Vertical(p) || Math.Abs(depth) is >0 and <240;
    public int[] Pose(bool raised) => [Trail.X(p),Trail.Y(p)+depth-(raised&&p<=5540?Math.Clamp(p-5260,0,280)*120/280:0),
        face,Climbing?2:moving?1:0,jump,work,stride];
}

class Expedition
{
    readonly Explorer[] team=[new(224),new(164)];
    readonly int monitor=Random.Shared.Next(3);
    int active,tick,lift,noticeTime,stage,scans,props,film,found,hold;
    bool solo,won,examined;
    string notice="",sound="";
    Explorer Hero => team[active];
    Explorer Buddy => team[1-active];
    bool Raised => hold==2;
    int Limit => stage switch {0=>800,1=>1600,2=>2260,3=>2940,4=>4300,5=>Raised?5540:5260,_=>Trail.End};
    int Score => Math.Min(stage,4)*2500+Math.Max(stage-4,0)*6000+5000*((props&1)+(props>>1));
    void Say(string s){notice=s;noticeTime=105;}
    void Solve(string message){stage++;sound="free";Say(message);}
    // The same conditions drive the visible prompt and the E action.
    string Action(bool use=false)
    {
        int p=Hero.p;
        bool len=active==0;
        if(hold!=0 && len){
            bool unsafeDrop=Raised && (stage==5 && Buddy.p>5260);
            if(unsafeDrop)return "TAB   Zeke must lower the vine or walk back first";
            if(use){hold=0;sound="drop";}
            return stage is 3 or 5?"TAB   Switch to Zeke    E   Release timber":"E   Release timber";
        }
        if(Hero.Climbing)return "UP / DOWN   Climb";
        if(Hero.depth!=0){
            int item=Hero.depth>0?1:2;
            if((props&item)==0 && Math.Abs(p-(item==1?1880:4820))<=60){
                if(use){found=item;film=150;sound="prop";}
                return item==1?"E   Take skateboard":"E   Take Hawaiian pants";
            }
            return item==1?"Fern Gully   /   UP at either ladder":"Upper Canopy   /   DOWN at either gold vine";
        }
        foreach(var (l,r,sign) in Trail.loops)
            if(Math.Min(Math.Abs(p-l),Math.Abs(p-r))<=42)return sign>0?"DOWN   Explore Fern Gully":"UP   Explore the canopy";
        foreach(var (_,top) in Trail.climbs)if(p>=top && p<=top+42)return "DOWN   Descend";
        if(p<560)return "LEFT / RIGHT   Walk    SPACE   Jump    E   Use    TAB   Switch";
        if(stage==0 && p>=690){
            if(!len)return "Tap TAB   Len can cut the thicket";
            if(use){Hero.work=28;Solve("Trail cleared   +2500");}
            return "E   Cut flowering vines";
        }
        if(stage==1 && p>=1180){
            if(len)return "Tap TAB   Zeke can scan the three mounds";
            int i=Math.Clamp((p-1175)/150,0,2);
            if(Math.Abs(p-1250-i*150)>65)return "Move closer to a mound";
            bool seen=(scans&(1<<i))!=0;
            if(use){
                Hero.work=22;scans|=1<<i;sound="swap";
                if(i!=monitor)Say("No signal   /   Try another mound");
                else if(seen)Solve("Survey copied   /   Spring east of the ravine   +2500");
                else Say("Signal found!   E   Uncover agricultural monitor");
            }
            return seen && i==monitor?"E   Uncover monitor and copy survey":seen?"No signal here   /   Try an unmarked mound":"E   Scan mound "+(i+1)+" of 3";
        }
        if(stage==2 && p>=2150){
            if(use){
                if(len)Solve("Rope secured   /   Walk across   +2500");
                else Say("Far anchor intact   /   TAB for Len's rope");
            }
            return len?"E   Rig a rope crossing":"E   Examine far anchor    TAB   Len";
        }
        if(stage==3 && p>=2640){
            if(hold==1){
                if(p<2830)return "Walk right to the pinned vine";
                if(use){Hero.work=30;Solve("Vine free!   TAB then E to lower the trunk   +2500");}
                return "E   Pull the vine free";
            }
            if(!len)return "TAB   Len can lift the trunk";
            if(solo && use){Hero.p=2740;Hero.face=1;hold=1;sound="lift";Say("Len: Don't take all day.    TAB   Switch to Zeke");}
            return solo?"E   Lift and brace the trunk":"Hold TAB   Turn Follow off to brace the trunk";
        }
        if(p is >=2640 and <=2940)return hold==1?"TAB   Len must release the trunk":solo?"Hold TAB to regroup    UP at vine":"UP at the golden vine";
        if(p is >3142 and <3600)return "Giant Fern Valley   /   Listen for water";
        if(stage==4 && p is >=3740 and <=3960){
            if(!examined){
                if(use){examined=true;Say("Stones block the spring. The roots run east.");}
                return "E   Investigate the dry channel";
            }
            if(!len)return "TAB   Len can move the stones";
            if(use){Hero.work=30;Solve("Water reaches the roots   /   Leaves unfolding east   +6000");}
            return "E   Redirect the spring into the roots";
        }
        if(p is >=3961 and <=4300)return stage==4?"Toxic pod!   Trace the dry roots LEFT to the spring":"UP at the flowering plant";
        if(stage==5 && p>=5100){
            if(Raised){
                if(p<5540)return "Walk RIGHT up the trunk to the ledge";
                if(use){Hero.p=5660;Solve("Vine secured!   TAB then E to release timber   +6000");}
                return "E   Lower the vine for Len";
            }
            if(!len)return "TAB   Len can weigh down the low end";
            if(solo && use){Hero.p=5260;hold=2;sound="lift";Say("TAB   Zeke can walk up the trunk");}
            return solo?"E   Weigh down the trunk":"Hold TAB   Turn Follow off to balance the trunk";
        }
        if(p>=5100)return Raised?"TAB   Release timber before descending":solo?"Hold TAB to regroup   /   UP at vine":p<=5540?"UP at the vine":"Bring both explorers right to the clearing";
        return hold!=0?"Move right to Len":"Follow the trail east";
    }
    public void Command(string key)
    {
        if(won||film>0)return;
        noticeTime=0;
        if(key=="swap"){active=1-active;sound="swap";return;}
        if(key=="mode"){
            if(hold!=0){Say(stage==5?"Lower the vine or return Zeke, then release Len":"Release Len's hold with E before regrouping");return;}
            solo=!solo;sound="button";Say(solo?"FOLLOW OFF":"FOLLOW ON");return;
        }
        if(Hero.jump>0||Hero.crossing!=0)return;
        if(key=="jump"&&!Hero.Climbing&&!(hold!=0&&active==0))Hero.jump=34;
        if(key=="use")Action(true);
    }

    void Walk(Explorer e,int h,int v,bool auto)
    {
        int p=e.p,depth=e.depth;
        if(e.crossing!=0)h=e.crossing;
        else if(auto){
            int target=Hero.p;
            foreach(var (l,r,sign) in Trail.loops){
                bool here=depth*sign>0,there=Hero.depth*sign>0;
                // Leave the current branch before routing toward another one.
                if(!here && (!there || depth!=0))continue;
                if(here&&there){
                    if(p==target){e.depth+=Math.Sign(Hero.depth-depth);return;}
                    if(Math.Abs(depth)<240){e.depth+=sign;return;}
                    if(Math.Abs(Hero.depth)<240){e.face=Math.Sign(target-p);e.p+=e.face;return;}
                    break;
                }
                if(here && Math.Abs(depth)<240){
                    e.depth-=sign;return;
                }
                target=Math.Abs(p-l)+Math.Abs(Hero.p-l)<=Math.Abs(p-r)+Math.Abs(Hero.p-r)?l:r;
                if(there && Math.Abs(Hero.depth)<240)target=Hero.p;
                if(p==target){e.depth+=here?-sign:sign;return;}
                h=Math.Sign(target-p);
                e.face=h;e.p+=h;return;
            }
            h=Math.Abs(target-p)>48||e.Climbing&&!Hero.Climbing?Math.Sign(target-p):0;
        }else{
            foreach(var (l,r,sign) in Trail.loops){
                if(depth*sign>0){
                    if(Math.Abs(depth)==240){
                        if(v==sign && Math.Min(p-l,r-p)<=42)e.p=p-l<r-p?l:r;
                        else {e.p=Math.Clamp(p+h,l,r);if(h!=0)e.face=h;return;}
                    }
                    e.depth-=v;return;
                }
                if(v==-sign && e.jump==0 && Math.Min(Math.Abs(p-l),Math.Abs(p-r))<=42){
                    e.p=Math.Abs(p-l)<Math.Abs(p-r)?l:r;e.depth=sign;return;
                }
            }
            foreach(var (foot,top) in Trail.climbs){
                if(Raised && foot==5540)continue;
                if(p>foot&&p<top){h=v;break;}
                if(v==1&&p>=foot-42&&p<=foot)h=1;
                else if(v==-1&&p>=top&&p<=top+42)h=-1;
                else if(p==foot&&h>0||p==top&&h<0)h=0;
            }
            if(Raised&&p==5660&&h<0)h=0;
        }
        if(e.jump>0&&Trail.Vertical(p+h))return;
        e.p=Math.Clamp(p+h,24,Limit);
        if(Trail.X(e.p)!=Trail.X(p))e.face=h;
        e.crossing=e.p is >2260 and <2460?h:0;
    }
    public void Step(int h,int v)
    {
        if(won)return;
        if(film>0){if(--film==0)props|=found;return;}
        tick++;
        if(noticeTime>0)noticeTime--;
        lift=Math.Clamp(lift+(hold==1?1:-1),0,24);
        foreach(var e in team){
            if(e.jump>0)e.jump--;
            if(e.work>0)e.work--;
            int p=e.p,d=e.depth;
            if(!(e==team[0]&&hold!=0) && (e==Hero||!solo||e.crossing!=0))
                Walk(e,h,v,e!=Hero);
            e.moving=p!=e.p||d!=e.depth;
            if(e.moving)e.stride++;
        }
        if(team.All(e=>e.p>=5780)){won=true;sound="free";}
    }
    public object[] Snapshot()
    {
        object[] result=[tick,active,solo,lift,stage>=4,team[0].Pose(Raised),team[1].Pose(Raised),
            noticeTime>0?notice:Action(),sound,hold==1,won,stage,scans,Score,props,film,found,Raised,examined,(scans&(1<<monitor))!=0?monitor:-1];
        sound="";return result;
    }
}
public static class Game
{
    static Expedition game = new();
    [JSInvokable]
    public static int[] Terrain() => Enumerable.Range(0, Trail.End + 100)
        .Where(p => !Trail.Vertical(p)).GroupBy(Trail.X).Select(g => Trail.Y(g.Last())).ToArray();
    [JSInvokable]
    public static object[] Frame(int count, int h, int v, string command)
    {
        if (command == "reset") game = new();
        else if (command != "") game.Command(command);
        while (count-- > 0) game.Step(h, v);
        return game.Snapshot();
    }
}
