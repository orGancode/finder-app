/**
 * 日期时间格式化工具
 */

/**
 * 格式化日期时间为 'x年x月x日 x时'
 * @param {string|Date} date - 日期
 * @returns {string} - 格式化后的字符串
 */
export const formatDateTime = (date) => {
  if (!date) return '-'
  
  const d = new Date(date)
  
  // 检查是否是有效日期
  if (isNaN(d.getTime())) return '-'
  
  const year = d.getFullYear()
  const month = d.getMonth() + 1
  const day = d.getDate()
  const hour = d.getHours()
  
  return `${year}年${month}月${day}日 ${hour}时`
}

/**
 * 格式化为相对时间（多久之前）
 * @param {string|Date} date - 日期
 * @returns {string} - 相对时间描述
 */
export const formatRelativeTime = (date) => {
  if (!date) return '-'
  
  const d = new Date(date)
  if (isNaN(d.getTime())) return '-'
  
  const now = new Date()
  const diff = now - d
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)
  
  if (seconds < 60) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 30) return `${days}天前`
  if (months < 12) return `${months}个月前`
  return `${years}年前`
}

/**
 * 格式化为完整日期时间
 * @param {string|Date} date - 日期
 * @returns {string} - 格式化后的字符串 (YYYY-MM-DD HH:mm:ss)
 */
export const formatFullDateTime = (date) => {
  if (!date) return '-'
  
  const d = new Date(date)
  if (isNaN(d.getTime())) return '-'
  
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hour = String(d.getHours()).padStart(2, '0')
  const minute = String(d.getMinutes()).padStart(2, '0')
  const second = String(d.getSeconds()).padStart(2, '0')
  
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`
}

