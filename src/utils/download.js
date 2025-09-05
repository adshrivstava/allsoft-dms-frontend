import fileDownload from 'js-file-download'

// Generic helper to download a blob response as a file.
export function downloadBlob(response, filename='download.bin'){
  const blob = new Blob([response.data])
  fileDownload(blob, filename)
}
