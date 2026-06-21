<template>
  <div class="island-container">
    <div class="island-header">
      <div class="header-title">
        <h1>🏝️ 海岛生存</h1>
        <p>在荒岛上建立你的生存基地</p>
      </div>
      <div class="header-actions">
        <button class="archive-btn" @click="goToArchive">
          <span class="btn-icon">📚</span>
          <span class="btn-text">档案馆</span>
          <span class="btn-badge">{{ archiveStore.discoveredCount }}/{{ archiveStore.totalCount }}</span>
        </button>
      </div>
    </div>

    <div class="island-main">
      <div class="stats-panel">
        <div class="stat-card">
          <div class="stat-icon">🍖</div>
          <div class="stat-content">
            <div class="stat-number" :class="{ low: resources.food < 30, critical: resources.food < 15 }">
              {{ resources.food }}
            </div>
            <div class="stat-label">食物</div>
          </div>
          <div v-if="resources.food < 30" class="stat-warn">⚠️ 不足</div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">💧</div>
          <div class="stat-content">
            <div class="stat-number" :class="{ low: resources.water < 30, critical: resources.water < 15 }">
              {{ resources.water }}
            </div>
            <div class="stat-label">淡水</div>
          </div>
          <div v-if="resources.water < 30" class="stat-warn">⚠️ 不足</div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🪵</div>
          <div class="stat-content">
            <div class="stat-number">{{ resources.wood }}</div>
            <div class="stat-label">木材</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">⛏️</div>
          <div class="stat-content">
            <div class="stat-number">{{ resources.stone }}</div>
            <div class="stat-label">石头</div>
          </div>
        </div>
      </div>

      <div v-if="taskRecommendations.length > 0" class="recommendation-panel">
        <div class="panel-header">
          <h3>🎯 任务推荐</h3>
          <span class="panel-subtitle">基于档案馆情报智能推荐</span>
        </div>
        <div class="task-list">
          <div
            v-for="task in taskRecommendations.slice(0, 3)"
            :key="task.id"
            class="task-card"
            :class="'priority-' + task.priority"
          >
            <div class="task-priority-badge">
              {{ getPriorityLabel(task.priority) }}
            </div>
            <div class="task-content">
              <h4>{{ task.title }}</h4>
              <p>{{ task.reason }}</p>
              <div v-if="task.expectedRewards && Object.keys(task.expectedRewards).length > 0" class="task-rewards">
                预计获得：
                <span v-for="(amount, res) in task.expectedRewards" :key="res" class="reward-item">
                  +{{ amount }} {{ getResourceName(res) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="actionSuggestions.length > 0" class="suggestion-panel">
        <div class="panel-header">
          <h3>💡 行动建议</h3>
          <span class="panel-subtitle">档案馆数据分析结果</span>
        </div>
        <div class="suggestion-list">
          <div
            v-for="suggestion in actionSuggestions.slice(0, 4)"
            :key="suggestion.id"
            class="suggestion-card"
            :class="'urgency-' + suggestion.urgency"
            @click="executeSuggestion(suggestion)"
          >
            <div class="suggestion-urgency-icon">
              {{ getUrgencyIcon(suggestion.urgency) }}
            </div>
            <div class="suggestion-content">
              <div class="suggestion-header">
                <h4>{{ suggestion.actionName }}</h4>
                <span :class="'risk-badge risk-' + suggestion.riskLevel">
                  {{ getRiskLabel(suggestion.riskLevel) }}
                </span>
              </div>
              <p class="suggestion-reason">{{ suggestion.reason }}</p>
              <div class="suggestion-benefit">📈 {{ suggestion.expectedBenefit }}</div>
            </div>
            <div class="suggestion-arrow">→</div>
          </div>
        </div>
      </div>

      <div class="main-content-grid">
        <div class="actions-panel">
          <h3>📋 可执行操作</h3>

          <div class="action-grid">
            <div
              class="action-card"
              :class="{ 'recommended-action': isActionRecommended('gatherFood') }"
              @click="gatherFood"
            >
              <div class="action-icon">🍓</div>
              <div class="action-title">采集食物</div>
              <div class="action-desc">在岛上寻找可食用的果实和动物</div>
              <div class="action-time">耗时: 30秒</div>
              <div v-if="isActionRecommended('gatherFood')" class="recommend-tag">
                ⭐ 推荐
              </div>
            </div>

            <div
              class="action-card"
              :class="{ 'recommended-action': isActionRecommended('collectWater') }"
              @click="collectWater"
            >
              <div class="action-icon">💧</div>
              <div class="action-title">收集淡水</div>
              <div class="action-desc">收集雨水或净化海水</div>
              <div class="action-time">耗时: 1分钟</div>
              <div v-if="isActionRecommended('collectWater')" class="recommend-tag">
                ⭐ 推荐
              </div>
            </div>

            <div
              class="action-card"
              :class="{ 'recommended-action': isActionRecommended('chopWood') }"
              @click="chopWood"
            >
              <div class="action-icon">🪓</div>
              <div class="action-title">砍伐木材</div>
              <div class="action-desc">砍伐树木获取木材资源</div>
              <div class="action-time">耗时: 2分钟</div>
              <div v-if="isActionRecommended('chopWood')" class="recommend-tag">
                ⭐ 推荐
              </div>
            </div>

            <div
              class="action-card"
              :class="{ 'recommended-action': isActionRecommended('mineStone') }"
              @click="mineStone"
            >
              <div class="action-icon">⛏️</div>
              <div class="action-title">挖掘石头</div>
              <div class="action-desc">在岛上挖掘石头资源</div>
              <div class="action-time">耗时: 3分钟</div>
              <div v-if="isActionRecommended('mineStone')" class="recommend-tag">
                ⭐ 推荐
              </div>
            </div>

            <div class="action-card" @click="buildShelter">
              <div class="action-icon">🏠</div>
              <div class="action-title">建造庇护所</div>
              <div class="action-desc">建造一个安全的住所</div>
              <div class="action-cost">需要: 50木材, 30石头</div>
            </div>

            <div class="action-card" @click="craftTools">
              <div class="action-icon">🔨</div>
              <div class="action-title">制作工具</div>
              <div class="action-desc">制作更高效的生存工具</div>
              <div class="action-cost">需要: 20木材, 10石头</div>
            </div>
          </div>
        </div>

        <div class="map-panel">
          <div class="map-header">
            <h3>🗺️ 海岛地图</h3>
            <div class="archive-progress-mini">
              <span>图鉴</span>
              <div class="mini-progress-bg">
                <div
                  class="mini-progress-fill"
                  :style="{ width: archiveStore.discoveryProgress + '%' }"
                ></div>
              </div>
              <span>{{ archiveStore.discoveryProgress }}%</span>
            </div>
          </div>

          <div class="map-container">
            <div class="map-grid">
              <div
                v-for="(cell, index) in mapGrid"
                :key="index"
                :class="getCellClass(cell, index)"
                @click="exploreCell(index)"
                @mouseenter="hoverCellIndex = index"
                @mouseleave="hoverCellIndex = null"
              >
                <span v-if="cell.explored" class="cell-icon">{{ cell.icon }}</span>
                <span v-else class="cell-icon undiscovered-icon">❓</span>
                <div v-if="getMapHint(index)?.dangerWarning" class="cell-danger-marker">
                  ⚠️
                </div>
                <div v-if="hoverCellIndex === index" class="cell-tooltip">
                  <div class="tooltip-header">
                    <span>{{ cell.explored ? cell.icon : '❓' }}</span>
                    <strong>{{ getCellTitle(cell, index) }}</strong>
                  </div>
                  <div v-if="getMapHint(index)" class="tooltip-hints">
                    <div v-for="(hint, hIdx) in getMapHint(index).hints" :key="hIdx" class="tooltip-hint">
                      • {{ hint }}
                    </div>
                    <div v-if="getMapHint(index).dangerWarning" class="tooltip-danger">
                      ⚠️ {{ getMapHint(index).dangerWarning }}
                    </div>
                    <div v-if="getMapHint(index).resourceTip" class="tooltip-resource">
                      📦 {{ getMapHint(index).resourceTip }}
                    </div>
                    <div v-if="getMapHint(index).recommendedAction" class="tooltip-action">
                      ✅ {{ getMapHint(index).recommendedAction }}
                    </div>
                  </div>
                  <div v-if="!cell.explored" class="tooltip-explore-prompt">
                    点击探索此区域
                  </div>
                </div>
              </div>
            </div>

            <div class="map-legend">
              <div class="legend-item">
                <span class="legend-icon">🌳</span>
                <span>森林</span>
              </div>
              <div class="legend-item">
                <span class="legend-icon">🏔️</span>
                <span>山地</span>
              </div>
              <div class="legend-item">
                <span class="legend-icon">🌊</span>
                <span>海洋</span>
              </div>
              <div class="legend-item">
                <span class="legend-icon">🏠</span>
                <span>营地</span>
              </div>
              <div class="legend-item legend-has-hint">
                <span class="legend-icon">⚠️</span>
                <span>危险区域</span>
              </div>
              <div class="legend-item">
                <span class="legend-icon">❓</span>
                <span>未探索</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="message-log">
        <div class="log-header">
          <h3>📜 生存日志</h3>
          <div v-if="newDiscoveries.length > 0" class="discovery-alert" @click="clearDiscoveries">
            🎉 新发现：{{ newDiscoveries.map(d => d.name).join('、') }}
          </div>
        </div>
        <div class="log-list" ref="logListRef">
          <div
            v-for="(msg, index) in messageLog"
            :key="index"
            class="log-item"
            :class="{ 'log-discovery': msg.type === 'discovery' }"
          >
            <span class="log-time">{{ msg.time }}</span>
            <span class="log-icon" v-if="msg.icon">{{ msg.icon }}</span>
            <span class="log-content">{{ msg.content }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useArchiveStore } from '../store';

const router = useRouter();
const archiveStore = useArchiveStore();

const logListRef = ref(null);
const hoverCellIndex = ref(null);
const newDiscoveries = ref([]);
const isExploring = ref(false);

const resources = ref({
  food: 100,
  water: 100,
  wood: 100,
  stone: 100
});

const messageLog = ref([
  { time: '00:00', content: '你来到了一个荒岛，开始你的生存之旅吧！', icon: '🏝️', type: 'info' }
]);

const mapGrid = ref([
  { type: 'forest', icon: '🌳', explored: true },
  { type: 'forest', icon: '🌳', explored: true },
  { type: 'mountain', icon: '🏔️', explored: false },
  { type: 'ocean', icon: '🌊', explored: false },
  { type: 'camp', icon: '🏠', explored: true },
  { type: 'forest', icon: '🌳', explored: false },
  { type: 'ocean', icon: '🌊', explored: false },
  { type: 'mountain', icon: '🏔️', explored: false },
  { type: 'beach', icon: '🏖️', explored: false }
]);

const taskRecommendations = computed(() => {
  return archiveStore.getTaskRecommendations(resources.value, mapGrid.value);
});

const actionSuggestions = computed(() => {
  return archiveStore.getActionSuggestions(resources.value, mapGrid.value);
});

const mapHints = computed(() => {
  return archiveStore.getMapHints(mapGrid.value);
});

const getMapHint = (index) => {
  return mapHints.value[index] || null;
};

const getCellClass = (cell, index) => {
  const classes = ['map-cell', cell.type];
  if (cell.explored) classes.push('explored');
  const hint = mapHints.value[index];
  if (hint?.dangerWarning) classes.push('danger-zone');
  if (hoverCellIndex.value === index) classes.push('hovered');
  return classes.join(' ');
};

const getCellTitle = (cell, index) => {
  if (cell.explored) {
    const terrain = archiveStore.getTerrainByType(cell.type);
    return terrain ? terrain.name : cell.type;
  }
  const hint = mapHints.value[index];
  if (hint && hint.hints.length > 0) {
    return '未知区域';
  }
  return '未探索区域';
};

const addMessage = (content, icon = null, type = 'info') => {
  const now = new Date();
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  messageLog.value.push({ time, content, icon, type });
  if (messageLog.value.length > 50) {
    messageLog.value.shift();
  }
  nextTick(() => {
    if (logListRef.value) {
      logListRef.value.scrollTop = logListRef.value.scrollHeight;
    }
  });
};

const addDiscovery = (entry) => {
  newDiscoveries.value.push(entry);
  addMessage(`🎉 新发现！解锁图鉴：${entry.name}`, entry.icon, 'discovery');
  ElMessage({
    message: `📚 图鉴解锁：${entry.name}`,
    type: 'success',
    duration: 3000,
    customClass: 'discovery-toast'
  });
  setTimeout(() => {
    const idx = newDiscoveries.value.findIndex(d => d.id === entry.id);
    if (idx > -1) newDiscoveries.value.splice(idx, 1);
  }, 10000);
};

const clearDiscoveries = () => {
  newDiscoveries.value = [];
};

const goToArchive = () => {
  router.push('/archive');
};

const getResourceName = (res) => {
  const map = {
    food: '食物',
    water: '淡水',
    wood: '木材',
    stone: '石头'
  };
  return map[res] || res;
};

const getPriorityLabel = (priority) => {
  const map = { high: '🔥 紧急', medium: '⚡ 重要', low: '📌 可选' };
  return map[priority] || priority;
};

const getUrgencyIcon = (urgency) => {
  const map = { immediate: '🔴', soon: '🟡', optional: '🟢' };
  return map[urgency] || '💡';
};

const getRiskLabel = (risk) => {
  const map = { safe: '安全', low: '低风险', medium: '中风险', high: '高风险' };
  return map[risk] || risk;
};

const isActionRecommended = (action) => {
  return actionSuggestions.value.some(s => s.action === action);
};

const executeSuggestion = (suggestion) => {
  const actionMap = {
    gatherFood: gatherFood,
    collectWater: collectWater,
    chopWood: chopWood,
    mineStone: mineStone,
    craftTools: craftTools,
    buildShelter: buildShelter
  };
  if (actionMap[suggestion.action]) {
    actionMap[suggestion.action]();
  } else if (suggestion.action === 'exploreCell') {
    ElMessage.info('请在地图上点击要探索的区域');
  }
};

const performAction = (name, cost, gain, time) => {
  for (const [resource, amount] of Object.entries(cost)) {
    if (resources.value[resource] < amount) {
      ElMessage.error(`资源不足，无法${name}`);
      return false;
    }
  }

  for (const [resource, amount] of Object.entries(cost)) {
    resources.value[resource] -= amount;
  }

  addMessage(`开始${name}...`, '⚙️');

  setTimeout(() => {
    for (const [resource, amount] of Object.entries(gain)) {
      resources.value[resource] += amount;
    }
    const gainText = Object.entries(gain).map(([k, v]) => `${v}${getResourceName(k)}`).join('、');
    if (gainText) {
      addMessage(`${name}完成！获得了${gainText}`, '✅');
    } else {
      addMessage(`${name}完成！`, '✅');
    }
    ElMessage.success(`${name}完成！`);
  }, time);

  return true;
};

const gatherFood = () => {
  const terrain = archiveStore.getTerrainByType('forest');
  const bonus = terrain?.discovered ? (terrain.metadata?.foodBonus || 1) : 1;
  const foodGain = Math.round(20 * bonus);
  performAction('采集食物', {}, { food: foodGain }, 30000);
};

const collectWater = () => {
  performAction('收集淡水', {}, { water: 30 }, 60000);
};

const chopWood = () => {
  const terrain = archiveStore.getTerrainByType('forest');
  const bonus = terrain?.discovered ? (terrain.metadata?.woodBonus || 1) : 1;
  const woodGain = Math.round(15 * bonus);
  performAction('砍伐木材', {}, { wood: woodGain }, 120000);
};

const mineStone = () => {
  const terrain = archiveStore.getTerrainByType('mountain');
  const bonus = terrain?.discovered ? (terrain.metadata?.stoneBonus || 1) : 1;
  const stoneGain = Math.round(10 * bonus);
  performAction('挖掘石头', {}, { stone: stoneGain }, 180000);
};

const buildShelter = () => {
  if (performAction('建造庇护所', { wood: 50, stone: 30 }, {}, 300000)) {
    addMessage('庇护所建造完成！你现在有了一个安全的住所。', '🏠');
  }
};

const craftTools = () => {
  if (performAction('制作工具', { wood: 20, stone: 10 }, {}, 120000)) {
    addMessage('工具制作完成！你的工作效率提高了。', '🔨');
  }
};

const exploreCell = (index) => {
  const cell = mapGrid.value[index];
  if (isExploring.value) {
    ElMessage.warning('正在探索中，请稍候...');
    return;
  }
  if (cell.explored) {
    const hint = getMapHint(index);
    let infoMsg = '这个区域已经探索过了';
    if (hint?.resourceTip) {
      infoMsg += ` - ${hint.resourceTip}`;
    }
    ElMessage.info(infoMsg);
    return;
  }

  const hint = getMapHint(index);
  let confirmMsg = '确定要探索这个区域吗？可能会遇到危险或发现资源。';
  if (hint?.dangerWarning) {
    confirmMsg += `\n⚠️ ${hint.dangerWarning}`;
  }

  ElMessageBox.confirm(confirmMsg, '探索未知区域', {
    confirmButtonText: '开始探索',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    isExploring.value = true;
    addMessage(`开始探索未知区域...`, '🔍');

    setTimeout(() => {
      cell.explored = true;

      const terrainResult = archiveStore.discoverTerrain(cell.type);
      if (terrainResult.newlyDiscovered && terrainResult.entry) {
        addDiscovery(terrainResult.entry);
      }

      const explorationResult = archiveStore.generateRandomExplorationResult(cell.type);
      const findings = { rewards: {}, losses: {} };

      if (explorationResult.type === 'event' && explorationResult.eventId) {
        const eventResult = archiveStore.discoverEvent(explorationResult.eventId);
        if (eventResult.newlyDiscovered && eventResult.entry) {
          addDiscovery(eventResult.entry);
        }
        addMessage(`⚡ ${explorationResult.title}`, '⚡');
        addMessage(explorationResult.description, '📝');

        Object.entries(explorationResult.rewards).forEach(([res, amt]) => {
          resources.value[res] += amt;
          findings.rewards[res] = amt;
        });

        Object.entries(explorationResult.losses).forEach(([res, amt]) => {
          resources.value[res] = Math.max(0, resources.value[res] - amt);
          findings.losses[res] = amt;
        });

        const rewardText = Object.entries(explorationResult.rewards)
          .map(([k, v]) => `+${v}${getResourceName(k)}`).join('、');
        const lossText = Object.entries(explorationResult.losses)
          .map(([k, v]) => `-${v}${getResourceName(k)}`).join('、');
        const resultText = [rewardText, lossText].filter(Boolean).join('，');
        if (resultText) {
          ElMessage.success(`探索结果：${resultText}`);
        }
      } else if (explorationResult.creatureId) {
        const creatureResult = archiveStore.discoverCreature(explorationResult.creatureId);
        if (creatureResult.newlyDiscovered && creatureResult.entry) {
          addDiscovery(creatureResult.entry);
        }
        addMessage(`🐾 ${explorationResult.title}`, '🐾');
        addMessage(explorationResult.description, '📝');

        if (explorationResult.type === 'danger') {
          resources.value.food = Math.max(0, resources.value.food - 8);
          resources.value.water = Math.max(0, resources.value.water - 5);
          ElMessage.warning('遭遇敌对生物！损失了一些物资。');
          findings.losses = { food: 8, water: 5 };
        }
      } else {
        const rewardsText = [];
        Object.entries(explorationResult.rewards).forEach(([res, amt]) => {
          if (resources.value[res] !== undefined) {
            resources.value[res] += amt;
            findings.rewards[res] = amt;
            rewardsText.push(`+${amt}${getResourceName(res)}`);
          }
        });
        if (rewardsText.length > 0) {
          const terrainInfo = explorationResult.terrainInfo;
          const msg = terrainInfo
            ? `在${terrainInfo.name}探索，获得了${rewardsText.join('、')}`
            : `探索完成，获得了${rewardsText.join('、')}`;
          addMessage(msg, '🎁');
          ElMessage.success(`探索完成！获得${rewardsText.join('、')}`);
        } else {
          addMessage('探索完成，没有发现特别的资源。', '🔍');
        }
      }

      archiveStore.recordCellExploration(index, cell.type, findings);
      isExploring.value = false;
    }, 5000);
  }).catch(() => {
    addMessage('取消了探索', '❌');
  });
};

watch(resources, (newVal) => {
  Object.keys(newVal).forEach(key => {
    if (newVal[key] < 0) newVal[key] = 0;
  });
}, { deep: true });

onMounted(() => {
  addMessage('欢迎来到海岛生存游戏！', '👋');
  archiveStore.discoverTerrain('forest');
  archiveStore.discoverTerrain('camp');

  setInterval(() => {
    resources.value.food -= 5;
    resources.value.water -= 5;

    if (resources.value.food <= 0 || resources.value.water <= 0) {
      ElMessageBox.alert(
        '你的食物或水耗尽了，游戏结束！',
        '游戏结束',
        {
          confirmButtonText: '重新开始',
          type: 'error'
        }
      ).then(() => {
        resources.value = { food: 100, water: 100, wood: 100, stone: 100 };
        mapGrid.value.forEach(c => {
          if (c.type !== 'camp' && !['forest'].includes(c.type)) {
            c.explored = false;
          }
        });
        addMessage('重新开始游戏！', '🔄');
      });
    }
  }, 60000);
});
</script>

<style scoped>
.island-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.island-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  color: white;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 15px;
}

.header-title h1 {
  font-size: 48px;
  margin: 0 0 10px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.header-title p {
  font-size: 18px;
  margin: 0;
  opacity: 0.9;
}

.header-actions {
  display: flex;
  gap: 15px;
}

.archive-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 12px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 16px;
}

.archive-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  background: linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.15));
}

