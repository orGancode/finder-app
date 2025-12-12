/**
 * 设备信息识别工具
 */

/**
 * 从 User Agent 解析设备信息
 * @returns {Object} { platform: 'iOS' | 'Android' | 'Unknown', device: '设备型号' }
 */
export const getDeviceInfo = () => {
  const ua = navigator.userAgent
  let platform = 'Unknown'
  let device = '未知设备'

  // 检测 iOS
  if (/iPhone/.test(ua)) {
    platform = 'iOS'
    device = 'iPhone'

    // 尝试识别型号（基于屏幕尺寸等特征，不够精确）
    const match = ua.match(/iPhone OS ([\d_]+)/)
    if (match) {
      const version = match[1].replace(/_/g, '.')
      device = `iPhone (iOS ${version})`
    }
  } else if (/iPad/.test(ua)) {
    platform = 'iOS'
    device = 'iPad'

    const match = ua.match(/OS ([\d_]+)/)
    if (match) {
      const version = match[1].replace(/_/g, '.')
      device = `iPad (iOS ${version})`
    }
  }
  // 检测 Android
  else if (/Android/.test(ua)) {
    platform = 'Android'

    // 提取 Android 版本
    const versionMatch = ua.match(/Android ([\d.]+)/)
    const version = versionMatch ? versionMatch[1] : ''

    // 尝试识别品牌和型号
    const brandPatterns = [
      { pattern: /Xiaomi|MI\s+|Redmi/i, brand: 'Xiaomi' },
      { pattern: /HUAWEI|Honor/i, brand: 'Huawei' },
      { pattern: /OPPO/i, brand: 'OPPO' },
      { pattern: /vivo/i, brand: 'vivo' },
      { pattern: /OnePlus/i, brand: 'OnePlus' },
      { pattern: /Samsung|SM-/i, brand: 'Samsung' },
      { pattern: /Pixel/i, brand: 'Google' },
      { pattern: /Meizu/i, brand: 'Meizu' },
      { pattern: /Realme/i, brand: 'Realme' },
      { pattern: /Lenovo/i, brand: 'Lenovo' }
    ]

    let brand = 'Android'
    let model = ''

    // 查找品牌
    for (const { pattern, brand: brandName } of brandPatterns) {
      if (pattern.test(ua)) {
        brand = brandName
        break
      }
    }

    // 提取型号（通常在 Build/ 之前）
    const modelMatch = ua.match(/\(([^)]+)\)/)
    if (modelMatch) {
      const info = modelMatch[1]
      // 尝试提取设备型号
      const parts = info.split(';')
      if (parts.length > 1) {
        model = parts[parts.length - 1].trim()
        // 清理 Build 信息
        model = model.replace(/Build\/.+/, '').trim()
      }
    }

    if (model && model !== 'Android') {
      device = `${brand} ${model}`
      if (version) {
        device += ` (Android ${version})`
      }
    } else {
      device = version ? `${brand} (Android ${version})` : brand
    }
  }
  // 其他平台
  else if (/Windows/.test(ua)) {
    platform = 'Windows'
    device = 'Windows PC'
  } else if (/Macintosh|Mac OS X/.test(ua)) {
    platform = 'macOS'
    device = 'Mac'
  } else if (/Linux/.test(ua)) {
    platform = 'Linux'
    device = 'Linux'
  }

  return {
    platform,
    device
  }
}

/**
 * 获取简短的设备描述
 */
export const getDeviceDescription = deviceInfo => {
  if (!deviceInfo) return '未知设备'
  return deviceInfo.device || deviceInfo.platform || '未知设备'
}
