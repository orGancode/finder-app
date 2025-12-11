# Toast 提示组件使用说明

## 📦 组件说明

Toast 是一个轻量级的全局提示组件，用于替代原生的 `alert()` 和 `confirm()`，提供更优雅的用户体验。

## ✨ 功能特性

- **4种提示类型**: success (成功) / error (错误) / warning (警告) / info (信息)
- **自动消失**: 默认 2 秒后自动关闭
- **优雅动画**: 淡入淡出效果
- **响应式设计**: 自适应移动端和PC端
- **全局状态**: 使用 Composable 模式，全局共享

## 🎨 效果展示

```
┌────────────────────┐
│  ✓  删除成功！      │  ← success (绿色)
└────────────────────┘

┌────────────────────┐
│  ✕  导入失败       │  ← error (红色)
└────────────────────┘

┌────────────────────┐
│  ⚠  请注意         │  ← warning (橙色)
└────────────────────┘

┌────────────────────┐
│  ℹ  提示信息       │  ← info (紫色)
└────────────────────┘
```

## 📝 使用方法

### 1. 在组件中引入 useToast

```javascript
import { useToast } from '../composables/useToast'

const { success, error, warning, info } = useToast()
```

### 2. 调用相应方法

```javascript
// 成功提示
success('操作成功！')
success('保存成功！', 3000) // 自定义显示时长（毫秒）

// 错误提示
error('操作失败')
error('网络错误，请重试', 3000)

// 警告提示
warning('请注意检查')

// 信息提示
info('这是一条提示信息')
```

## 🔧 已集成页面

### HomePage (首页)
- ✅ 数据导出成功
- ✅ 数据导入成功/失败

### SearchPage (查找页)
- ✅ 删除物品成功

### DetailPage (详情页)
- ✅ 删除物品成功

### EditPage (编辑页)
- ✅ 添加物品成功/失败
- ✅ 更新物品成功/失败

## 🎯 API 说明

### useToast()

返回一个对象，包含以下方法：

| 方法 | 参数 | 说明 |
|------|------|------|
| `success(message, duration)` | message: 提示文本<br>duration: 显示时长(ms) | 显示成功提示 |
| `error(message, duration)` | message: 提示文本<br>duration: 显示时长(ms) | 显示错误提示 |
| `warning(message, duration)` | message: 提示文本<br>duration: 显示时长(ms) | 显示警告提示 |
| `info(message, duration)` | message: 提示文本<br>duration: 显示时长(ms) | 显示信息提示 |
| `showToast(message, type, duration)` | message: 提示文本<br>type: 类型<br>duration: 显示时长 | 通用显示方法 |

### 默认参数

- **duration**: 2000ms (2秒)
- **type**: 'info'

## 💡 使用示例

### 示例1：表单提交
```javascript
const handleSubmit = async () => {
  try {
    await saveData(formData)
    success('保存成功！')
    router.push('/list')
  } catch (err) {
    error('保存失败：' + err.message)
  }
}
```

### 示例2：删除确认
```javascript
const handleDelete = (id) => {
  if (confirm('确定要删除吗？')) {
    deleteItem(id)
    success('删除成功！')
    loadItems()
  }
}
```

### 示例3：数据验证
```javascript
const validateForm = () => {
  if (!formData.name) {
    warning('请输入物品名称')
    return false
  }
  if (!formData.location) {
    warning('请输入存放位置')
    return false
  }
  return true
}
```

## 🎨 自定义样式

Toast 组件的样式定义在 `src/components/Toast.vue` 中，可以根据需要修改：

```css
/* 成功提示颜色 */
.toast-success .toast-icon {
  background: #10b981; /* 绿色 */
}

/* 错误提示颜色 */
.toast-error .toast-icon {
  background: #ef4444; /* 红色 */
}

/* 警告提示颜色 */
.toast-warning .toast-icon {
  background: #f59e0b; /* 橙色 */
}

/* 信息提示颜色 */
.toast-info .toast-icon {
  background: #667eea; /* 紫色 */
}
```

## 📱 响应式支持

Toast 组件自动适配不同屏幕尺寸：

- **移动端**: 字体和按钮自动缩小，最大宽度 90vw
- **PC端**: 正常显示，最大宽度 80vw

## ⚠️ 注意事项

1. **单例模式**: Toast 使用全局状态，同一时间只显示一个提示
2. **自动关闭**: 提示会自动消失，无需手动关闭
3. **不阻塞操作**: Toast 不会阻塞用户操作，适合非关键提示
4. **关键操作**: 对于需要用户确认的关键操作，仍建议使用 `confirm()`

## 🔄 迁移指南

### 从 alert 迁移

**之前:**
```javascript
alert('操作成功！')
```

**现在:**
```javascript
success('操作成功！')
```

### 从 alert 错误提示迁移

**之前:**
```javascript
alert('操作失败：' + error.message)
```

**现在:**
```javascript
error('操作失败：' + error.message)
```

## 🚀 未来扩展

可以考虑添加以下功能：

- [ ] 支持多个 Toast 同时显示（队列）
- [ ] 支持自定义图标
- [ ] 支持可交互的 Toast（带按钮）
- [ ] 支持位置配置（顶部/底部/中间）
- [ ] 支持主题配置

---

**创建日期**: 2024-12-11
**版本**: v1.0.0

