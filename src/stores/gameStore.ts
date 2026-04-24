import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GameState, Item, EndingType } from '@/types'
import { chapters, getChapterById, getNextChapter } from '@/data/chapters'
import { getSceneById } from '@/data/scenes'
import { getItemById } from '@/data/items'

export const useGameStore = defineStore('game', () => {
  const gameState = ref<GameState>({
    currentChapter: 1,
    currentScene: 'cell_initial',
    inventory: [],
    selectedItem: null,
    unlockedAchievements: [],
    visitedScenes: [],
    choicesMade: [],
    gameOver: false,
    gameWon: false,
    ending: null,
    hintCount: 3,
    maxHints: 5
  })

  const flags = ref<Record<string, boolean>>({})
  const showDialog = ref(false)
  const currentDialogId = ref<string>('intro')
  const showAchievementPopup = ref(false)
  const currentAchievement = ref<string | null>(null)
  const showHint = ref(false)
  const currentHint = ref<string>('')

  const currentChapterData = computed(() => {
    return getChapterById(gameState.value.currentChapter)
  })

  const currentSceneData = computed(() => {
    return getSceneById(gameState.value.currentScene)
  })

  const inventoryCount = computed(() => {
    return gameState.value.inventory.length
  })

  const canUseHint = computed(() => {
    return gameState.value.hintCount > 0
  })

  function initGame() {
    gameState.value = {
      currentChapter: 1,
      currentScene: 'cell_initial',
      inventory: [],
      selectedItem: null,
      unlockedAchievements: [],
      visitedScenes: [],
      choicesMade: [],
      gameOver: false,
      gameWon: false,
      ending: null,
      hintCount: 3,
      maxHints: 5
    }
    flags.value = {}
    showDialog.value = false
    currentDialogId.value = 'intro'
    showAchievementPopup.value = false
    currentAchievement.value = null
    showHint.value = false
    currentHint.value = ''
  }

  function setChapter(chapterId: number) {
    const chapter = getChapterById(chapterId)
    if (chapter) {
      gameState.value.currentChapter = chapterId
      gameState.value.currentScene = chapter.startScene
      addVisitedScene(chapter.startScene)
    }
  }

  function setScene(sceneId: string) {
    gameState.value.currentScene = sceneId
    addVisitedScene(sceneId)
  }

  function addVisitedScene(sceneId: string) {
    if (!gameState.value.visitedScenes.includes(sceneId)) {
      gameState.value.visitedScenes.push(sceneId)
    }
  }

  function addItem(itemId: string) {
    const item = getItemById(itemId)
    if (item && !gameState.value.inventory.find(i => i.id === itemId)) {
      gameState.value.inventory.push(item)
      if (gameState.value.inventory.length === 1) {
        unlockAchievement('first_item')
      }
      if (gameState.value.inventory.length >= 5) {
        unlockAchievement('collector')
      }
    }
  }

  function removeItem(itemId: string) {
    const index = gameState.value.inventory.findIndex(i => i.id === itemId)
    if (index !== -1) {
      gameState.value.inventory.splice(index, 1)
    }
  }

  function selectItem(item: Item | null) {
    gameState.value.selectedItem = item
  }

  function hasItem(itemId: string): boolean {
    return gameState.value.inventory.some(i => i.id === itemId)
  }

  function unlockAchievement(achievementId: string) {
    if (!gameState.value.unlockedAchievements.includes(achievementId)) {
      gameState.value.unlockedAchievements.push(achievementId)
      showAchievementNotification(achievementId)
    }
  }

  function showAchievementNotification(achievementId: string) {
    currentAchievement.value = achievementId
    showAchievementPopup.value = true
    setTimeout(() => {
      showAchievementPopup.value = false
      currentAchievement.value = null
    }, 3000)
  }

  function addChoiceMade(choiceId: string) {
    if (!gameState.value.choicesMade.includes(choiceId)) {
      gameState.value.choicesMade.push(choiceId)
    }
  }

  function setFlag(flag: string, value: boolean = true) {
    flags.value[flag] = value
  }

  function getFlag(flag: string): boolean {
    return flags.value[flag] ?? false
  }

  function setDialog(dialogId: string) {
    currentDialogId.value = dialogId
    showDialog.value = true
  }

  function hideDialog() {
    showDialog.value = false
  }

  function showHintMessage(message: string) {
    if (gameState.value.hintCount > 0) {
      gameState.value.hintCount--
      currentHint.value = message
      showHint.value = true
      setTimeout(() => {
        showHint.value = false
        currentHint.value = ''
      }, 5000)
    }
  }

  function useHint() {
    return gameState.value.hintCount > 0
  }

  function addHint() {
    if (gameState.value.hintCount < gameState.value.maxHints) {
      gameState.value.hintCount++
    }
  }

  function gameEnd(ending: EndingType) {
    gameState.value.ending = ending
    gameState.value.gameOver = true
    
    if (ending === 'good' || ending === 'neutral' || ending === 'secret') {
      gameState.value.gameWon = true
    }

    if (ending === 'good') {
      unlockAchievement('good_ending')
    } else if (ending === 'neutral') {
      unlockAchievement('neutral_ending')
    } else if (ending === 'bad') {
      unlockAchievement('bad_ending')
    } else if (ending === 'secret') {
      unlockAchievement('secret_ending')
    }

    const allEndingAchievements = ['good_ending', 'neutral_ending', 'bad_ending', 'secret_ending']
    const allOtherAchievements = ['first_item', 'sharp_eye', 'careful_planner', 'resourceful', 
                                  'lock_picker', 'master_of_disguise', 'sneaky', 'smooth_talker', 
                                  'lucky', 'collector']
    const allRequiredAchievements = [...allEndingAchievements, ...allOtherAchievements]
    
    if (allRequiredAchievements.every(a => gameState.value.unlockedAchievements.includes(a))) {
      unlockAchievement('perfectionist')
    }
  }

  function advanceChapter(): boolean {
    const nextChapter = getNextChapter(gameState.value.currentChapter)
    if (nextChapter) {
      setChapter(nextChapter.id)
      return true
    }
    return false
  }

  return {
    gameState,
    flags,
    showDialog,
    currentDialogId,
    showAchievementPopup,
    currentAchievement,
    showHint,
    currentHint,
    currentChapterData,
    currentSceneData,
    inventoryCount,
    canUseHint,
    chapters,
    initGame,
    setChapter,
    setScene,
    addVisitedScene,
    addItem,
    removeItem,
    selectItem,
    hasItem,
    unlockAchievement,
    showAchievementNotification,
    addChoiceMade,
    setFlag,
    getFlag,
    setDialog,
    hideDialog,
    showHintMessage,
    useHint,
    addHint,
    gameEnd,
    advanceChapter
  }
})
