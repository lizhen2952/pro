export interface Background {
  id: number;
  name: string;
  description: string;
  attributes: {
    intelligence: number;
    literary_talent: number;
    integrity: number;
    connections: number;
    endurance: number;
  };
  money: {
    silver: number;
    copper: number;
  };
  factions: {
    yan_faction: number;
    qing_faction: number;
    inner_court: number;
    emperor: number;
  };
  specialTalent: string;
  officialRank?: string;
}

export const backgrounds: Background[] = [
  {
    id: 1,
    name: '寒门学子',
    description: '你出身农家，全靠刻苦读书考中进士。无钱无势，但文采扎实。',
    attributes: { intelligence: 55, literary_talent: 60, integrity: 55, connections: 45, endurance: 50 },
    money: { silver: 10, copper: 200 },
    factions: { yan_faction: 40, qing_faction: 60, inner_court: 20, emperor: 40 },
    specialTalent: '每月俸禄可多领2石米'
  },
  {
    id: 2,
    name: '官宦世家',
    description: '你出身低级官员家庭，从小耳濡目染官场规矩。',
    attributes: { intelligence: 55, literary_talent: 45, integrity: 45, connections: 60, endurance: 55 },
    money: { silver: 50, copper: 1000 },
    factions: { yan_faction: 50, qing_faction: 50, inner_court: 30, emperor: 40 },
    specialTalent: '每月可免费获得一条官场流言'
  },
  {
    id: 3,
    name: '商贾之家',
    description: '你父亲是徽州富商，花了大笔银子为你捐了个监生。',
    attributes: { intelligence: 50, literary_talent: 40, integrity: 40, connections: 55, endurance: 55 },
    money: { silver: 200, copper: 5000 },
    factions: { yan_faction: 60, qing_faction: 30, inner_court: 40, emperor: 30 },
    specialTalent: '经商获利+20%'
  },
  {
    id: 4,
    name: '勋贵旁支',
    description: '你祖上是开国功臣，虽已没落，但余荫尚存。',
    attributes: { intelligence: 45, literary_talent: 40, integrity: 50, connections: 55, endurance: 50 },
    money: { silver: 30, copper: 800 },
    factions: { yan_faction: 40, qing_faction: 40, inner_court: 50, emperor: 50 },
    specialTalent: '锦衣卫查案时网开一面'
  },
  {
    id: 5,
    name: '皇族宗室',
    description: '你是远支宗室，按律不得参政，但嘉靖破例让你入仕。',
    attributes: { intelligence: 40, literary_talent: 50, integrity: 50, connections: 60, endurance: 40 },
    money: { silver: 100, copper: 2000 },
    factions: { yan_faction: 30, qing_faction: 30, inner_court: 60, emperor: 70 },
    specialTalent: '皇帝每月可能召见一次'
  },
  {
    id: 6,
    name: '道士出身',
    description: '你本是白云观道士，因进献丹药得宠，被赐还俗入仕。',
    attributes: { intelligence: 55, literary_talent: 65, integrity: 45, connections: 35, endurance: 50 },
    money: { silver: 15, copper: 500 },
    factions: { yan_faction: 50, qing_faction: 20, inner_court: 70, emperor: 60 },
    specialTalent: '可炼制初级丹药，青词写作水平+30%'
  },
  {
    id: 7,
    name: '锦衣卫子弟',
    description: '你父亲是锦衣卫千户，你以荫监身份入仕，转任工部。',
    attributes: { intelligence: 55, literary_talent: 35, integrity: 35, connections: 55, endurance: 50 },
    money: { silver: 40, copper: 1000 },
    factions: { yan_faction: 60, qing_faction: 20, inner_court: 80, emperor: 50 },
    specialTalent: '可调用低级锦衣卫情报网'
  },
  {
    id: 8,
    name: '边关武弁',
    description: '你本是宣府镇的武举人，因战功被调入京师转任文官。',
    attributes: { intelligence: 45, literary_talent: 35, integrity: 55, connections: 55, endurance: 65 },
    money: { silver: 25, copper: 300 },
    factions: { yan_faction: 50, qing_faction: 40, inner_court: 30, emperor: 50 },
    specialTalent: '可招募边军退伍兵为家丁',
    officialRank: '工部营缮清吏司主事'
  },
  {
    id: 9,
    name: '胥吏出身',
    description: '你从工部书吏做起，因精通工程计算被破格提拔为主事。',
    attributes: { intelligence: 60, literary_talent: 30, integrity: 45, connections: 60, endurance: 60 },
    money: { silver: 80, copper: 2000 },
    factions: { yan_faction: 70, qing_faction: 20, inner_court: 40, emperor: 30 },
    specialTalent: '精通工程贪腐手法'
  },
  {
    id: 10,
    name: '海商子弟',
    description: '你父亲是往返日本、吕宋的大海商，与倭寇有千丝万缕联系。',
    attributes: { intelligence: 60, literary_talent: 40, integrity: 30, connections: 60, endurance: 50 },
    money: { silver: 300, copper: 10000 },
    factions: { yan_faction: 70, qing_faction: 10, inner_court: 30, emperor: 20 },
    specialTalent: '可通过海商渠道购买违禁品'
  },
  {
    id: 11,
    name: '书院才子',
    description: '你师从王艮（泰州学派），心学传人，以气节自许。',
    attributes: { intelligence: 45, literary_talent: 65, integrity: 70, connections: 55, endurance: 40 },
    money: { silver: 5, copper: 100 },
    factions: { yan_faction: 10, qing_faction: 80, inner_court: 10, emperor: 30 },
    specialTalent: '每月可免费获得清流内部情报'
  },
  {
    id: 12,
    name: '前朝遗孤',
    description: '你父亲是夏言（被严嵩害死的首辅）的故吏，你隐姓埋名考中进士，只为复仇。',
    attributes: { intelligence: 65, literary_talent: 55, integrity: 50, connections: 40, endurance: 70 },
    money: { silver: 15, copper: 400 },
    factions: { yan_faction: 0, qing_faction: 70, inner_court: 20, emperor: 30 },
    specialTalent: '调查严党犯罪线索成功率+40%'
  }
];
