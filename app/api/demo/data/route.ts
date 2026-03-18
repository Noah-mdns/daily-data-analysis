/**
 * Demo 2 用的 API：返回一段模拟数据
 *
 * 在 Next.js 里：
 * - 文件放在 app/api/xxx/route.ts，就会自动变成接口 GET/POST /api/xxx
 * - 这里用 GET，浏览器或 fetch 访问 /api/demo/data 就能拿到 JSON
 *
 * 代码位置：app/api/demo/data/route.ts
 */

import { NextResponse } from "next/server";

export async function GET() {
  const mockData = {
    message: "这是从后端 API 返回的数据",
    time: new Date().toISOString(),
    list: [
      { id: 1, name: "第一项", value: 100 },
      { id: 2, name: "第二项", value: 200 },
      { id: 3, name: "第三项", value: 300 },
    ],
  };

  return NextResponse.json(mockData);
}
