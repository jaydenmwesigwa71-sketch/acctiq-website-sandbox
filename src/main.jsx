import React, { useMemo, useRef, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, AlertCircle, ArrowDown, ArrowUp, Banknote, Bell, BookOpen,
  Building2, Calculator, Camera, Check, CheckCheck, ChevronDown, ChevronRight,
  CircleHelp, CloudUpload, FileCheck, FileSearch, FileSpreadsheet, FileText,
  Folder, FolderOpen, Landmark, LayoutDashboard, LockKeyhole, Mail, Menu,
  MessageCircle, Mic, Paperclip, Plus, Receipt, Search, Send, Settings,
  ShieldCheck, Sparkles, TrendingUp, Upload, UserRound, Users, Wallet, X,
  ChartNoAxesCombined, Boxes, Smartphone, Eye, RefreshCw, ScanText, BriefcaseBusiness,
  Trash2, Download, ArrowUpRight, ArrowDownRight, CalendarDays
} from "lucide-react";
import "./style.css";

const nav = [
  { id: "Chat", icon: MessageCircle },
  { id: "Dashboard", icon: LayoutDashboard },
  { id: "Transactions", icon: ArrowDownUpIcon },
  { id: "Notifications", icon: Bell },
  { id: "Library", icon: Folder },
  { id: "Reports", icon: FileSpreadsheet },
  { id: "Account", icon: UserRound }
];
function ArrowDownUpIcon(props) { return <Activity {...props}/>; }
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
const money = n => new Intl.NumberFormat(undefined, {style:"currency",currency:"UGX",maximumFractionDigits:0}).format(Number(n)||0);
const readStore = (key, fallback) => { try { const v=localStorage.getItem("acctiq_"+key); return v?JSON.parse(v):fallback; } catch { return fallback; } };

