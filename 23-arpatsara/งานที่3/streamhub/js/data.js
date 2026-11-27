const CHANNELS=[
["NovaPlay","Ranked grind สู่ Radiant","Valorant",12400],["MintyChat","คุยเล่นยามดึก","Just Chatting",8300],
["RoadRunnerTH","เดินเที่ยวตลาดโรงเกลือ","IRL",5100],["KaoPixel","Speedrun Elden Ring","Elden Ring",3900],
["LunaBeats","Lo-fi live set","Art & Music",2800],["DriftKing","GTA RP คืนนี้ลุยยาว","Grand Theft Auto V",15700],
["SniperMo","Warzone Squad Night","Call of Duty",6200],["PlankTon","Minecraft Hardcore วันที่ 40","Minecraft",4400],
["FortyOne","Zero Build Cup","Fortnite",3300],["TeaTime","วาดรูปตามคำขอ","Art & Music",1700],
["AceHunter","CS2 Faceit Lv10","Counter-Strike 2",9100],["RuneMaster","OSRS Ironman","Old School RuneScape",2200]
].map((c,i)=>({id:i,name:c[0],title:c[1],cat:c[2],views:c[3],hue:(i*47+130)%360}));
const CATEGORIES=["Just Chatting","IRL","Grand Theft Auto V","Call of Duty","Fortnite","Valorant","Minecraft","Counter-Strike 2","Art & Music","Old School RuneScape"].map((n,i)=>({name:n,hue:(i*61+20)%360,viewers:Math.round((12-i)*31)/10}));
const TOP_CHANNELS=[["DriftKing","7.6K"],["NovaPlay","2.6K"],["MintyChat","2.3K"]];
const TOP_GIFTERS=[["BigSpender","5.1K"],["LuckyDraw","3.4K"],["MoonWalker","990"]];
