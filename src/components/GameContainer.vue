<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { GameEngine } from '@/game/GameEngine'
import { EventSystem } from '@/game/EventSystem'
import type { SceneObject, Choice } from '@/types'
import { getDialogById } from '@/data/dialogs'
import { getAchievementById } from '@/data/achievements'
import { getHintByScene } from '@/data/hints'

const gameStore = useGameStore()
const gameEngine = ref<GameEngine | null>(null)
const eventSystem = ref<EventSystem | null>(null)

const canvasRef = ref<HTMLDivElement | null>(null)
const isLoading = ref(true)

const currentDialog = computed(() => {
  if (gameStore.currentDialogId) {
    return getDialogById(gameStore.currentDialogId)
  }
  return null
})

const currentAchievement = computed(() => {
  if (gameStore.currentAchievement) {
    return getAchievementById(gameStore.currentAchievement)
  }
  return null
})

const endingText = computed(() => {
  const ending = gameStore.gameState.ending
  switch (ending) {
    case 'good':
      return {
        title: '自由！',
        description: '你成功逃出了监狱！阳光洒在你的脸上，你终于重获自由。虽然逃亡生活可能充满挑战，但你终于可以堂堂正正地生活了。',
        success: true
      }
    case 'neutral':
      return {
        title: '逃出生天',
        description: '你成功逃出了监狱，但你知道这只是开始。你需要隐姓埋名，开始了新的生活。',
        success: true
      }
    case 'bad':
      return {
        title: '功败垂成',
        description: '你的越狱计划失败了。狱警们加强了防备，你被关进了更加严密的牢房。也许下次需要更加周密的计划...',
        success: false
      }
    case 'secret':
      return {
        title: '真相大白！',
        description: '你不仅成功逃脱，还揭露了监狱长的阴谋！你被冤枉的真相终于大白于天下，你恢复了清白，还成为了英雄！',
        success: true
      }
    default:
      return {
        title: '',
        description: '',
        success: false
      }
  }
})

const availableHints = computed(() => {
  return getHintByScene(gameStore.gameState.currentScene, gameStore.gameState.currentChapter)
})

async function initGame() {
  if (!canvasRef.value) return

  gameEngine.value = new GameEngine({
    width: Math.min(window.innerWidth, 800),
    height: Math.min(window.innerHeight, 600),
    backgroundColor: 0x1a1a2e
  })

  eventSystem.value = new EventSystem()

  const view = gameEngine.value.getView()
  view.style.width = '100%'
  view.style.height = '100%'
  canvasRef.value.appendChild(view)

  gameEngine.value.setClickHandler(handleObjectClick)

  gameStore.initGame()
  await loadCurrentScene()
  gameStore.setDialog('intro')

  isLoading.value = false
}

async function loadCurrentScene() {
  if (!gameEngine.value) return
  await gameEngine.value.loadScene(gameStore.gameState.currentScene)
}

function handleObjectClick(obj: SceneObject) {
  if (!eventSystem.value) return

  if (obj.requiresItem) {
    if (!gameStore.gameState.selectedItem) {
      gameStore.showHintMessage('也许需要先选择一个道具？')
      return
    }
    
    if (!gameStore.gameState.selectedItem.canUseWith.includes(obj.id)) {
      gameStore.showHintMessage('这个道具在这里没用。')
      return
    }
  }

  const result = eventSystem.value.handleObjectClick(obj)
  
  if (result) {
    processResult(result)
  }
}

function handleChoice(choice: Choice) {
  if (!eventSystem.value) return

  gameStore.hideDialog()
  const result = eventSystem.value.handleChoice(choice)

  if (result) {
    processResult(result)
  }
}

function handleDialogContinue() {
  if (!currentDialog.value) return

  if (currentDialog.value.nextDialog) {
    gameStore.setDialog(currentDialog.value.nextDialog)
  } else {
    gameStore.hideDialog()
  }

  if (currentDialog.value.gameEnd) {
    gameStore.gameEnd(currentDialog.value.gameEnd)
  }
}

function processResult(result: any) {
  if (result.unlockItem) {
    gameStore.addItem(result.unlockItem)
  }

  if (result.triggerDialog) {
    gameStore.setDialog(result.triggerDialog)
  }

  if (result.setFlag) {
    gameStore.setFlag(result.setFlag)
  }

  if (result.unlockAchievement) {
    gameStore.unlockAchievement(result.unlockAchievement)
  }

  if (result.changeScene) {
    gameStore.setScene(result.changeScene)
    setTimeout(() => loadCurrentScene(), 0)
  }

  if (result.changeChapter) {
    gameStore.setChapter(result.changeChapter)
    setTimeout(() => loadCurrentScene(), 0)
  }

  if (result.gameEnd) {
    gameStore.gameEnd(result.gameEnd)
  }

  if (result.message) {
    console.log(result.message)
  }
}