function App() {
  const [tab, setTab] = useState("Dashboard");
  const [chat, setChat] = useState([]);
  const [draft, setDraft] = useState("");
  const [expanded, setExpanded] = useState(-1);
  const [completed, setCompleted] = useState(()=>readStore("completed",[]));
  const [period, setPeriod] = useState("Monthly");
  const [category, setCategory] = useState("All documents");
  const [files, setFiles] = useState(()=>readStore("files",[]));
  const [accountSection, setAccountSection] = useState("Profile");
  const [business, setBusiness] = useState(()=>readStore("business",{ name:"", tin:"", industry:"", vat:"Not specified", email:"", phone:"" }));
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [transactions,setTransactions] = useState(()=>readStore("transactions",[]));
  const [txSearch,setTxSearch] = useState("");
  const [txType,setTxType] = useState("All");
  const [showTxForm,setShowTxForm] = useState(false);
  const [txForm,setTxForm] = useState({type:"Income",description:"",category:"Sales",amount:"",date:new Date().toISOString().slice(0,10),reference:""});
  const [reportPeriod,setReportPeriod] = useState("All time");
  const fileRef = useRef(null);

  useEffect(()=>{localStorage.setItem("acctiq_completed",JSON.stringify(completed));},[completed]);
  useEffect(()=>{localStorage.setItem("acctiq_files",JSON.stringify(files));},[files]);
  useEffect(()=>{localStorage.setItem("acctiq_business",JSON.stringify(business));},[business]);
  useEffect(()=>{localStorage.setItem("acctiq_transactions",JSON.stringify(transactions));},[transactions]);

  const filteredFiles = useMemo(() => files.filter(f => category === "All documents" || f.category === category), [files, category]);
  const totals = useMemo(()=>transactions.reduce((a,t)=>{a[t.type==="Income"?"income":"expenses"]+=Number(t.amount)||0;return a;},{income:0,expenses:0}),[transactions]);
  const filteredTransactions = useMemo(()=>transactions.filter(t=>(txType==="All"||t.type===txType)&&`${t.description} ${t.category} ${t.reference}`.toLowerCase().includes(txSearch.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date)),[transactions,txType,txSearch]);
  const filteredForReport = useMemo(()=>transactions.filter(t=>reportPeriod==="All time" || (reportPeriod==="This year"?t.date.slice(0,4)===String(new Date().getFullYear()):t.date.slice(0,7)===new Date().toISOString().slice(0,7))),[transactions,reportPeriod]);
  const reportTotals = useMemo(()=>filteredForReport.reduce((a,t)=>{a[t.type==="Income"?"income":"expenses"]+=Number(t.amount)||0;return a;},{income:0,expenses:0}),[filteredForReport]);

  function sendMessage(value = draft) {
    const clean = value.trim(); if (!clean) return;
    let answer = "I can help organise your ACCTIQ workspace. Add transactions in Transactions to populate your financial dashboard and reports. This prototype does not connect to a live AI or accounting service.";
    if (/profit|income|revenue|sales|expense|cash flow/i.test(clean)) answer=`Based on the transactions saved in this browser, recorded income is ${money(totals.income)}, expenses are ${money(totals.expenses)}, and net cash movement is ${money(totals.income-totals.expenses)}. These figures are only as complete as the records you have entered.`;
    if (/tax|vat|pay(e|roll)/i.test(clean)) answer="Your tax and compliance reminders are available in Notifications. ACCTIQ does not yet calculate tax liabilities or connect to URA/EFRIS, so verify filing requirements with an authorised tax professional.";
    setChat(old => [...old, { role:"user",text:clean }, {role:"assistant",text:answer}]); setDraft("");
  }
  function addFiles(fileList) {
    const added=Array.from(fileList||[]).map(f=>({id:`${f.name}-${f.size}-${Date.now()}-${Math.random()}`,name:f.name,size:`${(f.size/1024).toFixed(0)} KB`,type:f.type||"File",category:inferCategory(f.name)}));
    setFiles(old=>[...added,...old]);
  }
  function inferCategory(name) {
    const n=name.toLowerCase();
    if(n.includes("bank"))return "Bank statements"; if(n.includes("payroll")||n.includes("salary"))return "Payroll records";
    if(n.includes("tax")||n.includes("ura"))return "Tax documents"; if(n.includes("purchase"))return "Purchase invoices";
    if(n.includes("sale")||n.includes("invoice"))return "Sales invoices"; if(n.includes("receipt"))return "Receipts"; return "Financial reports";
  }
  function saveTransaction(e) {
    e.preventDefault(); const amount=Number(txForm.amount);
    if(!txForm.description.trim()||!Number.isFinite(amount)||amount<=0)return;
    setTransactions(old=>[{...txForm,id:crypto.randomUUID?.()||String(Date.now()),amount},...old]);
    setTxForm({...txForm,description:"",amount:"",reference:""}); setShowTxForm(false);
  }
  function exportCSV(rows=transactions,filename="acctiq-transactions.csv") {
    const cols=["date","type","description","category","amount","reference"];
    const csv=[cols.join(","),...rows.map(r=>cols.map(k=>`"${String(r[k]??"").replaceAll('"','""')}"`).join(","))].join("\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})); const a=document.createElement("a");a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
  }
  const Icon=({C,size=19,...props})=><C size={size} strokeWidth={1.8} {...props}/>;
  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu?"show":""}`}>
      <div className="brand"><div className="brand-mark"><ChartNoAxesCombined size={23}/></div><div><strong>ACCTIQ</strong><small>Business finance workspace</small></div><button className="icon-btn mobile-close" onClick={()=>setMobileMenu(false)}><X/></button></div>
      <button className="new-chat" onClick={()=>{setTab("Chat");setChat([]);setMobileMenu(false)}}><Plus size={18}/> New conversation</button>
      <div className="nav-label">WORKSPACE</div>
      <nav className="main-nav">{nav.map(({id,icon:C})=><button key={id} className={`nav-item ${tab===id?"active":""}`} onClick={()=>{setTab(id);setMobileMenu(false)}}><Icon C={C}/><span>{id}</span>{id==="Notifications"&&<b className="nav-count">{obligations.length-completed.length}</b>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="workspace-card"><div className="mini-avatar">A</div><div><b>{business.name||"My business"}</b><small>Local workspace</small></div><ChevronDown size={16}/></div><div className="sidebar-foot"><ShieldCheck size={15}/> Private browser workspace</div></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="icon-btn mobile-menu" onClick={()=>setMobileMenu(true)}><Menu/></button><div className="top-title"><span className="top-kicker">ACCTIQ WORKSPACE</span><strong>{tab}</strong></div><div className="top-actions">
        {searchOpen&&<input className="top-search" autoFocus placeholder="Search transactions..." value={search} onChange={e=>{setSearch(e.target.value);setTab("Transactions");setTxSearch(e.target.value)}}/>}
        <button className="icon-btn" title="Search" onClick={()=>setSearchOpen(v=>!v)}><Search/></button><button className="icon-btn notification-btn" title="Notifications" onClick={()=>setTab("Notifications")}><Bell/><i/></button><div className="top-avatar">A</div>
      </div></header>
      <div className="content">
        {tab==="Chat"&&<section className="chat-page"><div className="welcome"><div className="welcome-icon"><Sparkles size={27}/></div><h1>How can I help?</h1><p>Your finances, records and taxes in one conversation.</p></div>
          <div className="quick-grid">{[["Record transaction",Receipt,"Add income or expenses",()=>{setTab("Transactions");setShowTxForm(true)}],["View cash position",Wallet,"See income and expenses",()=>setTab("Dashboard")],["Check my taxes",Calculator,"Review compliance reminders",()=>setTab("Notifications")],["Create a report",FileSpreadsheet,"Export your records",()=>setTab("Reports")]].map(([label,C,desc,action])=><button className="quick-card" key={label} onClick={action}><span className="quick-icon"><C size={21}/></span><b>{label}</b><small>{desc}</small><ChevronRight className="quick-arrow" size={17}/></button>)}</div>
          <div className="chat-stream">{chat.map((m,i)=><div key={i} className={`message ${m.role}`}>{m.role==="assistant"&&<div className="assistant-mark"><Sparkles size={16}/></div>}<div className="bubble"><small>{m.role==="assistant"?"ACCTIQ":"You"}</small><p>{m.text}</p></div></div>)}</div>
          <div className="composer-wrap"><div className="composer"><textarea value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage()}}} placeholder="Ask about your recorded finances..." rows={2}/><div className="composer-tools"><div className="tool-group"><button className="tool-btn" title="Add attachment" onClick={()=>fileRef.current?.click()}><Plus/></button><button className="tool-btn" title="Attach file" onClick={()=>fileRef.current?.click()}><Paperclip/></button></div><button className="send-btn" onClick={()=>sendMessage()} aria-label="Send message"><ArrowUp size={20}/></button></div></div><p className="disclaimer">Prototype assistant · Responses use locally recorded figures only.</p></div>
        </section>}
        {tab==="Dashboard"&&<section><div className="page-heading"><div><h1>Financial overview</h1><p>{business.name||"Your business"} · A live view of records entered in this workspace</p></div><div className="segmented"><button className={period==="Monthly"?"selected":""} onClick={()=>setPeriod("Monthly")}>Monthly</button><button className={period==="Yearly"?"selected":""} onClick={()=>setPeriod("Yearly")}>Yearly</button></div></div>
          <div className="metric-grid">{[["Income",totals.income,TrendingUp],["Expenses",totals.expenses,Wallet],["Net movement",totals.income-totals.expenses,ChartNoAxesCombined],["Transactions",transactions.length,Receipt]].map(([label,value,C])=><div className="metric-card" key={label}><div className="metric-top"><span>{label}</span><C size={20}/></div><strong>{label==="Transactions"?value:money(value)}</strong><small>Based on {transactions.length} saved records</small></div>)}</div>
          <div className="dashboard-grid"><div className="panel"><div className="panel-heading"><h2>Income & expenses</h2><span className="panel-icon"><Activity size={18}/></span></div><div className="data-row"><span><TrendingUp size={17}/>Total income</span><b className="positive">{money(totals.income)}</b></div><div className="data-row"><span><Wallet size={17}/>Total expenses</span><b>{money(totals.expenses)}</b></div><div className="data-row"><span><ChartNoAxesCombined size={17}/>Net movement</span><b className={totals.income-totals.expenses>=0?"positive":"negative"}>{money(totals.income-totals.expenses)}</b></div></div>
          <div className="panel"><div className="panel-heading"><h2>Compliance reminders</h2><Calculator size={18}/></div>{obligations.slice(0,4).map(([n,C],i)=><div className="data-row" key={n}><span><C size={17}/>{n}</span><small>{completed.includes(i)?"Completed":"Needs review"}</small></div>)}</div></div>
          <div className="panel activity-panel"><div className="panel-heading"><h2>Recent transactions</h2><button className="text-btn" onClick={()=>setTab("Transactions")}>View all</button></div>{transactions.length===0?<div className="empty-state"><Receipt size={30}/><b>No financial activity yet</b><p>Add your first transaction to populate this dashboard.</p><button className="primary-btn small" onClick={()=>{setTab("Transactions");setShowTxForm(true)}}><Plus size={15}/> Add transaction</button></div>:transactions.slice(0,5).map(t=><div className="activity-row" key={t.id}><span className="activity-icon">{t.type==="Income"?<ArrowDownRight size={18}/>:<ArrowUpRight size={18}/>}</span><b>{t.description}</b><span className={t.type==="Income"?"positive":"negative"}>{t.type==="Income"?"+":"−"}{money(t.amount)}</span><small className="muted">{t.date}</small></div>)}</div>
        </section>}
        {tab==="Transactions"&&<section><div className="page-heading"><div><h1>Transactions</h1><p>Record and manage business income and expenses</p></div><button className="primary-btn" onClick={()=>setShowTxForm(v=>!v)}><Plus size={17}/> Add transaction</button></div>
          <div className="metric-grid"><div className="metric-card"><div className="metric-top">Income</div><strong className="positive">{money(totals.income)}</strong><small>All recorded income</small></div><div className="metric-card"><div className="metric-top">Expenses</div><strong>{money(totals.expenses)}</strong><small>All recorded expenses</small></div><div className="metric-card"><div className="metric-top">Net movement</div><strong>{money(totals.income-totals.expenses)}</strong><small>Income less expenses</small></div><div className="metric-card"><div className="metric-top">Records</div><strong>{transactions.length}</strong><small>Saved transactions</small></div></div>
          {showTxForm&&<form className="panel form-panel transaction-form" onSubmit={saveTransaction}><div className="panel-heading"><h2>New transaction</h2><button type="button" className="icon-btn" onClick={()=>setShowTxForm(false)}><X/></button></div><div className="form-grid">
            <label>Type<select value={txForm.type} onChange={e=>setTxForm({...txForm,type:e.target.value})}><option>Income</option><option>Expense</option></select></label>
            <label>Amount (UGX)<input type="number" min="1" step="1" required value={txForm.amount} onChange={e=>setTxForm({...txForm,amount:e.target.value})} placeholder="e.g. 250000"/></label>
            <label>Description<input required value={txForm.description} onChange={e=>setTxForm({...txForm,description:e.target.value})} placeholder="What was this transaction for?"/></label>
            <label>Category<select value={txForm.category} onChange={e=>setTxForm({...txForm,category:e.target.value})}>{(txForm.type==="Income"?["Sales","Services","Interest","Other income"]:["Rent","Salaries","Supplies","Transport","Utilities","Tax","Other expense"]).map(c=><option key={c}>{c}</option>)}</select></label>
            <label>Date<input type="date" required value={txForm.date} onChange={e=>setTxForm({...txForm,date:e.target.value})}/></label>
            <label>Reference (optional)<input value={txForm.reference} onChange={e=>setTxForm({...txForm,reference:e.target.value})} placeholder="Invoice or receipt number"/></label>
          </div><button className="primary-btn" type="submit"><Check size={16}/> Save transaction</button></form>}
          <div className="panel"><div className="toolbar"><input className="top-search" placeholder="Search description, category, reference..." value={txSearch} onChange={e=>setTxSearch(e.target.value)}/><select value={txType} onChange={e=>setTxType(e.target.value)}><option>All</option><option>Income</option><option>Expense</option></select><button className="secondary-btn" onClick={()=>exportCSV(filteredTransactions)}><Download size={15}/> Export CSV</button></div>
            {filteredTransactions.length===0?<div className="empty-state"><Receipt size={32}/><b>No matching transactions</b><p>Record income or expenses to build your financial history.</p></div>:<div className="table-wrap"><table className="tx-table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Type</th><th>Amount</th><th></th></tr></thead><tbody>{filteredTransactions.map(t=><tr key={t.id}><td>{t.date}</td><td><b>{t.description}</b>{t.reference&&<small>{t.reference}</small>}</td><td>{t.category}</td><td><span className={`pill ${t.type==="Income"?"orange":"gray"}`}>{t.type}</span></td><td className={t.type==="Income"?"positive":"negative"}>{t.type==="Income"?"+":"−"}{money(t.amount)}</td><td><button className="icon-btn danger" title="Delete transaction" onClick={()=>setTransactions(old=>old.filter(x=>x.id!==t.id))}><Trash2 size={16}/></button></td></tr>)}</tbody></table></div>}
          </div>
        </section>}
        {tab==="Notifications"&&<section><div className="page-heading"><div><h1>Notifications</h1><p>Business obligations and reminders</p></div><span className="pill orange">{obligations.length-completed.length} pending</span></div><div className="notice-list">{obligations.map(([name,C,desc,time],i)=><article className={`notice-card ${expanded===i?"expanded":""}`} key={name}><button className="notice-main" onClick={()=>setExpanded(expanded===i?-1:i)}><span className="notice-icon"><C size={21}/></span><span className="notice-copy"><b>{name}</b><small>{completed.includes(i)?"Marked as completed":"You have a record to review."}</small></span><span className="notice-time">{time}</span><ChevronDown className="notice-chevron" size={18}/></button>{expanded===i&&<div className="notice-detail"><p>{desc}</p><div className="notice-meta"><MessageCircle size={15}/> ACCTIQ reminder</div><button className="primary-btn small" onClick={()=>setCompleted(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}>{completed.includes(i)?"Reopen obligation":"Mark as completed"}</button></div>}</article>)}</div></section>}
        {tab==="Library"&&<section><div className="page-heading"><div><h1>Library</h1><p>Keep your business documents in one place</p></div><button className="primary-btn" onClick={()=>fileRef.current?.click()}><Upload size={17}/> Add documents</button></div><button className="upload-banner" onClick={()=>fileRef.current?.click()}><span className="upload-symbol"><CloudUpload size={26}/></span><span><b>Upload business documents</b><small>Choose photos, scans, PDFs or spreadsheets from your device.</small></span><ChevronRight/></button><div className="section-heading"><h2>Document categories</h2><span className="muted">Choose a category to filter</span></div><div className="category-grid">{categories.map(([name,C])=><button key={name} onClick={()=>setCategory(name)} className={`category-card ${category===name?"chosen":""}`}><C size={21}/><span>{name}</span></button>)}</div><div className="section-heading documents-heading"><h2>Your documents</h2><button className="text-btn" onClick={()=>setCategory("All documents")}>Clear filter</button></div><div className="document-list">{filteredFiles.length===0?<div className="empty-state"><FolderOpen size={36}/><b>{category==="All documents"?"No documents yet":category}</b><p>Uploaded documents are listed in this browser only; file contents are not uploaded to a server.</p><button className="secondary-btn" onClick={()=>fileRef.current?.click()}><Plus size={16}/> Add a document</button></div>:filteredFiles.map(f=><div className="file-row" key={f.id}><span className="file-icon"><FileText size={20}/></span><span className="file-info"><b>{f.name}</b><small>{f.category} · {f.size}</small></span><span className="file-status">Local listing</span><button className="icon-btn danger" onClick={()=>setFiles(old=>old.filter(x=>x.id!==f.id))} title="Remove listing"><Trash2 size={15}/></button></div>)}</div><div className="panel processing-panel"><h2>Document processing</h2>{[["Document scanning",ScanText],["Data extraction",FileSearch],["Record updates",RefreshCw]].map(([n,C])=><div className="data-row" key={n}><span><C size={17}/>{n}</span><span className="pill gray">Backend not connected</span></div>)}</div></section>}
        {tab==="Reports"&&<section><div className="page-heading"><div><h1>Reports</h1><p>Summaries generated from your saved transaction records</p></div><button className="primary-btn" onClick={()=>exportCSV(filteredForReport,"acctiq-report-transactions.csv")}><Download size={16}/> Export report data</button></div><div className="panel report-filter"><label>Reporting period<select value={reportPeriod} onChange={e=>setReportPeriod(e.target.value)}><option>All time</option><option>This month</option><option>This year</option></select></label></div><div className="metric-grid"><div className="metric-card"><div className="metric-top">Total income</div><strong className="positive">{money(reportTotals.income)}</strong><small>{filteredForReport.length} included records</small></div><div className="metric-card"><div className="metric-top">Total expenses</div><strong>{money(reportTotals.expenses)}</strong><small>Recorded outflows</small></div><div className="metric-card"><div className="metric-top">Net movement</div><strong>{money(reportTotals.income-reportTotals.expenses)}</strong><small>Income minus expenses</small></div><div className="metric-card"><div className="metric-top">Transactions</div><strong>{filteredForReport.length}</strong><small>In selected period</small></div></div><div className="panel"><div className="panel-heading"><h2>Income and expense summary</h2><span className="muted">UGX</span></div><div className="report-bars"><div><span>Income</span><div className="bar-track"><i style={{width:`${reportTotals.income+reportTotals.expenses?reportTotals.income/(reportTotals.income+reportTotals.expenses)*100:0}%`}}/></div><b>{money(reportTotals.income)}</b></div><div><span>Expenses</span><div className="bar-track expense"><i style={{width:`${reportTotals.income+reportTotals.expenses?reportTotals.expenses/(reportTotals.income+reportTotals.expenses)*100:0}%`}}/></div><b>{money(reportTotals.expenses)}</b></div></div><p className="disclaimer report-note">This is a cash movement summary, not a statutory profit-and-loss statement or tax calculation. It excludes unentered transactions and opening balances.</p></div></section>}
        {tab==="Account"&&<section><div className="page-heading"><div><h1>Account</h1><p>Manage your business workspace</p></div></div><div className="profile-banner"><div className="profile-avatar">A</div><div><b>{business.name||"Your business account"}</b><small>{business.email||"Complete your account details"}</small></div></div><div className="account-tabs">{["Profile","Business","Connections","Security"].map(s=><button className={accountSection===s?"selected":""} onClick={()=>setAccountSection(s)} key={s}>{s}</button>)}</div>
          {accountSection==="Profile"&&<div className="panel form-panel"><h2><UserRound/> Personal profile</h2><label>Full name<input placeholder="Enter your name"/></label><label>Email address<input type="email" value={business.email} onChange={e=>setBusiness({...business,email:e.target.value})} placeholder="you@example.com"/></label><label>Phone number<input value={business.phone} onChange={e=>setBusiness({...business,phone:e.target.value})} placeholder="+256..."/></label><button className="primary-btn" onClick={()=>alert("Profile saved in this browser.")}>Save profile</button></div>}
          {accountSection==="Business"&&<div className="panel form-panel"><h2><Building2/> Business information</h2><label>Business name<input value={business.name} onChange={e=>setBusiness({...business,name:e.target.value})} placeholder="Business name"/></label><label>Tax identification number (TIN)<input value={business.tin} onChange={e=>setBusiness({...business,tin:e.target.value})} placeholder="Enter TIN"/></label><label>Business activity / industry<input value={business.industry} onChange={e=>setBusiness({...business,industry:e.target.value})} placeholder="e.g. Retail, services"/></label><label>VAT registration status<select value={business.vat} onChange={e=>setBusiness({...business,vat:e.target.value})}><option>Not specified</option><option>Registered</option><option>Not registered</option></select></label><button className="primary-btn" onClick={()=>alert("Business details saved in this browser.")}>Save business details</button></div>}
          {accountSection==="Connections"&&<div className="panel connection-panel"><h2><RefreshCw/> Connected services</h2>{[["URA / EFRIS",Landmark,"Tax and e-invoicing connection"],["Bank accounts",Building2,"Bank transaction records"],["Mobile money",Smartphone,"Mobile money records"]].map(([n,C,d])=><div className="connection-row" key={n}><span className="connection-icon"><C/></span><span><b>{n}</b><small>{d}</small></span><span className="pill gray">Not connected</span></div>)}</div>}
          {accountSection==="Security"&&<div className="panel connection-panel"><h2><ShieldCheck/> Security and privacy</h2>{[["Password and login",LockKeyhole],["Two-factor authentication",ShieldCheck],["Privacy settings",Eye],["Data protection",Settings],["Help and support",CircleHelp]].map(([n,C])=><div className="data-row" key={n}><span><C size={18}/>{n}</span><ChevronRight size={17}/></div>)}<p className="disclaimer">This prototype has no user authentication or server-side security controls. Do not store sensitive financial or personal data here.</p></div>}
        </section>}
      </div>
      <footer className="footer">ACCTIQ <span>·</span> Business finance workspace <span>·</span> Prototype 2.0 · Local browser storage</footer>
    </main>
    <input ref={fileRef} type="file" multiple accept="image/*,.pdf,.csv,.xlsx,.xls,.doc,.docx" hidden onChange={e=>{addFiles(e.target.files);e.target.value=""}}/>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
