import { useState } from 'react'
import dayjs from 'dayjs'
import { searchDocuments } from '../../api/documentService'

// FileSearch builds the filter request per Postman schema
export default function FileSearch({ onResults }){
  const [major, setMajor] = useState('')
  const [minor, setMinor] = useState('')
  const [fromDate, setFrom] = useState('')
  const [toDate, setTo] = useState('')
  const [tags, setTags] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [page, setPage] = useState(0)
  const [length, setLength] = useState(10)
  const [uploadedBy, setUploadedBy] = useState('')

  const buildTags = () => {
    const cleaned = (tags||'').split(',').map(t=>t.trim()).filter(Boolean)
    return cleaned.map(t => ({ tag_name: t }))
  }

  const handleSearch = async () => {
    const body = {
      major_head: major,
      minor_head: minor,
      from_date: fromDate ? dayjs(fromDate).format('DD-MM-YYYY') : '',
      to_date: toDate ? dayjs(toDate).format('DD-MM-YYYY') : '',
      tags: buildTags(),
      uploaded_by: uploadedBy,
      start: page * length,
      length,
      filterId: '',
      search: { value: searchValue }
    }
    try {
      const { data } = await searchDocuments(body)
      onResults?.(data)
    } catch (e) {
      onResults?.({ error: true, message: 'Search failed. Check token.' })
    }
  }

  return (
    <div className="card" style={{marginTop:16}}>
      <h3>Search Documents</h3>
      <div className="row">
        <div className="col-4">
          <label>Major Head</label>
          <input className="input" value={major} onChange={e=>setMajor(e.target.value)} placeholder="Personal / Professional" />
        </div>
        <div className="col-4">
          <label>Minor Head</label>
          <input className="input" value={minor} onChange={e=>setMinor(e.target.value)} placeholder="Name / Department" />
        </div>
        <div className="col-4">
          <label>Uploaded By</label>
          <input className="input" value={uploadedBy} onChange={e=>setUploadedBy(e.target.value)} placeholder="username" />
        </div>
        <div className="col-4">
          <label>From Date</label>
          <input className="input" type="date" value={fromDate} onChange={e=>setFrom(e.target.value)} />
        </div>
        <div className="col-4">
          <label>To Date</label>
          <input className="input" type="date" value={toDate} onChange={e=>setTo(e.target.value)} />
        </div>
        <div className="col-4">
          <label>Tags (comma separated)</label>
          <input className="input" value={tags} onChange={e=>setTags(e.target.value)} placeholder="e.g. RMC, 2024, work_order" />
        </div>
        <div className="col-8">
          <label>Search</label>
          <input className="input" value={searchValue} onChange={e=>setSearchValue(e.target.value)} placeholder="Full text search value" />
        </div>
        <div className="col-2">
          <label>Page</label>
          <input className="input" type="number" min="0" value={page} onChange={e=>setPage(Number(e.target.value)||0)} />
        </div>
        <div className="col-2">
          <label>Rows</label>
          <input className="input" type="number" min="1" value={length} onChange={e=>setLength(Number(e.target.value)||10)} />
        </div>
        <div className="col-12" style={{marginTop:12}}>
          <button className="btn primary" onClick={handleSearch}>Search</button>
        </div>
      </div>
    </div>
  )
}
