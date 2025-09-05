import FileUpload from '../components/Documents/FileUpload'
import FileSearch from '../components/Documents/FileSearch'
import FileList from '../components/Documents/FileList'
import AdminUserForm from '../components/Auth/AdminUserForm'
import { useState } from 'react'

// Dashboard composes upload/search/results and the static admin form.
export default function Dashboard(){
  const [results, setResults] = useState(null)

  return (
    <div>
      <div className="container">
        <div className="card">
          <h2>Dashboard</h2>
          <p className="muted">Upload, tag, search, preview and download your documents.</p>
        </div>
        <FileUpload/>
        <FileSearch onResults={setResults}/>
        <FileList data={results}/>
        <AdminUserForm/>
      </div>
    </div>
  )
}
