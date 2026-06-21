import { defineStore } from 'pinia';

const terrainData = [
  {
    id: 'terrain_forest',
    category: 'terrain',
    name: '茂密森林',
    icon: '🌳',
    description: '郁郁葱葱的森林，树木高大挺拔，是木材和野果的主要来源地。林中栖息着各种野生动物，需要小心出没的捕食者。',
    rarity: 'common',
    terrainType: 'forest',
    resources: ['wood', 'food'],
    dangerLevel: 2,
    recommendedActions: ['chopWood', 'gatherFood', 'explore'],
    tags: ['木材', '食物', '动物栖息地'],
    metadata: { woodBonus: 1.3, foodBonus: 1.2 }
  },
  {
    id: 'terrain_mountain',
    category: 'terrain',
    name: '险峻山地',
    icon: '🏔️',
    description: '岩石裸露的山地地形，蕴含丰富的矿产资源。攀登较为困难，但山顶可能隐藏着珍贵的宝藏。',
    rarity: 'uncommon',
    terrainType: 'mountain',
    resources: ['stone', 'rare_minerals'],
    dangerLevel: 4,
    recommendedActions: ['mineStone', 'explore'],
    tags: ['石头', '矿藏', '危险'],
    metadata: { stoneBonus: 1.5, fallRisk: 0.2 }
  },
  {
    id: 'terrain_ocean',
    category: 'terrain',
    name: '蔚蓝海洋',
    icon: '🌊',
    description: '广阔无垠的大海，蕴藏着丰富的鱼类资源。海水可以通过淡化获得淡水，但深海区域存在未知的危险。',
    rarity: 'common',
    terrainType: 'ocean',
    resources: ['food', 'water'],
    dangerLevel: 3,
    recommendedActions: ['gatherFood', 'collectWater'],
    tags: ['鱼类', '海水', '神秘'],
    metadata: { fishBonus: 1.4, desalinationAvailable: true }
  },
  {
    id: 'terrain_camp',
    category: 'terrain',
    name: '生存营地',
    icon: '🏠',
    description: '你亲手建立的生存基地，拥有庇护所和存储设施。安全的休息场所，可在此恢复体力和整理资源。',
    rarity: 'common',
    terrainType: 'camp',
    resources: ['safety'],
    dangerLevel: 0,
    recommendedActions: ['buildShelter', 'craftTools', 'rest'],
    tags: ['安全', '基地', '建设'],
    metadata: { restBonus: 1.5, craftingStation: true }
  },
  {
    id: 'terrain_beach',
    category: 'terrain',
    name: '金色沙滩',
    icon: '🏖️',
    description: '柔软的沙滩延伸至海边，海浪冲上来的贝壳和漂流物中可能藏有有用的资源。适合晒盐和捕鱼。',
    rarity: 'uncommon',
    terrainType: 'beach',
    resources: ['food', 'salt', 'driftwood'],
    dangerLevel: 1,
    recommendedActions: ['gatherFood', 'collectWater'],
    tags: ['海滩', '资源丰富', '安全'],
    metadata: { saltProduction: true, shellCollection: true }
  },
  {
    id: 'terrain_cave',
    category: 'terrain',
    name: '幽暗洞穴',
    icon: '🕳️',
    description: '深不见底的洞穴，里面漆黑一片。洞穴中可能蕴藏着稀有的矿石和古老的秘密，但也栖息着危险的生物。',
    rarity: 'rare',
    terrainType: 'cave',
    resources: ['stone', 'rare_minerals', 'treasure'],
    dangerLevel: 5,
    recommendedActions: ['mineStone', 'explore'],
    tags: ['洞穴', '宝藏', '高风险高回报'],
    metadata: { treasureChance: 0.3, rareMineralChance: 0.4 }
  },
  {
    id: 'terrain_river',
    category: 'terrain',
    name: '清澈河流',
    icon: '🏞️',
    description: '从山间流淌而下的淡水河，河水清澈见底。河岸两旁生长着可食用的植物，河中有丰富的鱼类。',
    rarity: 'uncommon',
    terrainType: 'river',
    resources: ['water', 'food'],
    dangerLevel: 2,
    recommendedActions: ['collectWater', 'gatherFood'],
    tags: ['淡水', '鱼类', '生命之源'],
    metadata: { waterPurity: 0.95, fishPopulation: 1.3 }
  },
  {
    id: 'terrain_plain',
    category: 'terrain',
    name: '开阔平原',
    icon: '🌾',
    description: '一望无际的草原，适合种植作物和放牧。视野开阔，便于发现危险，但也缺少遮蔽物。',
    rarity: 'common',
    terrainType: 'plain',
    resources: ['food', 'plant_fiber'],
    dangerLevel: 2,
    recommendedActions: ['gatherFood', 'explore'],
    tags: ['平原', '种植', '开阔'],
    metadata: { farmingPotential: 1.5, visibilityBonus: 1.4 }
  }
];

