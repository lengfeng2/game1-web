export interface GameState {
  currentChapter: number
  currentScene: string
  inventory: Item[]
  selectedItem: Item | null
  unlockedAchievements: string[]
  visitedScenes: string[]
  choicesMade: string[]
  gameOver: boolean
  gameWon: boolean
  ending: EndingType | null
  hintCount: number
  maxHints: number
}

export interface Item {
  id: string
  name: string
  description: string
  icon: string
  canUseWith: string[]
}

export interface Dialog {
  id: string
  speaker: string
  content: string
  choices?: Choice[]
  nextDialog?: string
  triggerEvent?: string
}

export interface Choice {
  id: string
  text: string
  nextDialog: string
  unlockItem?: string
  triggerEvent?: string
  unlockAchievement?: string
  setFlag?: string
}

export interface SceneObject {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  type: 'item' | 'interactive' | 'character'
  visible: boolean
  requiresItem?: string
  unlocksItem?: string
  triggersDialog?: string
  triggersEvent?: string
  animation?: string
  icon?: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: number
}

export interface Chapter {
  id: number
  name: string
  description: string
  scenes: string[]
  startScene: string
  requiredFlags?: string[]
}

export interface Hint {
  id: string
  chapter: number
  scene: string
  text: string
  conditions?: string[]
}

export type EndingType = 'good' | 'bad' | 'neutral' | 'secret'

export interface EventResult {
  success: boolean
  message?: string
  unlockItem?: string
  triggerDialog?: string
  setFlag?: string
  unlockAchievement?: string
  changeScene?: string
  changeChapter?: number
  gameEnd?: EndingType
}

export interface AnimationConfig {
  type: 'shake' | 'fade' | 'move' | 'scale' | 'pulse'
  duration: number
  repeat?: number
  delay?: number
  target?: { x?: number; y?: number; scale?: number; opacity?: number }
}
