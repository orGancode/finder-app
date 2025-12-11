/**
 * 本地存储服务
 * 用于管理物品数据的增删改查
 */

import localforage from 'localforage'

const STORAGE_KEY = 'finder_items'

localforage.config({
  name: 'finder-app',
  storeName: 'items'
})

let cache = []

// 初始化 & 迁移 localStorage 数据到 IndexedDB
const readyPromise = (async () => {
  try {
    // 如果已有 IndexedDB 数据，直接使用
    const existing = await localforage.getItem(STORAGE_KEY)
    if (existing && Array.isArray(existing)) {
      cache = existing
      return
    }

    // 尝试从 localStorage 迁移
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

    // 如果都没有，就初始化为空
    const fresh = await localforage.getItem(STORAGE_KEY)
    cache = Array.isArray(fresh) ? fresh : []
  } catch (error) {
    console.error('初始化存储失败:', error)
    cache = []
  }
})()

export const ensureStorageReady = () => readyPromise

// 获取所有物品（从内存缓存）
export const getItems = () => cache

// 保存所有物品
export const saveItems = items => {
  cache = [...items]
  localforage.setItem(STORAGE_KEY, cache).catch(err => {
    console.error('保存数据失败:', err)
  })
  return true
}

// 添加物品
export const addItem = item => {
  const newItem = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...item
  }
  cache.push(newItem)
  saveItems(cache)
  return newItem
}

// 更新物品
export const updateItem = (id, updates) => {
  const index = cache.findIndex(item => item.id === id)
  if (index !== -1) {
    cache[index] = {
      ...cache[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    saveItems(cache)
    return cache[index]
  }
  return null
}

// 删除物品
export const deleteItem = id => {
  const filtered = cache.filter(item => item.id !== id)
  const deleted = filtered.length < cache.length
  if (deleted) {
    saveItems(filtered)
  }
  return deleted
}

// 根据ID获取物品
export const getItemById = id => cache.find(item => item.id === id)

// 搜索物品（支持模糊搜索和多关键词）
export const searchItems = keyword => {
  if (!keyword || !keyword.trim()) return cache

  // 支持多个关键词搜索（空格分隔）
  const keywords = keyword.toLowerCase().trim().split(/\s+/)

  return cache.filter(item => {
    const searchText = [item.name || '', item.location || '', item.note || '']
      .join(' ')
      .toLowerCase()

    // 所有关键词都要匹配（AND逻辑）
    return keywords.every(kw => searchText.includes(kw))
  })
}

// 导出数据
export const exportData = async () => {
  await ensureStorageReady()
  const items = getItems()
  const dataStr = JSON.stringify(items, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url

  // 生成文件名：位置备份-YYYYMMDD.json
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  link.download = `位置备份-${year}${month}${day}.json`

  link.click()
  URL.revokeObjectURL(url)
}

// 导入数据
export const importData = file => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = async e => {
      try {
        const data = JSON.parse(e.target.result)
        if (Array.isArray(data)) {
          saveItems(data)
          resolve(data)
        } else {
          reject(new Error('数据格式不正确'))
        }
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}
