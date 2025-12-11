// 上传图片返回 URL，失败则抛错
export const uploadImage = async file => {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch('/api/upload', {
    method: 'POST',
    body: form
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || '上传失败')
  }
  const data = await res.json()
  // 若返回相对路径，拼上当前 origin，避免端口/域名不一致导致加载失败
  if (data.url && data.url.startsWith('/')) {
    return `${window.location.origin}${data.url}`
  }
  return data.url
}
/**
 * 本地存储服务
 * 用于管理物品数据的增删改查
 */

import localforage from 'localforage'

const STORAGE_KEY = 'finder_items'
const API_BASE = '/api'

localforage.config({
  name: 'finder-app',
  storeName: 'items'
})

let cache = []

// 初始化 & 迁移 localStorage 数据到 IndexedDB
const readyPromise = (async () => {
  try {
    const existing = await localforage.getItem(STORAGE_KEY)
    if (existing && Array.isArray(existing)) {
      cache = existing
      return
    }

    const localData = localStorage.getItem(STORAGE_KEY)
    if (localData) {
      try {
        const parsed = JSON.parse(localData)
        if (Array.isArray(parsed)) {
          cache = parsed
          await localforage.setItem(STORAGE_KEY, cache)
          localStorage.removeItem(STORAGE_KEY)
          return
        }
      } catch (err) {
        console.error('迁移 localStorage 数据失败:', err)
      }
    }

    const fresh = await localforage.getItem(STORAGE_KEY)
    cache = Array.isArray(fresh) ? fresh : []
  } catch (error) {
    console.error('初始化存储失败:', error)
    cache = []
  }
})()

export const ensureStorageReady = () => readyPromise

const sortItems = items =>
  [...items].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

// 统一请求封装，失败时抛错由上层兜底本地
const apiRequest = async (path, options = {}) => {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.json()
}

// 获取所有物品（优先远程，失败用本地）
export const getItems = () => cache

export const fetchItems = async () => {
  try {
    const data = await apiRequest('/items')
    cache = Array.isArray(data) ? sortItems(data) : []
    await localforage.setItem(STORAGE_KEY, cache)
    return cache
  } catch (err) {
    // fallback to local
    return cache
  }
}

// 保存到本地缓存 + IndexedDB
const persistLocal = items => {
  cache = sortItems(items)
  localforage.setItem(STORAGE_KEY, cache).catch(err => {
    console.error('保存本地失败:', err)
  })
  return cache
}

// 添加物品
export const addItem = async item => {
  try {
    const data = await apiRequest('/items', {
      method: 'POST',
      body: JSON.stringify(item)
    })
    return persistLocal([...cache, data]).find(i => i.id === data.id)
  } catch (err) {
    // fallback 本地
    const newItem = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...item
    }
    return persistLocal([...cache, newItem]).find(i => i.id === newItem.id)
  }
}

// 更新物品
export const updateItem = async (id, updates) => {
  try {
    const data = await apiRequest(`/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    })
    const updated = cache.map(i => (i.id === id ? data : i))
    persistLocal(updated)
    return data
  } catch (err) {
    const index = cache.findIndex(i => i.id === id)
    if (index === -1) return null
    const local = {
      ...cache[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    const updated = cache.map(i => (i.id === id ? local : i))
    persistLocal(updated)
    return local
  }
}

// 删除物品
export const deleteItem = async id => {
  try {
    await apiRequest(`/items/${id}`, { method: 'DELETE' })
    const filtered = cache.filter(i => i.id !== id)
    persistLocal(filtered)
    return true
  } catch (err) {
    const filtered = cache.filter(i => i.id !== id)
    const deleted = filtered.length < cache.length
    if (deleted) persistLocal(filtered)
    return deleted
  }
}

// 根据ID获取物品
export const getItemById = id => cache.find(item => item.id === id)

// 搜索物品（支持模糊搜索和多关键词）
export const searchItems = keyword => {
  if (!keyword || !keyword.trim()) return cache

  const keywords = keyword.toLowerCase().trim().split(/\s+/)

  return cache.filter(item => {
    const searchText = [item.name || '', item.location || '', item.note || '']
      .join(' ')
      .toLowerCase()
    return keywords.every(kw => searchText.includes(kw))
  })
}

// 导出数据（优先远程，失败本地）
export const exportData = async () => {
  await ensureStorageReady()
  let items = cache
  try {
    const data = await apiRequest('/export')
    if (Array.isArray(data.items)) {
      items = sortItems(data.items)
      persistLocal(items)
    }
  } catch (err) {
    // 用本地 cache
  }

  const dataStr = JSON.stringify(items, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url

  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  link.download = `位置备份-${year}${month}${day}.json`

  link.click()
  URL.revokeObjectURL(url)
}

// 导入数据（覆盖），优先远程
export const importData = file => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = async e => {
      try {
        const data = JSON.parse(e.target.result)
        if (!Array.isArray(data)) {
          reject(new Error('数据格式不正确'))
          return
        }
        try {
          await apiRequest('/import', {
            method: 'POST',
            body: JSON.stringify({ items: data })
          })
          persistLocal(data)
          resolve(data)
        } catch (err) {
          // fallback 本地
          persistLocal(data)
          resolve(data)
        }
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}
