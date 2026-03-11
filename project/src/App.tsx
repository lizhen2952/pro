import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { backgrounds } from './data/backgrounds';
import CharacterCreation from './components/CharacterCreation';
import GameInterface from './components/GameInterface';
import { Player, GameState } from './types/game';

function App() {
  const [gamePhase, setGamePhase] = useState<'creation' | 'playing' | 'loading'>('loading');
  const [player, setPlayer] = useState<Player | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);

  useEffect(() => {
    checkExistingGame();
  }, []);

  const checkExistingGame = async () => {
    const savedPlayerId = localStorage.getItem('ming_player_id');

    if (savedPlayerId) {
      const { data: playerData } = await supabase
        .from('players')
        .select('*')
        .eq('id', savedPlayerId)
        .maybeSingle();

      if (playerData) {
        const { data: stateData } = await supabase
          .from('game_state')
          .select('*')
          .eq('player_id', savedPlayerId)
          .maybeSingle();

        if (stateData) {
          setPlayer(playerData);
          setGameState(stateData);
          setGamePhase('playing');
          return;
        }
      }
    }

    setGamePhase('creation');
  };

  const handleCharacterCreation = async (name: string, courtesyName: string, backgroundId: number) => {
    const background = backgrounds.find(b => b.id === backgroundId);
    if (!background) return;

    const { data: newPlayer, error: playerError } = await supabase
      .from('players')
      .insert({
        name,
        courtesy_name: courtesyName,
        background_id: backgroundId,
        background_name: background.name
      })
      .select()
      .single();

    if (playerError || !newPlayer) {
      console.error('Failed to create player:', playerError);
      return;
    }

    const { data: newState, error: stateError } = await supabase
      .from('game_state')
      .insert({
        player_id: newPlayer.id,
        intelligence: background.attributes.intelligence,
        literary_talent: background.attributes.literary_talent,
        integrity: background.attributes.integrity,
        connections: background.attributes.connections,
        endurance: background.attributes.endurance,
        silver: background.money.silver,
        copper: background.money.copper,
        official_rank: background.officialRank || '工部主事',
        yan_faction: background.factions.yan_faction,
        qing_faction: background.factions.qing_faction,
        inner_court: background.factions.inner_court,
        emperor: background.factions.emperor,
        special_talents: [background.specialTalent],
        current_year: 1551,
        current_month: 1
      })
      .select()
      .single();

    if (stateError || !newState) {
      console.error('Failed to create game state:', stateError);
      return;
    }

    localStorage.setItem('ming_player_id', newPlayer.id);
    setPlayer(newPlayer);
    setGameState(newState);
    setGamePhase('playing');
  };

  const handleStateUpdate = async (updates: Partial<GameState>) => {
    if (!gameState || !player) return;

    const { data: updatedState, error } = await supabase
      .from('game_state')
      .update(updates)
      .eq('id', gameState.id)
      .select()
      .single();

    if (error) {
      console.error('Failed to update game state:', error);
      return;
    }

    if (updatedState) {
      setGameState(updatedState);
    }
  };

  const handleNewGame = () => {
    localStorage.removeItem('ming_player_id');
    setPlayer(null);
    setGameState(null);
    setGamePhase('creation');
  };

  if (gamePhase === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-amber-900 to-yellow-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-200 mx-auto mb-4"></div>
          <p className="text-amber-100 text-xl">载入中...</p>
        </div>
      </div>
    );
  }

  if (gamePhase === 'creation') {
    return <CharacterCreation onComplete={handleCharacterCreation} />;
  }

  if (gamePhase === 'playing' && player && gameState) {
    return (
      <div>
        <GameInterface
          player={player}
          gameState={gameState}
          onStateUpdate={handleStateUpdate}
        />
        <button
          onClick={handleNewGame}
          className="fixed bottom-4 right-4 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg text-sm"
        >
          重新开始
        </button>
      </div>
    );
  }

  return null;
}

export default App;
