<template>
  <div class="archive-container">
    <div class="archive-header">
      <div class="header-left">
        <button class="back-btn" @click="goBack">
          ← 返回游戏
        </button>
        <h1>📚 海岛档案馆</h1>
      </div>
      <div class="progress-section">
        <div class="progress-info">
          <span>图鉴完成度</span>
          <span class="progress-number">{{ archiveStore.discoveredCount }} / {{ archiveStore.totalCount }}</span>
        </div>
        <div class="progress-bar-bg">
          <div 
            class="progress-bar-fill" 
            :style="{ width: archiveStore.discoveryProgress + '%' }"
          ></div>
        </div>
        <span class="progress-percent">{{ archiveStore.discoveryProgress }}%</span>
      </div>
    </div>

    <div class="archive-stats">
      <div class="stat-item terrain-stat" @click="setCategory('terrain')">
        <div class="stat-icon">🗺️</div>
        <div class="stat-details">
          <div class="stat-name">地形图鉴</div>
          <div class="stat-count">
            <span class="discovered">{{ archiveStore.discoveredTerrains.length }}</span>
            <span class="total">/ {{ archiveStore.terrains.length }}</span>
          </div>
        </div>
      </div>
      <div class="stat-item event-stat" @click="setCategory('event')">
        <div class="stat-icon">⚡</div>
        <div class="stat-details">
          <div class="stat-name">事件图鉴</div>
          <div class="stat-count">
            <span class="discovered">{{ archiveStore.discoveredEvents.length }}</span>
            <span class="total">/ {{ archiveStore.events.length }}</span>
          </div>
        </div>
      </div>
      <div class="stat-item creature-stat" @click="setCategory('creature')">
        <div class="stat-icon">🦎</div>
        <div class="stat-details">
          <div class="stat-name">生物图鉴</div>
          <div class="stat-count">
            <span class="discovered">{{ archiveStore.discoveredCreatures.length }}</span>
            <span class="total">/ {{ archiveStore.creatures.length }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="search-filter-section">
      <el-input
        v-model="searchKeyword"
        placeholder="🔍 搜索图鉴（名称、描述、标签）..."
        class="search-input"
        clearable
        @input="performSearch"
      />
      <div class="filter-group">
        <el-button
          v-for="cat in categories"
          :key="cat.value"
          :type="activeCategory === cat.value ? 'primary' : 'default'"
          @click="setCategory(cat.value)"
          class="filter-btn"
        >
          {{ cat.icon }} {{ cat.label }}
        </el-button>
      </div>
      <div class="filter-group">
        <el-button
          v-for="rar in rarities"
          :key="rar.value"
          :type="activeRarity === rar.value ? 'primary' : 'default'"
          @click="setRarity(rar.value)"
          class="filter-btn"
          :class="'rarity-' + rar.value"
        >
          {{ rar.icon }} {{ rar.label }}
        </el-button>
      </div>
    </div>

    <div class="entries-grid" v-if="filteredEntries.length > 0">
      <div
        v-for="entry in filteredEntries"
        :key="entry.id"
        class="entry-card"
        :class="[
          'entry-' + entry.category,
          entry.discovered ? 'discovered' : 'undiscovered',
          'rarity-card-' + entry.rarity
        ]"
        @click="showEntryDetail(entry)"
      >
        <div class="entry-rarity-badge">
          <span :class="'rarity-badge rarity-' + entry.rarity">
            {{ getRarityLabel(entry.rarity) }}
          </span>
        </div>
        <div class="entry-icon-wrapper">
          <span v-if="entry.discovered" class="entry-icon">{{ entry.icon }}</span>
          <span v-else class="entry-icon">❓</span>
        </div>
        <div class="entry-info">
          <h3 v-if="entry.discovered" class="entry-name">{{ entry.name }}</h3>
          <h3 v-else class="entry-name undiscovered-name">未发现</h3>
          <div v-if="entry.discovered" class="entry-category-label">
            {{ getCategoryLabel(entry.category) }}
          </div>
          <div v-else class="entry-category-label">继续探索解锁</div>
          <div v-if="entry.discovered" class="entry-meta">
            <span>发现次数: {{ entry.discoveryCount }}</span>
          </div>
          <div v-if="entry.discovered" class="entry-tags">
            <span v-for="tag in entry.tags.slice(0, 3)" :key="tag" class="entry-tag">
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="no-results">
      <div class="no-results-icon">🔍</div>
      <h3>没有找到匹配的图鉴条目</h3>
      <p>尝试调整搜索关键词或筛选条件</p>
    </div>

    <el-dialog
      v-model="detailDialogVisible"
      :title="selectedEntry ? (selectedEntry.discovered ? selectedEntry.name : '未发现条目') : '详情'"
      width="600px"
      class="detail-dialog"
    >
      <div v-if="selectedEntry" class="entry-detail">
        <div class="detail-header" :class="'rarity-detail-' + selectedEntry.rarity">
          <span class="detail-icon">{{ selectedEntry.discovered ? selectedEntry.icon : '❓' }}</span>
          <div class="detail-header-info">
            <h2>{{ selectedEntry.discovered ? selectedEntry.name : '未发现条目' }}</h2>
            <div class="detail-badges">
              <span :class="'rarity-badge rarity-' + selectedEntry.rarity">
                {{ getRarityLabel(selectedEntry.rarity) }}
              </span>
              <span class="category-badge">
                {{ getCategoryLabel(selectedEntry.category) }}
              </span>
            </div>
          </div>
        </div>

        <div v-if="selectedEntry.discovered" class="detail-body">
          <div class="detail-section">
            <h4>📖 描述</h4>
            <p class="detail-description">{{ selectedEntry.description }}</p>
          </div>

          <div v-if="selectedEntry.category === 'terrain'" class="detail-section">
            <h4>🗺️ 地形信息</h4>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">危险等级</span>
                <span class="detail-value danger-level" :class="'level-' + selectedEntry.dangerLevel">
                  {{ selectedEntry.dangerLevel }} / 5
                </span>
              </div>
              <div class="detail-item">
                <span class="detail-label">主要资源</span>
                <span class="detail-value">
                  {{ selectedEntry.resources.map(r => getResourceName(r)).join('、') }}
                </span>
              </div>
              <div class="detail-item">
                <span class="detail-label">发现次数</span>
                <span class="detail-value">{{ selectedEntry.discoveryCount }} 次</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">首次发现</span>
                <span class="detail-value">{{ formatDate(selectedEntry.discoveredAt) }}</span>
              </div>
            </div>
            <div v-if="selectedEntry.recommendedActions.length > 0" class="detail-item-full">
              <span class="detail-label">推荐行动</span>
              <div class="recommended-actions">
                <span v-for="action in selectedEntry.recommendedActions" :key="action" class="action-tag">
                  {{ getActionName(action) }}
                </span>
              </div>
            </div>
          </div>

          <div v-if="selectedEntry.category === 'event'" class="detail-section">
            <h4>⚡ 事件信息</h4>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">事件类型</span>
                <span class="detail-value">{{ getEventTypeLabel(selectedEntry.eventType) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">发生概率</span>
                <span class="detail-value">{{ Math.round(selectedEntry.probability * 100) }}%</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">发现次数</span>
                <span class="detail-value">{{ selectedEntry.discoveryCount }} 次</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">首次发现</span>
                <span class="detail-value">{{ formatDate(selectedEntry.discoveredAt) }}</span>
              </div>
            </div>
            <div class="detail-item-full rewards-losses">
              <div v-if="Object.keys(selectedEntry.rewards).length > 0" class="rewards">
                <h5>🎁 可能获得</h5>
                <div class="resource-list">
                  <span v-for="(amount, res) in selectedEntry.rewards" :key="res" class="resource-item reward">
                    +{{ amount }} {{ getResourceName(res) }}
                  </span>
                </div>
              </div>
              <div v-if="Object.keys(selectedEntry.losses).length > 0" class="losses">
                <h5>⚠️ 可能损失</h5>
                <div class="resource-list">
                  <span v-for="(amount, res) in selectedEntry.losses" :key="res" class="resource-item loss">
                    -{{ amount }} {{ getResourceName(res) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div v-if="selectedEntry.category === 'creature'" class="detail-section">
            <h4>🦎 生物信息</h4>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">生物类型</span>
                <span class="detail-value">{{ getCreatureTypeLabel(selectedEntry.creatureType) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">敌对性</span>
                <span class="detail-value" :class="selectedEntry.hostile ? 'hostile' : 'friendly'">
                  {{ selectedEntry.hostile ? '⚠️ 敌对' : '💚 友好' }}
                </span>
              </div>
              <div class="detail-item">
                <span class="detail-label">发现次数</span>
                <span class="detail-value">{{ selectedEntry.discoveryCount }} 次</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">首次发现</span>
                <span class="detail-value">{{ formatDate(selectedEntry.discoveredAt) }}</span>
              </div>
            </div>
            <div class="detail-item-full">
              <div class="habitat-section">
                <h5>🏠 栖息地</h5>
                <div class="habitat-list">
                  <span v-for="hab in selectedEntry.habitat" :key="hab" class="habitat-tag">
                    {{ getTerrainName(hab) }}
                  </span>
                </div>
              </div>
              <div class="drops-section">
                <h5>🎒 可能掉落</h5>
                <div class="drops-list">
                  <span v-for="drop in selectedEntry.drops" :key="drop" class="drop-tag">
                    {{ drop }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div v-if="selectedEntry.tags.length > 0" class="detail-section">
            <h4>🏷️ 标签</h4>
            <div class="tags-list">
              <span v-for="tag in selectedEntry.tags" :key="tag" class="detail-tag">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <div v-else class="detail-body undiscovered-body">
          <div class="undiscovered-illustration">🔒</div>
          <h3 class="undiscovered-title">此条目尚未解锁</h3>
          <p class="undiscovered-desc">
            继续探索海岛以发现更多地形、事件和生物。
            <br>
            每次探索都可能带来新的发现！
          </p>
          <el-button type="primary" @click="goBack">
            返回游戏继续探索
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useArchiveStore } from '../store';

const router = useRouter();
const archiveStore = useArchiveStore();

const searchKeyword = ref('');
const activeCategory = ref(null);
const activeRarity = ref(null);
const detailDialogVisible = ref(false);
const selectedEntry = ref(null);

const categories = [
  { value: null, label: '全部', icon: '📚' },
  { value: 'terrain', label: '地形', icon: '🗺️' },
  { value: 'event', label: '事件', icon: '⚡' },
  { value: 'creature', label: '生物', icon: '🦎' }
];

const rarities = [
  { value: null, label: '全部品质', icon: '✨' },
  { value: 'common', label: '普通', icon: '⚪' },
  { value: 'uncommon', label: '非凡', icon: '🟢' },
  { value: 'rare', label: '稀有', icon: '🔵' },
  { value: 'epic', label: '史诗', icon: '🟣' },
  { value: 'legendary', label: '传说', icon: '🟡' }
];

const filteredEntries = computed(() => {
  return archiveStore.searchEntries(searchKeyword.value, activeCategory.value, activeRarity.value);
});

const setCategory = (cat) => {
  activeCategory.value = activeCategory.value === cat ? null : cat;
};

const setRarity = (rar) => {
  activeRarity.value = activeRarity.value === rar ? null : rar;
};

const performSearch = () => {};

const showEntryDetail = (entry) => {
  selectedEntry.value = entry;
  detailDialogVisible.value = true;
};

const goBack = () => {
  router.push('/');
};

const getRarityLabel = (rarity) => {
  const map = {
    common: '普通',
    uncommon: '非凡',
    rare: '稀有',
    epic: '史诗',
    legendary: '传说'
  };
  return map[rarity] || rarity;
};

const getCategoryLabel = (category) => {
  const map = {
    terrain: '地形',
    event: '事件',
    creature: '生物'
  };
  return map[category] || category;
};

const getResourceName = (res) => {
  const map = {
    food: '食物',
    water: '淡水',
    wood: '木材',
    stone: '石头',
    safety: '安全',
    salt: '食盐',
    driftwood: '浮木',
    rare_minerals: '稀有矿物',
    treasure: '宝藏',
    plant_fiber: '植物纤维'
  };
  return map[res] || res;
};

const getActionName = (action) => {
  const map = {
    chopWood: '砍伐木材',
    gatherFood: '采集食物',
    collectWater: '收集淡水',
    mineStone: '挖掘石头',
    explore: '探索',
    buildShelter: '建造庇护所',
    craftTools: '制作工具',
    rest: '休息'
  };
  return map[action] || action;
};

const getEventTypeLabel = (type) => {
  const map = {
    resource: '资源事件',
    danger: '危险事件',
    treasure: '宝藏事件',
    encounter: '奇遇事件',
    weather: '天气事件'
  };
  return map[type] || type;
};

const getCreatureTypeLabel = (type) => {
  const map = {
    animal: '野兽',
    monster: '怪物',
    insect: '昆虫',
    fish: '鱼类',
    bird: '鸟类'
  };
  return map[type] || type;
};

const getTerrainName = (type) => {
  const terrain = archiveStore.terrains.find(t => t.terrainType === type);
  return terrain ? terrain.name : type;
};

const formatDate = (isoString) => {
  if (!isoString) return '未知';
  const date = new Date(isoString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

onMounted(() => {
  console.log('📚 海岛档案馆加载完成');
});
</script>

<style scoped>
.archive-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  padding: 24px;
  color: #e8e8e8;
}

.archive-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid rgba(255, 255, 255, 0.1);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.back-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #e8e8e8;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateX(-2px);
}

.header-left h1 {
  font-size: 32px;
  margin: 0;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.progress-section {
  display: flex;
  align-items: center;
  gap: 15px;
  background: rgba(255, 255, 255, 0.05);
  padding: 15px 25px;
  border-radius: 12px;
}

.progress-info {
  display: flex;
  flex-direction: column;
}

.progress-info span:first-child {
  font-size: 12px;
  opacity: 0.7;
}

.progress-number {
  font-size: 20px;
  font-weight: bold;
  color: #667eea;
}

.progress-bar-bg {
  width: 200px;
  height: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 5px;
  transition: width 0.5s ease;
}

.progress-percent {
  font-weight: bold;
  color: #667eea;
  min-width: 45px;
}

.archive-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.stat-item:hover {
  transform: translateY(-3px);
  border-color: rgba(255, 255, 255, 0.2);
}

.terrain-stat {
  background: linear-gradient(135deg, rgba(46, 125, 50, 0.3), rgba(27, 94, 32, 0.3));
}

.event-stat {
  background: linear-gradient(135deg, rgba(237, 108, 2, 0.3), rgba(191, 54, 12, 0.3));
}

.creature-stat {
  background: linear-gradient(135deg, rgba(123, 31, 162, 0.3), rgba(74, 20, 140, 0.3));
}

.stat-icon {
  font-size: 48px;
}

.stat-name {
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 5px;
}

.stat-count {
  font-size: 24px;
  font-weight: bold;
}

.stat-count .discovered {
  color: #4caf50;
}

.stat-count .total {
  color: rgba(255, 255, 255, 0.5);
}

.search-filter-section {
  background: rgba(255, 255, 255, 0.05);
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.search-input {
  max-width: 100%;
}

.search-input :deep(.el-input__wrapper) {
  background: rgba(255, 255, 255, 0.1);
  box-shadow: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.search-input :deep(.el-input__inner) {
  color: #e8e8e8;
}

.filter-group {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn {
  border-radius: 20px;
}

.entries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.entry-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
}

.entry-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.entry-card.discovered {
  background: rgba(255, 255, 255, 0.08);
}

.entry-card.undiscovered {
  opacity: 0.6;
}

.entry-card.undiscovered:hover {
  opacity: 0.8;
}

.entry-terrain:hover {
  border-color: rgba(76, 175, 80, 0.5);
}

.entry-event:hover {
  border-color: rgba(255, 152, 0, 0.5);
}

.entry-creature:hover {
  border-color: rgba(156, 39, 176, 0.5);
}

.rarity-card-common { border-top: 4px solid #9e9e9e; }
.rarity-card-uncommon { border-top: 4px solid #4caf50; }
.rarity-card-rare { border-top: 4px solid #2196f3; }
.rarity-card-epic { border-top: 4px solid #9c27b0; }
.rarity-card-legendary { border-top: 4px solid #ff9800; }

.entry-rarity-badge {
  position: absolute;
  top: 10px;
  right: 10px;
}

.rarity-badge {
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: bold;
}

.rarity-common { background: #9e9e9e; color: white; }
.rarity-uncommon { background: #4caf50; color: white; }
.rarity-rare { background: #2196f3; color: white; }
.rarity-epic { background: #9c27b0; color: white; }
.rarity-legendary { background: linear-gradient(135deg, #ff9800, #f44336); color: white; }

.entry-icon-wrapper {
  text-align: center;
  margin-bottom: 15px;
}

.entry-icon {
  font-size: 64px;
  display: inline-block;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
}

.entry-info {
  text-align: center;
}

.entry-name {
  font-size: 18px;
  font-weight: bold;
  margin: 0 0 5px 0;
  color: #fff;
}

.undiscovered-name {
  color: #888;
}

.entry-category-label {
  font-size: 12px;
  opacity: 0.7;
  margin-bottom: 8px;
}

.entry-meta {
  font-size: 11px;
  opacity: 0.5;
  margin-bottom: 8px;
}

.entry-tags {
  display: flex;
  justify-content: center;
  gap: 4px;
  flex-wrap: wrap;
}

.entry-tag {
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}

.no-results-icon {
  font-size: 64px;
  margin-bottom: 20px;
  opacity: 0.5;
}

.no-results h3 {
  margin: 0 0 10px 0;
  color: #fff;
}

.no-results p {
  margin: 0;
  opacity: 0.6;
}

.detail-dialog :deep(.el-dialog) {
  background: linear-gradient(135deg, #1e1e3f 0%, #2d1b4e 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
}

.detail-dialog :deep(.el-dialog__title) {
  color: #fff;
  font-size: 20px;
}

.detail-dialog :deep(.el-dialog__headerbtn) {
  color: #fff;
}

.detail-dialog :deep(.el-dialog__body) {
  color: #e8e8e8;
  padding: 20px;
}

.entry-detail {
  color: #e8e8e8;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 25px;
}

.rarity-detail-common { background: linear-gradient(135deg, rgba(158, 158, 158, 0.2), rgba(158, 158, 158, 0.05)); }
.rarity-detail-uncommon { background: linear-gradient(135deg, rgba(76, 175, 80, 0.2), rgba(76, 175, 80, 0.05)); }
.rarity-detail-rare { background: linear-gradient(135deg, rgba(33, 150, 243, 0.2), rgba(33, 150, 243, 0.05)); }
.rarity-detail-epic { background: linear-gradient(135deg, rgba(156, 39, 176, 0.2), rgba(156, 39, 176, 0.05)); }
.rarity-detail-legendary { background: linear-gradient(135deg, rgba(255, 152, 0, 0.3), rgba(244, 67, 54, 0.15)); }

.detail-icon {
  font-size: 80px;
}

.detail-header-info h2 {
  margin: 0 0 10px 0;
  color: #fff;
  font-size: 28px;
}

.detail-badges {
  display: flex;
  gap: 10px;
}

.category-badge {
  background: rgba(255, 255, 255, 0.2);
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 12px;
}

.detail-section {
  margin-bottom: 25px;
}

.detail-section h4 {
  margin: 0 0 15px 0;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 16px;
}

.detail-description {
  line-height: 1.8;
  color: #ccc;
  background: rgba(255, 255, 255, 0.05);
  padding: 15px;
  border-radius: 8px;
  margin: 0;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-bottom: 15px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: rgba(255, 255, 255, 0.05);
  padding: 12px;
  border-radius: 8px;
}

.detail-item-full {
  background: rgba(255, 255, 255, 0.05);
  padding: 15px;
  border-radius: 8px;
}

.detail-label {
  font-size: 12px;
  opacity: 0.7;
}

.detail-value {
  font-weight: bold;
  color: #fff;
}

.danger-level.level-0 { color: #4caf50; }
.danger-level.level-1 { color: #8bc34a; }
.danger-level.level-2 { color: #ffeb3b; }
.danger-level.level-3 { color: #ff9800; }
.danger-level.level-4 { color: #f44336; }
.danger-level.level-5 { color: #e91e63; }

.hostile { color: #f44336; }
.friendly { color: #4caf50; }

.recommended-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.action-tag {
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 5px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.rewards-losses {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.rewards-losses h5 {
  margin: 0 0 10px 0;
  color: #fff;
}

.resource-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.resource-item {
  padding: 6px 10px;
  border-radius: 4px;
  font-size: 14px;
}

.resource-item.reward {
  background: rgba(76, 175, 80, 0.2);
  color: #81c784;
}

.resource-item.loss {
  background: rgba(244, 67, 54, 0.2);
  color: #e57373;
}

.habitat-section,
.drops-section {
  margin-bottom: 15px;
}

.habitat-section:last-child,
.drops-section:last-child {
  margin-bottom: 0;
}

.habitat-section h5,
.drops-section h5 {
  margin: 0 0 10px 0;
  color: #fff;
}

.habitat-list,
.drops-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.habitat-tag,
.drop-tag {
  background: rgba(255, 255, 255, 0.1);
  padding: 5px 12px;
  border-radius: 4px;
  font-size: 13px;
}

.tags-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.detail-tag {
  background: rgba(102, 126, 234, 0.2);
  color: #9fa8da;
  padding: 5px 12px;
  border-radius: 4px;
  font-size: 13px;
}

.undiscovered-body {
  text-align: center;
  padding: 30px;
}

.undiscovered-illustration {
  font-size: 80px;
  margin-bottom: 20px;
  opacity: 0.5;
}

.undiscovered-title {
  color: #fff;
  margin: 0 0 15px 0;
  font-size: 24px;
}

.undiscovered-desc {
  color: #888;
  line-height: 1.8;
  margin-bottom: 25px;
}

@media (max-width: 768px) {
  .archive-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .progress-section {
    width: 100%;
    flex-direction: column;
  }

  .progress-bar-bg {
    width: 100%;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }

  .rewards-losses {
    grid-template-columns: 1fr;
  }
}
</style>
