# Mine Project - Vue + Vite 轻量级应用

一个基于 Vue 3 和 Vite 构建的现代化轻量级应用模板，配置了完整的编码规范和开发工具链。

## ✨ 特性

- ⚡️ **极速开发体验** - 基于 Vite 的快速热更新
- 🎯 **Vue 3 Composition API** - 使用最新的 Vue 3 语法
- 📦 **轻量级** - 最小化的依赖和打包体积
- 🔧 **完善的工具链** - ESLint + Prettier + EditorConfig
- 📝 **代码规范** - 统一的编码风格和最佳实践
- 🎨 **现代化 UI** - 精心设计的用户界面

## 📋 技术栈

- **框架**: Vue 3.4+
- **构建工具**: Vite 5.0+
- **代码规范**: ESLint + Prettier
- **编辑器配置**: EditorConfig

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 自动打开

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📖 编码规范

### ESLint 配置

项目使用 ESLint 进行代码质量检查，配置文件位于 `.eslintrc.cjs`

**主要规则：**
- Vue 3 推荐规则集
- 强制使用 const/let，禁止 var
- 生产环境禁止 console 和 debugger
- 组件名使用 PascalCase
- 自定义事件使用 camelCase

**运行 Lint 检查：**
```bash
npm run lint
```

### Prettier 配置

使用 Prettier 进行代码格式化，配置文件位于 `.prettierrc.json`

**格式化规则：**
- 不使用分号
- 使用单引号
- 2 空格缩进
- 行宽限制 100 字符
- 使用 LF 换行符

**格式化代码：**
```bash
npm run format
```

### EditorConfig

统一不同编辑器的代码风格，配置文件位于 `.editorconfig`

**建议安装 VSCode 插件：**
- Vue Language Features (Volar)
- ESLint
- Prettier
- EditorConfig

## 📁 项目结构

```
mine-project/
├── .vscode/              # VSCode 编辑器配置
│   ├── extensions.json   # 推荐的插件
│   └── settings.json     # 编辑器设置
├── public/               # 静态资源
│   └── vite.svg
├── src/                  # 源代码
│   ├── assets/          # 资源文件
│   │   └── vue.svg
│   ├── components/      # Vue 组件
│   │   └── HelloWorld.vue
│   ├── App.vue          # 根组件
│   ├── main.js          # 应用入口
│   └── style.css        # 全局样式
├── .editorconfig        # 编辑器配置
├── .eslintrc.cjs        # ESLint 配置
├── .gitignore           # Git 忽略文件
├── .prettierrc.json     # Prettier 配置
├── index.html           # HTML 入口
├── package.json         # 项目配置
├── vite.config.js       # Vite 配置
└── README.md            # 项目文档
```

## 🔧 Vite 配置说明

`vite.config.js` 中的主要配置：

- **路径别名**: `@` 指向 `src` 目录
- **开发服务器**: 默认端口 3000，启动时自动打开浏览器
- **构建优化**: 使用 terser 压缩，分包优化

## 💡 开发建议

1. **组件命名**: 使用 PascalCase，建议多个单词组合
2. **文件命名**: 组件文件使用 PascalCase，其他文件使用 kebab-case
3. **样式作用域**: 使用 `<style scoped>` 避免样式污染
4. **提交前检查**: 运行 `npm run lint` 确保代码质量
5. **保持简洁**: 遵循单一职责原则，保持组件和函数的简洁性

## 📝 Git 提交规范

建议使用语义化的提交信息：

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具链相关

示例：
```
feat: 添加用户登录功能
fix: 修复导航栏样式问题
docs: 更新 README 文档
```

## 📄 License

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Made with ❤️ using Vue 3 & Vite**


