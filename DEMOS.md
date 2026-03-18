# 两个 Demo：熟悉代码结构 + 学会用 Cursor

适合编程新手：先跑通两个小页面，再看代码、用 Cursor 改一改，熟悉项目结构和编辑器。

---

## 先跑起来

在项目根目录执行：

```bash
npm install
npm run dev
```

浏览器打开：<http://localhost:3000>  
首页上会有「Demo 1：计数器」和「Demo 2：调用 API」的链接，点进去即可。

---

## Demo 1：计数器（`/demo/counter`）

**做什么**：页面上有一个数字和两个按钮「加一」「清零」，点按钮数字会变。

**学什么**：

- **状态**：`useState(0)` 存当前数字，数字一变，页面自动更新。
- **事件**：按钮的 `onClick={handleAdd}` 表示“点击时执行 `handleAdd` 函数”。
- **文件在哪**：`app/demo/counter/page.tsx`。Next.js 里 `app/xxx/page.tsx` 就是路由 `/xxx` 的页面。

**用 Cursor 练手**（任选）：

1. 打开 `app/demo/counter/page.tsx`，在输入框里对 AI 说：「把“加一”改成每次加 2」。
2. 或者说：「加一个“减一”按钮」。
3. 或者说：「把标题改成“我的第一个计数器”」。

看 AI 怎么改代码，再在浏览器里刷新页面看效果。

---

## Demo 2：调用 API 并展示数据（`/demo/data`）

**做什么**：点击「加载数据」后，前端会请求我们自己的接口 `/api/demo/data`，把返回的 JSON 显示在页面上。

**学什么**：

- **前端**：`fetch("/api/demo/data")` 发请求，用 `useState` 存「加载中」「数据」「错误」，然后根据状态渲染不同内容。
- **后端**：Next.js 里 `app/api/xxx/route.ts` 会自动变成接口 `/api/xxx`。Demo 的接口在 `app/api/demo/data/route.ts`，返回一段模拟数据。
- 主功能「Growth Diagnosis」也是同一套流程：表单提交 → 调 `/api/diagnose` → 展示报告。

**用 Cursor 练手**（任选）：

1. 打开 `app/api/demo/data/route.ts`，对 AI 说：「在返回的 list 里再加一项，id 为 4，name 为“第四项”，value 为 400」。
2. 打开 `app/demo/data/page.tsx`，说：「把“加载数据”按钮改成绿色」。
3. 说：「在展示数据的区域上面加一行小字：数据仅供参考」。

---

## 用 Cursor 的简单技巧

1. **打开文件**：`Cmd + P`（Mac）或 `Ctrl + P`（Windows），输入文件名，如 `counter` 或 `data/page`。
2. **选中代码再问**：选中某一段（比如“加一”按钮那一行），在输入框里说「把这段改成…」，AI 会只改选中的部分。
3. **@ 引用文件**：在对话里输入 `@` 可以引用某个文件，例如 `@app/demo/counter/page.tsx`，AI 会结合该文件内容回答或修改。
4. **看项目结构**：左侧文件树里重点看：
   - `app/`：页面（`page.tsx`）和接口（`api/xxx/route.ts`）
   - `components/`：可复用的组件
   - `types/`：类型定义

改完代码保存后，如果 `npm run dev` 在跑，浏览器刷新即可看到效果；如有报错，看终端或浏览器控制台的错误信息，也可以把报错复制给 Cursor 让 AI 帮你修。

---

## 小结

| Demo   | 路由           | 页面文件                  | API 文件（仅 Demo 2）     |
|--------|----------------|---------------------------|---------------------------|
| Demo 1 | `/demo/counter` | `app/demo/counter/page.tsx` | —                         |
| Demo 2 | `/demo/data`   | `app/demo/data/page.tsx`   | `app/api/demo/data/route.ts` |

熟悉这两个 demo 后，再看首页的 Growth Diagnosis 表单和 `app/api/diagnose/route.ts`，结构是类似的：页面收集输入 → 调用 API → 展示结果。
