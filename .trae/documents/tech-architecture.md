## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React + TypeScript"] --> B["Zustand 状态管理"]
        B --> C["游戏核心逻辑"]
        B --> D["UI组件层"]
        D --> E["探方网格组件"]
        D --> F["状态栏组件"]
        D --> G["收藏册组件"]
        D --> H["特效组件"]
    end
    subgraph "数据层"
        I["LocalStorage"] --> J["最高记录"]
        I --> K["收藏册数据"]
    end
    C --> I
```

## 2. 技术说明

- **前端**：React@18 + TypeScript + Tailwind CSS + Vite
- **初始化工具**：vite-init (react-ts模板)
- **状态管理**：Zustand（游戏状态、收藏册状态）
- **后端**：无（纯前端游戏）
- **数据库**：LocalStorage（最高记录、收藏册数据持久化）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 游戏主页：难度选择、最高记录、收藏册入口 |
| `/game` | 游戏页面：探方网格、状态栏、游戏交互 |

## 4. 核心数据结构

### 4.1 格子数据模型

```typescript
type CellState = 'hidden' | 'revealed' | 'flagged';
type CellContent = 'empty' | 'mine' | 'artifact';
type ArtifactType = 'pottery' | 'coin' | 'porcelain';

interface Cell {
  row: number;
  col: number;
  state: CellState;
  content: CellContent;
  artifactType?: ArtifactType;
  adjacentMines: number;
}
```

### 4.2 游戏状态模型

```typescript
type Difficulty = 'beginner' | 'intermediate';
type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

interface GameState {
  difficulty: Difficulty;
  grid: Cell[][];
  rows: number;
  cols: number;
  mineCount: number;
  flagCount: number;
  revealedCount: number;
  status: GameStatus;
  startTime: number | null;
  elapsedTime: number;
}
```

### 4.3 收藏册与记录模型

```typescript
interface CollectionRecord {
  pottery: number;
  coin: number;
  porcelain: number;
}

interface BestRecord {
  beginner: number | null;
  intermediate: number | null;
}
```

## 5. 核心算法

### 5.1 网格生成
- 首次点击后才生成火药位置，确保首击安全
- 随机放置指定数量的火药，避开首击位置及其周围8格
- 计算每个非火药格子的相邻火药数

### 5.2 空白塌陷展开
- 点击相邻火药数为0的格子时，BFS递归展开所有连通的0格子
- 展开边界上显示数字的格子
- 每层展开带延迟动画，模拟塌陷效果

### 5.3 胜负判定
- 胜利：所有非火药格子都被揭示
- 失败：点击到火药格子

## 6. 文件结构

```
src/
├── components/
│   ├── GameGrid.tsx        # 探方网格主组件
│   ├── Cell.tsx            # 单个格子组件
│   ├── StatusBar.tsx       # 状态栏（计时器、文物数、火药数）
│   ├── CollectionPanel.tsx # 收藏册侧边面板
│   ├── ExplosionEffect.tsx # 爆炸震动+尘土特效
│   └── WinEffect.tsx       # 胜利特效
├── pages/
│   ├── Home.tsx            # 游戏主页
│   └── Game.tsx            # 游戏页面
├── hooks/
│   ├── useGame.ts          # 游戏核心逻辑Hook
│   └── useTimer.ts         # 计时器Hook
├── store/
│   ├── gameStore.ts        # 游戏状态（Zustand）
│   └── collectionStore.ts  # 收藏册状态（Zustand）
├── utils/
│   ├── gridGenerator.ts    # 网格生成算法
│   ├── floodFill.ts        # 空白塌陷展开算法
│   └── storage.ts          # LocalStorage读写
├── types/
│   └── game.ts             # 类型定义
├── App.tsx
└── main.tsx
```
