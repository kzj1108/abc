# Render 完整部署步骤（考勤系统）

## 一、仓库目录结构（推送前核对）

GitHub 仓库 `kzj1108/attendance-system` 根目录应如下：

```
attendance-system/
├── package.json          ← 必须在根目录
├── package-lock.json
├── vite.config.js
├── render.yaml
├── public/
│   ├── favicon.svg
│   └── _redirects
└── src/
    ├── index.html        ← 入口 HTML（引用 ./main.js）
    ├── main.js
    ├── App.vue
    ├── router/
    ├── views/
    ├── layouts/
    ├── data/
    └── styles/
```

**注意**：根目录不要再放 `index.html`（已移到 `src/index.html`）。

---

## 二、本地验证构建

```powershell
cd C:\Users\86159\.cursor\projects\empty-window\attendance-system
npm install
npm run build
```

成功后会生成 `dist\index.html`。再本地预览：

```powershell
npm run preview
```

浏览器能打开首页即可继续。

---

## 三、推送到 GitHub

```powershell
git add .
git status
git commit -m "fix: 调整 Vite 入口为 src/index.html，修复 Render 构建"
git push origin main
```

---

## 四、Render 控制台配置

登录 https://dashboard.render.com → 打开服务 **attendance-system**

### Settings 中填写

| 配置项 | 值 |
|--------|-----|
| **Branch** | `main` |
| **Root Directory** | **留空**（不要填 `src`） |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |

### Redirects / Rewrites（必加）

| Source | Destination | Action |
|--------|-------------|--------|
| `/*` | `/index.html` | **Rewrite** |

### Environment（可选）

| Key | Value |
|-----|-------|
| `NODE_VERSION` | `20.11.0` |

保存后：**Manual Deploy** → **Deploy latest commit**。

---

## 五、判断部署成功

1. **Logs** 出现 `Build successful`
2. 状态为 **Live**（绿色）
3. 访问 `https://attendance-system-ooir.onrender.com` 能看到考勤系统首页

---

## 六、常见错误对照

| 错误 | 原因 | 解决 |
|------|------|------|
| `Failed to resolve ./src/main.js from .../src/index.html` | `index.html` 在 `src` 里却写了 `./src/main.js` | 已改为 `./main.js`，并更新 `vite.config.js` |
| Root Directory 填了 `src` | 找不到 `package.json` 或路径错乱 | **留空** |
| 构建成功但 404 | 未配置 Rewrite 或 Publish 不是 `dist` | Publish=`dist`，加 `/*` → `/index.html` |
| 页面空白 | 构建失败或缓存 | 重新 Manual Deploy |

---

## 七、服务类型

本项目使用 **Static Site（静态站点）**，不要用 Web Service + Node（除非你有后端 API）。
