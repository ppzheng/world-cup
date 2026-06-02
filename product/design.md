# ApeX Campaign Design System

## 1. Brand Style

This is an ApeX campaign page. It is not a World Cup website, not a sports news website, not a sportsbook, and not a casino.

Brand priority:

| Layer | Weight | Role |
| --- | --- | --- |
| ApeX Product Brand | 70% | Defines layout, color, typography, spacing, cards, buttons, and interaction behavior |
| World Cup Context | 20% | Provides match names, team flags, stage timeline, and light trophy accents |
| Campaign Theme | 10% | Adds urgency, rewards, leaderboard pressure, and survival framing |

The final UI must feel like it was designed by the ApeX product team for a Prediction Spot campaign. World Cup is the campaign context, not the visual identity.

| Direction | Rule |
| --- | --- |
| Brand personality | Professional, precise, high-energy, product-native, market-driven |
| Visual keywords | black canvas, ApeX yellow, product panels, market data, prediction cards, precision UI |
| Reusable scope | World Cup Survival Challenge, Prediction Battle Royale, Event Contract Campaign, Trading Competition, Reward Campaign |
| Avoid | Stadium backgrounds, football grass, sportsbook odds boards, casino chips, heavy trophy/gold decoration, sports media hero layouts |

## 2. Visual Principles

| Principle | Rule |
| --- | --- |
| ApeX First | Every module should look like ApeX Omni product UI before it looks like a sports campaign |
| Product Dashboard, Not Poster | Use campaign art sparingly; the page should behave like a live activity dashboard |
| Data-Led Emotion | Use points, ranking, cut line, probability, countdown, and reward availability to create urgency |
| Prediction Market Language | Use `Prediction`, `Market Price`, `Required Points`, `Settlement`, `Pool`; never use sportsbook/casino terms |
| Controlled Accent | ApeX yellow is the dominant accent; gold and trophy elements are supportive, not decorative defaults |
| State-Aware UX | UI should change by user state: guest, unregistered, registered, insufficient points, submitted, alive, at risk, eliminated |
| Modular Reuse | Components must work for prediction campaigns, trading competitions, event contracts, and reward campaigns |

## 3. World Cup Adaptation Rules

World Cup elements are allowed only when they clarify match context or survival progress.

| Element | Use | Do Not Use |
| --- | --- | --- |
| Match names | `Argentina vs Japan`, `Spain vs Germany` | Large sports-news headlines |
| Team flags | Small identifiers inside match cards | Full-screen national flag backgrounds |
| Stage timeline | Group Stage, Round of 16, Quarter Final, Semi Final, Final | Decorative bracket posters that dominate the page |
| Trophy accents | Small icon or faint detail for final prize | Heavy gold trophy theme across every module |
| Football visuals | Small ball/trophy icon where needed | Stadium background, grass background, player collage, sports broadcast style |

The World Cup should be felt through data labels and competition structure, not through a sports website skin.

## 4. Color System

### Core Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| `apex-black` | `#000000` | Main page background |
| `apex-ink` | `#08090B` | Navigation and deep containers |
| `apex-panel` | `#101113` | Primary cards |
| `apex-panel-soft` | `#17181B` | Secondary cards, tabs, inactive surfaces |
| `apex-line` | `#2B2D31` | Borders and dividers |
| `apex-line-soft` | `#1F2024` | Low-emphasis separators |
| `apex-yellow` | `#FFDD3D` | Primary CTA, active state, ApeX brand emphasis |
| `apex-yellow-soft` | `#C6A92E` | Secondary yellow labels and subtle emphasis |
| `apex-gold` | `#D9BD72` | Limited campaign value accents |
| `apex-mint` | `#8CFFB8` | Positive state, success, safe status, used sparingly |
| `apex-white` | `#F4F4F2` | Primary text |
| `apex-text` | `#C8C8C2` | Body text |
| `apex-muted` | `#7E8087` | Captions and helper text |
| `apex-disabled` | `#3A3A3A` | Disabled controls |
| `apex-danger` | `#E15C5C` | Eliminated, failed, risk |

### Usage Rules

