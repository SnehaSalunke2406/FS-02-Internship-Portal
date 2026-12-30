import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UploadCloud, ArrowRight, CheckCircle2 } from 'lucide-react';
import api from '../api';

const initial = { fullName:'', email:'', phone:'', college:'', degree:'', branch:'', graduationYear:'', cgpa:'', domain:'' };
export default function Register() {
 const [form,setForm]=useState(initial), [resume,setResume]=useState(null), [busy,setBusy]=useState(false), [error,setError]=useState(''), [result,setResult]=useState('');
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();setError('');setBusy(true);try{const data=new FormData();Object.entries(form).forEach(([k,v])=>data.append(k,v));data.append('resume',resume);const r=await api.post('/applications',data);setResult(r.data.applicationId);window.scrollTo({top:0,behavior:'smooth'});}catch(err){setError(err.response?.data?.message||'Could not submit application. Please try again.');}finally{setBusy(false);}};
 if(result) return <main className="page wrap"><div className="success-panel"><div className="success-icon"><CheckCircle2 size={34}/></div><span className="eyebrow">APPLICATION SUBMITTED</span><h1>You’re one step closer.</h1><p>Your application has been received and its current status is Pending. Keep your application ID safe to track updates.</p><div className="application-id"><small>YOUR APPLICATION ID</small><strong>{result}</strong><button onClick={()=>navigator.clipboard?.writeText(result)}>Copy ID</button></div><div className="actions centered"><Link className="btn primary" to={`/track?id=${result}`}>Track application <ArrowRight size={17}/></Link><button className="btn secondary" onClick={()=>{setResult('');setForm(initial);setResume(null);}}>New application</button></div></div></main>;
 return <main className="page wrap"><div className="page-heading"><span className="eyebrow">START YOUR JOURNEY</span><h1>Internship registration</h1><p>Tell us a little about yourself. Fields marked * are required.</p></div><form className="form-card" onSubmit={submit}>
  <div className="form-section"><div className="form-section-title"><span>01</span><div><h2>Personal information</h2><p>How can we reach you?</p></div></div><div className="form-grid">
   <label>Full name *<input required name="fullName" value={form.fullName} onChange={change} placeholder="Your full name"/></label>
   <label>Email address *<input required type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com"/></label>
   <label>Phone number *<input required type="tel" pattern="[0-9+() -]{8,20}" name="phone" value={form.phone} onChange={change} placeholder="Mobile number"/></label>
   <label>College / University *<input required name="college" value={form.college} onChange={change} placeholder="College name"/></label>
  </div></div>
  <div className="form-section"><div className="form-section-title"><span>02</span><div><h2>Academic details</h2><p>Share your current academic background.</p></div></div><div className="form-grid">
   <label>Degree *<input required name="degree" value={form.degree} onChange={change} placeholder="e.g. B.E. Computer Engineering"/></label>
   <label>Branch / Specialization *<input required name="branch" value={form.branch} onChange={change} placeholder="e.g. Computer Engineering"/></label>
   <label>Graduation year *<input required type="number" min="2020" max="2040" name="graduationYear" value={form.graduationYear} onChange={change} placeholder="e.g. 2027"/></label>
   <label>CGPA (out of 10) *<input required type="number" min="0" max="10" step="0.01" name="cgpa" value={form.cgpa} onChange={change} placeholder="e.g. 8.50"/></label>
  </div></div>
  <div className="form-section"><div className="form-section-title"><span>03</span><div><h2>Internship preference</h2><p>Select the domain you want to explore.</p></div></div><div className="domain-options">{['Full Stack','Data Analytics','AI/ML'].map((d,i)=><label className={form.domain===d?'domain-option selected':'domain-option'} key={d}><input type="radio" name="domain" value={d} checked={form.domain===d} onChange={change} required/><span className="radio-dot"></span><span><b>{d}</b><small>{['Web development','Insights & reporting','Intelligent systems'][i]}</small></span></label>)}</div></div>
  <div className="form-section"><div className="form-section-title"><span>04</span><div><h2>Resume</h2><p>Upload your latest resume in PDF format.</p></div></div><label className="upload-box"><UploadCloud size={27}/><b>{resume?resume.name:'Choose your resume PDF'}</b><small>{resume?`${(resume.size/1024/1024).toFixed(2)} MB · Selected`:'PDF only · Maximum file size 5 MB'}</small><input type="file" accept="application/pdf,.pdf" required onChange={e=>setResume(e.target.files[0]||null)}/></label></div>
  {error&&<div className="alert error">{error}</div>}<div className="submit-row"><p>By submitting, you confirm the information is accurate.</p><button className="btn primary" disabled={busy||!resume}>{busy?'Submitting…':'Submit application'} <ArrowRight size={17}/></button></div>
 </form></main>;
}
