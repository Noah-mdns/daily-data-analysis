# Growth Copilot 项目结构说明

适合新手：看懂每个文件夹/文件是干什么的，以及「想加一个新页面 / 新接口」时该动哪里。

---

## 一、整体一览

```
New Project/
├── app/                    ← 页面 + 接口（Next.js 核心）
├── components/              ← 可复用的 UI 组件
├── types/                   ← TypeScript 类型定义
├── .env.local               ← 你的环境变量（API Key，不要提交到 Git）
├── package.json             ← 依赖和脚本
├── tailwind.config.ts       ← 样式/主题配置
└── README.md / DEMOS.md    ← 说明文档
```

**先记住**：  
- **想加一个「新页面」** → 在 `app/` 里加。  
- **想加一个「新接口」** → 在 `app/api/` 里加。  
- **想加一个「可复用的按钮/卡片」** → 在 `components/` 里加。

---

## 二、`app/`：页面和路由

Next.js 用**文件夹路径 = 网址路径**的方式做路由。

| 文件路径 | 对应的网址 | 说明 |
|----------|------------|------|
| `app/page.tsx` | `/` | 首页（Growth Diagnosis 表单） |
| `app/layout.tsx` | — | 所有页面共用的外壳（html、body、导航等） |
| `app/globals.css` | — | 全局样式 |
| `app/demo/counter/page.tsx` | `/demo/counter` | Demo 1 计数器 |
| `app/demo/data/page.tsx` | `/demo/data` | Demo 2 调用 API |

**规则**：  
- 每个「能直接访问的页面」都有一个 **`page.tsx`**。  
- 文件夹名字就是 URL 里那一段。例如 `app/demo/data/page.tsx` → 打开 `/demo/data` 就是这个页面。

**想加一个新页面时**：  
1. 在 `app/` 下新建文件夹，例如 `app/settings/`。  
2. 在里面放一个 `page.tsx`，导出默认的 React 组件。  
3. 访问 `/settings` 就是这个新页面。

---

## 三、`app/api/`：后端接口

同样用「文件夹路径 = 接口路径」。

| 文件路径 | 接口地址 | 说明 |
|----------|----------|------|
| `app/api/diagnose/route.ts` | `POST /api/diagnose` | 主功能：发数据给 Kimi，拿诊断报告 |
| `app/api/demo/data/route.ts` | `GET /api/demo/data` | Demo 2：返回一段模拟数据 |

**规则**：  
- 每个接口文件夹里要有一个 **`route.ts`**。  
- 里面用 **`export async function GET`** 或 **`POST`** 处理请求、返回 `NextResponse.json(...)`。  
- 文件夹名就是 URL：`app/api/demo/data/route.ts` → 接口是 `/api/demo/data`。

**想加一个新接口时**：  
1. 在 `app/api/` 下新建文件夹，例如 `app/api/hello/`。  
2. 新建 `route.ts`，写 `export async function GET() { return NextResponse.json({ ok: true }); }`。  
3. 前端用 `fetch('/api/hello')` 就能调到这个接口。

---

## 四、`components/`：可复用组件

把「会在多个页面用到的 UI」拆成组件，放在这里。

| 文件 | 作用 |
|------|------|
| `GrowthDiagnosisForm.tsx` | 首页的诊断表单（国家、DAU、转化率等） |
| `DiagnosisReport.tsx` | 展示诊断报告的卡片 |

**使用方式**：在任意 `app/xxx/page.tsx` 里 `import { GrowthDiagnosisForm } from "@/components/GrowthDiagnosisForm"`，然后像标签一样用 `<GrowthDiagnosisForm ... />`。

**想加新组件时**：  
1. 在 `components/` 下新建文件，如 `Button.tsx`。  
2. 写一个 React 组件并 `export`。  
3. 在需要的页面里 `import` 并使用。  
`@/` 是项目里配置的路径别名，指向项目根目录，所以 `@/components/xxx` 就是 `components/xxx`。

---

## 五、`types/`：类型定义

用 TypeScript 描述「诊断输入、诊断报告」长什么样，避免写错字段。

| 文件 | 作用 |
|------|------|
| `diagnosis.ts` | `GrowthDiagnosisInput`（表单数据）、`GrowthDiagnosisReport`（报告结构） |

在 `app/api/diagnose/route.ts` 和 `app/page.tsx`、`DiagnosisReport.tsx` 里都会引用这些类型，这样前后端对「报告里有什么字段」保持一致。

**想加新类型时**：  
在 `types/` 里新建文件（如 `user.ts`）或在本文件里加 `export interface Xxx { ... }`，然后在需要的地方 `import type { Xxx } from "@/types/..."`。

---

## 六、配置文件（了解即可）

| 文件 | 作用 |
|------|------|
| `package.json` | 项目依赖（next、react、openai 等）和脚本（`npm run dev`、`npm run build`） |
| `tsconfig.json` | TypeScript 配置，包括 `paths` 里 `@/*` 的配置 |
| `next.config.js` | Next.js 行为配置 |
| `tailwind.config.ts` | Tailwind 主题色、字体等 |
| `.env.local` | 本地环境变量（如 `KIMI_API_KEY`），只在你这台机器生效，不要提交 Git |

---

## 七、数据流串起来看一遍

以 **Growth Diagnosis** 为例：

1. 用户打开 **`/`** → 看到的是 **`app/page.tsx`** 渲染的页面。  
2. 页面上有 **`<GrowthDiagnosisForm />`**（来自 `components/GrowthDiagnosisForm.tsx`），用户填完点提交。  
3. 提交时 **`app/page.tsx`** 里的 `handleSubmit` 会 **`fetch('/api/diagnose', { method: 'POST', body: ... })`**。  
4. 请求到了 **`app/api/diagnose/route.ts`** 的 **`POST`**：这里用 Kimi API 生成报告，再 `return NextResponse.json(报告)`。  
5. 前端拿到 JSON，存到 state，用 **`<DiagnosisReport report={...} />`**（来自 `components/DiagnosisReport.tsx`）展示出来。

所以：  
- **页面**在 `app/`，**接口**在 `app/api/`，**类型**在 `types/`，**复用 UI** 在 `components/`。  
- 加新功能时，先想清楚「多一个页面还是多一个接口」，再对号入座到上面的文件夹。

---

## 八、小结：我要加东西时该动哪？

| 你想做的事 | 去哪个地方 |
|------------|------------|
| 加一个可访问的新页面（新 URL） | `app/新文件夹/page.tsx` |
| 加一个给前端调用的新接口 | `app/api/新文件夹/route.ts` |
| 加一个多处用的 UI 块（按钮、卡片、表单） | `components/新组件.tsx` |
| 定义「某份数据长什么样」 | `types/xxx.ts` |
| 改全局样式、主题色 | `app/globals.css`、`tailwind.config.ts` |
| 改环境变量（如换 API Key） | `.env.local`（并重启 `npm run dev`） |

有不清楚的文件夹或想加的具体功能，可以再问。
