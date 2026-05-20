# Render 完整部署指南

## 必须推送到 GitHub 的文件（缺一不可）

```
attendance-system/
├── index.html          ← 在仓库根目录（不在 src 里）
├── package.json
├── package-lock.json
├── vite.config.js
├── render.yaml
├── public/
│   ├── favicon.svg
│   └── _redirects
└── src/
    ├── main.js         ← 注意：src 里不要有 index.html
    ├── App.vue
    ├── router/
    ├── views/
    ├── layouts/
    ├── data/
    └── styles/
```

---

## 第一步：本地构建测试

```powershell
cd C:\Users\86159\.cursor\projects\empty-window\attendance-system
npm install
npm run build
```

成功标志：出现 `dist` 文件夹，内有 `dist\index.html`。

---

## 第二步：提交并推送（全部文件）

```powershell
git add index.html package.json vite.config.js src public render.yaml
git add -A
git status
git commit -m "fix: 使用标准 Vite 结构，index.html 放在根目录"
git push origin main
```

推送后在 GitHub 网页确认：
- 根目录能看到 **index.html**、**package.json**、**vite.config.js**
- **src 文件夹里没有 index.html**

---

## 第三步：Render 配置

| 配置项 | 值 |
|--------|-----|
| 服务类型 | **Static Site** |
| Branch | `main` |
| Root Directory | **留空** |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |

**Redirects / Rewrites**：
- Source: `/*` → Destination: `/index.html` → **Rewrite**

---

## 第四步：重新部署

**Manual Deploy** → **Deploy latest commit** → 等待 **Build successful** → **Live**

---

## 错误对照

| 日志错误 | 原因 | 解决 |
|----------|------|------|
| `Could not resolve entry module "src/index.html"` | 根目录缺少 `index.html`，或 `vite.config` 未推送 | 按本文结构推送根目录 `index.html` |
| `Failed to resolve ./src/main.js from .../src/index.html` | `index.html` 误放在 `src` 里 | 移到根目录，删除 `src/index.html` |
| 构建成功但 404 | 未配置 Rewrite | 添加 `/*` → `/index.html` |
