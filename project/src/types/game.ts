export interface Player {
  id: string;
  name: string;
  courtesy_name: string;
  background_id: number;
  background_name: string;
}

export interface GameState {
  id: string;
  player_id: string;
  intelligence: number;
  literary_talent: number;
  integrity: number;
  connections: number;
  endurance: number;
  silver: number;
  copper: number;
  official_rank: string;
  yan_faction: number;
  qing_faction: number;
  inner_court: number;
  emperor: number;
  reputation: number;
  infamy: number;
  fame: number;
  current_year: number;
  current_month: number;
  is_married: boolean;
  children_count: number;
  special_talents: string[];
}

export interface StoryEvent {
  title: string;
  description: string;
  choices: Choice[];
}

export interface Choice {
  id: number;
  text: string;
  consequence?: string;
}
