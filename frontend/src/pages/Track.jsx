import React,{useState} from 'react';
import {useSearchParams,Link} from 'react-router-dom';
import {Search,Clock3,CheckCircle2,ArrowLeft} from 'lucide-react';
import api from '../api';
const statuses=['Pending','Shortlisted','Selected','Rejected'];
export default function Track(){
 const [params]=useSearchParams();const [id,setId]=useState(params.get('id')||'');const [data,setData]=useState(null);const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 const search=async e=>{e.preventDefault();setBusy(true);setError('');setData(null);try{const r=await api.get(`/applications/track/${encodeURIComponent(id)}`);setData(r.data);}catch(err){setError(err.response?.data?.message||'Unable to find application.');}finally{setBusy(false);}};
 return <main className="page wrap"><div className="page-heading"><span className="eyebrow">APPLICATION UPDATES</span><h1>Track your application</h1><p>Enter the unique application ID you received after registration.</p></div><div className="track-card"><form className="track-form" onSubmit={search}><label htmlFor="appId">Application ID</label><div className="track-input"><Search size={19}/><input id="appId" value={id} onChange={e=>setId(e.target.value)} placeholder="e.g. INT-2026-A1B2C3D4" required/><button className="btn primary" disabled={busy}>{busy?'Checking…':'Check status'}</button></div></form>
 {error&&<div className="alert error">{error}</div>}
 {data&&<div className="tracking-result"><div className="result-top"><div><small>APPLICATION ID</small><h2>{data.application_id}</h2></div><span className={`status-pill ${data.status.toLowerCase()}`}>{data.status}</span></div><div className="result-details"><div><small>APPLICANT</small><b>{data.full_name}</b></div><div><small>DOMAIN</small><b>{data.domain}</b></div><div><small>SUBMITTED</small><b>{new Date(data.created_at).toLocaleDateString()}</b></div></div><div className="status-note"><Clock3 size={18}/><span>{data.status==='Pending'?'Your application is under review. Please check again later.':data.status==='Shortlisted'?'Good news! Your application has been shortlisted.':data.status==='Selected'?'Congratulations! Your application has been selected.':'Thank you for applying. Unfortunately, your application was not selected.'}</span></div></div>}
 <div className="track-help"><p><b>Don't have an application ID?</b> Submit a registration first.</p><Link to="/register">Go to registration <ArrowLeft size={14}/></Link></div></div></main>;
}
