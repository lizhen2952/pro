import { useState, useEffect } from 'react';
import { GameState, Player, StoryEvent } from '../types/game';
import { supabase } from '../lib/supabase';
import { User, Coins, Calendar, TrendingUp, Heart, Users, Eye, Flame, Award } from 'lucide-react';
import { generateStoryEvent } from '../utils/storyEngine';

interface GameInterfaceProps {
  player: Player;
  gameState: GameState;
  onStateUpdate: (newState: Partial<GameState>) => void;
}

export default function GameInterface({ player, gameState, onStateUpdate }: GameInterfaceProps) {
  const [currentEvent, setCurrentEvent] = useState<StoryEvent | null>(null);
  const [showAttributes, setShowAttributes] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadNextEvent();
  }, []);

  const loadNextEvent = async () => {
    setIsLoading(true);
    const event = await generateStoryEvent(gameState, player);
    setCurrentEvent(event);
    setIsLoading(false);
  };

  const handleChoice = async (choiceId: number) => {
    if (!currentEvent) return;

    setIsLoading(true);

    const choice = currentEvent.choices.find(c => c.id === choiceId);
    if (!choice) return;

    await supabase.from('game_events').insert({
      player_id: player.id,
      event_type: currentEvent.title,
      event_description: currentEvent.description,
      choices_made: { choice_id: choiceId, choice_text: choice.text },
      consequences: {}
    });

    await new Promise(resolve => setTimeout(resolve, 500));

    loadNextEvent();
  };

  const AttributeBar = ({ label, value, max = 100, color }: { label: string; value: number; max?: number; color: string }) => (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-700 font-medium">{label}</span>
        <span className="text-gray-900 font-bold">{value}/{max}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full ${color}`}
          style={{ width: `${(value / max) * 100}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-amber-900 to-yellow-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-1">
            <div className="bg-amber-50 rounded-lg shadow-xl p-6 border-2 border-amber-800 sticky top-4">
              <div className="text-center mb-6 pb-4 border-b-2 border-amber-800">
                <div className="w-20 h-20 bg-gradient-to-br from-red-800 to-amber-800 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-red-900">{player.name}</h2>
                <p className="text-amber-800">字 {player.courtesy_name}</p>
                <p className="text-sm text-gray-600 mt-2">{player.background_name}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-700">
                    <Award className="w-4 h-4 mr-2 text-red-800" />
                    官职
                  </span>
                  <span className="font-bold text-gray-900">{gameState.official_rank}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-700">
                    <Calendar className="w-4 h-4 mr-2 text-red-800" />
                    时间
                  </span>
                  <span className="font-bold text-gray-900">
                    {gameState.current_year}年{gameState.current_month}月
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-700">
                    <Coins className="w-4 h-4 mr-2 text-yellow-600" />
                    财产
                  </span>
                  <span className="font-bold text-gray-900">
                    {gameState.silver}两{gameState.copper}文
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowAttributes(!showAttributes)}
                className="w-full bg-amber-800 hover:bg-amber-900 text-white py-2 rounded mb-4 transition-colors text-sm font-medium"
              >
                {showAttributes ? '收起属性' : '展开属性'}
              </button>

              {showAttributes && (
                <div className="space-y-2">
                  <h3 className="font-bold text-gray-900 mb-3 text-center border-b pb-2">五维属性</h3>
                  <AttributeBar label="智谋" value={gameState.intelligence} color="bg-blue-600" />
                  <AttributeBar label="文采" value={gameState.literary_talent} color="bg-purple-600" />
                  <AttributeBar label="良知" value={gameState.integrity} color="bg-green-600" />
                  <AttributeBar label="人脉" value={gameState.connections} color="bg-orange-600" />
                  <AttributeBar label="隐忍" value={gameState.endurance} color="bg-gray-600" />

                  <h3 className="font-bold text-gray-900 mb-3 mt-6 text-center border-b pb-2">派系好感</h3>
                  <AttributeBar label="严党" value={gameState.yan_faction} color="bg-red-700" />
                  <AttributeBar label="清流" value={gameState.qing_faction} color="bg-cyan-600" />
                  <AttributeBar label="内廷" value={gameState.inner_court} color="bg-indigo-600" />
                  <AttributeBar label="皇帝" value={gameState.emperor} color="bg-yellow-600" />

                  <h3 className="font-bold text-gray-900 mb-3 mt-6 text-center border-b pb-2">声望</h3>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-green-100 p-2 rounded">
                      <Eye className="w-4 h-4 mx-auto mb-1 text-green-700" />
                      <p className="text-gray-600">清誉</p>
                      <p className="font-bold text-green-800">{gameState.reputation}</p>
                    </div>
                    <div className="bg-red-100 p-2 rounded">
                      <Flame className="w-4 h-4 mx-auto mb-1 text-red-700" />
                      <p className="text-gray-600">恶名</p>
                      <p className="font-bold text-red-800">{gameState.infamy}</p>
                    </div>
                    <div className="bg-amber-100 p-2 rounded">
                      <Heart className="w-4 h-4 mx-auto mb-1 text-amber-700" />
                      <p className="text-gray-600">才名</p>
                      <p className="font-bold text-amber-800">{gameState.fame}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-amber-50 rounded-lg shadow-xl p-8 border-2 border-amber-800 min-h-[600px]">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-800 mx-auto mb-4"></div>
                    <p className="text-gray-600">剧情加载中...</p>
                  </div>
                </div>
              ) : currentEvent ? (
                <div>
                  <h2 className="text-3xl font-bold text-red-900 mb-6 text-center border-b-2 border-amber-800 pb-4">
                    {currentEvent.title}
                  </h2>

                  <div className="bg-white rounded-lg p-6 mb-8 border border-amber-600 shadow-inner">
                    <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-line">
                      {currentEvent.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">你的选择：</h3>
                    {currentEvent.choices.map((choice, index) => (
                      <button
                        key={choice.id}
                        onClick={() => handleChoice(choice.id)}
                        className="w-full text-left p-4 bg-white hover:bg-amber-50 border-2 border-amber-600 hover:border-red-800 rounded-lg transition-all shadow hover:shadow-lg group"
                      >
                        <div className="flex items-start">
                          <span className="flex-shrink-0 w-8 h-8 bg-red-800 group-hover:bg-red-900 text-white rounded-full flex items-center justify-center font-bold mr-3">
                            {index + 1}
                          </span>
                          <div className="flex-1">
                            <p className="text-gray-900 font-medium text-lg">{choice.text}</p>
                            {choice.consequence && (
                              <p className="text-sm text-gray-600 mt-1 italic">→ {choice.consequence}</p>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-600">等待剧情加载...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