const eventData = [
  {
    id: 'event_berry_bush',
    category: 'event',
    name: '发现浆果丛',
    icon: '🫐',
    description: '在探索中发现了一大片成熟的浆果丛，这些浆果美味且营养丰富，可以补充大量食物。',
    rarity: 'common',
    eventType: 'resource',
    rewards: { food: 25 },
    risks: {},
    probability: 0.25,
    tags: ['食物', '丰收', '惊喜'],
    metadata: { berryType: '野生蓝莓', vitaminContent: '高' }
  },
  {
    id: 'event_wood_cache',
    category: 'event',
    name: '倒下的古树',
    icon: '🪵',
    description: '发现了一棵刚刚倒下的古树，树干粗壮，可以获取大量优质木材而无需砍伐。',
    rarity: 'uncommon',
    eventType: 'resource',
    rewards: { wood: 35 },
    risks: {},
    probability: 0.15,
    tags: ['木材', '省时', '好运'],
    metadata: { woodQuality: '高级', treeAge: '约120年' }
  },
  {
    id: 'event_stone_vein',
    category: 'event',
    name: '露天矿脉',
    icon: '💎',
    description: '发现了一处暴露在地表的优质矿脉，开采这里的石头比挖掘普通岩石效率高得多。',
    rarity: 'rare',
    eventType: 'resource',
    rewards: { stone: 40 },
    risks: {},
    probability: 0.1,
    tags: ['矿石', '富矿', '稀有'],
    metadata: { mineralType: '花岗岩', purity: '85%' }
  },
  {
    id: 'event_wild_beast',
    category: 'event',
    name: '遭遇野兽',
    icon: '🐗',
    description: '探索时突然遭遇一头凶猛的野兽！你在搏斗中受了些轻伤，但成功将其击退并获得了兽皮和肉。',
    rarity: 'uncommon',
    eventType: 'danger',
    rewards: { food: 15 },
    risks: { food: 10, water: 5 },
    probability: 0.15,
    tags: ['危险', '战斗', '高风险高回报'],
    metadata: { beastType: '野猪', combatDifficulty: '中等' }
  },
  {
    id: 'event_snake_encounter',
    category: 'event',
    name: '毒蛇袭击',
    icon: '🐍',
    description: '被草丛中窜出的毒蛇咬伤！需要消耗额外的食物和水来恢复伤势，下次探索要更加小心。',
    rarity: 'rare',
    eventType: 'danger',
    rewards: {},
    risks: { food: 20, water: 15 },
    probability: 0.1,
    tags: ['危险', '毒素', '损失'],
    metadata: { snakeType: '竹叶青', venomSeverity: '中等' }
  },
  {
    id: 'event_treasure_chest',
    category: 'event',
    name: '神秘宝箱',
    icon: '📦',
    description: '在一个隐蔽的角落发现了一个被遗弃的旧木箱！里面装满了前人留下的各类生存物资。',
    rarity: 'epic',
    eventType: 'treasure',
    rewards: { food: 30, water: 25, wood: 20, stone: 15 },
    risks: {},
    probability: 0.05,
    tags: ['宝藏', '惊喜', '重大发现'],
    metadata: { origin: '前探险者遗物', estimatedYear: '1980s' }
  },
  {
    id: 'event_hidden_spring',
    category: 'event',
    name: '隐秘泉水',
    icon: '⛲',
    description: '发现了一处从岩石缝隙中涌出的天然泉水，水质清冽甘甜，可以直接饮用且富含矿物质。',
    rarity: 'rare',
    eventType: 'resource',
    rewards: { water: 50 },
    risks: {},
    probability: 0.08,
    tags: ['水源', '高品质', '惊喜'],
    metadata: { waterType: '天然矿泉水', mineralContent: '丰富' }
  },
  {
    id: 'event_rainstorm',
    category: 'event',
    name: '暴风雨来袭',
    icon: '⛈️',
    description: '突然降临的暴风雨让探索变得困难，你匆忙躲避损失了一些物资，但也收集到了大量雨水。',
    rarity: 'uncommon',
    eventType: 'weather',
    rewards: { water: 40 },
    risks: { food: 10, wood: 5 },
    probability: 0.12,
    tags: ['天气', '损失与收获', '自然力量'],
    metadata: { stormDuration: '约2小时', rainfall: '大暴雨' }
  },
  {
    id: 'event_native_trader',
    category: 'event',
    name: '原住民商人',
    icon: '🧕',
    description: '遇到了一位友好的原住民商人，她用当地的特产与你交换了一些木材和石头。',
    rarity: 'legendary',
    eventType: 'encounter',
    rewards: { food: 20, water: 20 },
    risks: { wood: 15, stone: 10 },
    probability: 0.03,
    tags: ['交流', '贸易', '奇遇'],
    metadata: { traderOrigin: '海岛原住民部落', friendly: true }
  }
];

