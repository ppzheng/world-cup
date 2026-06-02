# 世界杯主题活动 Design Review

## 1. 总体评价

当前方案方向正确：它试图把世界杯热点包装成 ApeX Prediction Spot 的原生活动，而不是体育投注或体育新闻页。但现有信息架构仍然偏“PRD 信息堆叠”，离一个高转化活动页还有距离。

最大问题不是视觉，而是用户在首屏之后可能不知道“我现在最应该做什么”。报名、赚积分、预测、保命、冲榜、兑换、分享全部都重要，结果会互相抢注意力。

## 2. 核心结论

| 严重度 | 问题 | 影响 | 建议 |
| --- | --- | --- | --- |
| P0 | 核心行动链不够短 | 用户可能报名后不知道先做任务还是先预测 | 首屏下方增加 `Next Best Action` |
| P0 | 生存机制太晚被理解 | 用户不明白淘汰压力，活动差异化弱 | 将 `Survival Status + Cut Line` 前置并可视化 |
| P0 | 预测参与门槛偏高 | Prediction Points、市场价格、积分消耗同时出现，认知成本高 | 预测卡必须解释“你将消耗多少，正确后可能获得什么” |
| P1 | 排行榜激励不足 | 排行榜只是结果展示，不驱动行动 | 增加“距离上一名/晋级线还差多少分” |
| P1 | 任务中心位置偏后 | 新用户缺积分时无法参与预测 | 无积分或积分不足时任务入口必须前置 |
| P1 | 兑换商城可能过早抢注意力 | 用户可能先看奖品但不知道如何获得积分 | 商城要显示“你还差 X points”并回流任务/预测 |
| P2 | Terms 过长 | 移动端压垮页面 | 条款折叠成关键 FAQ |

## 3. User Journey Issues

### 3.1 当前路径过于线性

文档路径是：

```txt
Banner → Rules → Schedule → Prize → Prediction → Tasks → Leaderboard → User Center → Shop
```

这个顺序适合解释 PRD，不适合真实用户。真实用户只关心：

1. 我能不能参加？
2. 我有多少积分？
3. 我现在该预测哪一场？
4. 我会不会被淘汰？
5. 我能赢什么？

### 建议路径

```txt
Banner
  ↓
My Activity Status
  ↓
Next Best Action
  ↓
Prediction Market
  ↓
Tasks if insufficient points
  ↓
Survival Race / Leaderboard
  ↓
Rewards / Share / Terms
```

### 3.2 缺少按用户状态变化的路径

不同用户应该看到不同优先级：

| 用户状态 | 当前风险 | 推荐主路径 |
| --- | --- | --- |
| 未登录 | 看完 Banner 后无下一步 | Login → Register |
| 已登录未报名 | 不知道报名收益 | Register +100 Points |
| 已报名但 0 积分 | 看到预测但不能参与 | Do tasks first |
| 积分足够 | 需要立即预测 | Pick next live match |
| 已预测当前场 | 不知道等待什么 | Show settlement countdown + next tasks |
| 已淘汰 | 可能直接流失 | Continue predicting / redeem points |

必须设计状态分支，而不是一条通用长页面。

## 4. Information Hierarchy Issues

### 4.1 Activity Rules 不应该排在第二

规则重要，但不应该在用户状态和可操作预测之前。活动页不是说明书。过早展示五张规则卡会让用户进入阅读模式，而不是行动模式。

建议：

- 首屏只放一句机制摘要：`Earn Points. Predict Markets. Survive the Cut.`
- 规则卡下移到 Prediction 之后。
- 在预测卡附近用 inline tips 解释必要规则。

### 4.2 Prize Pool 不应只展示总数

`1,000,000 Prediction Points` 很大，但用户会问：

- 我有没有资格分？
- 现在还有多少人 alive？
- 我离晋级线差多少？
- 决赛预测正确是什么意思？

奖池模块必须和生存资格绑定，而不是孤立展示。

### 4.3 Schedule Overview 容易变成低转化模块

赛程很长，72 场小组赛 + 淘汰赛阶段会产生信息过载。用户不是来查赛程表的，是来找下一场可预测市场的。

建议：

- 不展示完整赛程表。
- 默认只展示 `Current Stage` + `Next 4 Predictable Matches`。
- 完整赛程放到折叠或弹窗。

## 5. Conversion Issues

### 5.1 CTA 不够单一

Banner 同时有报名、分享、倒计时、风控提醒。后面还有任务、预测、兑换。CTA 太多会稀释转化。

建议定义唯一主 CTA：

| 用户状态 | 主 CTA | 次 CTA |
| --- | --- | --- |
| 未登录 | Login to Join | View Rules |
| 未报名 | Register +100 Points | Share |
| 已报名有积分 | Predict Next Match | Earn More Points |
| 已报名无积分 | Earn Points | View Rewards |
| 已预测 | View My Prediction | Complete Tasks |
| 已淘汰 | Continue Predicting | Redeem Rewards |

### 5.2 缺少“报名收益”的即时反馈

报名不是一个普通按钮，应明确展示：

```txt
Register now and get 100 Prediction Points
```