| Scenario | Rule |
| --- | --- |
| Background | Use `apex-black`; subtle product grid is allowed, stadium/grass is not |
| Primary CTA | Use `apex-yellow` fill with black text |
| Active market choice | Use yellow border or yellow fill depending on hierarchy |
| Campaign emphasis | Use `apex-gold` only for prize, final pool, or trophy accent |
| Safe/success | Use `apex-mint` in badges or small indicators only |
| Risk/elimination | Use `apex-danger` in badges and warnings, not as a large background |
| World Cup | Do not introduce green grass or team-color palettes as primary UI colors |

## 5. Typography

Typography follows ApeX product hierarchy. It should feel like a trading interface with campaign energy, not sports editorial design.

| Layer | Size | Weight | Usage |
| --- | --- | --- | --- |
| Display | 56-80px desktop / 36-48px mobile | 800-900 | Hero campaign name |
| Page H1 | 40-56px / 30-40px | 800 | Main page title if separate from hero |
| Section H2 | 22-28px / 20-24px | 700-800 | Module title |
| Card Title | 16-20px | 700 | Card header |
| Data Number | 28-44px | 700-900 | Points, pool, rank, countdown |
| Body | 14-16px | 400-500 | Rules, descriptions |
| Caption | 12-13px | 500 | Status labels, units, helper text |

Typography rules:

- Use large type for product/campaign value, not for sports storytelling.
- Numbers must be visually stable; countdown and points should use tabular alignment where possible.
- Avoid sportsbook language: no `bet`, `wager`, `odds boost`, `parlay`.
- Keep copy concise and action-oriented.

## 6. Spacing

Spacing should match ApeX product density: clear, data-rich, not airy editorial.

| Token | Value | Usage |
| --- | --- | --- |
| `space-1` | 4px | Icon/text gap |
| `space-2` | 8px | Small inline gaps, chips |
| `space-3` | 12px | Row gaps, compact cards |
| `space-4` | 16px | Base card padding |
| `space-5` | 20px | Dense module padding |
| `space-6` | 24px | Standard module padding |
| `space-8` | 32px | Section gaps |
| `space-10` | 40px | Large block spacing |
| `space-14` | 56px | Hero spacing |

Layout rules:

- Desktop max content width: `1200-1440px`.
- Use product dashboard layouts: `2/3 + 1/3`, data grids, tabs, and table/list hybrids.
- Mobile uses single-column stacking with key action modules moved up.
- Avoid landing-page whitespace that makes the page feel like marketing instead of product.

## 7. Card Design

| Card Type | Design |
| --- | --- |
| Standard Card | `apex-panel`, 1px `apex-line`, 16-24px padding |
| Data Card | Large number, compact caption, subtle divider |
| Prediction Card | Match/event name, status, pool, probability, required points, action |
| Leaderboard Card | Rank, address/user, points, streak, survival badge |
| Reward Card | Reward type, cost, stock, affordability, exchange status |
| Share Card | More branded, but still black/yellow ApeX product styling |

Card rules:

- Radius: 12-20px; use 24px only for major containers.
- Avoid nested cards. Use dividers, tabs, rows, and grouped headers instead.
- Active state uses ApeX yellow border/glow, not heavy gold surfaces.
- Empty state should be compact: icon + `No Data`.
- World Cup imagery should not be used as card backgrounds except very subtle reward/share accents.

## 8. Button Design

| Type | Style | Usage |
| --- | --- | --- |
| Primary | `apex-yellow` fill + black text | Register, Predict, Confirm, Exchange |
| Secondary | Black/transparent fill + line border + white text | Details, My Records, Cancel |
| Ghost | Transparent + muted text | Low-priority actions |
| Positive | Small `apex-mint` accent | Success/share confirmation only |
| Disabled | `apex-disabled` + muted text | Joined, Sold Out, Ended, Insufficient Points |

Button rules:

- Primary CTA must be singular per visible section.
- Buttons use ApeX product shapes: rounded, compact, confident.
- Disabled buttons must explain why.
- Prediction buttons must use `Predict` language, not betting terms.

## 9. Interaction Patterns

Use ApeX-style product interactions:

