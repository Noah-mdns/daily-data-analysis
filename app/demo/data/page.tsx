"use client";

/**
 * Demo 2：调用 API 并展示结果
 *
 * 这个页面展示了：
 * - 用 fetch 请求我们自己的接口 /api/demo/data
 * - 用 useState 存「加载中」「数据」「错误」
 * - 请求回来后把 JSON 显示在页面上
 *
 * 和主功能「Growth Diagnosis」的流程一样：表单 → 调 API → 展示结果。
 * 代码位置：app/demo/data/page.tsx
 */

import { useState } from "react";
import Link from "next/link";

type ApiData = {
  message: string;
  time: string;
  list: Array<{ id: number; name: string; value: number }>;
};

export default function DataDemoPage() {
  const [data, setData] = useState<ApiData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoad = async () => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch("/api/demo/data");
      if (!res.ok) throw new Error("请求失败");
      const json = await res.json();
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "出错了");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-md rounded-xl border border-zinc-700 bg-zinc-900/50 p-6">
        <h1 className="text-xl font-bold text-white">Demo 2：调用 API 并展示数据</h1>
        <p className="mt-2 text-sm text-zinc-400">
          点击按钮会请求 <code className="rounded bg-zinc-800 px-1">/api/demo/data</code>，然后把返回的 JSON 显示在下面。
        </p>

        <button
          type="button"
          onClick={handleLoad}
          disabled={loading}
          className="mt-6 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-accent-light disabled:opacity-50"
        >
          {loading ? "加载中…" : "加载数据"}
        </button>

        {error && (
          <p className="mt-4 text-sm text-red-400">错误：{error}</p>
        )}

        {data && (
          <div className="mt-4 rounded-lg border border-zinc-600 bg-zinc-800/50 p-4 text-left">
            <p className="text-sm text-zinc-300">{data.message}</p>
            <p className="mt-1 text-xs text-zinc-500">时间：{data.time}</p>
            <ul className="mt-3 space-y-1 text-sm text-zinc-300">
              {data.list.map((item) => (
                <li key={item.id}>
                  {item.name}: {item.value}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 text-xs text-zinc-500">
          代码位置：<code className="rounded bg-zinc-800 px-1">app/demo/data/page.tsx</code>，
          API：<code className="rounded bg-zinc-800 px-1">app/api/demo/data/route.ts</code>
        </p>
      </div>

      <div className="mt-6">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← 返回首页
        </Link>
        <span className="mx-2 text-zinc-600">|</span>
        <Link href="/demo/counter" className="text-sm text-accent hover:underline">
          去 Demo 1
        </Link>
      </div>
    </div>
  );
}
