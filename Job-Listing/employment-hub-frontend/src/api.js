async function request(path, options) {
  const response = await fetch('/api' + path, options)
  if (!response.ok) throw new Error('Job API returned ' + response.status)
  return response.json()
}

export function listJobs(signal) {
  return request('/posts', { signal })
}

export async function searchJobs(query, signal) {
  try {
    if (!query.includes('/')) {
      return await request('/posts/' + encodeURIComponent(query), { signal })
    }
  } catch (error) {
    if (signal.aborted) throw error
    // Atlas Search can be unavailable even when the listings endpoint works.
  }
  const jobs = await listJobs(signal)
  const terms = query.toLowerCase().split(/\s+/)
  return jobs.filter(job => {
    const searchable = [job.profile, job.desc, ...(job.techs ?? [])].join(' ').toLowerCase()
    return terms.every(term => searchable.includes(term))
  })
}

export function publishJob(job) {
  return request('/post', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(job),
  })
}