const creatureData = [
  {
    id: 'creature_rabbit',
    category: 'creature',
    name: '丛林野兔',
    icon: '🐇',
    description: '体型小巧的野兔，生性胆小但数量众多。肉质鲜美，皮毛也可以制作简单的保暖用品。',
    rarity: 'common',
    creatureType: 'animal',
    hostile: false,
    drops: ['食物', '兔毛'],
    habitat: ['forest', 'plain'],
    tags: ['温和', '食物来源', '常见'],
    metadata: { speed: '快', catchDifficulty: '中等', nutritionValue: 8 }
  },
  {
    id: 'creature_wild_boar',
    category: 'creature',
    name: '凶猛野猪',
    icon: '🐗',
    description: '体型庞大的野猪，长着锋利的獠牙。具有攻击性，但击败后可以获得大量肉类和皮革。',
    rarity: 'uncommon',
    creatureType: 'animal',
    hostile: true,
    drops: ['大量食物', '兽皮', '獠牙'],
    habitat: ['forest', 'mountain'],
    tags: ['危险', '高回报', '需要工具'],
    metadata: { strength: '强', aggression: 7, lootValue: 10 }
  },
  {
    id: 'creature_snake',
    category: 'creature',
    name: '剧毒竹叶青',
    icon: '🐍',
    description: '栖息在草丛和树上的毒蛇，通体碧绿不易察觉。毒液可以麻痹猎物，遇到时务必小心。',
    rarity: 'uncommon',
    creatureType: 'animal',
    hostile: true,
    drops: ['蛇毒', '蛇皮'],
    habitat: ['forest', 'river'],
    tags: ['剧毒', '隐蔽', '危险'],
    metadata: { venomPotency: 8, detectionDifficulty: '高', lootValue: 6 }
  },
  {
    id: 'creature_coconut_crab',
    category: 'creature',
    name: '巨型椰子蟹',
    icon: '🦀',
    description: '体型巨大的陆生蟹，以椰子为食。蟹壳坚硬如盔甲，但蟹肉极其鲜美且营养丰富。',
    rarity: 'rare',
    creatureType: 'animal',
    hostile: false,
    drops: ['高级食物', '蟹壳'],
    habitat: ['beach', 'forest'],
    tags: ['稀有', '美食', '海岸栖息'],
    metadata: { shellHardness: 9, catchDifficulty: '中等', nutritionValue: 10 }
  },
  {
    id: 'creature_tropical_fish',
    category: 'creature',
    name: '热带鱼群',
    icon: '🐠',
    description: '色彩斑斓的热带鱼在浅水区成群游动。易于捕捉，是稳定的蛋白质来源。',
    rarity: 'common',
    creatureType: 'fish',
    hostile: false,
    drops: ['食物'],
    habitat: ['ocean', 'river'],
    tags: ['常见', '食物', '易捕捉'],
    metadata: { population: '大量', catchDifficulty: '低', nutritionValue: 7 }
  },
  {
    id: 'creature_parrot',
    category: 'creature',
    name: '炫彩鹦鹉',
    icon: '🦜',
    description: '羽毛艳丽的大型鹦鹉，极其聪明，能够模仿简单的声音。虽然不能直接食用，但可以作为信号伙伴。',
    rarity: 'rare',
    creatureType: 'bird',
    hostile: false,
    drops: ['羽毛', '信号帮助'],
    habitat: ['forest', 'plain'],
    tags: ['稀有', '聪明', '有用伙伴'],
    metadata: { intelligence: 9, tamingPotential: '高', utilityValue: 8 }
  },
  {
    id: 'creature_giant_spider',
    category: 'creature',
    name: '洞穴巨蛛',
    icon: '🕷️',
    description: '栖息在幽暗洞穴中的巨型蜘蛛，结出的蛛网坚韧无比。攻击性极强，毒液可以造成严重伤害。',
    rarity: 'epic',
    creatureType: 'monster',
    hostile: true,
    drops: ['坚韧蛛丝', '毒液', '蛛壳'],
    habitat: ['cave', 'mountain'],
    tags: ['极度危险', 'boss级', '稀有掉落'],
    metadata: { strength: 9, aggression: 10, lootValue: 12 }
  },
  {
    id: 'creature_sea_turtle',
    category: 'creature',
    name: '古老海龟',
    icon: '🐢',
    description: '据说已经在这片海域生活了上百年的巨大海龟。行动缓慢但龟壳坚不可摧，是吉祥的象征。',
    rarity: 'legendary',
    creatureType: 'animal',
    hostile: false,
    drops: ['智慧指引', '稀有材料'],
    habitat: ['ocean', 'beach'],
    tags: ['传说', '吉祥', '神秘存在'],
    metadata: { estimatedAge: '约200岁', wisdomLevel: '极高', specialAbility: '指引方向' }
  }
];