报名后要出现：

```txt
You received +100 Prediction Points. Pick your first match.
```

否则用户不知道报名和 Prediction Spot 有什么关系。

### 5.3 分享过早

未报名或未形成战绩前，分享活动卡的动机弱。分享应该分两种：

| 分享类型 | 出现时机 |
| --- | --- |
| Share Campaign | Banner 次级按钮 |
| Share Record | 用户有预测记录、连胜或排名后 |

不要让 Share Record 在没有数据时占据太多空间。

## 6. Mobile Usability Issues

### 6.1 页面过长

当前模块数量太多。移动端如果全部顺序展开，用户可能在到达预测区前就流失。

建议移动端顺序：

1. Compact Banner
2. My Status
3. Predict Next Match
4. Earn Points
5. Survival Cut Line
6. Rewards Preview
7. Leaderboard Preview
8. Rules / Terms collapsed

### 6.2 表格不适合移动端

Leaderboard、Point History、Exchange History、Prediction History 都不应在 H5 使用传统表格。

建议：

- Leaderboard 使用 list rows。
- History 使用 timeline cards。
- Terms 使用 accordion。
- Schedule 使用 horizontal chips + current stage card。

### 6.3 倒计时可能占用过多首屏

Day/Hour/Min/Sec 四个卡片在移动端很占空间。建议压缩：

```txt
Ends in 17D 12H 33M
```

只有 Hero 大屏状态才使用四宫格倒计时。

## 7. Prediction Participation Issues

### 7.1 预测卡缺少收益预期

只展示概率和 Required Points 不够。用户需要知道为什么要选。

建议每个预测选项展示：

| 字段 | 说明 |
| --- | --- |
| Required Points | 需要消耗多少 |
| Market Probability | 市场概率 |
| Potential Pool Share | 若正确，可能瓜分的池子 |
| Your Balance After Pick | 提交后剩余积分 |

### 7.2 “每场仅一次且不可修改”必须强提醒

这个规则不能藏在规则卡。应该出现在：

- 预测按钮附近。
- 确认弹窗。
- 已提交状态。

### 7.3 积分不足时需要转化路径

如果用户点击预测但积分不足，不应只禁用按钮。

建议：

```txt
Need 80 points. You have 45.
[Earn 35 Points] [View Tasks]
```

### 7.4 Prediction Spot 解释不足

新用户可能不理解“市场价格越高代表概率越高”。但解释太长会拖慢预测。

建议用短 tooltip：

```txt
Market price reflects crowd probability. 0.80 = 80 points.
```

## 8. Leaderboard Engagement Issues

### 8.1 排行榜缺少个人目标

普通排行榜只会激励 Top 用户。大多数用户需要看到“我离下一个目标差多少”。

建议增加：

| 指标 | 价值 |
| --- | --- |
| Points to next rank | 促使继续任务/预测 |
| Points above cut line | 强化生存压力 |
| Current percentile | 告诉用户是否安全 |
| Projected status | 预测本阶段是否晋级 |

### 8.2 预计瓜分积分容易误导

PRD 中最终奖池必须存活且决赛预测正确。Leaderboard 如果过早展示预计瓜分，用户可能误解为当前排名即可得奖。

建议文案：

```txt
Final pool eligible if alive + final prediction correct
```

预计瓜分字段需要 tooltip。

### 8.3 My Rank 应该 sticky 或重复出现

排行榜模块在页面后段，用户很难持续感知排名压力。建议在 User Status Strip 中也放：

```txt
Rank #128 · Top 42% · Safe by 320 pts
```

## 9. Survival Mechanism Visibility Issues

### 9.1 生存机制是差异化，但现在像辅助信息

活动叫 Survival Challenge，但当前模块结构更像普通预测活动。生存机制必须成为页面主线。

建议增加 `Survival Race` 模块，放在 Prize 和 Prediction 附近：

```txt
Current Stage: Group Stage
Next Cut: Top 80%
Your Position: Top 42%
Safety Margin: +320 pts
Status: Alive
```

### 9.2 Eliminated 状态需要更精细

已淘汰不是结束。文档说用户仍可预测、做任务、兑换，但不能瓜分最终奖池。UI 必须避免“失败页面”感。

建议文案：

```txt
Eliminated from Final Pool
You can still earn points, predict matches, and redeem rewards.
```

### 9.3 At Risk 状态需要定义

design.md 有 `At Risk`，spec 只有 Alive/Eliminated。建议加入 UI 层状态：

| UI 状态 | 判定 |
| --- | --- |
| Alive Safe | 高于 cut line 足够距离 |
| At Risk | 接近或低于下一轮 cut line |
| Eliminated | 已被阶段淘汰 |

这不是后端状态，可以由前端根据 mock percentile 派生。

## 10. Reward Redemption Issues

### 10.1 奖励价值层级不清

奖品从 Messi 签名球衣到 1 USDT 体验金跨度巨大。若全部同级卡片展示，会让用户不知道目标是什么。

建议分层：

| 层级 | 奖励 |
| --- | --- |
| Grand Rewards | 签名球衣、高价值奖品 |
| Premium Perks | VIP4/VIP3 |
| Trading Credits | 100U、66U、10U、1U |

