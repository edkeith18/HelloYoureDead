using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using Microsoft.JSInterop;

var host = WebAssemblyHostBuilder.CreateDefault(args).Build();
await host.Services.GetRequiredService<IJSRuntime>().InvokeVoidAsync("jungleReady", BuildStamp.Utc);
await host.RunAsync();

static class Trail
{
    public const int Step = 760, Ridge = 820, Gate = 1660, Summit = 1780, End = 2076;
    public static int X(int p) => p - Math.Clamp(p - Step, 0, 60) - Math.Clamp(p - Gate, 0, 120);
    public static int Y(int p) => 296 - Math.Clamp(p - Step, 0, 60)
        + Math.Clamp((p - 1020) / 4, 0, 60) - Math.Clamp(p - Gate, 0, 120)
        - Math.Clamp(Math.Min(p - 415, 735 - p) / 5, 0, 26);
    public static bool Vertical(int p) => p is > Step and < Ridge or > Gate and < Summit;
}

class Explorer(int start)
{
    public int p = start, face = 1, jump, target = -1, work, stride;
    public bool moving;
    public void Move(int dir, int limit)
    {
        int next = Math.Clamp(p + dir, 24, limit);
        moving = next != p;
        if (moving)
        {
            if (Trail.X(next) != Trail.X(p)) face = dir;
            p = next;
            stride++;
        }
    }
    public int[] Pose() => [Trail.X(p), Trail.Y(p), face, Trail.Vertical(p) ? 2 : moving ? 1 : 0, jump, work, stride];
}

class Expedition
{
    public Explorer[] team = [new(224), new(164)];
    public int active, tick, lift, noticeTime;
    public bool solo, braced, freed, won;
    public string notice = "", sound = "";
    Explorer Hero => team[active];
    Explorer Buddy => team[1 - active];
    void Say(string s) { notice = s; noticeTime = 100; }
    string Hint()
    {
        int p = Hero.p;
        if (Hero.target >= 0 || Hero.work > 0) return "";
        if (braced && active == 0) return freed ? "E   Lower timber" : "TAB   Switch to Zeke     E   Lower timber";
        if (Trail.Vertical(p)) return "UP / DOWN   Climb";
        if (p >= Trail.Summit && p < Trail.Summit + 48 || p >= 820 && p < 868) return "DOWN   Descend";
        if (p is >= 712 and <= 760) return "UP   Climb the vine";
        if (braced) return freed ? "TAB   Len can lower the timber" : p < 1530 ? "Move right to the trapped vine" : "E   Pull vine free";
        if (p >= 1360 && p <= 1660)
        {
            if (freed) return solo ? "Hold TAB   Regroup" : p < 1612 ? "Move right to the vine" : "UP   Climb to the upper trail";
            if (active == 1) return "TAB   Len can lift the timber";
            return solo ? "E   Lift and brace timber" : "Hold TAB   Work independently";
        }
        return "";
    }
    public void Command(string key)
    {
        noticeTime = 0;
        if (key == "swap") { active = 1 - active; sound = "swap"; return; }
        if (key == "mode")
        {
            if (braced || team[0].target >= 0) { Say("Switch to Len and lower the timber first"); return; }
            solo = !solo; sound = "button";
            Say((active == 0 ? "Zeke" : "Len") + (solo ? " stays here" : " is following")); return;
        }
        if (Hero.target >= 0 || Hero.work > 0) return;
        if (key == "jump")
        {
            if (!Trail.Vertical(Hero.p) && Hero.jump == 0) Hero.jump = 34;
            return;
        }
        if (key != "use" || Hero.jump > 0) return;
        if (active == 0 && braced && (team[1].work > 0 || team[1].target >= 0)) { Say("Zeke is pulling the vine"); return; }
        if (active == 0 && braced) { braced = false; sound = "drop"; return; }
        if (freed) { Say("The vine is secure"); return; }
        if (Hero.p < 1360) { Say(braced ? "Move right to the vine" : "Follow the trail east"); return; }
        if (active == 0 && solo) Hero.target = 1500;
        else if (active == 1 && braced && Hero.p >= 1530) Hero.target = 1586;
        else Say(Hint());
    }
    int Direction(int horizontal, int vertical)
    {
        int p = Hero.p;
        if (Trail.Vertical(p)) return vertical;
        foreach (var (foot, top) in climbs)
        {
            if (vertical == 1 && p <= foot && p >= foot - 48) return foot == Trail.Gate && !freed && p == foot ? 0 : 1;
            if (vertical == -1 && p >= top && p <= top + 48) return -1;
            if (p == foot && horizontal > 0 || p == top && horizontal < 0) return 0;
        }
        return horizontal;
    }
    static readonly (int, int)[] climbs = [(760, 820), (1660, 1780)];
    int Follow()
    {
        int gap = Hero.p - Buddy.p;
        if (solo) return 0;
        if (Math.Abs(gap) > 56 || Trail.Vertical(Buddy.p) && !Trail.Vertical(Hero.p)) return Math.Sign(gap);
        if (Trail.Vertical(Buddy.p)) return 0;
        if (Math.Abs(gap) < 34 && !Trail.Vertical(Hero.p))
        {
            int direction = gap == 0 ? -Hero.face : -Math.Sign(gap);
            int dest = Hero.p + direction * 34;
            if (dest < 24 || dest > Trail.End || Trail.Vertical(dest)) direction = -direction;
            return direction;
        }
        return 0;
    }
    public void Step(int h, int v)
    {
        tick++;
        if (noticeTime > 0) noticeTime--;
        lift = Math.Clamp(lift + (braced ? 1 : -1), 0, 24);
        foreach (var e in team)
        {
            if (e.jump > 0) e.jump--;
            e.moving = false;
            if (e.work > 0)
            {
                if (--e.work == 0) { freed = true; sound = "free"; }
                continue;
            }
            if (e == team[0] && braced) continue;
            int dir = e.target >= 0 ? Math.Sign(e.target - e.p) : e == Hero ? Direction(h, v) : Follow();
            if (e.jump > 0 && Trail.Vertical(e.p + dir)) dir = 0;
            e.Move(dir, freed ? Trail.End : Trail.Gate);
            if (e.p == e.target)
            {
                e.target = -1; e.face = 1;
                if (e == team[0]) { braced = true; sound = "lift"; }
                else if (braced) e.work = 36;
            }
        }
        if (!won && team.All(e => e.p >= Trail.Summit))
        {
            won = true; Say("Upper trail reached   /   Both explorers safe"); noticeTime = 300; sound = "free";
        }
    }
    public object[] Snapshot()
    {
        var result = new object[] { tick, active, solo, lift, freed, team[0].Pose(), team[1].Pose(), noticeTime > 0 ? notice : Hint(), sound, braced, won };
        sound = "";
        return result;
    }
}
public static class Game
{
    static Expedition game = new();
    [JSInvokable]
    public static int[] Terrain() => Enumerable.Range(0, Trail.End + 25)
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
