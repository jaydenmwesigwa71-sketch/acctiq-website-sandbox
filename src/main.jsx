import React, { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, AlertCircle, ArrowDown, ArrowUp, Banknote, Bell, BookOpen,
  Building2, Calculator, Camera, Check, CheckCheck, ChevronDown, ChevronRight,
  CircleHelp, CloudUpload, FileCheck, FileSearch, FileSpreadsheet, FileText,
  Folder, FolderOpen, Landmark, LayoutDashboard, LockKeyhole, Mail, Menu,
  MessageCircle, Mic, Paperclip, Plus, Receipt, Search, Send, Settings,
  ShieldCheck, Sparkles, TrendingUp, Upload, UserRound, Users, Wallet, X,
  ChartNoAxesCombined, Boxes, Smartphone, Eye, RefreshCw, ScanText, BriefcaseBusiness
} from "lucide-react";
import "./style.css";

const nav = [
  { id: "Chat", icon: MessageCircle },
  { id: "Notifications", icon: Bell },
  { id: "Dashboard", icon: LayoutDashboard },
  { id: "Library", icon: Folder },
  { id: "Account", icon: UserRound }
];
const obligations = [
  ["Fixed Assets", Building2, "Review asset register and depreciation records.", "Today"],
  ["Cash Books", BookOpen, "Update cash receipts and payment records.", "Today"],
  ["Payroll", Users, "Review employee payments and PAYE/NSSF records.", "Today"],
  ["Bank Reconciliation", Landmark, "Match bank transactions against recorded entries.", "Yesterday"],
  ["Daily Uploads", CloudUpload, "Review newly uploaded business documents.", "Yesterday"],
  ["EFRIS Invoices", Receipt, "Check sales and purchase invoice records.", "Yesterday"],
  ["Tax & Returns", Calculator, "Review tax obligations and filing records.", "This week"]
];
const categories = [
  ["Sales invoices", FileText], ["Purchase invoices", Receipt], ["Receipts", Camera],
  ["Bank statements", Landmark], ["Tax documents", Calculator], ["Payroll records", Users],
  ["Assets and loans", Building2], ["Financial reports", ChartNoAxesCombined]
];