### 10.2 商城应展示可达性

仅展示所需积分和库存不够。用户需要知道：

- 我买得起吗？
- 还差多少？
- 库存是否紧张？
- 兑换是否影响我的生存排名？

建议每张 Reward Card 增加：

```txt
You need 6,200 more points
Redeeming will reduce your leaderboard points
```

### 10.3 兑换会影响排行榜，这是重大风险

PRD 说兑换后排行榜需要更新。用户如果不知道，可能兑换后跌出晋级线，体验会很差。

兑换确认弹窗必须提示：

```txt
Redeeming points will reduce your leaderboard score and may affect survival eligibility.
```

这是 P0 级别，不应只写在 Terms。

## 11. Specific Module Challenges

| 模块 | 当前设计问题 | 改进 |
| --- | --- | --- |
| Banner | 可能过度沉浸，实际行动不清 | 加主 CTA 状态机和报名收益 |
| Rules | 位置太靠前 | 下移，拆成 inline education |
| Schedule | 信息量过大 | 聚焦当前阶段和最近可预测场次 |
| Prize Pool | 和资格关系弱 | 绑定 Alive、Cut Line、Final Prediction |
| Prediction | 消耗清楚但收益不清楚 | 加 potential outcome 和 insufficient points flow |
| Tasks | 放在预测后可能阻塞无积分用户 | 根据用户积分动态前置 |
| Leaderboard | 只展示排名，不驱动行动 | 加 next rank/cut line delta |
| User Center | Tabs 太多，可能像后台 | 默认显示 Summary + Prediction History |
| Reward Shop | 兑换风险不明显 | 加排名影响提示和确认弹窗 |
| Share Card | 太早出现价值弱 | 达成 milestone 后强化 |

## 12. Recommended Revised Page Hierarchy

### Desktop

```txt
1. ApeX Campaign Banner
2. My Status + Next Best Action
3. Prize Pool + Survival Race Summary
4. Prediction Market Section
5. Task Center
6. Leaderboard
7. Activity Rules + Schedule Overview
8. Reward Shop
9. User Center
10. Share Record Card
11. Terms & Conditions
```

### Mobile

```txt
1. Compact Banner
2. My Status
3. Next Match Prediction
4. Earn Points Tasks
5. Survival Cut Line
6. Rewards Preview
7. Leaderboard Preview
8. My Records
9. Rules / Terms Accordion
```

## 13. Growth PM Recommendations

| Goal | Recommendation |
| --- | --- |
| Increase registration | Show `Register +100 Points` and immediate first-match path |
| Increase first prediction | Put next available match directly after status |
| Increase repeat visits | Show settlement countdown and next match countdown |
| Increase task completion | Use progress-to-prediction framing: `Earn 35 more points to predict Brazil vs Spain` |
| Increase leaderboard engagement | Show cut-line delta and next-rank delta |
| Increase sharing | Trigger share after milestone: first prediction, 3 streak, top 50%, alive after cut |
| Increase redemption | Show affordable rewards first, but warn about survival score impact |

## 14. UX Designer Recommendations

| Issue | UX Fix |
| --- | --- |
| Too many concepts | Progressive disclosure |
| Long mobile page | Status-aware module ordering |
| Prediction anxiety | Confirmation modal with clear cost and lock warning |
| Survival confusion | Dedicated survival summary with cut-line visualization |
| Reward confusion | Reward tiers and affordability indicators |
| Rules overload | Inline tips + collapsed full rules |

## 15. Senior Product Designer Recommendations

1. Reduce decorative World Cup elements and keep event-market UI dominant.
2. Move away from generic “activity page modules” toward a live trading campaign dashboard.
3. Give every card a job: inform, convert, reassure, or motivate.
4. Use gold only for value and active states; do not make every module glow.
5. Keep campaign art in Hero and share card, not in every data module.
6. Use stronger empty, locked, insufficient, submitted, settled states.
7. Treat survival status as a core navigation layer, not a badge.

## 16. Must Fix Before UI Build

| Priority | Fix |
| --- | --- |
| P0 | Define `Next Best Action` logic by user state |
| P0 | Add Survival Race summary near top |
| P0 | Add insufficient points flow from prediction to tasks |
| P0 | Add redemption warning that exchanging points affects rank/survival |
| P1 | Move Activity Rules below core action |
| P1 | Replace full schedule with current stage + next matches |
| P1 | Add leaderboard delta metrics |
| P1 | Define mobile-specific ordering |
| P2 | Define milestone-triggered share card |

## 17. Final Review Verdict

The concept is strong, but the page should not be built as a long brochure of activity modules. It should be built as a state-aware campaign dashboard.

The winning design is not “World Cup page with Prediction features.” It is “ApeX Prediction Spot interface wearing a World Cup campaign skin.” The UI must constantly answer:

```txt
Am I eligible?
What should I do now?
What will it cost?
What can I gain?
How close am I to elimination or reward?
```

If those five questions are visible, the page can convert. If not, the page will look premium but behave like a static campaign poster.
