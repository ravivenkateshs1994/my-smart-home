import { useState } from "react";
import {
  Activity, AirVent, ArrowUpRight, Bot, Check, ChevronRight,
  CircleHelp, Clock3, Home, Lightbulb, LockKeyhole, Menu,
  Mic2, Monitor, Moon, MoreHorizontal, Power, Settings2,
  ShieldCheck, Signal, Speaker, Sun, Wifi, X,
} from "lucide-react";

type Device = {
  id: string;
  name: string;
  room: string;
  kind: "tv" | "vacuum" | "speaker";
  online: boolean;
  detail: string;
};

const initialDevices: Device[] = [
  { id: "tv", name: "Mi TV 4A Pro", room: "Living room", kind: "tv", online: true, detail: "Standby · Android TV" },
  { id: "vacuum", name: "Robo Vac Voice Nuo", room: "Living room", kind: "vacuum", online: false, detail: "Not connected yet" },
  { id: "speaker", name: "Xiaomi Smart Speaker", room: "Kitchen", kind: "speaker", online: true, detail: "Ready · Google Assistant" },
];

const deviceIcon = {
  tv: Monitor,
  vacuum: Bot,
  speaker: Speaker,
};

function App() {
  const [devices, setDevices] = useState(initialDevices);
  const [activeNav, setActiveNav] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("Demo mode · Device controls are not connected yet");

  const onlineCount = devices.filter((device) => device.online).length;
  const toggleDemo = (id: string) => {
    setDevices((current) => current.map((device) =>
      device.id === id ? { ...device, online: !device.online, detail: device.online ? "Offline · Demo state" : "Online · Demo state" } : device
    ));
    setNotice("Demo state updated. This does not send a command to your device.");
  };

  const navItems = [
    { label: "Overview", icon: Home },
    { label: "Devices", icon: Monitor },
    { label: "Scenes", icon: Sun },
    { label: "Settings", icon: Settings2 },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Home size={19} /></div><span>home<span className="brand-light">base</span></span></div>
        <div className="home-switch"><div className="home-avatar">H</div><div><strong>My Home</strong><small>Personal space</small></div><ChevronRight size={16} /></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={activeNav === label ? "nav-item active" : "nav-item"} onClick={() => { setActiveNav(label); setMenuOpen(false); }}>
              <Icon size={18} /><span>{label}</span>{label === "Devices" && <span className="nav-count">{devices.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-card"><div className="secure-icon"><ShieldCheck size={18} /></div><strong>Your home, at a glance</strong><p>One place for your connected devices.</p></div>
          <button className="profile-row"><div className="profile-avatar">R</div><div><strong>Home owner</strong><small>Personal dashboard</small></div><MoreHorizontal size={18} /></button>
        </div>
      </aside>

      {menuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={20} /></button>
          <div className="breadcrumb">My Home <ChevronRight size={14} /> <span>{activeNav}</span></div>
          <div className="top-actions"><span className="connection-pill"><span className="pulse-dot" /> Demo environment</span><button className="icon-button" aria-label="Help"><CircleHelp size={19} /></button></div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div><p className="eyebrow">MONDAY, YOUR HOME AT A GLANCE</p><h1>Good to see you <span>☀️</span></h1><p className="subheading">Here's what's happening around your home.</p></div>
            <button className="outline-button" onClick={() => setNotice("Home Assistant integration will be configured in a later step.")}><Wifi size={16} /> Connect Home Assistant</button>
          </section>

          <section className="overview-grid">
            <div className="metric-card primary-metric"><div className="metric-top"><span>Devices online</span><div className="metric-icon"><Activity size={18} /></div></div><div className="metric-value">{onlineCount}<span> / {devices.length}</span></div><div className="metric-foot"><span className="status-dot" /> Live device connectivity is not configured</div></div>
            <div className="metric-card"><div className="metric-top"><span>Home status</span><div className="metric-icon soft-green"><ShieldCheck size={18} /></div></div><div className="metric-value text-value">Looking good</div><div className="metric-foot">Your dashboard is ready to configure</div></div>
            <div className="metric-card"><div className="metric-top"><span>Quick environment</span><div className="metric-icon soft-amber"><Sun size={18} /></div></div><div className="metric-value text-value">Welcome home</div><div className="metric-foot">Connect devices to see live updates</div></div>
          </section>

          <section className="section-heading"><div><p className="eyebrow">YOUR SPACE</p><h2>Devices</h2></div><button className="text-button" onClick={() => setActiveNav("Devices")}>View all <ArrowUpRight size={16} /></button></section>
          <section className="device-grid">
            {devices.map((device) => {
              const Icon = deviceIcon[device.kind];
              return <article className="device-card" key={device.id}>
                <div className="device-card-top"><div className={`device-icon ${device.kind}`}><Icon size={23} /></div><span className={device.online ? "status-chip online" : "status-chip offline"}><span />{device.online ? "Online (demo)" : "Offline"}</span></div>
                <div className="device-info"><h3>{device.name}</h3><p>{device.room}</p></div>
                <div className="device-detail">{device.detail}</div>
                <div className="device-actions"><button className="device-control" onClick={() => toggleDemo(device.id)}><Power size={15} /> Toggle demo state</button><button className="round-arrow" aria-label={`Open ${device.name}`} onClick={() => setNotice(`${device.name}: live controls will be added after Home Assistant setup.`)}><ArrowUpRight size={17} /></button></div>
              </article>;
            })}
          </section>

          <section className="bottom-grid">
            <div className="panel"><div className="panel-heading"><div><p className="eyebrow">AUTOMATION</p><h2>Scenes</h2></div><span className="coming-soon">Coming next</span></div><div className="scene-row"><div className="scene-icon"><Moon size={18} /></div><div><strong>Good night</strong><p>Prepare your home for bedtime</p></div><LockKeyhole size={16} className="muted-icon" /></div><div className="scene-row"><div className="scene-icon warm"><Sun size={18} /></div><div><strong>Good morning</strong><p>Start your day with a routine</p></div><LockKeyhole size={16} className="muted-icon" /></div></div>
            <div className="panel activity-panel"><div className="panel-heading"><div><p className="eyebrow">RECENT UPDATES</p><h2>Activity</h2></div><Clock3 size={18} className="muted-icon" /></div><div className="activity-row"><div className="activity-icon"><Check size={16} /></div><div><strong>Dashboard initialized</strong><p>Your smart home workspace is ready.</p><small>Just now</small></div></div><div className="activity-row"><div className="activity-icon"><Wifi size={16} /></div><div><strong>Integrations pending</strong><p>Connect Home Assistant to enable live status.</p><small>Next step</small></div></div></div>
          </section>

          <div className="notice-bar"><div><Signal size={16} /><span>{notice}</span></div><button onClick={() => setNotice("Demo mode · Device controls are not connected yet")} aria-label="Dismiss notice"><X size={16} /></button></div>
          <footer>Made for your home <span>·</span> Smart home dashboard <span>·</span> <span className="footer-muted">Integrations are not active yet</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;