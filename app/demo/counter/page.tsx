"use client";

/**
 * Demo 1：简单交互页面（计数器）
 *
 * 这个页面展示了：
 * - 用 useState 保存“数字”状态
 * - 按钮的 onClick 如何触发函数、更新状态
 * - 状态一变，页面会自动重新渲染显示新数字
 *
 * 在 Cursor 里可以试试：选中这段注释，问「把步长改成每次 +2」
 */

import { useState } from "react";
import Link from "next/link";

export default function CounterDemoPage() {
  // 状态：当前数字，初始值是 0
  const [count, setCount] = useState(0);

  // 点击“加一”时执行
  const handleAdd = () => {
    setCount(count + 1);
  };

  // 点击“清零”时执行
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-md rounded-xl border border-zinc-700 bg-zinc-900/50 p-6">
        <h1 className="text-xl font-bold text-white">Demo 1：计数器</h1>
        <p className="mt-2 text-sm text-zinc-400">
          点击按钮会改变下面的数字，这就是 React 的「状态」在起作用。
        </p>

        <div className="mt-6 flex items-center gap-4">
          <span className="text-3xl font-mono text-accent">{count}</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-accent-light"
            >
              加一
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-zinc-600 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800"
            >
              清零
            </button>
          </div>
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          代码位置：<code className="rounded bg-zinc-800 px-1">app/demo/counter/page.tsx</code>
        </p>
      </div>

      <div className="mt-6">
        <Link
          href="/"
          className="text-sm text-accent hover:underline"
        >
          ← 返回首页
        </Link>
        <span className="mx-2 text-zinc-600">|</span>
        <Link
          href="/demo/data"
          className="text-sm text-accent hover:underline"
        >
          去 Demo 2 →
        </Link>
      </div>
    </div>
  );
}
