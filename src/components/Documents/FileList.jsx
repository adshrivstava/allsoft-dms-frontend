import { useMemo, useState } from 'react'

// FileList shows results, allows preview or download (assuming the API provides URLs)
export default function FileList({ data }){
  const [previewItem, setPreviewItem] = useState(null)

  // Try to normalize possible response shapes
  const rows = useMemo(() => {
    if (!data) return []
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.rows)) return data.rows
    if (Array.isArray(data?.data)) return data.data
    return []
  }, [data])

  const getName = (r) => r.filename || r.name || r.title || 'Document'
  const getType = (r) => r.file_type || r.mimetype || r.type || ''
  const getUrl = (r) => r.file_url || r.url || r.link || ''

  const isImage = (t) => String(t).startsWith('image/')
  const isPdf = (t) => String(t) === 'application/pdf' || String(getUrl({file_type:t})).toLowerCase().endswith('.pdf')

  return (
    <div className="card" style={{marginTop:16}}>
      <h3>Results</h3>
      {rows.length === 0 && <p className="muted">No results yet.</p>}
      {rows.length > 0 && (
        <div style={{overflowX:'auto'}}>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{getName(r)}</td>
                  <td>{getType(r) || 'unknown'}</td>
                  <td>
                    { getUrl(r) ? <a className="btn" href={getUrl(r)} target="_blank" rel="noreferrer">Open</a> : null }
                    <button className="btn" onClick={()=>setPreviewItem(r)}>Preview</button>
                    { getUrl(r) ? <a className="btn" href={getUrl(r)} download>Download</a> : null }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {previewItem && (
        <div className="card" style={{marginTop:12}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <strong>Preview:</strong>
            <button className="btn" onClick={()=>setPreviewItem(null)}>Close</button>
          </div>
          <div className="preview" style={{marginTop:8}}>
            { isImage(previewItem.file_type) || String(getUrl(previewItem)).match(/\.(png|jpg|jpeg|gif)$/i) ? (
              <img src={getUrl(previewItem)} alt="preview" style={{maxWidth:'100%'}}/>
            ) : isPdf(previewItem.file_type) ? (
              <iframe src={getUrl(previewItem)} title="pdf" width="100%" height="320"></iframe>
            ) : (
              <p className="muted">Preview not supported for this file type.</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
