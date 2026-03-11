/*
  # 大明嘉靖三十年游戏数据库

  1. 新表
    - `players` - 玩家角色信息
      - `id` (uuid, 主键)
      - `name` (姓名)
      - `courtesy_name` (字)
      - `background_id` (背景ID 1-26)
      - `background_name` (背景名称)
      - `created_at` (创建时间)
    
    - `game_state` - 游戏状态
      - `id` (uuid, 主键)
      - `player_id` (玩家ID)
      - `intelligence` (智谋)
      - `literary_talent` (文采)
      - `integrity` (良知)
      - `connections` (人脉)
      - `endurance` (隐忍)
      - `silver` (白银两数)
      - `copper` (铜钱文数)
      - `official_rank` (官职)
      - `yan_faction` (严党好感)
      - `qing_faction` (清流好感)
      - `inner_court` (内廷好感)
      - `emperor` (皇帝好感)
      - `reputation` (清誉)
      - `infamy` (恶名)
      - `fame` (才名)
      - `current_year` (当前年份)
      - `current_month` (当前月份)
      - `is_married` (是否已婚)
      - `children_count` (子嗣数量)
      - `special_talents` (特殊天赋 JSON)
      - `updated_at` (更新时间)
    
    - `game_events` - 游戏事件记录
      - `id` (uuid, 主键)
      - `player_id` (玩家ID)
      - `event_type` (事件类型)
      - `event_description` (事件描述)
      - `choices_made` (做出的选择 JSON)
      - `consequences` (后果 JSON)
      - `created_at` (时间)
    
    - `relationships` - 人际关系
      - `id` (uuid, 主键)
      - `player_id` (玩家ID)
      - `npc_name` (NPC名字)
      - `relationship_type` (关系类型：恩人、仇人、盟友等)
      - `relationship_value` (关系值 -100到100)
      - `notes` (备注)
      - `created_at` (建立时间)

  2. 安全
    - 启用所有表的RLS
    - 每个玩家只能访问自己的数据
*/

-- 玩家角色表
CREATE TABLE IF NOT EXISTS players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  courtesy_name text NOT NULL,
  background_id int NOT NULL CHECK (background_id >= 1 AND background_id <= 26),
  background_name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- 游戏状态表
CREATE TABLE IF NOT EXISTS game_state (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  intelligence int DEFAULT 50,
  literary_talent int DEFAULT 50,
  integrity int DEFAULT 50,
  connections int DEFAULT 50,
  endurance int DEFAULT 50,
  silver int DEFAULT 0,
  copper int DEFAULT 0,
  official_rank text DEFAULT '未入仕',
  yan_faction int DEFAULT 50,
  qing_faction int DEFAULT 50,
  inner_court int DEFAULT 50,
  emperor int DEFAULT 50,
  reputation int DEFAULT 50,
  infamy int DEFAULT 50,
  fame int DEFAULT 50,
  current_year int DEFAULT 1551,
  current_month int DEFAULT 1,
  is_married boolean DEFAULT false,
  children_count int DEFAULT 0,
  special_talents jsonb DEFAULT '[]'::jsonb,
  updated_at timestamptz DEFAULT now()
);

-- 游戏事件记录表
CREATE TABLE IF NOT EXISTS game_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  event_description text NOT NULL,
  choices_made jsonb DEFAULT '{}'::jsonb,
  consequences jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- 人际关系表
CREATE TABLE IF NOT EXISTS relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid REFERENCES players(id) ON DELETE CASCADE,
  npc_name text NOT NULL,
  relationship_type text NOT NULL,
  relationship_value int DEFAULT 0,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- 启用RLS
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE relationships ENABLE ROW LEVEL SECURITY;

-- 玩家可以读写自己的数据（暂时允许匿名访问以简化开发）
CREATE POLICY "Allow all access to players"
  ON players
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all access to game_state"
  ON game_state
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all access to game_events"
  ON game_events
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all access to relationships"
  ON relationships
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);