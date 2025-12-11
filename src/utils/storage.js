/**
 * 本地存储服务
 * 用于管理物品数据的增删改查
 */

const STORAGE_KEY = 'finder_items'

// 获取所有物品
export const getItems = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('读取数据失败:', error)
    return []
  }
}

// 保存所有物品
export const saveItems = items => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    return true
  } catch (error) {
    console.error('保存数据失败:', error)
    return false
  }
}

// 添加物品
export const addItem = item => {
  const items = getItems()
  const newItem = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...item
  }
  items.push(newItem)
  saveItems(items)
  return newItem
}

// 更新物品
export const updateItem = (id, updates) => {
  const items = getItems()
  const index = items.findIndex(item => item.id === id)
  if (index !== -1) {
    items[index] = {
      ...items[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    saveItems(items)
    return items[index]
  }
  return null
}

// 删除物品
export const deleteItem = id => {
  const items = getItems()
  const filtered = items.filter(item => item.id !== id)
  saveItems(filtered)
  return filtered.length < items.length
}

// 根据ID获取物品
export const getItemById = id => {
  const items = getItems()
  return items.find(item => item.id === id)
}

// 搜索物品（支持模糊搜索和多关键词）
export const searchItems = keyword => {
  const items = getItems()
  if (!keyword || !keyword.trim()) return items

  // 支持多个关键词搜索（空格分隔）
  const keywords = keyword.toLowerCase().trim().split(/\s+/)

  return items.filter(item => {
    const searchText = [item.name || '', item.location || '', item.note || '']
      .join(' ')
      .toLowerCase()

    // 所有关键词都要匹配（AND逻辑）
    return keywords.every(kw => searchText.includes(kw))
  })
}

// 导出数据
export const exportData = () => {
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
    reader.onload = e => {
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