export default defineStore('archive', {
  state: () => ({
    terrains: terrainData.map(t => ({ ...t, discovered: false, discoveredAt: null, discoveryCount: 0 })),
    events: eventData.map(e => ({ ...e, discovered: false, discoveredAt: null, discoveryCount: 0 })),
    creatures: creatureData.map(c => ({ ...c, discovered: false, discoveredAt: null, discoveryCount: 0 })),
    exploredCells: [],
    explorationHistory: []
  }),

  getters: {
    allEntries: (state) => {
      return [...state.terrains, ...state.events, ...state.creatures];
    },
    discoveredEntries: (state) => {
      return [...state.terrains, ...state.events, ...state.creatures].filter(e => e.discovered);
    },
    discoveredCount: (state) => {
      return [...state.terrains, ...state.events, ...state.creatures].filter(e => e.discovered).length;
    },
    totalCount: (state) => {
      return state.terrains.length + state.events.length + state.creatures.length;
    },
    discoveredTerrains: (state) => state.terrains.filter(t => t.discovered),
    discoveredEvents: (state) => state.events.filter(e => e.discovered),
    discoveredCreatures: (state) => state.creatures.filter(c => c.discovered),
    discoveryProgress: (state) => {
      const total = state.terrains.length + state.events.length + state.creatures.length;
      const discovered = [...state.terrains, ...state.events, ...state.creatures].filter(e => e.discovered).length;
      return Math.round((discovered / total) * 100);
    },
    getTerrainByType: (state) => (terrainType) => {
      return state.terrains.find(t => t.terrainType === terrainType);
    },
    searchEntries: (state) => (keyword, category = null, rarity = null) => {
      let entries = [...state.terrains, ...state.events, ...state.creatures];
      if (category) {
        entries = entries.filter(e => e.category === category);
      }
      if (rarity) {
        entries = entries.filter(e => e.rarity === rarity);
      }
      if (keyword) {
        const kw = keyword.toLowerCase();
        entries = entries.filter(e =>
          e.name.toLowerCase().includes(kw) ||
          e.description.toLowerCase().includes(kw) ||
          e.tags.some(t => t.toLowerCase().includes(kw))
        );
      }
      return entries;
    }
  },

  actions: {
    discoverTerrain(terrainType) {
      const terrain = this.terrains.find(t => t.terrainType === terrainType);
      if (terrain && !terrain.discovered) {
        terrain.discovered = true;
        terrain.discoveredAt = new Date().toISOString();
        terrain.discoveryCount = 1;
        return { newlyDiscovered: true, entry: terrain };
      } else if (terrain) {
        terrain.discoveryCount++;
      }
      return { newlyDiscovered: false, entry: terrain };
    },

    discoverEvent(eventId) {
      const event = this.events.find(e => e.id === eventId);
      if (event && !event.discovered) {
        event.discovered = true;
        event.discoveredAt = new Date().toISOString();
        event.discoveryCount = 1;
        return { newlyDiscovered: true, entry: event };
      } else if (event) {
        event.discoveryCount++;
      }
      return { newlyDiscovered: false, entry: event };
    },

    discoverCreature(creatureId) {
      const creature = this.creatures.find(c => c.id === creatureId);
      if (creature && !creature.discovered) {
        creature.discovered = true;
        creature.discoveredAt = new Date().toISOString();
        creature.discoveryCount = 1;
        return { newlyDiscovered: true, entry: creature };
      } else if (creature) {
        creature.discoveryCount++;
      }
      return { newlyDiscovered: false, entry: creature };
    },

    recordCellExploration(cellIndex, terrainType, findings) {
      this.exploredCells.push({
        cellIndex,
        terrainType,
        exploredAt: new Date().toISOString(),
        findings
      });
      this.explorationHistory.push({
        cellIndex,
        terrainType,
        findings,
        timestamp: Date.now()
      });
    },

    getTaskRecommendations(resources, mapGrid) {
      const recommendations = [];
      const discoveredTerrains = this.terrains.filter(t => t.discovered);
      const discoveredEvents = this.events.filter(e => e.discovered);
      const discoveredCreatures = this.creatures.filter(c => c.discovered);

      if (resources.food < 30) {
        const foodTerrain = discoveredTerrains.find(t => t.resources.includes('food'));
        recommendations.push({
          id: 'task_low_food',
          title: '紧急补充食物',
          description: '食物储备不足，需要尽快采集。',
          priority: 'high',
          reason: `食物库存低于安全线，根据图鉴${foodTerrain ? `"${foodTerrain.name}"盛产食物` : '探索森林或平原区域可获取食物'}，建议优先行动。`,
          expectedRewards: { food: 20 },
          relatedArchiveIds: foodTerrain ? [foodTerrain.id] : []
        });
      }

      if (resources.water < 30) {
        const waterTerrain = discoveredTerrains.find(t => t.resources.includes('water'));
        recommendations.push({
          id: 'task_low_water',
          title: '收集淡水',
          description: '淡水即将耗尽，必须立即补给。',
          priority: 'high',
          reason: `淡水资源告急，${waterTerrain ? `"${waterTerrain.name}"是可靠的淡水来源` : '建议前往河流或海洋区域获取淡水'}。`,
          expectedRewards: { water: 30 },
          relatedArchiveIds: waterTerrain ? [waterTerrain.id] : []
        });
      }

      if (discoveredCreatures.length > 0) {
        const hostileCreatures = discoveredCreatures.filter(c => c.hostile);
        if (hostileCreatures.length > 0 && resources.wood >= 20 && resources.stone >= 10) {
          recommendations.push({
            id: 'task_craft_weapons',
            title: '制作防身武器',
            description: '岛上存在危险生物，需要制作武器自保。',
            priority: 'medium',
            reason: `图鉴记录了${hostileCreatures.length}种敌对生物，携带武器探索更安全。`,
            requiredResources: { wood: 20, stone: 10 },
            relatedArchiveIds: hostileCreatures.map(c => c.id)
          });
        }
      }

      const unexploredCells = mapGrid.filter(c => !c.explored);
      if (unexploredCells.length > 0) {
        const caveTerrain = this.terrains.find(t => t.terrainType === 'cave');
        if (caveTerrain && !caveTerrain.discovered) {
          recommendations.push({
            id: 'task_explore_cave',
            title: '寻找洞穴入口',
            description: '探索未知区域，寻找传说中的洞穴。',
            priority: 'medium',
            reason: '图鉴中记载的"幽暗洞穴"蕴含稀有资源和宝藏，值得冒险探索。',
            relatedArchiveIds: ['terrain_cave']
          });
        }
      }

      const treasureEvent = this.events.find(e => e.id === 'event_treasure_chest');
      if (treasureEvent && treasureEvent.discovered && treasureEvent.discoveryCount < 3) {
        recommendations.push({
          id: 'task_find_more_treasure',
          title: '继续搜寻宝藏',
          description: '此前发现过宝箱，继续探索可能找到更多。',
          priority: 'low',
          reason: `已发现神秘宝箱${treasureEvent.discoveryCount}次，根据岛屿环境分析，应该还有更多前人遗物。`,
          relatedArchiveIds: ['event_treasure_chest']
        });
      }

      const legendaryTurtle = this.creatures.find(c => c.id === 'creature_sea_turtle');
      if (legendaryTurtle && !legendaryTurtle.discovered) {
        recommendations.push({
          id: 'task_find_turtle',
          title: '寻找传说海龟',
          description: '寻找传说中的古老海龟获得指引。',
          priority: 'low',
          reason: '图鉴记载古老海龟能指引方向，在海边多留意可能会遇到。',
          relatedArchiveIds: ['creature_sea_turtle']
        });
      }

      return recommendations.sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
    },

    getMapHints(mapGrid) {
      const hints = [];
      mapGrid.forEach((cell, index) => {
        const terrain = this.terrains.find(t => t.terrainType === cell.type);
        const cellHint = {
          cellIndex: index,
          terrainType: cell.type,
          hints: []
        };

        if (cell.explored && terrain) {
          cellHint.hints.push(`已探索 ${terrain.name}`);
          if (terrain.dangerLevel > 3) {
            cellHint.dangerWarning = `危险等级：${terrain.dangerLevel}/5，谨慎前往`;
          }
          if (terrain.resources.length > 0) {
            const resourceNames = terrain.resources.map(r => {
              const map = { wood: '木材', stone: '石头', food: '食物', water: '淡水' };
              return map[r] || r;
            }).filter(Boolean);
            if (resourceNames.length > 0) {
              cellHint.resourceTip = `盛产：${resourceNames.join('、')}`;
            }
          }
        } else if (!cell.explored) {
          const adjacentTypes = this.getAdjacentCellTypes(index, mapGrid);
          const exploredAdjacent = adjacentTypes.filter(t => {
            const adjCell = mapGrid[t.index];
            return adjCell && adjCell.explored;
          });
          if (exploredAdjacent.length > 0) {
            const terrainTypes = exploredAdjacent.map(t => mapGrid[t.index].type);
            const mostCommon = this.getMostFrequent(terrainTypes);
            const commonTerrain = this.terrains.find(t => t.terrainType === mostCommon);
            if (commonTerrain && commonTerrain.discovered) {
              cellHint.hints.push(`推测：可能与相邻的${commonTerrain.name}类似`);
            }
          }
          const unknownTerrains = this.terrains.filter(t => !t.discovered);
          if (unknownTerrains.length > 0) {
            cellHint.hints.push(`未知区域，可能藏有${unknownTerrains.length}种未发现地形`);
          }
        }

        if (terrain && terrain.discovered) {
          const creaturesHere = this.creatures.filter(c =>
            c.discovered && c.habitat.includes(cell.type)
          );
          if (creaturesHere.length > 0) {
            const hostileNames = creaturesHere.filter(c => c.hostile).map(c => c.name);
            const friendlyNames = creaturesHere.filter(c => !c.hostile).map(c => c.name);
            if (hostileNames.length > 0) {
              cellHint.hints.push(`⚠️ 栖息生物：${hostileNames.join('、')}`);
            }
            if (friendlyNames.length > 0) {
              cellHint.hints.push(`🐾 栖息生物：${friendlyNames.join('、')}`);
            }
          }
        }

        if (terrain && terrain.discovered && terrain.recommendedActions.length > 0) {
          const actionMap = {
            chopWood: '砍伐木材',
            gatherFood: '采集食物',
            collectWater: '收集淡水',
            mineStone: '挖掘石头',
            explore: '探索',
            buildShelter: '建造庇护所',
            craftTools: '制作工具'
          };
          cellHint.recommendedAction = `推荐：${terrain.recommendedActions.slice(0, 2).map(a => actionMap[a] || a).join('、')}`;
        }

        hints.push(cellHint);
      });
      return hints;
    },

    getAdjacentCellTypes(index, grid) {
      const row = Math.floor(index / 3);
      const col = index % 3;
      const adjacent = [];
      if (row > 0) adjacent.push({ index: index - 3 });
      if (row < 2) adjacent.push({ index: index + 3 });
      if (col > 0) adjacent.push({ index: index - 1 });
      if (col < 2) adjacent.push({ index: index + 1 });
      return adjacent;
    },

    getMostFrequent(arr) {
      if (arr.length === 0) return null;
      const freq = {};
      arr.forEach(item => {
        freq[item] = (freq[item] || 0) + 1;
      });
      return Object.keys(freq).reduce((a, b) => freq[a] > freq[b] ? a : b);
    },

    getActionSuggestions(resources, mapGrid) {
      const suggestions = [];
      const discoveredTerrains = this.terrains.filter(t => t.discovered);
      const discoveredEvents = this.events.filter(e => e.discovered);
      const discoveredCreatures = this.creatures.filter(c => c.discovered);

      if (resources.food < 20) {
        const bestFoodTerrain = discoveredTerrains
          .filter(t => t.resources.includes('food'))
          .sort((a, b) => (b.metadata.foodBonus || 1) - (a.metadata.foodBonus || 1))[0];
        suggestions.push({
          id: 'action_gather_food_urgent',
          action: 'gatherFood',
          actionName: '立即采集食物',
          urgency: 'immediate',
          reason: bestFoodTerrain
            ? `食物严重不足！图鉴显示"${bestFoodTerrain.name}"食物产出最高，前往此处采集。`
            : '食物严重不足！请立即前往森林或平原采集。',
          expectedBenefit: bestFoodTerrain ? `获得食物 +${Math.round(20 * (bestFoodTerrain.metadata.foodBonus || 1))}` : '获得食物 +20',
          riskLevel: 'low',
          relatedArchiveIds: bestFoodTerrain ? [bestFoodTerrain.id] : []
        });
      }

      if (resources.water < 20) {
        const bestWaterTerrain = discoveredTerrains
          .filter(t => t.resources.includes('water'))
          .sort((a, b) => (b.metadata.waterPurity || 0.5) - (a.metadata.waterPurity || 0.5))[0];
        suggestions.push({
          id: 'action_collect_water_urgent',
          action: 'collectWater',
          actionName: '立即收集淡水',
          urgency: 'immediate',
          reason: bestWaterTerrain
            ? `淡水告急！"${bestWaterTerrain.name}"的水源品质最好，优先前往。`
            : '淡水告急！请立即前往河流或海洋区域获取。',
          expectedBenefit: '获得淡水 +30',
          riskLevel: 'safe',
          relatedArchiveIds: bestWaterTerrain ? [bestWaterTerrain.id] : []
        });
      }

      if (resources.wood < 50 && discoveredTerrains.some(t => t.terrainType === 'forest')) {
        const forestTerrain = discoveredTerrains.find(t => t.terrainType === 'forest');
        suggestions.push({
          id: 'action_chop_wood',
          action: 'chopWood',
          actionName: '砍伐木材储备',
          urgency: 'soon',
          reason: `木材储备偏低，"${forestTerrain.name}"森林木材产出加成${Math.round((forestTerrain.metadata.woodBonus - 1) * 100)}%。`,
          expectedBenefit: `获得木材 +${Math.round(15 * (forestTerrain.metadata.woodBonus || 1))}`,
          riskLevel: 'low',
          relatedArchiveIds: [forestTerrain.id]
        });
      }

      if (resources.stone < 30 && discoveredTerrains.some(t => t.terrainType === 'mountain')) {
        const mountainTerrain = discoveredTerrains.find(t => t.terrainType === 'mountain');
        suggestions.push({
          id: 'action_mine_stone',
          action: 'mineStone',
          actionName: '挖掘石头',
          urgency: 'soon',
          reason: `"${mountainTerrain.name}"石头产量高，同时注意危险等级${mountainTerrain.dangerLevel}/5。`,
          expectedBenefit: `获得石头 +${Math.round(10 * (mountainTerrain.metadata.stoneBonus || 1))}`,
          riskLevel: 'medium',
          relatedArchiveIds: [mountainTerrain.id]
        });
      }

      const undiscoveredCells = mapGrid.filter(c => !c.explored);
      if (undiscoveredCells.length > 0 && resources.food > 50 && resources.water > 50) {
        const undiscoveredCount = this.terrains.filter(t => !t.discovered).length +
          this.events.filter(e => !e.discovered).length +
          this.creatures.filter(c => !c.discovered).length;
        if (undiscoveredCount > 0) {
          suggestions.push({
            id: 'action_explore_new',
            action: 'exploreCell',
            actionName: '探索未知区域',
            urgency: 'optional',
            reason: `资源充足，档案馆还有${undiscoveredCount}项未发现，继续探索可解锁更多图鉴。`,
            expectedBenefit: `可能发现新地形/事件/生物，解锁图鉴条目`,
            riskLevel: 'medium',
            relatedArchiveIds: []
          });
        }
      }

      const caveTerrain = this.terrains.find(t => t.terrainType === 'cave');
      if (caveTerrain && caveTerrain.discovered && caveTerrain.metadata.treasureChance > 0) {
        const treasureEvents = discoveredEvents.filter(e => e.eventType === 'treasure');
        suggestions.push({
          id: 'action_cave_exploration',
          action: 'exploreCell',
          actionName: '深入洞穴探险',
          urgency: 'optional',
          reason: `已发现洞穴，有${Math.round(caveTerrain.metadata.treasureChance * 100)}%概率发现宝藏，稀有矿物${Math.round(caveTerrain.metadata.rareMineralChance * 100)}%概率。`,
          expectedBenefit: treasureEvents.length > 0 ? '可能获得稀有矿石或前人宝藏' : '可能发现稀有的宝藏事件',
          riskLevel: 'high',
          relatedArchiveIds: ['terrain_cave', ...treasureEvents.map(e => e.id)]
        });
      }

      const beachTerrain = this.terrains.find(t => t.terrainType === 'beach');
      if (beachTerrain && beachTerrain.discovered && discoveredCreatures.some(c => c.id === 'creature_sea_turtle') === false) {
        suggestions.push({
          id: 'action_seek_turtle',
          action: 'exploreCell',
          actionName: '海边寻找海龟',
          urgency: 'optional',
          reason: '图鉴记载古老海龟可在海边发现，它的智慧指引可能带来意想不到的帮助。',
          expectedBenefit: '可能遇到传说海龟，获得生存智慧',
          riskLevel: 'safe',
          relatedArchiveIds: ['creature_sea_turtle', 'terrain_beach']
        });
      }

      return suggestions;
    },

    generateRandomExplorationResult(terrainType) {
      const terrain = this.terrains.find(t => t.terrainType === terrainType);
      const result = {
        type: 'normal',
        title: '',
        description: '',
        rewards: {},
        losses: {},
        eventId: null,
        creatureId: null,
        terrainInfo: terrain
      };

      const rand = Math.random();
      let cumulativeProb = 0;
      const selectedEvent = this.events.find(e => {
        cumulativeProb += e.probability;
        return rand < cumulativeProb;
      });

      if (selectedEvent) {
        result.type = 'event';
        result.eventId = selectedEvent.id;
        result.title = selectedEvent.name;
        result.description = selectedEvent.description;
        result.rewards = { ...selectedEvent.rewards };
        result.losses = { ...selectedEvent.risks };
      } else {
        const resourceMap = {
          forest: { food: [5, 15], wood: [8, 18] },
          mountain: { stone: [10, 20] },
          ocean: { food: [8, 18], water: [10, 20] },
          beach: { food: [5, 12], water: [5, 10] },
          river: { water: [15, 25], food: [3, 10] },
          plain: { food: [10, 20] },
          cave: { stone: [5, 15] }
        };

        const terrResources = resourceMap[terrainType] || {};
        Object.keys(terrResources).forEach(res => {
          const [min, max] = terrResources[res];
          const bonus = terrain?.metadata?.[`${res}Bonus`] || 1;
          result.rewards[res] = Math.round((min + Math.random() * (max - min)) * bonus);
        });

        const suitableCreatures = this.creatures.filter(
          c => c.habitat.includes(terrainType) && Math.random() < 0.3
        );
        if (suitableCreatures.length > 0) {
          const creature = suitableCreatures[Math.floor(Math.random() * suitableCreatures.length)];
          result.creatureId = creature.id;
          result.type = creature.hostile ? 'danger' : 'encounter';
          if (!result.title) {
            result.title = creature.hostile ? `遭遇${creature.name}` : `发现${creature.name}`;
          }
          if (!result.description) {
            result.description = creature.description;
          }
        }
      }

      return result;
    }
  }
});
