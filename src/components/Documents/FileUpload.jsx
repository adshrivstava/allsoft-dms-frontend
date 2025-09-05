import { useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { uploadDocument } from '../../api/documentService'
import TagInput from './TagInput'

// FileUpload implements: date picker, major_head, minor_head, tags, remarks, file (PDF/Image only)
export default function FileUpload(){
  const [date, setDate] = useState(() => dayjs().format('YYYY-MM-DD'))
  const [majorHead, setMajorHead] = useState('Personal') // Personal | Professional
  const [minorHead, setMinorHead] = useState('') // name or department based on majorHead
  const [tags, setTags] = useState([]) // [{tag_name:'RMC'}]
  const [remarks, setRemarks] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  // Dynamic options for minor head based on selection
  const minorOptions = useMemo(() => {
    return majorHead === 'Personal'
      ? ['John','Tom','Emily','Ava','Noah']
      : ['Accounts','HR','IT','Finance','Operations']
  }, [majorHead])

  useEffect(() => { setMinorHead('') }, [majorHead])

  const onFileChange = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const allowed = ['application/pdf','image/png','image/jpeg','image/jpg']
    if (!allowed.includes(f.type)) {
      alert('Only PDF and Image (PNG/JPG) files are allowed')
      e.target.value = ''
      return
    }
    setFile(f)
  }

  const handleUpload = async () => {
    if (!file) return alert('Please select a file first.')
    if (!minorHead) return alert('Please select a Name/Department for Minor Head.')

    const payload = {
      major_head: majorHead,
      minor_head: minorHead,
      document_date: dayjs(date).format('DD-MM-YYYY'), // API expects dd-mm-yyyy per example
      document_remarks: remarks,
      tags: tags, // array of { tag_name }
      user_id: 'omkumar' // example identifier; adjust if needed
    }

    try {
      setLoading(true)
      const { data } = await uploadDocument(file, payload)
      alert('Upload successful.')
      // Reset minimal fields
      setRemarks(''); setTags([]); setFile(null)
    } catch (err) {
      alert('Upload failed. Please recheck token and inputs.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card" style={{marginTop:16}}>
      <h3>Upload Document</h3>
      <div className="row">
        <div className="col-4">
          <label>Document Date</label>
          <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
        </div>
        <div className="col-4">
          <label>Category (Major Head)</label>
          <select className="input" value={majorHead} onChange={e=>setMajorHead(e.target.value)}>
            <option>Personal</option>
            <option>Professional</option>
          </select>
        </div>
        <div className="col-4">
          <label>{majorHead === 'Personal' ? 'Name (Minor Head)' : 'Department (Minor Head)'}</label>
          <select className="input" value={minorHead} onChange={e=>setMinorHead(e.target.value)}>
            <option value="">-- Select --</option>
            {minorOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>

        <div className="col-12">
          <label>Tags</label>
          <TagInput value={tags} onChange={setTags} />
        </div>

        <div className="col-12">
          <label>Remarks</label>
          <textarea className="input" rows="3" value={remarks} onChange={e=>setRemarks(e.target.value)} placeholder="Add any remarks" />
        </div>

        <div className="col-12">
          <label>File (PDF/JPG/PNG only)</label>
          <input className="input" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={onFileChange} />
        </div>

        <div className="col-12" style={{marginTop:12}}>
          <button className="btn primary" disabled={loading} onClick={handleUpload}>
            {loading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </div>
    </div>
  )
}