| Pattern | Rule |
| --- | --- |
| Tabs | Use for stages, user center, records, prediction rounds |
| Dropdown | Use for match selector |
| Modal | Use for prediction confirmation and reward redemption warning |
| Tooltip | Use for market price, cut line, estimated pool share |
| Inline Status | Use for Alive, At Risk, Eliminated, Submitted, Locked |
| Progress | Use for tasks, survival cut line, stage timeline |

Interaction rules:

- Do not create game-like interactions that feel like casino mechanics.
- Prediction confirmation must show cost, remaining balance, and irreversible submission.
- Reward redemption must warn that spending points may affect leaderboard/survival.

## 10. Information Hierarchy

Recommended hierarchy:

1. Campaign Banner: ApeX-branded campaign identity, countdown, one main CTA.
2. My Status: registration, points, rank, survival status, next best action.
3. Prize / Survival Progress: final pool, alive users, cut line, current stage.
4. Prediction Market: next available matches and selected match prediction.
5. Tasks: how to earn points if blocked or underfunded.
6. Leaderboard: rank pressure, cut-line delta, next-rank delta.
7. User Center: prediction history, point history, exchange history.
8. Reward Shop: redemption options and affordability.
9. Share Card: milestone-driven sharing.
10. Terms: collapsed rules and risk control.

Hierarchy rules:

- User state comes before generic rules.
- Prediction action comes before full education.
- Schedule is supportive, not a primary destination.
- Reward Shop should not appear before users understand how to earn points.

## 11. Activity Banner Rules

The banner should look like an ApeX product campaign banner, not a World Cup poster.

Required elements:

| Element | Rule |
| --- | --- |
| ApeX logo/brand | Visible and dominant |
| Campaign title | `World Cup Survival Challenge` or equivalent |
| Subtitle | Explain Prediction Spot activity in one sentence |
| Countdown | Compact product-style countdown |
| CTA | State-aware: Login, Register +100 Points, Predict Next Match |
| Share | Secondary |
| Risk notice | Small and restrained |

Avoid:

- Stadium backgrounds.
- Football grass backgrounds.
- Large player collages.
- Broadcast/sports news headline layouts.
- Heavy trophy/gold hero art.

Allowed:

- Subtle trophy icon.
- Small match/stage chips.
- Abstract market/probability lines.
- ApeX black/yellow product surface.

## 12. Leaderboard Rules

Leaderboard should create trading-campaign pressure, not casino competition.

| Element | Rule |
| --- | --- |
| My Rank | Always visible at top of leaderboard and repeated in status area |
| Points | Primary metric |
| Cut Line Delta | Show how far user is from survival threshold |
| Next Rank Delta | Show points needed to overtake next rank |
| Streak | Supportive, not decorative |
| Survival Badge | Alive / At Risk / Eliminated |
| Pagination | Required for full leaderboard |

Do not overuse medals, crowns, confetti, or trophy graphics.

## 13. Prediction Card Rules

Prediction card is a market card.

Required fields:

| Field | Rule |
| --- | --- |
| Event Name | Match names are allowed as context |
| Stage | Group Stage, Round of 16, Quarter Final, etc. |
| Status | Upcoming, Trading, Locked, Settling, Settled |
| Countdown | Time to lock or start |
| Pool | Current Prediction Points pool |
| Market Probability | Home / Draw / Away |
| Required Points | Cost for each outcome |
| User Balance | Show whether user can participate |
| Submitted State | Show chosen prediction and lock status |

Prediction button rules:

- Use equal visual weight for Home / Draw / Away.
- Active choice uses ApeX yellow.
- Show insufficient-points path: `Need 35 more points → View Tasks`.
- Confirmation modal must say: `Each match can only be predicted once. Submitted predictions cannot be changed.`

## 14. Survival Status Rules

Survival is core to the campaign, but it should be visualized through product metrics.

| Status | Visual | Meaning |
| --- | --- | --- |
| Alive Safe | Mint/yellow badge | Above current cut line |
| At Risk | Yellow warning badge | Near or below next cut line |
| Eliminated | Muted + danger badge | Not eligible for final pool |

