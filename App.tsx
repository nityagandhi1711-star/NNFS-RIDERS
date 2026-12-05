import React, { useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Tab = "Home" | "Matches" | "Chat" | "Stats" | "Gallery";
const PINK = "#F21B83";
const GOLD = "#D8A84E";
const PANEL = "#17131D";
const MUTED = "#A7A0AD";

function Pill({ children }: { children: React.ReactNode }) {
  return <View style={s.pill}><Text style={s.pillText}>{children}</Text></View>;
}
function Heading({ children }: { children: React.ReactNode }) {
  return <Text style={s.heading}>{children}</Text>;
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const pages: Record<Exclude<Tab, "Home">, { title: string; subtitle: string; items: string[] }> = {
    Matches: { title: "Match centre", subtitle: "NNFS RIDERS fixtures, live scores and scorecards.", items: ["Upcoming fixtures", "Live match centre", "Completed matches", "Playing XI and scorecards"] },
    Chat: { title: "Team chat", subtitle: "A private space for squad conversations and announcements.", items: ["Team group chat", "Admin announcements", "Share match updates", "Polls and availability"] },
    Stats: { title: "Performance", subtitle: "Follow player and team progress across every season.", items: ["Batting and bowling records", "Year-wise performance", "Player profiles and milestones", "Awards and winning history"] },
    Gallery: { title: "Team gallery", subtitle: "Keep the best NNFS RIDERS moments together.", items: ["Match-day photos", "Videos and celebrations", "Tournament memories", "Trophy collection"] }
  };
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#09070D" />
      <View style={s.top}>
        <View><Text style={s.kicker}>NNFS</Text><Text style={s.brand}>RIDERS<Text style={{color:PINK}}>.</Text></Text></View>
        <Pill>TEAM APP</Pill>
      </View>
      <ScrollView contentContainerStyle={s.content}>
        {tab === "Home" ? <>
          <View style={s.hero}>
            <Text style={s.goldText}>POWER • PRIDE • PERFORMANCE</Text>
            <Text style={s.heroTitle}>NNFS <Text style={{color:PINK}}>RIDERS</Text></Text>
            <Text style={s.subtitle}>ONE TEAM. ONE DREAM.</Text>
            <View style={s.heroBottom}><Pill>TEAM HUB</Pill><Text style={s.muted}>Season 2026–27</Text></View>
          </View>
          <Heading>Team dashboard</Heading>
          <View style={s.row}>
            {[["—","MATCHES"],["—","WINS"],["—","WIN RATE"]].map(([v,l],i)=><View key={l} style={s.stat}><Text style={[s.statValue,{color:i===1?GOLD:i===2?PINK:"#FFF"}]}>{v}</Text><Text style={s.muted}>{l}</Text></View>)}
          </View>
          <Heading>Next match</Heading>
          <View style={s.card}><Pill>FIXTURE</Pill><Text style={s.cardTitle}>NNFS RIDERS</Text><Text style={s.muted}>Opponent and schedule will appear here.</Text></View>
          <Heading>Team shortcuts</Heading>
          <View style={s.grid}>{(["Matches","Chat","Stats","Gallery"] as Tab[]).map(x=><TouchableOpacity key={x} style={s.shortcut} onPress={()=>setTab(x)}><Text style={s.shortcutText}>{x}</Text><Text style={{color:PINK}}>↗</Text></TouchableOpacity>)}</View>
        </> : <View style={{paddingTop:12}}>
          <Pill>NNFS RIDERS</Pill>
          <Text style={s.pageTitle}>{pages[tab].title}</Text>
          <Text style={s.pageSubtitle}>{pages[tab].subtitle}</Text>
          {pages[tab].items.map((item,i)=><View key={item} style={s.item}><Text style={s.goldText}>0{i+1}</Text><Text style={s.itemText}>{item}</Text><Text style={s.muted}>›</Text></View>)}
          <View style={s.notice}><Text style={{color:PINK,fontWeight:"800",marginBottom:7}}>Next development stage</Text><Text style={s.noticeText}>This is the starter interface. Real team data, private chat and uploads need backend setup and team account configuration.</Text></View>
        </View>}
        <Text style={s.footer}>POWERED BY NITYA NISHRA FINANCIAL SERVICES</Text>
      </ScrollView>
      <View style={s.nav}>{(["Home","Matches","Chat","Stats","Gallery"] as Tab[]).map(x=><TouchableOpacity key={x} onPress={()=>setTab(x)} style={s.navItem}><View style={[s.dot,tab===x&&{backgroundColor:PINK,width:18}]} /><Text style={[s.navText,tab===x&&{color:"#FFF"}]}>{x}</Text></TouchableOpacity>)}</View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#09070D"},
  top:{paddingHorizontal:22,paddingVertical:14,flexDirection:"row",justifyContent:"space-between",alignItems:"center",borderBottomWidth:1,borderColor:"#29232E"},
  kicker:{color:GOLD,fontSize:9,letterSpacing:4,fontWeight:"800"},
  brand:{color:"#FFF",fontSize:21,fontWeight:"900",letterSpacing:2},
  content:{padding:20,paddingBottom:32},
  hero:{backgroundColor:"#1B101D",borderWidth:1,borderColor:"#67402E",borderRadius:22,padding:22,marginBottom:25},
  goldText:{color:GOLD,fontSize:10,letterSpacing:1.7,fontWeight:"800"},
  heroTitle:{color:"#FFF",fontSize:34,fontWeight:"900",marginTop:14},
  subtitle:{color:"#E8DDE8",fontSize:11,letterSpacing:3,marginTop:4},
  heroBottom:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:27},
  pill:{borderColor:GOLD,borderWidth:1,borderRadius:20,paddingHorizontal:10,paddingVertical:5,alignSelf:"flex-start"},
  pillText:{color:GOLD,fontSize:9,letterSpacing:1.2,fontWeight:"800"},
  muted:{color:MUTED,fontSize:10},
  heading:{color:"#FFF",fontSize:16,fontWeight:"800",marginBottom:12,marginTop:6},
  row:{flexDirection:"row",gap:9,marginBottom:22},
  stat:{flex:1,backgroundColor:PANEL,borderRadius:14,padding:14,borderWidth:1,borderColor:"#302936"},
  statValue:{fontSize:24,fontWeight:"900",marginBottom:5},
  card:{backgroundColor:PANEL,borderRadius:16,padding:17,borderWidth:1,borderColor:"#302936",marginBottom:22},
  cardTitle:{color:"#FFF",fontSize:20,fontWeight:"900",marginTop:16,marginBottom:5},
  grid:{flexDirection:"row",flexWrap:"wrap",gap:10},
  shortcut:{width:"48%",backgroundColor:PANEL,borderRadius:14,padding:16,borderWidth:1,borderColor:"#302936",flexDirection:"row",justifyContent:"space-between"},
  shortcutText:{color:"#FFF",fontWeight:"700"},
  pageTitle:{color:"#FFF",fontSize:30,fontWeight:"900",marginTop:18},
  pageSubtitle:{color:MUTED,fontSize:13,lineHeight:20,marginTop:8,marginBottom:23},
  item:{flexDirection:"row",alignItems:"center",backgroundColor:PANEL,borderWidth:1,borderColor:"#302936",borderRadius:13,padding:16,marginBottom:9,gap:13},
  itemText:{color:"#FFF",fontSize:13,fontWeight:"600",flex:1},
  notice:{backgroundColor:"#20101D",borderColor:"#6A2450",borderWidth:1,borderRadius:14,padding:16,marginTop:18},
  noticeText:{color:"#D3C7D2",fontSize:12,lineHeight:19},
  footer:{color:"#6F6674",fontSize:8,letterSpacing:1,textAlign:"center",marginTop:32,marginBottom:10},
  nav:{flexDirection:"row",justifyContent:"space-around",backgroundColor:"#120F17",borderTopWidth:1,borderTopColor:"#302936",paddingTop:10,paddingBottom:12},
  navItem:{alignItems:"center",gap:5,minWidth:52},
  dot:{width:5,height:5,borderRadius:5,backgroundColor:"#625968"},
  navText:{color:MUTED,fontSize:9,fontWeight:"600"}
});