function App() {
  const [tab, setTab] = useState("Chat");
  const [chat, setChat] = useState([]);
  const [draft, setDraft] = useState("");
  const [expanded, setExpanded] = useState(-1);
  const [completed, setCompleted] = useState([]);
  const [period, setPeriod] = useState("Monthly");
  const [category, setCategory] = useState("All documents");
  const [files, setFiles] = useState([]);
  const [accountSection, setAccountSection] = useState("Profile");
  const [business, setBusiness] = useState({ name: "", tin: "", industry: "", vat: "Not specified", email: "", phone: "" });
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const fileRef = useRef(null);

  const filteredFiles = useMemo(() => files.filter(f => category === "All documents" || f.category === category), [files, category]);

  function sendMessage(value = draft) {
    const clean = value.trim();
    if (!clean) return;
    setChat(old => [...old, { role: "user", text: clean }, {
      role: "assistant",
      text: "Thanks. The ACCTIQ interface is running, but its AI and accounting backend are not connected yet. Your request has been kept in this browser session."
    }]);
    setDraft("");
  }
  function addFiles(fileList) {
    const added = Array.from(fileList || []).map(f => ({
      id: `${f.name}-${f.size}-${Date.now()}`,
      name: f.name,
      size: `${(f.size / 1024).toFixed(0)} KB`,
      type: f.type || "File",
      category: inferCategory(f.name)
    }));
    setFiles(old => [...added, ...old]);
  }
  function inferCategory(name) {
    const n = name.toLowerCase();
    if (n.includes("bank")) return "Bank statements";
    if (n.includes("payroll") || n.includes("salary")) return "Payroll records";
    if (n.includes("tax") || n.includes("ura")) return "Tax documents";
    if (n.includes("purchase")) return "Purchase invoices";
    if (n.includes("sale") || n.includes("invoice")) return "Sales invoices";
    if (n.includes("receipt")) return "Receipts";
    return "Financial reports";
  }

  const Icon = ({ C, size = 19, ...props }) => <C size={size} strokeWidth={1.8} {...props} />;

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? "show" : ""}`}>
      <div className="brand">
        <div className="brand-mark"><ChartNoAxesCombined size={23}/></div>
        <div><strong>ACCTIQ</strong><small>Business finance workspace</small></div>
        <button className="icon-btn mobile-close" onClick={() => setMobileMenu(false)}><X/></button>
      </div>
      <button className="new-chat" onClick={() => {setTab("Chat");setChat([]);setMobileMenu(false)}}><Plus size={18}/> New conversation</button>
      <div className="nav-label">WORKSPACE</div>
      <nav className="main-nav">
        {nav.map(({id, icon: C}) => <button key={id} className={`nav-item ${tab===id?"active":""}`} onClick={() => {setTab(id);setMobileMenu(false)}}>
          <Icon C={C}/><span>{id}</span>{id==="Notifications" && <b className="nav-count">{obligations.length-completed.length}</b>}
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="workspace-card"><div className="mini-avatar">A</div><div><b>My business</b><small>Workspace setup</small></div><ChevronDown size={16}/></div>
        <div className="sidebar-foot"><ShieldCheck size={15}/> Private workspace</div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={() => setMobileMenu(true)}><Menu/></button>
        <div className="top-title"><span className="top-kicker">ACCTIQ WORKSPACE</span><strong>{tab}</strong></div>
        <div className="top-actions">
          {searchOpen && <input className="top-search" autoFocus placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>}
          <button className="icon-btn" title="Search" onClick={() => setSearchOpen(v=>!v)}><Search/></button>
          <button className="icon-btn notification-btn" title="Notifications" onClick={() => setTab("Notifications")}><Bell/><i/></button>
          <div className="top-avatar">A</div>
        </div>
      </header>

      <div className="content">
        {tab==="Chat" && <section className="chat-page">
          <div className="welcome">
            <div className="welcome-icon"><Sparkles size={27}/></div>
            <h1>How can I help?</h1>
            <p>Your finances, records and taxes in one conversation.</p>
          </div>
          <div className="quick-grid">
            {[
              ["Upload documents",Camera,"Scan or attach records",()=>fileRef.current?.click()],
              ["Check my taxes",Calculator,"Review tax obligations",()=>sendMessage("Help me review my tax obligations.")],
              ["Record transaction",Receipt,"Add income or expenses",()=>setDraft("Record a transaction: ")],
              ["Create a report",FileSpreadsheet,"Generate financial reports",()=>sendMessage("I want to create a financial report.")]
            ].map(([label,C,desc,action])=><button className="quick-card" key={label} onClick={action}>
              <span className="quick-icon"><C size={21}/></span><b>{label}</b><small>{desc}</small><ChevronRight className="quick-arrow" size={17}/>
            </button>)}
          </div>
          <div className="chat-stream">
            {chat.map((m,i)=><div key={i} className={`message ${m.role}`}>
              {m.role==="assistant" && <div className="assistant-mark"><Sparkles size={16}/></div>}
              <div className="bubble"><small>{m.role==="assistant"?"ACCTIQ":"You"}</small><p>{m.text}</p></div>
            </div>)}
          </div>
          <div className="composer-wrap">
            <div className="composer">
              <textarea value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage()}}} placeholder="Message ACCTIQ..." rows={2}/>
              <div className="composer-tools">
                <div className="tool-group">
                  <button className="tool-btn" title="Add attachment" onClick={()=>fileRef.current?.click()}><Plus/></button>
                  <button className="tool-btn" title="Attach file" onClick={()=>fileRef.current?.click()}><Paperclip/></button>
                  <button className="tool-btn" title="Voice input" onClick={()=>setDraft(v=>v+"Voice message: ")}><Mic/></button>
                </div>
                <button className="send-btn" onClick={()=>sendMessage()} aria-label="Send message"><ArrowUp size={20}/></button>
              </div>
            </div>
            <p className="disclaimer">ACCTIQ is a prototype. Verify financial and tax information before relying on it.</p>
          </div>
        </section>}

        {tab==="Notifications" && <section>
          <div className="page-heading"><div><h1>Notifications</h1><p>Business obligations and reminders</p></div><span className="pill orange">{obligations.length-completed.length} pending</span></div>
          <div className="notice-list">
            {obligations.map(([name,C,desc,time],i)=><article className={`notice-card ${expanded===i?"expanded":""}`} key={name}>
              <button className="notice-main" onClick={()=>setExpanded(expanded===i?-1:i)}>
                <span className="notice-icon"><C size={21}/></span><span className="notice-copy"><b>{name}</b><small>{completed.includes(i)?"Marked as completed":"You have a record to review."}</small></span>
                <span className="notice-time">{time}</span><ChevronDown className="notice-chevron" size={18}/>
              </button>
              {expanded===i && <div className="notice-detail"><p>{desc}</p><div className="notice-meta"><MessageCircle size={15}/> ACCTIQ reminder</div>
                <button className="primary-btn small" onClick={()=>setCompleted(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}>{completed.includes(i)?"Reopen obligation":"Mark as completed"}</button>
              </div>}
            </article>)}
          </div>
        </section>}

        {tab==="Dashboard" && <section>
          <div className="page-heading"><div><h1>Dashboard</h1><p>Your business financial overview</p></div><div className="segmented"><button className={period==="Monthly"?"selected":""} onClick={()=>setPeriod("Monthly")}>Monthly</button><button className={period==="Yearly"?"selected":""} onClick={()=>setPeriod("Yearly")}>Yearly</button></div></div>
          <div className="metric-grid">
            {[[ "Sales",TrendingUp],["Expenses",Wallet],["Net profit",ChartNoAxesCombined],["Tax position",Calculator]].map(([label,C])=><div className="metric-card" key={label}><div className="metric-top"><span>{label}</span><C size={20}/></div><strong>—</strong><small>Awaiting records</small></div>)}
          </div>
          <div className="dashboard-grid">
            <div className="panel"><div className="panel-heading"><h2>Tax overview</h2><span className="panel-icon"><Calculator size={18}/></span></div>
              {[["VAT",Receipt],["PAYE",Users],["Income tax",Calculator]].map(([n,C])=><div className="data-row" key={n}><span><C size={17}/>{n}</span><small>Awaiting records</small></div>)}
            </div>
            <div className="panel"><div className="panel-heading"><h2>Records status</h2><span className="panel-icon"><FileCheck size={18}/></span></div>
              {[["Documents",FileText],["Reconciliations",Landmark],["Reports",FileSpreadsheet]].map(([n,C])=><div className="data-row" key={n}><span><C size={17}/>{n}</span><small>Not yet available</small></div>)}
            </div>
          </div>
          <div className="panel activity-panel"><div className="panel-heading"><h2>Financial activity</h2><span className="muted">{period} view</span></div>
            {[["Income vs expenditure",ChartNoAxesCombined],["Profit trends",TrendingUp],["Cash flow",Wallet],["Stock movement",Boxes]].map(([n,C])=><div className="activity-row" key={n}><span className="activity-icon"><C size={19}/></span><b>{n}</b><span className="muted">Awaiting records</span><ChevronRight size={17}/></div>)}
          </div>
        </section>}

        {tab==="Library" && <section>
          <div className="page-heading"><div><h1>Library</h1><p>Keep your business documents in one place</p></div><button className="primary-btn" onClick={()=>fileRef.current?.click()}><Upload size={17}/> Add documents</button></div>
          <button className="upload-banner" onClick={()=>fileRef.current?.click()}><span className="upload-symbol"><CloudUpload size={26}/></span><span><b>Upload business documents</b><small>Choose photos, scans, PDFs or spreadsheets from your device.</small></span><ChevronRight/></button>
          <div className="section-heading"><h2>Document categories</h2><span className="muted">Choose a category to filter</span></div>
          <div className="category-grid">{categories.map(([name,C])=><button key={name} onClick={()=>setCategory(name)} className={`category-card ${category===name?"chosen":""}`}><C size={21}/><span>{name}</span></button>)}</div>
          <div className="section-heading documents-heading"><h2>Your documents</h2><button className="text-btn" onClick={()=>setCategory("All documents")}>Clear filter</button></div>
          <div className="document-list">
            {filteredFiles.length===0?<div className="empty-state"><FolderOpen size={36}/><b>{category==="All documents"?"No documents yet":category}</b><p>Uploaded documents will appear here.</p><button className="secondary-btn" onClick={()=>fileRef.current?.click()}><Plus size={16}/> Add a document</button></div>:
              filteredFiles.map(f=><div className="file-row" key={f.id}><span className="file-icon"><FileText size={20}/></span><span className="file-info"><b>{f.name}</b><small>{f.category} · {f.size}</small></span><span className="file-status">Added locally</span></div>)}
          </div>
          <div className="panel processing-panel"><h2>Document processing</h2>{[["Document scanning",ScanText],["Data extraction",FileSearch],["Record updates",RefreshCw]].map(([n,C])=><div className="data-row" key={n}><span><C size={17}/>{n}</span><span className="pill gray">Backend not connected</span></div>)}</div>
        </section>}

        {tab==="Account" && <section>
          <div className="page-heading"><div><h1>Account</h1><p>Manage your business workspace</p></div></div>
          <div className="profile-banner"><div className="profile-avatar">A</div><div><b>{business.name || "Your business account"}</b><small>{business.email || "Complete your account details"}</small></div></div>
          <div className="account-tabs">{["Profile","Business","Connections","Security"].map(s=><button className={accountSection===s?"selected":""} onClick={()=>setAccountSection(s)} key={s}>{s}</button>)}</div>
          {accountSection==="Profile" && <div className="panel form-panel"><h2><UserRound/> Personal profile</h2>
            <label>Full name<input placeholder="Enter your name"/></label><label>Email address<input type="email" value={business.email} onChange={e=>setBusiness({...business,email:e.target.value})} placeholder="you@example.com"/></label><label>Phone number<input value={business.phone} onChange={e=>setBusiness({...business,phone:e.target.value})} placeholder="+256..."/></label>
            <button className="primary-btn" onClick={()=>alert("Profile details are stored only in this browser prototype.")}>Save profile</button>
          </div>}
          {accountSection==="Business" && <div className="panel form-panel"><h2><Building2/> Business information</h2>
            <label>Business name<input value={business.name} onChange={e=>setBusiness({...business,name:e.target.value})} placeholder="Business name"/></label><label>Tax identification number (TIN)<input value={business.tin} onChange={e=>setBusiness({...business,tin:e.target.value})} placeholder="Enter TIN"/></label><label>Business activity / industry<input value={business.industry} onChange={e=>setBusiness({...business,industry:e.target.value})} placeholder="e.g. Retail, services"/></label><label>VAT registration status<select value={business.vat} onChange={e=>setBusiness({...business,vat:e.target.value})}><option>Not specified</option><option>Registered</option><option>Not registered</option></select></label>
            <button className="primary-btn" onClick={()=>alert("Business details are stored only in this browser prototype.")}>Save business details</button>
          </div>}
          {accountSection==="Connections" && <div className="panel connection-panel"><h2><RefreshCw/> Connected services</h2>{[["URA / EFRIS",Landmark,"Tax and e-invoicing connection"],["Bank accounts",Building2,"Bank transaction records"],["Mobile money",Smartphone,"Mobile money records"]].map(([n,C,d])=><div className="connection-row" key={n}><span className="connection-icon"><C/></span><span><b>{n}</b><small>{d}</small></span><span className="pill gray">Not connected</span></div>)}</div>}
          {accountSection==="Security" && <div className="panel connection-panel"><h2><ShieldCheck/> Security and privacy</h2>{[["Password and login",LockKeyhole],["Two-factor authentication",ShieldCheck],["Privacy settings",Eye],["Data protection",Settings],["Help and support",CircleHelp]].map(([n,C])=><div className="data-row" key={n}><span><C size={18}/>{n}</span><ChevronRight size={17}/></div>)}</div>}
        </section>}
      </div>
      <footer className="footer">ACCTIQ <span>·</span> Business finance workspace <span>·</span> Prototype version</footer>
    </main>
    <input ref={fileRef} type="file" multiple accept="image/*,.pdf,.csv,.xlsx,.xls,.doc,.docx" hidden onChange={e=>{addFiles(e.target.files);e.target.value=""}}/>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
