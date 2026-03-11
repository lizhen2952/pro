import { useState } from 'react';
import { backgrounds } from '../data/backgrounds';
import { BookOpen, User, Scroll } from 'lucide-react';

interface CharacterCreationProps {
  onComplete: (name: string, courtesyName: string, backgroundId: number) => void;
}

export default function CharacterCreation({ onComplete }: CharacterCreationProps) {
  const [step, setStep] = useState<'name' | 'background'>('name');
  const [name, setName] = useState('');
  const [courtesyName, setCourtesyName] = useState('');
  const [selectedBackground, setSelectedBackground] = useState<number | null>(null);
  const [showingDetail, setShowingDetail] = useState<number | null>(null);

  const handleNameSubmit = () => {
    if (name && courtesyName) {
      setStep('background');
    }
  };

  const handleBackgroundSelect = () => {
    if (selectedBackground !== null) {
      onComplete(name, courtesyName, selectedBackground);
    }
  };

  const selectedBg = selectedBackground !== null ? backgrounds.find(b => b.id === selectedBackground) : null;

  if (step === 'name') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-amber-900 to-yellow-900 flex items-center justify-center p-6">
        <div className="bg-amber-50 rounded-lg shadow-2xl max-w-2xl w-full p-12 border-4 border-amber-800">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-red-900 mb-4" style={{ fontFamily: 'serif' }}>
              大明·嘉靖三十年
            </h1>
            <h2 className="text-3xl text-amber-900 mb-2" style={{ fontFamily: 'serif' }}>
              宦海沉浮录
            </h2>
            <div className="w-24 h-1 bg-red-800 mx-auto mt-4"></div>
          </div>

          <div className="space-y-6 mt-12">
            <div>
              <label className="flex items-center text-lg text-gray-800 mb-2 font-medium">
                <User className="w-5 h-5 mr-2 text-red-800" />
                姓名
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-amber-800 rounded bg-white text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-red-800"
                placeholder="请输入姓名（如：张三）"
              />
            </div>

            <div>
              <label className="flex items-center text-lg text-gray-800 mb-2 font-medium">
                <Scroll className="w-5 h-5 mr-2 text-red-800" />
                字
              </label>
              <input
                type="text"
                value={courtesyName}
                onChange={(e) => setCourtesyName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-amber-800 rounded bg-white text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-red-800"
                placeholder="请输入字（如：子明）"
              />
            </div>

            <button
              onClick={handleNameSubmit}
              disabled={!name || !courtesyName}
              className="w-full bg-red-800 hover:bg-red-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-lg text-xl font-bold transition-colors shadow-lg"
            >
              下一步：选择出身
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-amber-900 to-yellow-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-amber-50 rounded-lg shadow-2xl p-8 border-4 border-amber-800">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-red-900 mb-2" style={{ fontFamily: 'serif' }}>
              {name}·{courtesyName}
            </h2>
            <p className="text-amber-800 text-lg">请选择你的家世背景</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {backgrounds.map((bg) => (
              <div
                key={bg.id}
                onClick={() => setSelectedBackground(bg.id)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedBackground === bg.id
                    ? 'border-red-800 bg-red-50 shadow-lg'
                    : 'border-amber-600 bg-white hover:border-red-600 hover:shadow-md'
                }`}
              >
                <h3 className="font-bold text-lg text-gray-900 mb-2">{bg.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{bg.description}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowingDetail(showingDetail === bg.id ? null : bg.id);
                  }}
                  className="text-sm text-red-800 hover:text-red-900 flex items-center"
                >
                  <BookOpen className="w-4 h-4 mr-1" />
                  {showingDetail === bg.id ? '收起详情' : '查看详情'}
                </button>
              </div>
            ))}
          </div>

          {selectedBg && (
            <div className="bg-white border-2 border-amber-800 rounded-lg p-6 mb-6">
              <h3 className="text-2xl font-bold text-red-900 mb-4">{selectedBg.name}</h3>
              <p className="text-gray-700 mb-4">{selectedBg.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">初始属性</h4>
                  <div className="space-y-1 text-sm">
                    <p>智谋：{selectedBg.attributes.intelligence}</p>
                    <p>文采：{selectedBg.attributes.literary_talent}</p>
                    <p>良知：{selectedBg.attributes.integrity}</p>
                    <p>人脉：{selectedBg.attributes.connections}</p>
                    <p>隐忍：{selectedBg.attributes.endurance}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">派系好感</h4>
                  <div className="space-y-1 text-sm">
                    <p>严党：{selectedBg.factions.yan_faction}</p>
                    <p>清流：{selectedBg.factions.qing_faction}</p>
                    <p>内廷：{selectedBg.factions.inner_court}</p>
                    <p>皇帝：{selectedBg.factions.emperor}</p>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-bold text-gray-900 mb-2">初始资产</h4>
                <p className="text-sm">白银：{selectedBg.money.silver}两 铜钱：{selectedBg.money.copper}文</p>
              </div>

              <div className="bg-amber-50 p-3 rounded">
                <h4 className="font-bold text-red-800 mb-1">特殊天赋</h4>
                <p className="text-sm text-gray-700">{selectedBg.specialTalent}</p>
              </div>
            </div>
          )}

          <button
            onClick={handleBackgroundSelect}
            disabled={selectedBackground === null}
            className="w-full bg-red-800 hover:bg-red-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-lg text-xl font-bold transition-colors shadow-lg"
          >
            开始游戏
          </button>
        </div>
      </div>
    </div>
  );
}
