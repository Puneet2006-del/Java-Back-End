import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, CircleAlert, Clock3, Plus, Search, X } from 'lucide-react'
import { listJobs, publishJob, searchJobs } from './api'
import './styles.css'

const initialForm = { profile: '', desc: '', exp: '', techs: '' }
const experience = years => years === 0 ? 'Entry level' : years + (years === 1 ? ' year experience' : ' years experience')

function Modal({ title, children, onClose, busy = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={event => {
      event.preventDefault()
      if (!busy) onClose()
    }}>
      <div className="dialog-head">
        <h2 id="dialog-title">{title}</h2>
        <button type="button" className="icon-button" aria-label="Close dialog" disabled={busy} onClick={onClose}><X size={22} /></button>
      </div>
      {children}
    </dialog>
  )
}

function PostForm({ onClose, onPublished }) {
  const [form, setForm] = useState(initialForm)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const techs = [...new Set(form.techs.split(',').map(tech => tech.trim()).filter(Boolean))]
    const exp = Number(form.exp)
    if (!form.profile.trim() || !form.desc.trim() || !techs.length || !form.exp || !Number.isInteger(exp) || exp < 0) {
      setError('Enter a job title, description, at least one skill, and a valid number of years.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const job = await publishJob({ profile: form.profile.trim(), desc: form.desc.trim(), exp, techs })
      onPublished(job)
    } catch {
      setError('The API did not confirm publication. Check the listings before retrying.')
      setBusy(false)
    }
  }

  function update(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
  }

  return (
    <Modal title="Post a job" onClose={onClose} busy={busy}>
      <form className="post-form" onSubmit={submit}>
        <fieldset disabled={busy}>
          <label>Job title<input autoFocus name="profile" required maxLength={120} placeholder="e.g. Java Backend Developer" value={form.profile} onChange={update} /></label>
          <label>Job description<textarea name="desc" required rows={5} maxLength={8000} placeholder="Describe the role and how to apply" value={form.desc} onChange={update} /></label>
          <label>Years of experience<input name="exp" type="number" required min="0" max="2147483647" step="1" placeholder="0 for entry level" value={form.exp} onChange={update} /></label>
          <label>Skills<input name="techs" required maxLength={600} placeholder="e.g. Java, Spring Boot, MySQL" value={form.techs} onChange={update} /><small>Separate skills with commas.</small></label>
        </fieldset>
        {error && <p className="error-text" role="alert">{error}</p>}
        <button className="primary" disabled={busy}>{busy ? 'Publishing…' : 'Publish listing'} <ArrowUpRight size={17} /></button>
      </form>
    </Modal>
  )
}

function App() {
  const [draft, setDraft] = useState('')
  const [query, setQuery] = useState('')
  const [jobs, setJobs] = useState([])
  const [status, setStatus] = useState('loading')
  const [refresh, setRefresh] = useState(0)
  const [selected, setSelected] = useState(null)
  const [posting, setPosting] = useState(false)
  const [notice, setNotice] = useState('')
  const results = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    const request = query ? searchJobs(query, controller.signal) : listJobs(controller.signal)
    request.then(data => {
      if (controller.signal.aborted) return
      if (!Array.isArray(data)) throw new Error('Expected a list of jobs')
      setJobs(data)
      setStatus('ready')
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error')
    })
    return () => controller.abort()
  }, [query, refresh])

  function runSearch(value) {
    setDraft(value)
    setQuery(value.trim())
    results.current.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }

  function onPublished(job) {
    setPosting(false)
    setNotice('Published “' + job.profile + '”.')
    runSearch('')
    setRefresh(value => value + 1)
  }

  return (
    <>
      <header><div className="shell nav">
        <a className="brand" href="#top" aria-label="Employment Hub home"><span><BriefcaseBusiness size={19} /></span>Employment<span className="brand-accent">Hub</span></a>
        <button className="primary" onClick={() => { setNotice(''); setPosting(true) }}><Plus size={18} /> Post a job</button>
      </div></header>
      <main id="top" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-body">
            <h1 id="hero-title">Find your next<br /><em>opportunity.</em></h1>
            <p>Explore open roles by job title, skill, or keyword.</p>
            <form className="search" role="search" onSubmit={event => { event.preventDefault(); runSearch(draft) }}>
              <Search size={21} aria-hidden="true" />
              <input aria-label="Search jobs by title, skill, or keyword" type="search" placeholder="Job title, skill, or keyword" value={draft} onChange={event => setDraft(event.target.value)} />
              <button className="primary">Search<span className="search-extra"> jobs</span></button>
            </form>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="orbit orbit-outer"></div><div className="orbit orbit-inner"></div><div className="orbit orbit-core"></div><div className="art-tile"><BriefcaseBusiness strokeWidth={1.3} /></div><div className="art-arrow"><ArrowUpRight /></div></div>
        </section>

        <section className="results" ref={results} aria-labelledby="results-title">
          <div className="results-head">
            <div><h2 id="results-title">{query ? 'Search results' : 'Explore jobs'}</h2>
              <p aria-live="polite">{status === 'ready' ? jobs.length + (jobs.length === 1 ? ' job' : ' jobs') + (query ? ' found for “' + query + '”' : ' available') : status === 'loading' ? 'Loading listings…' : 'Listings unavailable'}</p>
            </div>
            {query && <button className="secondary" onClick={() => runSearch('')}><X size={16} /> Clear search</button>}
            {!query && <div className="section-icon" aria-hidden="true"><ArrowDown size={20} /></div>}
          </div>
          {notice && <p className="notice" role="status">{notice}<button className="icon-button" aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={17} /></button></p>}
          {status === 'loading' && <div className="state"><span className="spinner" aria-hidden="true" />Getting jobs from the API</div>}
          {status === 'error' && <div className="state"><CircleAlert size={24} /><h3>Couldn’t load jobs</h3><p>Check that your Spring Boot server and database are running.</p><button className="secondary" onClick={() => setRefresh(value => value + 1)}>Try again</button></div>}
          {status === 'ready' && !jobs.length && <div className="state"><Search size={24} /><h3>{query ? 'No matching jobs' : 'No jobs posted yet'}</h3>{query && <button className="secondary" onClick={() => runSearch('')}>Browse all jobs</button>}</div>}
          {status === 'ready' && jobs.length > 0 && <div className="job-grid">
            {jobs.map((job, index) => <article className="job-card" key={job.id ?? index}>
              <div className="card-top"><span className="job-icon"><BriefcaseBusiness size={20} /></span><span className="experience"><Clock3 size={14} />{experience(job.exp)}</span></div>
              <h3>{job.profile}</h3>
              <p className="excerpt">{job.desc}</p>
              <div className="tags">{job.techs?.slice(0, 4).map((tech, i) => <span key={i}>{tech}</span>)}{job.techs?.length > 4 && <span>+{job.techs.length - 4}</span>}</div>
              <button className="details" onClick={() => setSelected(job)} aria-label={'View details for ' + job.profile}>View details <ArrowUpRight size={17} /></button>
            </article>)}
          </div>}
        </section>
      </main>
      {selected && <Modal title={selected.profile} onClose={() => setSelected(null)}>
        <span className="experience"><Clock3 size={15} />{experience(selected.exp)}</span>
        <p className="full-description">{selected.desc}</p>
        <div className="tags">{selected.techs?.map((tech, index) => <span key={index}>{tech}</span>)}</div>
      </Modal>}
      {posting && <PostForm onClose={() => setPosting(false)} onPublished={onPublished} />}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
