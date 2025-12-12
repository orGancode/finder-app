# PWA 配置说明

## 📱 功能特性

应用现已支持 PWA（渐进式网页应用），可以：
- ✅ 添加到手机桌面，像原生应用一样使用
- ✅ 离线访问（Service Worker 缓存）
- ✅ 全屏显示（无浏览器地址栏）
- ✅ 快速启动（预缓存资源）
- ✅ 自动更新检测

## 🚀 部署步骤

### 1. 生成应用图标

在浏览器中打开 `generate-icons.html` 文件：

```bash
# 方式一：直接在浏览器打开
open generate-icons.html

# 方式二：启动本地服务器
npx serve .
```

然后：
1. 页面会自动生成 8 个不同尺寸的图标
2. 点击每个图标下方的"下载"按钮
3. 将下载的图标文件保存到 `public/` 目录
4. 确保文件名正确（如：`icon-72x72.png`、`icon-192x192.png` 等）

### 2. 构建应用

```bash
npm run build
```

构建完成后，`dist/` 目录将包含所有 PWA 所需的文件：
- `manifest.json` - 应用配置
- `sw.js` - Service Worker
- `icon-*.png` - 各尺寸图标

### 3. 部署到服务器

```bash
# 将 dist/ 目录上传到服务器
# 确保服务器支持 HTTPS（PWA 要求）
```

⚠️ **重要提示**：
- PWA 必须在 HTTPS 环境下运行（localhost 除外）
- 确保服务器正确设置 MIME 类型（manifest.json 应为 `application/manifest+json`）

## 📲 如何添加到手机桌面

### iOS (Safari)

1. 打开网站
2. 点击底部分享按钮 📤
3. 选择"添加到主屏幕"
4. 点击"添加"

### Android (Chrome)

1. 打开网站
2. 浏览器会自动显示"添加到主屏幕"提示
3. 点击"安装"或"添加"

或者：
1. 点击右上角菜单 ⋮
2. 选择"安装应用"或"添加到主屏幕"

## 🔧 技术细节

### Service Worker 缓存策略

- **静态资源**：缓存优先（Cache First）
- **API 请求**：网络优先，失败时显示错误
- **自动更新**：检测到新版本时提示用户刷新

### 文件说明

```
public/
├── manifest.json       # PWA 配置清单
├── sw.js              # Service Worker 脚本
├── icon.svg           # 源图标（SVG 格式）
└── icon-*.png         # 各尺寸 PNG 图标
```

### manifest.json 配置

```json
{
  "name": "物品位置记录器",
  "short_name": "位置记录",
  "display": "standalone",
  "theme_color": "#6366f1",
  "background_color": "#6366f1",
  "icons": [...]
}
```

## 🐛 故障排查

### Service Worker 未注册

检查浏览器控制台是否有错误：
```javascript
console.log('serviceWorker' in navigator) // 应返回 true
```

### 图标未显示

1. 确保所有图标文件已放入 `public/` 目录
2. 检查文件名是否与 `manifest.json` 中一致
3. 清除浏览器缓存后重试

### 无法添加到桌面

1. 确认网站运行在 HTTPS 下
2. 确认 `manifest.json` 正确加载（检查 Network 面板）
3. iOS Safari 不会显示自动提示，需要手动添加

## 🔄 更新应用

修改代码后：

1. 更新 `public/sw.js` 中的 `CACHE_NAME` 版本号：
   ```javascript
   const CACHE_NAME = 'finder-app-v1.0.1' // 增加版本号
   ```

2. 重新构建并部署：
   ```bash
   npm run build
   ```

3. 用户访问时会自动检测更新并提示刷新

## 📊 测试 PWA

使用 Chrome DevTools 的 Lighthouse 工具：

1. 打开 DevTools（F12）
2. 切换到"Lighthouse"标签
3. 勾选"Progressive Web App"
4. 点击"Analyze page load"

目标分数：90+ 分

## 📚 相关资源

- [PWA 官方文档](https://web.dev/progressive-web-apps/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)