function handleItemClick(item: any) {
  if (gameStore.gameState.selectedItem?.id === item.id) {
    gameStore.selectItem(null)
  } else {
    gameStore.selectItem(item)
  }
}

function handleHintClick() {
  if (!gameStore.canUseHint && availableHints.value) {
    gameStore.showHintMessage(availableHints.value.text)
  }
}

function handleRestart() {
  gameStore.initGame()
  loadCurrentScene()
  gameStore.setDialog('intro')
}

function handleResize() {
  if (!gameEngine.value) return
  
  const width = Math.min(window.innerWidth, 800)
  const height = Math.min(window.innerHeight, 600)
  gameEngine.value.resize(width, height)
}

watch(() => gameStore.gameState.currentScene, () => {
  setTimeout(() => loadCurrentScene(), 0)
})

onMounted(() => {
  initGame()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (gameEngine.value) {
    gameEngine.value.destroy()
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div class="game-container">
    <div v-if="isLoading" class="loading-screen">
      <div class="loading-content">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>
    </div>

    <div ref="canvasRef" class="game-canvas" v-show="!isLoading && !gameStore.gameState.gameOver"></div>

    <div v-show="!isLoading && !gameStore.gameState.gameOver" class="game-hud">
      <div class="chapter-info">
        第 {{ gameStore.gameState.currentChapter }} 章
      </div>
      <div class="inventory">
        <div 
          v-for="item in gameStore.gameState.inventory" 
          :key="item.id"
          class="inventory-item"
          :class="{ selected: gameStore.gameState.selectedItem?.id === item.id }"
          @click="handleItemClick(item)"
          :title="item.description"
        >
          {{ item.icon }}
        </div>
        <div v-if="gameStore.gameState.inventory.length === 0" class="inventory-item empty">
          📦
        </div>
      </div>
    </div>

    <button 
      v-show="!isLoading && !gameStore.gameState.gameOver && gameStore.canUseHint"
      class="hint-btn"
      @click="handleHintClick"
      :disabled="!gameStore.canUseHint"
    >
      提示 ({{ gameStore.gameState.hintCount }})
    </button>

    <div v-if="gameStore.showDialog && currentDialog" class="dialog-box">
      <div class="speaker">{{ currentDialog.speaker }}</div>
      <div class="content">{{ currentDialog.content }}</div>
      <div v-if="currentDialog.choices && currentDialog.choices.length > 0" class="choices">
        <button 
          v-for="choice in currentDialog.choices" 
          :key="choice.id"
          class="choice-btn"
          @click="handleChoice(choice)"
        >
          {{ choice.text }}
        </button>
      </div>
      <div v-else-if="!currentDialog.choices" class="choices">
        <button class="choice-btn" @click="handleDialogContinue">
            继续
        </button>
      </div>
    </div>

    <div v-if="gameStore.showAchievementPopup && currentAchievement" class="achievement-popup">
      <div class="achievement-icon">{{ currentAchievement.icon }}</div>
      <div class="achievement-info">
        <div class="achievement-title">成就解锁！</div>
        <div class="achievement-name">{{ currentAchievement.name }}</div>
        <div class="achievement-desc">{{ currentAchievement.description }}</div>
      </div>
    </div>

    <div v-if="gameStore.showHint" class="hint-box">
      💡 {{ gameStore.currentHint }}
    </div>

    <div v-if="gameStore.gameState.gameOver" class="end-screen" :class="{ success: endingText.success, failure: !endingText.success }">
      <h1>{{ endingText.title }}</h1>
      <p>{{ endingText.description }}</p>
      <button @click="handleRestart">重新开始</button>
    </div>
  </div>
</template>

<style scoped>
.loading-screen {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #1a1a2e;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.loading-content {
  text-align: center;
  color: white;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(79, 195, 247, 0.3);
  border-top-color: #4fc3f7;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.game-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.empty {
  opacity: 0.5;
}

.achievement-popup {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 20px;
}

.achievement-icon {
  font-size: 36px;
}

.achievement-info {
  text-align: left;
}

.achievement-title {
  font-size: 12px;
  opacity: 0.8;
  margin-bottom: 5px;
}

.achievement-name {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 5px;
}

.achievement-desc {
  font-size: 12px;
  opacity: 0.9;
}
</style>
