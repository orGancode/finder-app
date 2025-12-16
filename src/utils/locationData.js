// 统一维护与“位置”相关的公共数据
// 后续所有房间 / 家具等选项尽量从这里引用

// 房间列表
export const ROOM_OPTIONS = [
  { value: '客厅', label: '客厅', key: 1 },
  { value: '主卧', label: '主卧', key: 2 },
  { value: '次卧', label: '次卧', key: 3 },
  { value: '书房', label: '书房', key: 4 },
  { value: '厨房', label: '厨房', key: 5 },
  { value: '卫生间', label: '卫生间', key: 6 },
  { value: '阳台', label: '阳台', key: 7 },
  { value: '储物间', label: '储物间', key: 8 }
]

// 家具 / 容器列表
export const FURNITURE_OPTIONS = [
  { value: '电视柜', label: '电视柜' },
  { value: '衣柜', label: '衣柜' },
  { value: '书柜', label: '书柜' },
  { value: '沙发', label: '沙发' },
  { value: '餐边柜', label: '餐边柜' },
  { value: '玄关柜', label: '玄关柜' },
  { value: '收纳箱', label: '收纳箱' },
  { value: '床头柜', label: '床头柜' },
  { value: '鞋柜', label: '鞋柜' },
  { value: '储物柜', label: '储物柜' }
]

// 物品分类列表
export const CATEGORY_OPTIONS = [
  { value: '电子产品', label: '电子产品', key: 1 },
  { value: '衣物鞋帽', label: '衣物鞋帽', key: 2 },
  { value: '书籍文具', label: '书籍文具', key: 3 },
  { value: '厨房用品', label: '厨房用品', key: 4 },
  { value: '日用百货', label: '日用百货', key: 5 },
  { value: '运动器材', label: '运动器材', key: 6 },
  { value: '工具五金', label: '工具五金', key: 7 },
  { value: '医药保健', label: '医药保健', key: 8 },
  { value: '玩具娱乐', label: '玩具娱乐', key: 9 },
  { value: '其他', label: '其他', key: 10 }
]

// 构造存储在 item.location 字段中的字符串
// 目前格式约定为：`房间 - 家具 - 详细描述`
export function buildLocation(room, furniture, detail = '') {
  const parts = []
  if (room) parts.push(room)
  if (furniture) parts.push(furniture)
  if (detail) parts.push(detail)
  return parts.join(' - ')
}

// 解析 item.location 字符串，返回 { room, furniture, detail }
export function parseLocation(locationStr = '') {
  if (!locationStr) return { room: '', furniture: '', detail: '' }
  const parts = locationStr.split(' - ').map(s => s.trim())
  return {
    room: parts[0] || '',
    furniture: parts[1] || '',
    detail: parts.slice(2).join(' - ') || ''
  }
}
