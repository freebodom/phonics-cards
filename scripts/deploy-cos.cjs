/**
 * Deploy the built dist/ directory to Tencent Cloud COS.
 *
 * Required environment variables:
 *   TENCENT_SECRET_ID  - Tencent Cloud SecretId
 *   TENCENT_SECRET_KEY - Tencent Cloud SecretKey
 *   COS_BUCKET         - COS bucket name (default: phonics-cards-assets)
 *   COS_REGION         - COS region (default: ap-shanghai)
 *
 * Usage:
 *   npm run build
 *   npm run deploy:cos
 */

const fs = require('fs')
const path = require('path')
const COS = require('cos-nodejs-sdk-v5')

// Configuration
const secretId = process.env.TENCENT_SECRET_ID
const secretKey = process.env.TENCENT_SECRET_KEY
const bucket = process.env.COS_BUCKET || 'phonics-cards-assets'
const region = process.env.COS_REGION || 'ap-shanghai'
const distDir = path.join(__dirname, '..', 'dist')

function getContentType(filename) {
  const ext = path.extname(filename).toLowerCase()
  const map = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.mjs': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.mp3': 'audio/mpeg',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.eot': 'application/vnd.ms-fontobject',
  }
  return map[ext] || 'application/octet-stream'
}

function listLocalFiles(dir, prefix = '') {
  const files = []
  const entries = fs.readdirSync(dir)
  for (const entry of entries) {
    const fullPath = path.join(dir, entry)
    const key = prefix ? `${prefix}/${entry}` : entry
    const stat = fs.statSync(fullPath)
    if (stat.isDirectory()) {
      files.push(...listLocalFiles(fullPath, key))
    } else {
      files.push({ localPath: fullPath, key, size: stat.size })
    }
  }
  return files
}

async function main() {
  // Validate credentials
  if (!secretId || !secretKey) {
    console.error('Error: TENCENT_SECRET_ID and TENCENT_SECRET_KEY are required.')
    process.exit(1)
  }

  // Check dist directory exists
  if (!fs.existsSync(distDir)) {
    console.error(`Error: dist directory not found at ${distDir}`)
    console.error('Please run "npm run build" first.')
    process.exit(1)
  }

  const cos = new COS({
    SecretId: secretId,
    SecretKey: secretKey,
  })

  const files = listLocalFiles(distDir)
  console.log(`Deploying ${files.length} files to cos://${bucket}/${region}`)

  // Optional: clean old files in the bucket root (uncomment if needed)
  // try {
  //   const list = await cos.getBucket({ Bucket: bucket, Region: region, Prefix: '' }).then(r => r.Contents || [])
  //   if (list.length > 0) {
  //     await cos.deleteMultipleObject({
  //       Bucket: bucket,
  //       Region: region,
  //       Objects: list.map(item => ({ Key: item.Key })),
  //     })
  //     console.log(`Cleaned ${list.length} old files`)
  //   }
  // } catch (err) {
  //   console.warn('Warning: failed to clean old files:', err.message)
  // }

  // Upload files
  let uploaded = 0
  let failed = 0

  for (const file of files) {
    try {
      await cos.putObjectPromise({
        Bucket: bucket,
        Region: region,
        Key: file.key,
        Body: fs.createReadStream(file.localPath),
        ContentType: getContentType(file.key),
        ContentLength: file.size,
      })
      uploaded += 1
      console.log(`[${uploaded}/${files.length}] ${file.key}`)
    } catch (err) {
      failed += 1
      console.error(`Failed to upload ${file.key}:`, err.message)
    }
  }

  console.log('\nDeployment complete.')
  console.log(`  Uploaded: ${uploaded}`)
  console.log(`  Failed:   ${failed}`)

  if (failed > 0) {
    process.exit(1)
  }
}

main().catch((err) => {
  console.error('Deployment failed:', err)
  process.exit(1)
})