Required survival metrics:

- Current stage.
- User percentile.
- Next cut line.
- Safety margin or points needed.
- Final pool eligibility.

Eliminated copy:

```txt
Eliminated from Final Pool.
You can still predict, earn points, and redeem rewards.
```

## 15. Reward Shop Rules

Reward Shop should feel like ApeX Rewards Hub, not a casino prize wall.

Reward groups:

| Group | Examples |
| --- | --- |
| Grand Rewards | Signed shirt, high-value prizes |
| Premium Perks | VIP3/VIP4 trial |
| Trading Credits | USDT contract/RWA experience credits |

Reward card rules:

- Show cost, stock, remaining quantity, and affordability.
- Show `You need X more points` when insufficient.
- Show redemption warning because spending points affects leaderboard and survival.
- Use ApeX product card style; avoid flashy prize carnival visuals.

## 16. Share Card Rules

Share card may be more campaign-like, but still ApeX-first.

Required elements:

| Element | Rule |
| --- | --- |
| ApeX logo | Mandatory |
| Campaign name | Clear but not oversized |
| Rank | Large |
| Points | Large |
| Win Rate | Based on prediction history |
| Current Streak | Small highlight |
| Invite Code | High contrast |
| QR | Clear scan area |

Share should be milestone-driven:

- First prediction submitted.
- 3-win streak.
- Top 50%.
- Survived a cut.
- Final pool eligible.

## 17. Mobile Rules

Mobile page must prioritize action over explanation.

Recommended mobile hierarchy:

1. Compact ApeX Banner.
2. My Status.
3. Next Best Action.
4. Next Match Prediction.
5. Earn Points Tasks.
6. Survival Cut Line.
7. Rewards Preview.
8. Leaderboard Preview.
9. My Records.
10. Rules / Terms Accordion.

Mobile rules:

- Minimum tap target: 44px.
- No full-width stadium image.
- No horizontal table unless clearly scrollable.
- Prediction actions must be visible without excessive scrolling.
- Countdown should compress to `Ends in 17D 12H 33M` if space is tight.

## 18. Design Tokens

```ts
export const apexCampaignTokens = {
  brandWeight: {
    apex: 70,
    worldCup: 20,
    campaign: 10,
  },
  color: {
    black: "#000000",
    ink: "#08090B",
    panel: "#101113",
    panelSoft: "#17181B",
    line: "#2B2D31",
    lineSoft: "#1F2024",
    yellow: "#FFDD3D",
    yellowSoft: "#C6A92E",
    gold: "#D9BD72",
    mint: "#8CFFB8",
    white: "#F4F4F2",
    text: "#C8C8C2",
    muted: "#7E8087",
    disabled: "#3A3A3A",
    danger: "#E15C5C",
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    hero: "24px",
    pill: "999px",
  },
  spacing: {
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    8: "32px",
    10: "40px",
    14: "56px",
  },
  shadow: {
    activeYellow: "0 0 24px rgba(255, 221, 61, 0.20)",
    panel: "0 16px 48px rgba(0, 0, 0, 0.45)",
  },
  border: {
    default: "1px solid #2B2D31",
    active: "1px solid #FFDD3D",
    subtle: "1px solid #1F2024",
  },
};
```

## 19. Campaign Type Mapping

| Campaign | Primary Pattern | World Cup / Theme Usage |
| --- | --- | --- |
| World Cup Survival Challenge | Prediction + Survival + Reward Shop | Match names, flags, stages, small trophy accents |
| Prediction Battle Royale | Rounds + Leaderboard + Event Markets | Battle language, no casino visuals |
| Event Contract Campaign | Market Cards + Settlement + Terms | Probability and settlement first |
| Trading Competition | Leaderboard + Volume Tasks + Rewards | Data-heavy, least decorative |
| Reward Campaign | Task Center + Reward Shop + Share | ApeX Rewards Hub style |

## 20. Source Notes

This system is based on ApeX website/product references and local campaign screenshots, but this updated direction intentionally reduces World Cup visual weight. The reusable rule is:

```txt
If a design decision conflicts between ApeX product style and World Cup theme, choose ApeX.
```
