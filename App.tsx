import React, { useMemo, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

type Tab = "Home" | "Matches" | "Chat" | "Stats" | "Gallery";
const PINK = "#F21B83";
const GOLD = "#D8A84E";
const PANEL = "#17131D";
const MUTED = "#A7A0AD";

const demoMessages = [
  { name: "Team Admin", time: "09:15", text: "Welcome to the NNFS RIDERS team hub. Keep updates here!" },
  { name: "Captain", time: "09:22", text: "Please confirm availability before the next fixture." },
  { name: "You", time: "09:30", text: "Ready for the next match! 🏏" },
];

function Pill({ children }: { children: React.ReactNode }) {
  return <View style={s.pill}><Text style={s.pillText}>{children}</Text></View>;
}
function Heading({ children }: { children: React.ReactNode }) {
  return <Text style={s.heading}>{children}</Text>;
}
function Action({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  return <TouchableOpacity onPress={onPress} style={[s.action, secondary && s.actionSecondary]}><Text style={[s.actionText, secondary && { color: GOLD }]}>{title}</Text></TouchableOpacity>;
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Home");
  const [messages, setMessages] = useState(demoMessages);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState<"All" | "Upcoming" | "Completed">("All");
  const [galleryFilter, setGalleryFilter] = useState<"All" | "Photos" | "Videos">("All");

  const matches = useMemo(() => [
    { opponent: "Opponent to be added", date: "Schedule to be confirmed", status: "Upcoming", score: "Fixture pending" },
    { opponent: "Season opener", date: "Add match date in team settings", status: "Upcoming", score: "Awaiting toss" },
    { opponent: "Previous friendly", date: "Demo record", status: "Completed", score: "Scorecard not added" },
  ].filter(m => filter === "All" || m.status === filter), [filter]);

  const sendMessage = () => {
    const value = draft.trim();
    if (!value) return;
    setMessages(old => [...old, { name: "You", time: "Now", text: value }]);
    setDraft("");
  };

  const renderHome = () => <>
    <View style={s.hero}>
      <Text style={s.goldText}>POWER • PRIDE • PERFORMANCE</Text>
      <Text style={s.heroTitle}>NNFS <Text style={{ color: PINK }}>RIDERS</Text></Text>
      <Text style={s.subtitle}>ONE TEAM. ONE DREAM.</Text>
      <View style={s.heroBottom}><Pill>TEAM HUB</Pill><Text style={s.muted}>Season 2026–27</Text></View>
    </View>
    <Heading>Team dashboard</Heading>
    <View style={s.row}>
      {[[ "—", "MATCHES" ], [ "—", "WINS" ], [ "—", "WIN RATE" ]].map(([v, l], i) => <View key={l} style={s.stat}><Text style={[s.statValue, { color: i === 1 ? GOLD : i === 2 ? PINK : "#FFF" }]}>{v}</Text><Text style={s.muted}>{l}</Text></View>)}
    </View>
    <Heading>Next match</Heading>
    <View style={s.card}><Pill>UPCOMING</Pill><Text style={s.cardTitle}>NNFS RIDERS</Text><Text style={s.muted}>Opponent, venue and match time will appear when added by the team admin.</Text></View>
    <Heading>Quick access</Heading>
    <View style={s.grid}>{(["Matches", "Chat", "Stats", "Gallery"] as Tab[]).map(x => <TouchableOpacity key={x} style={s.shortcut} onPress={() => setTab(x)}><Text style={s.shortcutText}>{x}</Text><Text style={{ color: PINK }}>↗</Text></TouchableOpacity>)}</View>
  </>;

  const renderMatches = () => <>
    <PageTitle title="Match centre" subtitle="Fixtures, results and scorecards for NNFS RIDERS." />
    <View style={s.filterRow}>{(["All", "Upcoming", "Completed"] as const).map(x => <TouchableOpacity key={x} onPress={() => setFilter(x)} style={[s.filter, filter === x && s.filterActive]}><Text style={[s.filterText, filter === x && { color: "#FFF" }]}>{x}</Text></TouchableOpacity>)}</View>
    {matches.map((m, i) => <View key={i} style={s.card}><View style={s.space}><Pill>{m.status.toUpperCase()}</Pill><Text style={s.muted}>{m.date}</Text></View><Text style={s.cardTitle}>{m.opponent}</Text><Text style={s.muted}>{m.score}</Text></View>)}
    <Text style={s.helper}>Demo fixtures are placeholders. Add verified match details before sharing them as official results.</Text>
  </>;

  const renderChat = () => <>
    <PageTitle title="Team chat" subtitle="A local demo conversation layout. Messages stay on this device in this prototype." />
    {messages.map((m, i) => <View key={i} style={[s.message, m.name === "You" && s.ownMessage]}><View style={s.space}><Text style={s.messageName}>{m.name}</Text><Text style={s.muted}>{m.time}</Text></View><Text style={s.messageText}>{m.text}</Text></View>)}
    <View style={s.composer}><TextInput value={draft} onChangeText={setDraft} placeholder="Write a team message..." placeholderTextColor="#817887" style={s.input} multiline /><TouchableOpacity onPress={sendMessage} style={s.send}><Text style={s.sendText}>SEND</Text></TouchableOpacity></View>
    <Text style={s.helper}>For real group chat across phones, connect authentication and a secure realtime backend.</Text>
  </>;

  const renderStats = () => <>
    <PageTitle title="Performance" subtitle="Track the team's progress across seasons." />
    <View style={s.row}>{[["—", "TOTAL RUNS"], ["—", "WICKETS"], ["—", "PLAYER OF MATCH"]].map(([v, l]) => <View key={l} style={s.stat}><Text style={[s.statValue, { color: GOLD }]}>{v}</Text><Text style={s.muted}>{l}</Text></View>)}</View>
    <Heading>Records to add</Heading>
    {["Batting: runs, average and strike rate", "Bowling: wickets, economy and best figures", "Fielding: catches and run-outs", "Season-by-season team results", "Player milestones and awards"].map((x, i) => <View key={x} style={s.item}><Text style={s.goldText}>0{i + 1}</Text><Text style={s.itemText}>{x}</Text></View>)}
    <Text style={s.helper}>No player statistics are invented. Enter scorecards to calculate verified records.</Text>
  </>;

  const renderGallery = () => <>
    <PageTitle title="Team gallery" subtitle="A home for match-day photos, videos and tournament memories." />
    <View style={s.filterRow}>{(["All", "Photos", "Videos"] as const).map(x => <TouchableOpacity key={x} onPress={() => setGalleryFilter(x)} style={[s.filter, galleryFilter === x && s.filterActive]}><Text style={[s.filterText, galleryFilter === x && { color: "#FFF" }]}>{x}</Text></TouchableOpacity>)}</View>
    <View style={s.emptyGallery}><Text style={{ fontSize: 34 }}>🏏</Text><Text style={s.cardTitle}>Your team moments belong here</Text><Text style={s.muted}>The {galleryFilter.toLowerCase()} gallery is ready for uploads.</Text></View>
    <Text style={s.helper}>Photo and video uploads need cloud storage and team-member permissions.</Text>
  </>;

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#09070D" />
      <View style={s.top}><View><Text style={s.kicker}>POWERED BY NITYA NISHRA</Text><Text style={s.brand}>NNFS RIDERS<Text style={{ color: PINK }}>.</Text></Text></View><Pill>TEAM APP</Pill></View>
      <ScrollView contentContainerStyle={s.content}>
        {tab === "Home" ? renderHome() : tab === "Matches" ? renderMatches() : tab === "Chat" ? renderChat() : tab === "Stats" ? renderStats() : renderGallery()}
        <Text style={s.footer}>NNFS RIDERS • POWER • PRIDE • PERFORMANCE</Text>
      </ScrollView>
      <View style={s.nav}>{(["Home", "Matches", "Chat", "Stats", "Gallery"] as Tab[]).map(x => <TouchableOpacity key={x} onPress={() => setTab(x)} style={s.navItem}><View style={[s.dot, tab === x && { backgroundColor: PINK, width: 18 }]} /><Text style={[s.navText, tab === x && { color: "#FFF" }]}>{x}</Text></TouchableOpacity>)}</View>
    </SafeAreaView>
  );
}

function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return <View style={{ paddingTop: 12, marginBottom: 22 }}><Pill>NNFS RIDERS</Pill><Text style={s.pageTitle}>{title}</Text><Text style={s.pageSubtitle}>{subtitle}</Text></View>;
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#09070D" },
  top: { paddingHorizontal: 22, paddingVertical: 14, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomWidth: 1, borderColor: "#29232E" },
  kicker: { color: GOLD, fontSize: 8, letterSpacing: 2, fontWeight: "800" },
  brand: { color: "#FFF", fontSize: 19, fontWeight: "900", letterSpacing: 1.4 },
  content: { padding: 20, paddingBottom: 32 },
  hero: { backgroundColor: "#1B101D", borderWidth: 1, borderColor: "#67402E", borderRadius: 22, padding: 22, marginBottom: 25 },
  goldText: { color: GOLD, fontSize: 10, letterSpacing: 1.7, fontWeight: "800" },
  heroTitle: { color: "#FFF", fontSize: 34, fontWeight: "900", marginTop: 14 },
  subtitle: { color: "#E8DDE8", fontSize: 11, letterSpacing: 3, marginTop: 4 },
  heroBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 27 },
  pill: { borderColor: GOLD, borderWidth: 1, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, alignSelf: "flex-start" },
  pillText: { color: GOLD, fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  muted: { color: MUTED, fontSize: 10 },
  heading: { color: "#FFF", fontSize: 16, fontWeight: "800", marginBottom: 12, marginTop: 6 },
  row: { flexDirection: "row", gap: 9, marginBottom: 22 },
  stat: { flex: 1, backgroundColor: PANEL, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: "#302936" },
  statValue: { fontSize: 24, fontWeight: "900", marginBottom: 5 },
  card: { backgroundColor: PANEL, borderRadius: 16, padding: 17, borderWidth: 1, borderColor: "#302936", marginBottom: 12 },
  cardTitle: { color: "#FFF", fontSize: 18, fontWeight: "900", marginTop: 14, marginBottom: 5 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  shortcut: { width: "48%", backgroundColor: PANEL, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: "#302936", flexDirection: "row", justifyContent: "space-between" },
  shortcutText: { color: "#FFF", fontWeight: "700" },
  pageTitle: { color: "#FFF", fontSize: 29, fontWeight: "900", marginTop: 17 },
  pageSubtitle: { color: MUTED, fontSize: 13, lineHeight: 20, marginTop: 8 },
  item: { flexDirection: "row", alignItems: "center", backgroundColor: PANEL, borderWidth: 1, borderColor: "#302936", borderRadius: 13, padding: 16, marginBottom: 9, gap: 13 },
  itemText: { color: "#FFF", fontSize: 12, fontWeight: "600", flex: 1 },
  filterRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  filter: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, borderWidth: 1, borderColor: "#403747" },
  filterActive: { backgroundColor: PINK, borderColor: PINK },
  filterText: { color: MUTED, fontSize: 11, fontWeight: "700" },
  helper: { color: "#8E8492", fontSize: 11, lineHeight: 17, marginTop: 7, marginBottom: 16 },
  message: { backgroundColor: PANEL, borderWidth: 1, borderColor: "#302936", borderRadius: 14, padding: 14, marginBottom: 10, maxWidth: "92%" },
  ownMessage: { alignSelf: "flex-end", borderColor: "#713052", backgroundColor: "#241321" },
  space: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 },
  messageName: { color: GOLD, fontSize: 11, fontWeight: "800" },
  messageText: { color: "#F5EFF7", fontSize: 13, lineHeight: 19, marginTop: 8 },
  composer: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: PANEL, borderWidth: 1, borderColor: "#403747", borderRadius: 14, padding: 8, marginTop: 6 },
  input: { color: "#FFF", flex: 1, minHeight: 40, maxHeight: 90, paddingHorizontal: 8, fontSize: 13 },
  send: { backgroundColor: PINK, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
  sendText: { color: "#FFF", fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  emptyGallery: { minHeight: 210, borderWidth: 1, borderStyle: "dashed", borderColor: "#57485B", borderRadius: 18, justifyContent: "center", alignItems: "center", padding: 22, backgroundColor: "#151019" },
  action: { backgroundColor: PINK, borderRadius: 10, padding: 12 },
  actionSecondary: { backgroundColor: "transparent", borderWidth: 1, borderColor: GOLD },
  actionText: { color: "#FFF", fontWeight: "800", fontSize: 11 },
  footer: { color: "#6F6674", fontSize: 8, letterSpacing: 1, textAlign: "center", marginTop: 32, marginBottom: 10 },
  nav: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "#120F17", borderTopWidth: 1, borderTopColor: "#302936", paddingTop: 10, paddingBottom: 12 },
  navItem: { alignItems: "center", gap: 5, minWidth: 52 },
  dot: { width: 5, height: 5, borderRadius: 5, backgroundColor: "#625968" },
  navText: { color: MUTED, fontSize: 9, fontWeight: "600" },
});
