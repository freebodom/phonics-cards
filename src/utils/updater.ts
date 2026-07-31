import { Filesystem, Directory } from '@capacitor/filesystem'
import { registerPlugin } from '@capacitor/core'

// 原生 APK 安装插件接口
interface AppInstallerPlugin {
  installApk(options: { fileName: string }): Promise<void>
}

const AppInstaller = registerPlugin<AppInstallerPlugin>('AppInstaller')

// 当前应用版本（每次发版时更新）
export const APP_VERSION = '1.0.0'

// 线上版本文件地址
const VERSION_URL = 'https://phonics-cards-dpflx93n6vwb.zh-cn.edgeone.cool/version.json'

export interface UpdateInfo {
  version: string
  url: string
  notes: string
}

export type UpdateStatus = 'checking' | 'downloading' | 'installing' | 'idle'

/**
 * 检查是否有新版本
 */
export async function checkUpdate(): Promise<UpdateInfo | null> {
  try {
    const res = await fetch(VERSION_URL + '?t=' + Date.now())
    if (!res.ok) return null
    const info: UpdateInfo = await res.json()
    if (isNewerVersion(info.version, APP_VERSION)) {
      return info
    }
    return null
  } catch {
    return null
  }
}

/**
 * 下载 APK 并触发安装
 */
export async function downloadAndInstall(
  info: UpdateInfo,
  onProgress?: (percent: number) => void
): Promise<void> {
  const fileName = 'update.apk'

  // 下载 APK 为 base64
  const response = await fetch(info.url)
  if (!response.ok) throw new Error('下载失败')

  const contentLength = response.headers.get('content-length')
  const total = contentLength ? parseInt(contentLength) : 0
  const reader = response.body?.getReader()

  if (!reader) throw new Error('无法读取下载流')

  const chunks: Uint8Array[] = []
  let received = 0

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    received += value.length
    if (total > 0 && onProgress) {
      onProgress(Math.round((received / total) * 100))
    }
  }

  // 合并为完整数组并转 base64
  const allBytes = new Uint8Array(received)
  let offset = 0
  for (const chunk of chunks) {
    allBytes.set(chunk, offset)
    offset += chunk.length
  }
  const base64 = uint8ToBase64(allBytes)

  // 写入文件
  await Filesystem.writeFile({
    path: 'Download/' + fileName,
    data: base64,
    directory: Directory.ExternalStorage,
  })

  // 调用原生安装
  await AppInstaller.installApk({ fileName })
}

/**
 * 比较版本号 (semver)
 */
function isNewerVersion(remote: string, local: string): boolean {
  const r = remote.split('.').map(Number)
  const l = local.split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    if ((r[i] || 0) > (l[i] || 0)) return true
    if ((r[i] || 0) < (l[i] || 0)) return false
  }
  return false
}

/**
 * Uint8Array 转 base64（分块处理避免栈溢出）
 */
function uint8ToBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunkSize = 8192
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize)
    binary += String.fromCharCode(...slice)
  }
  return btoa(binary)
}
