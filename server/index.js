import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs/promises'
import fsSync from 'fs'
import crypto from 'crypto'
import multer from 'multer'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DATA_DIR = path.join(__dirname, 'data')
const DATA_FILE = path.join(DATA_DIR, 'data.json')
const UPLOAD_DIR = path.join(__dirname, 'uploads')
const BACKUP_LIMIT = 5 // data.json + 4 备份
const PORT = process.env.PORT || 4173

const app = express()
app.use(cors())
app.use(express.json({ limit: '5mb' }))
app.use('/uploads', express.static(UPLOAD_DIR))

// 工具函数
const ensureDir = async dir => {
  await fs.mkdir(dir, { recursive: true })
}

const sortItems = items =>
  [...items].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

// 上传设置
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    try {
      fsSync.mkdirSync(UPLOAD_DIR, { recursive: true })
    } catch (e) {
      console.error('创建上传目录失败:', e)
    }
    cb(null, UPLOAD_DIR)
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase()
    const name = `${Date.now()}-${Math.round(Math.random() * 1e6)}${ext || '.bin'}`
    cb(null, name)
  }
})
const upload = multer({ storage })

const ensureDataFile = async () => {
  await ensureDir(DATA_DIR)
  await ensureDir(UPLOAD_DIR)
  try {
    await fs.access(DATA_FILE)
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ items: [] }, null, 2), 'utf-8')
  }
}

const loadData = async () => {
  await ensureDataFile()
  const raw = await fs.readFile(DATA_FILE, 'utf-8')
  const parsed = JSON.parse(raw || '{}')
  return Array.isArray(parsed.items) ? parsed.items : []
}

const saveDataWithBackup = async items => {
  await ensureDir(DATA_DIR)
  const sorted = sortItems(items)

  // 备份旧文件
  try {
    await fs.access(DATA_FILE)
    const backupName = `data_${Date.now()}.json`
    await fs.rename(DATA_FILE, path.join(DATA_DIR, backupName))
  } catch {
    // ignore
  }

  // 写新文件（先写临时文件再 rename 保证原子性）
  const tempFile = path.join(DATA_DIR, `data_tmp_${Date.now()}.json`)
  await fs.writeFile(tempFile, JSON.stringify({ items: sorted }, null, 2), 'utf-8')
  await fs.rename(tempFile, DATA_FILE)

  // 清理备份，保留最新的 BACKUP_LIMIT-1 份
  const files = await fs.readdir(DATA_DIR)
  const backups = files
    .filter(f => f.startsWith('data_') && f.endsWith('.json') && f !== 'data.json')
    .sort((a, b) => Number(b.split('_')[1]) - Number(a.split('_')[1]))

  if (backups.length >= BACKUP_LIMIT) {
    const toDelete = backups.slice(BACKUP_LIMIT - 1)
    await Promise.all(toDelete.map(f => fs.unlink(path.join(DATA_DIR, f)).catch(() => {})))
  }
}

// API
app.get('/api/items', async (req, res) => {
  try {
    const items = await loadData()
    res.json(sortItems(items))
  } catch (err) {
    res.status(500).json({ message: '读取失败', error: err.message })
  }
})

app.get('/api/items/:id', async (req, res) => {
  try {
    const items = await loadData()
    const item = items.find(i => i.id === req.params.id)
    if (!item) return res.status(404).json({ message: '未找到' })
    res.json(item)
  } catch (err) {
    res.status(500).json({ message: '读取失败', error: err.message })
  }
})

app.post('/api/items', async (req, res) => {
  try {
    const { name, location, note, image, imageUrl, thumb } = req.body || {}
    if (!name || !location) {
      return res.status(400).json({ message: '名称和位置必填' })
    }
    const items = await loadData()
    const newItem = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      name,
      location,
      note: note || '',
      image: image || '',
      imageUrl: imageUrl || '',
      thumb: thumb || '',
      createdAt: new Date().toISOString()
    }
    items.push(newItem)
    await saveDataWithBackup(items)
    res.json(newItem)
  } catch (err) {
    res.status(500).json({ message: '新增失败', error: err.message })
  }
})

app.put('/api/items/:id', async (req, res) => {
  try {
    const { name, location, note, image, imageUrl, thumb } = req.body || {}
    const items = await loadData()
    const index = items.findIndex(i => i.id === req.params.id)
    if (index === -1) return res.status(404).json({ message: '未找到' })
    const updated = {
      ...items[index],
      name: name ?? items[index].name,
      location: location ?? items[index].location,
      note: note ?? items[index].note,
      image: image ?? items[index].image,
      imageUrl: imageUrl ?? items[index].imageUrl,
      thumb: thumb ?? items[index].thumb,
      updatedAt: new Date().toISOString()
    }
    items[index] = updated
    await saveDataWithBackup(items)
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: '更新失败', error: err.message })
  }
})

app.delete('/api/items/:id', async (req, res) => {
  try {
    const items = await loadData()
    const target = items.find(i => i.id === req.params.id)
    const filtered = items.filter(i => i.id !== req.params.id)
    if (filtered.length === items.length) {
      return res.status(404).json({ message: '未找到' })
    }
    await saveDataWithBackup(filtered)
    // 尝试删除对应文件
    if (target?.imageUrl && target.imageUrl.startsWith('/uploads/')) {
      const filePath = path.join(__dirname, target.imageUrl.replace('/uploads/', 'uploads/'))
      fs.unlink(filePath).catch(() => {})
    }
    res.json({ ok: true })
  } catch (err) {
    res.status(500).json({ message: '删除失败', error: err.message })
  }
})

// 导入（覆盖式）
app.post('/api/import', async (req, res) => {
  try {
    const { items } = req.body || {}
    if (!Array.isArray(items)) {
      return res.status(400).json({ message: '数据格式不正确' })
    }
    await saveDataWithBackup(items)
    res.json({ ok: true, count: items.length })
  } catch (err) {
    res.status(500).json({ message: '导入失败', error: err.message })
  }
})

// 导出
app.get('/api/export', async (req, res) => {
  try {
    const items = await loadData()
    res.json({ items: sortItems(items) })
  } catch (err) {
    res.status(500).json({ message: '导出失败', error: err.message })
  }
})

// 上传图片，返回文件 URL
app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: '未收到文件' })
    }
    const url = `/uploads/${req.file.filename}`
    const absoluteUrl = `${req.protocol}://${req.get('host')}${url}`
    res.json({ url, absoluteUrl })
  } catch (err) {
    res.status(500).json({ message: '上传失败', error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`BFF server listening on http://localhost:${PORT}`)
})