.btn-icon {
  font-size: 24px;
}

.btn-text {
  font-weight: 600;
}

.btn-badge {
  background: rgba(255, 255, 255, 0.25);
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
}

.island-main {
  max-width: 1400px;
  margin: 0 auto;
}

.stats-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
}

.stat-icon {
  font-size: 48px;
  margin-right: 20px;
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
  transition: color 0.3s;
}

.stat-number.low {
  color: #ff9800;
}

.stat-number.critical {
  color: #f44336;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.stat-warn {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 12px;
  color: #f44336;
  font-weight: bold;
}

.recommendation-panel,
.suggestion-panel {
  background: white;
  border-radius: 16px;
  padding: 25px;
  margin-bottom: 25px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.panel-header {
  display: flex;
  align-items: baseline;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

.panel-header h3 {
  margin: 0;
  font-size: 22px;
  color: #333;
}

.panel-subtitle {
  font-size: 13px;
  color: #999;
}

.task-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 15px;
}

.task-card {
  padding: 18px;
  border-radius: 12px;
  border-left: 4px solid #ccc;
  background: #fafafa;
  position: relative;
}

.task-card.priority-high {
  border-left-color: #f44336;
  background: linear-gradient(135deg, #ffebee, #fff5f5);
}

.task-card.priority-medium {
  border-left-color: #ff9800;
  background: linear-gradient(135deg, #fff8e1, #fffaf0);
}

.task-card.priority-low {
  border-left-color: #4caf50;
  background: linear-gradient(135deg, #e8f5e9, #f1f8e9);
}

.task-priority-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 11px;
  font-weight: bold;
  padding: 3px 8px;
  border-radius: 4px;
}

.priority-high .task-priority-badge { background: #f44336; color: white; }
.priority-medium .task-priority-badge { background: #ff9800; color: white; }
.priority-low .task-priority-badge { background: #4caf50; color: white; }

.task-content h4 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 16px;
}

.task-content p {
  margin: 0 0 10px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

.task-rewards {
  font-size: 12px;
  color: #888;
}

.reward-item {
  display: inline-block;
  background: rgba(76, 175, 80, 0.15);
  color: #388e3c;
  padding: 2px 8px;
  border-radius: 4px;
  margin-left: 5px;
  font-weight: 600;
}

.suggestion-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.suggestion-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 16px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  background: #f8f9fa;
}

.suggestion-card:hover {
  transform: translateX(5px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.suggestion-card.urgency-immediate {
  background: linear-gradient(135deg, #ffebee, #fff);
  border-color: #ffcdd2;
}

.suggestion-card.urgency-soon {
  background: linear-gradient(135deg, #fff8e1, #fff);
  border-color: #ffe0b2;
}

.suggestion-card.urgency-optional {
  background: linear-gradient(135deg, #e8f5e9, #fff);
  border-color: #c8e6c9;
}

.suggestion-urgency-icon {
  font-size: 32px;
}

.suggestion-content {
  flex: 1;
  min-width: 0;
}

.suggestion-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.suggestion-header h4 {
  margin: 0;
  color: #333;
  font-size: 16px;
}

.risk-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.risk-safe { background: #e8f5e9; color: #388e3c; }
.risk-low { background: #e3f2fd; color: #1976d2; }
.risk-medium { background: #fff3e0; color: #f57c00; }
.risk-high { background: #ffebee; color: #d32f2f; }

.suggestion-reason {
  margin: 0 0 5px 0;
  font-size: 13px;
  color: #666;
  line-height: 1.5;
}

.suggestion-benefit {
  font-size: 12px;
  color: #4caf50;
  font-weight: 600;
}

.suggestion-arrow {
  font-size: 24px;
  color: #999;
  transition: transform 0.3s;
}

.suggestion-card:hover .suggestion-arrow {
  transform: translateX(5px);
  color: #667eea;
}

.main-content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
  margin-bottom: 25px;
}

@media (max-width: 960px) {
  .main-content-grid {
    grid-template-columns: 1fr;
  }
}

.actions-panel,
.map-panel {
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.map-header h3,
.actions-panel h3 {
  margin: 0;
  font-size: 22px;
  color: #333;
}

.archive-progress-mini {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
}

.mini-progress-bg {
  width: 80px;
  height: 6px;
  background: #eee;
  border-radius: 3px;
  overflow: hidden;
}

.mini-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  transition: width 0.5s;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
}

.action-card {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 22px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
  border-color: #667eea;
}

.action-card.recommended-action {
  border-color: #ff9800;
  background: linear-gradient(135deg, #fff8e1, #fafafa);
}

.action-card.recommended-action::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #ff9800, #ffc107);
}

.recommend-tag {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 4px;
  background: linear-gradient(135deg, #ff9800, #ffc107);
  color: white;
  font-weight: bold;
}

.action-icon {
  font-size: 44px;
  margin-bottom: 12px;
}

.action-title {
  font-size: 17px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.action-desc {
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
  line-height: 1.5;
}

.action-time,
.action-cost {
  font-size: 12px;
  color: #999;
}

.map-container {
  text-align: center;
}

.map-grid {
  display: grid;
  grid-template-columns: repeat(3, 90px);
  gap: 12px;
  justify-content: center;
  margin-bottom: 25px;
  position: relative;
}

.map-cell {
  width: 90px;
  height: 90px;
  background: #f0f0f0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 3px solid #ddd;
  position: relative;
}

.map-cell:hover {
  transform: scale(1.08);
  border-color: #667eea;
  z-index: 10;
}

.map-cell.explored {
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  border-color: #64b5f6;
}

.map-cell.danger-zone {
  border-color: #ef5350;
  animation: dangerPulse 2s infinite;
}

@keyframes dangerPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239, 83, 80, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(239, 83, 80, 0); }
}

.map-cell.danger-zone.explored {
  background: linear-gradient(135deg, #ffebee, #ffcdd2);
}

.cell-icon {
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
}

.undiscovered-icon {
  opacity: 0.4;
}

.cell-danger-marker {
  position: absolute;
  top: -6px;
  right: -6px;
  font-size: 18px;
  animation: bounce 1s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

.cell-tooltip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  background: rgba(30, 30, 50, 0.98);
  color: white;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 12px;
  white-space: nowrap;
  z-index: 100;
  min-width: 200px;
  text-align: left;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.cell-tooltip::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 8px solid transparent;
  border-top-color: rgba(30, 30, 50, 0.98);
}

.tooltip-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  padding-bottom: 8px;
  margin-bottom: 8px;
  border-bottom: 1px solid rgba(255,255,255,0.15);
}

.tooltip-hints {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tooltip-hint {
  opacity: 0.9;
}

.tooltip-danger {
  color: #ef5350;
  margin-top: 5px;
  font-weight: bold;
}

.tooltip-resource {
  color: #4fc3f7;
  margin-top: 5px;
}

.tooltip-action {
  color: #81c784;
  margin-top: 5px;
}

.tooltip-explore-prompt {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255,255,255,0.15);
  text-align: center;
  color: #ffd54f;
  font-weight: bold;
}

.map-legend {
  display: flex;
  justify-content: center;
  gap: 18px;
  flex-wrap: wrap;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #555;
}

.legend-icon {
  font-size: 22px;
}

.legend-has-hint {
  color: #e53935;
  font-weight: 600;
}

.message-log {
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
}

.log-header h3 {
  margin: 0;
  font-size: 22px;
  color: #333;
}

.discovery-alert {
  background: linear-gradient(135deg, #ffd54f, #ffb300);
  color: #5d4037;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  animation: glow 2s ease-in-out infinite;
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 10px rgba(255, 179, 0, 0.4); }
  50% { box-shadow: 0 0 20px rgba(255, 179, 0, 0.8); }
}

.log-list {
  max-height: 320px;
  overflow-y: auto;
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 12px;
  background: #fafafa;
}

.log-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 8px;
  padding: 10px 12px;
  background: white;
  border-radius: 8px;
  font-size: 13px;
  border-left: 3px solid #e0e0e0;
  transition: all 0.3s;
}

.log-item:last-child {
  margin-bottom: 0;
}

.log-item.log-discovery {
  background: linear-gradient(135deg, #fff8e1, #fffde7);
  border-left-color: #ffb300;
}

.log-time {
  font-weight: bold;
  color: #667eea;
  margin-right: 12px;
  min-width: 50px;
  flex-shrink: 0;
}

.log-icon {
  margin-right: 8px;
  font-size: 16px;
  flex-shrink: 0;
}

.log-content {
  flex: 1;
  color: #555;
  line-height: 1.6;
  word-break: break-word;
}

@media (max-width: 768px) {
  .header-title h1 {
    font-size: 32px;
  }

  .stats-panel {
    grid-template-columns: repeat(2, 1fr);
  }

  .action-grid {
    grid-template-columns: 1fr;
  }

  .map-grid {
    grid-template-columns: repeat(3, 70px);
    gap: 8px;
  }

  .map-cell {
    width: 70px;
    height: 70px;
    font-size: 28px;
  }

  .cell-tooltip {
    min-width: 160px;
    font-size: 11px;
  }
}
</style>
