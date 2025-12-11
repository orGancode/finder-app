/**
 * 图片处理工具
 * 用于压缩和优化图片存储
 */

/**
 * 压缩图片
 * @param {File} file - 图片文件
 * @param {Object} options - 压缩选项
 * @returns {Promise<string>} - 压缩后的base64字符串
 */
export const compressImage = (file, options = {}) => {
  return new Promise((resolve, reject) => {
    const {
      maxWidth = 800,        // 最大宽度
      maxHeight = 800,       // 最大高度
      quality = 0.8,         // 压缩质量 0-1
      mimeType = 'image/jpeg' // 输出格式
    } = options

    // 检查文件类型
    if (!file.type.startsWith('image/')) {
      reject(new Error('请选择图片文件'))
      return
    }

    // 检查文件大小（限制10MB）
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error('图片文件过大，请选择小于10MB的图片'))
      return
    }

    const reader = new FileReader()
    
    reader.onload = (e) => {
      const img = new Image()
      
      img.onload = () => {
        try {
          // 计算压缩后的尺寸
          let { width, height } = img
          
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height)
            width = Math.floor(width * ratio)
            height = Math.floor(height * ratio)
          }

          // 创建canvas进行压缩
          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          
          const ctx = canvas.getContext('2d')
          
          // 使用白色背景（避免透明背景转换为黑色）
          ctx.fillStyle = '#FFFFFF'
          ctx.fillRect(0, 0, width, height)
          
          // 绘制图片
          ctx.drawImage(img, 0, 0, width, height)
          
          // 转换为base64
          const compressedBase64 = canvas.toDataURL(mimeType, quality)
          
          // 检查压缩后的大小（base64字符串长度 * 0.75 约等于字节数）
          const sizeInBytes = compressedBase64.length * 0.75
          const sizeInKB = (sizeInBytes / 1024).toFixed(2)
          
          console.log(`图片压缩完成: 原始${(file.size / 1024).toFixed(2)}KB -> 压缩后${sizeInKB}KB`)
          
          // 如果压缩后仍然太大（超过500KB），降低质量再次压缩
          if (sizeInBytes > 500 * 1024 && quality > 0.5) {
            console.log('图片仍然较大，进行二次压缩...')
            compressImage(file, { ...options, quality: 0.6 })
              .then(resolve)
              .catch(reject)
            return
          }
          
          resolve(compressedBase64)
        } catch (error) {
          reject(new Error('图片压缩失败'))
        }
      }
      
      img.onerror = () => {
        reject(new Error('图片加载失败'))
      }
      
      img.src = e.target.result
    }
    
    reader.onerror = () => {
      reject(new Error('文件读取失败'))
    }
    
    reader.readAsDataURL(file)
  })
}

/**
 * 验证base64图片大小
 * @param {string} base64 - base64字符串
 * @returns {number} - 大小（KB）
 */
export const getBase64Size = (base64) => {
  if (!base64) return 0
  const sizeInBytes = base64.length * 0.75
  return (sizeInBytes / 1024).toFixed(2)
}

/**
 * 创建图片缩略图
 * @param {string} base64 - 原始base64
 * @param {number} size - 缩略图尺寸
 * @returns {Promise<string>} - 缩略图base64
 */
export const createThumbnail = (base64, size = 100) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      
      const ctx = canvas.getContext('2d')
      
      // 计算裁剪区域（居中裁剪）
      const scale = Math.max(size / img.width, size / img.height)
      const scaledWidth = img.width * scale
      const scaledHeight = img.height * scale
      const x = (size - scaledWidth) / 2
      const y = (size - scaledHeight) / 2
      
      ctx.drawImage(img, x, y, scaledWidth, scaledHeight)
      
      resolve(canvas.toDataURL('image/jpeg', 0.8))
    }
    
    img.onerror = () => {
      reject(new Error('缩略图创建失败'))
    }
    
    img.src = base64
  })
}

