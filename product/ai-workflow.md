# 世界杯主题活动 AI Workflow

## 1. 目标

让 AI Coding Agent 后续能基于 PRD 和产品文档稳定推进，不误把 Demo 做成真实系统，不提前接真实接口，不越过产品文档直接构建 UI。

## 2. 本轮执行规则

| 规则 | 说明 |
| --- | --- |
| 先读 PRD | 以 `/Users/at00015ml/Desktop/work/PRD｜世界杯主题活动 (1).pdf` 为主 |
| 使用 skill | `.skills/product-doc-generator/SKILL.md` |
| 输出中文文档 | 面向 PM、UI、前端、后端、AI Coding Agent |
| 不构建 UI | 本轮不改页面、不新增组件 |
| mock data first | 所有实现规划都以 mock data 起步 |
| 不接真实 API | 即使 PRD 提到动态拉取，也只作为未来预留 |

## 3. AI 输入顺序

```mermaid
flowchart TD
  A["读取 product-doc-generator skill"] --> B["读取 PRD PDF"]
  B --> C["读取现有 product 文档"]
  C --> D["提炼活动机制"]
  D --> E["更新 8 份 product 文档"]
  E --> F["检查文件存在和内容"]
```

## 4. 后续 AI 推荐 Prompt

### 产品缺口整理

```txt
Read product/spec.md and product/priorities.md.
Create a concise open-questions list for PM review.
Do not build UI.
Focus on unclear PRD rules such as elimination thresholds, task caps, risk notice copy, and reward fulfillment.
```

### Mock Data Schema

```txt
Read product/spec.md and product/architecture.md.
Design TypeScript mock data schemas for the World Cup activity.
Do not build UI.
Do not connect APIs.
Output only lib/world-cup/types.ts and a proposed mock-data structure.
```

### UI Demo 准备

```txt
Read product/ux.md and product/demo-restructure.md.
Prepare a component list and prop contracts for the /world-cup UI.
Do not build UI yet.
Use mock data only.
```

## 5. 实现时必须遵守

| 场景 | AI 应做 | AI 不应做 |
| --- | --- | --- |
| PRD 提到实时盘口 | 建 mock market data | 直接 fetch 真实接口 |
| PRD 提到 Polymarket | 作为类比理解 | 接 Polymarket API |
| PRD 提到福利中心 | 文档预留模块 | 实现后台或真实上下架 |
| PRD 提到风控 | 写状态和提醒 | 做真实风控逻辑 |
| PRD 提到奖励发放 | 写兑换状态 | 做真实发奖 |

## 6. 文档更新 checklist

| 文件 | 更新重点 |
| --- | --- |
| `research.md` | 背景、目标、用户、机会、风险 |
| `spec.md` | 活动流程、积分、预测、结算、淘汰、兑换、用户中心 |
| `ux.md` | 页面信息架构、状态、模块体验 |
| `architecture.md` | 领域模型、mock data、接口预留 |
| `priorities.md` | P0/P1/P2、暂不做、决策清单 |
| `roadmap.md` | 从文档到 mock schema 到 UI Demo |
| `ai-workflow.md` | AI 后续工作方式和禁止行为 |
| `demo-restructure.md` | 后续 UI Demo 组件拆分方案 |

## 7. 验证方式

```txt
find product -maxdepth 1 -type f -print
wc -l product/*.md
```

本轮不需要运行 `npm run build`，因为没有构建 UI 或代码变更。
