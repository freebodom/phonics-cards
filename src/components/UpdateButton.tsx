import { useState } from 'react'
import { checkUpdate, downloadAndInstall, APP_VERSION } from '../utils/updater'
import type { UpdateInfo, UpdateStatus } from '../utils/updater'

export default function UpdateButton() {
  const [status, setStatus] = useState<UpdateStatus>('idle')
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('')

  const handleUpdate = async () => {
    setStatus('checking')
    setMessage('')

    let info: UpdateInfo | null = null
    try {
      info = await checkUpdate()
    } catch {
      setStatus('idle')
      setMessage('网络错误')
      return
    }

    if (!info) {
      setStatus('idle')
      setMessage('已是最新版')
      setTimeout(() => setMessage(''), 2000)
      return
    }

    // 有新版本，开始下载
    setStatus('downloading')
    setProgress(0)

    try {
      await downloadAndInstall(info, (p) => setProgress(p))
      setStatus('installing')
      setMessage('正在安装...')
    } catch (e) {
      setStatus('idle')
      setMessage('更新失败，请重试')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const label = () => {
    switch (status) {
      case 'checking': return '检查中...'
      case 'downloading': return `下载 ${progress}%`
      case 'installing': return '安装中...'
      default: return '检查更新'
    }
  }

  return (
    <div className="update-area">
      <button
        className="update-btn"
        onClick={handleUpdate}
        disabled={status !== 'idle'}
      >
        {label()}
      </button>
      {message && <span className="update-msg">{message}</span>}
      <span className="update-ver">v{APP_VERSION}</span>
    </div>
  )
}
