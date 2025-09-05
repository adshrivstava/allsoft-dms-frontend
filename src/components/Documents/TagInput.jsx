import { useEffect, useMemo, useState } from 'react'
import { fetchTags } from '../../api/documentService'

// Simple chips-style tag input with suggestions.
export default function TagInput({ value=[], onChange }){
  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    // Fetch suggestions as user types (debounced could be added)
    const t = setTimeout(async () => {
      try {
        const { data } = await fetchTags(input)
        // Expect data as [{tag_name: 'RMC'}...] – fall back safely
        const list = Array.isArray(data) ? data : (data?.data || [])
        setSuggestions(list)
      } catch (e) { /* ignore for assignment */ }
    }, 250)
    return () => clearTimeout(t)
  }, [input])

  const addTag = (tag) => {
    const clean = tag.trim()
    if (!clean) return
    const exists = value.some(v => v.tag_name?.toLowerCase() === clean.toLowerCase())
    if (!exists) onChange([...(value||[]), { tag_name: clean }])
    setInput('')
  }

  const removeTag = (idx) => {
    const next = [...value]
    next.splice(idx,1)
    onChange(next)
  }

  const suggestionItems = useMemo(() => (suggestions || []).slice(0, 6), [suggestions])

  return (
    <div>
      <div className="chips" style={{marginBottom:8}}>
        {(value||[]).map((t, idx) => (
          <span className="chip" key={idx}>
            {t.tag_name}
            <button type="button" onClick={() => removeTag(idx)}>×</button>
          </span>
        ))}
        <input
          className="input"
          style={{border:'none', flex:1, minWidth:160}}
          value={input}
          onChange={e=>setInput(e.target.value)}
          placeholder="Add tag and press Enter"
          onKeyDown={(e)=>{ if(e.key==='Enter'){ e.preventDefault(); addTag(input) } }}
        />
      </div>
      { suggestionItems.length > 0 && (
        <div className="card" style={{padding:8}}>
          <div className="muted" style={{marginBottom:6}}>Suggestions</div>
          <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
            {suggestionItems.map((s, i) => (
              <button type="button" className="btn" key={i} onClick={()=>addTag(s.tag_name || s)}>
                {s.tag_name || String(s)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
