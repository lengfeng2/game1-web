import type { SceneObject } from '@/types'

export interface SceneConfig {
  id: string
  name: string
  chapter: number
  background: string
  objects: SceneObject[]
  nextScenes: string[]
  requiredFlags?: string[]
}

export const scenes: SceneConfig[] = [
  {
    id: 'cell_initial',
    name: '牢房',
    chapter: 1,
    background: 'cell',
    objects: [
      {
        id: 'player',
        name: '火柴人',
        x: 400,
        y: 400,
        width: 60,
        height: 100,
        type: 'character',
        visible: true
      },
      {
        id: 'bed',
        name: '床铺',
        x: 100,
        y: 350,
        width: 150,
        height: 80,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_bed_dialog',
        icon: '🛏️'
      },
      {
        id: 'window',
        name: '窗户',
        x: 550,
        y: 150,
        width: 120,
        height: 150,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_window_dialog',
        icon: '🪟'
      },
      {
        id: 'door',
        name: '牢门',
        x: 350,
        y: 200,
        width: 80,
        height: 250,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_door_dialog',
        icon: '🚪'
      },
      {
        id: 'table',
        name: '桌子',
        x: 600,
        y: 400,
        width: 120,
        height: 70,
        type: 'interactive',
        visible: true,
        icon: '🪑'
      }
    ],
    nextScenes: ['cake_arrival']
  },
  {
    id: 'cake_arrival',
    name: '蛋糕送达',
    chapter: 1,
    background: 'cell',
    objects: [
      {
        id: 'player',
        name: '火柴人',
        x: 400,
        y: 400,
        width: 60,
        height: 100,
        type: 'character',
        visible: true
      },
      {
        id: 'bed',
        name: '床铺',
        x: 100,
        y: 350,
        width: 150,
        height: 80,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_bed_dialog',
        icon: '🛏️'
      },
      {
        id: 'window',
        name: '窗户',
        x: 550,
        y: 150,
        width: 120,
        height: 150,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_window_dialog',
        icon: '🪟'
      },
      {
        id: 'door',
        name: '牢门',
        x: 350,
        y: 200,
        width: 80,
        height: 250,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_door_dialog',
        icon: '🚪'
      },
      {
        id: 'table',
        name: '桌子',
        x: 600,
        y: 400,
        width: 120,
        height: 70,
        type: 'interactive',
        visible: true,
        icon: '🪑'
      },
      {
        id: 'cake',
        name: '蛋糕',
        x: 620,
        y: 350,
        width: 80,
        height: 60,
        type: 'interactive',
        visible: true,
        triggersDialog: 'cake_choice',
        icon: '🎂',
        animation: 'pulse'
      }
    ],
    nextScenes: ['cell_cake']
  },
  {
    id: 'cell_cake',
    name: '牢房探索',
    chapter: 2,
    background: 'cell',
    objects: [
      {
        id: 'player',
        name: '火柴人',
        x: 400,
        y: 400,
        width: 60,
        height: 100,
        type: 'character',
        visible: true
      },
      {
        id: 'bed',
        name: '床铺',
        x: 100,
        y: 350,
        width: 150,
        height: 80,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_bed_dialog',
        icon: '🛏️'
      },
      {
        id: 'window',
        name: '窗户',
        x: 550,
        y: 150,
        width: 120,
        height: 150,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_window_dialog',
        icon: '🪟'
      },
      {
        id: 'door',
        name: '牢门',
        x: 350,
        y: 200,
        width: 80,
        height: 250,
        type: 'interactive',
        visible: true,
        triggersDialog: 'check_door_dialog',
        icon: '🚪'
      },
      {
        id: 'table',
        name: '桌子',
        x: 600,
        y: 400,
        width: 120,
        height: 70,
        type: 'interactive',
        visible: true,
        icon: '🪑'
      },
      {
        id: 'wall',
        name: '墙壁',
        x: 200,
        y: 250,
        width: 100,
        height: 100,
        type: 'interactive',
        visible: true,
        triggersDialog: 'cell_options',
        icon: '🧱'
      }
    ],
    nextScenes: ['cell_prep', 'guard_patrol']
  },
  {
    id: 'guard_patrol',
    name: '狱警巡逻',
    chapter: 2,
    background: 'cell',
    objects: [
      {
        id: 'player',
        name: '火柴人',
        x: 400,
        y: 400,
        width: 60,
        height: 100,
        type: 'character',
        visible: true
      },
      {
        id: 'guard',
        name: '狱警',
        x: 350,
        y: 300,
        width: 60,
        height: 100,
        type: 'character',
        visible: true,
        triggersDialog: 'guard_caught',
        icon: '👮'
      },
      {
        id: 'bed',
        name: '床铺',
        x: 100,
        y: 350,
        width: 150,
        height: 80,
        type: 'interactive',
        visible: true,
        icon: '🛏️'
      },
      {
        id: 'window',
        name: '窗户',
        x: 550,
        y: 150,
        width: 120,
        height: 150,
        type: 'interactive',
        visible: true,
        icon: '🪟'
      },
      {
        id: 'door',
        name: '牢门',
        x: 350,
        y: 200,
        width: 80,
        height: 250,
        type: 'interactive',
        visible: true,
        icon: '🚪'
      }
    ],
    nextScenes: ['cell_cake']
  },
  {
    id: 'cell_prep',
    name: '准备行动',
    chapter: 3,
    background: 'cell',
    objects: [
      {
        id: 'player',
        name: '火柴人',
        x: 400,
        y: 400,
        width: 60,
        height: 100,
        type: 'character',
        visible: true
      },
      {
        id: 'bed',
        name: '床铺',
        x: 100,
        y: 350,
        width: 150,
        height: 80,
        type: 'interactive',
        visible: true,
        icon: '🛏️'
      },
      {
        id: 'window',
        name: '窗户',
        x: 550,
        y: 150,
        width: 120,
        height: 150,
        type: 'interactive',
        visible: true,
        icon: '🪟'
      },
      {
        id: 'door',
        name: '牢门（已开）',
        x: 350,
        y: 200,
        width: 80,
        height: 250,
        type: 'interactive',
        visible: true,
        triggersDialog: 'success_escape',
        icon: '🚪'
      }
    ],
    nextScenes: ['corridor']
  },
  {
    id: 'corridor',
    name: '监狱走廊',
    chapter: 3,
    background: 'corridor',
    objects: [
      {
        id: 'player',
        name: '火柴人',
        x: 400,
        y: 450,
        width: 60,
        height: 100,
        type: 'character',
        visible: true
      },
      {
        id: 'storage_room',
        name: '储物室',
        x: 150,
        y: 250,
        width: 100,
        height: 150,
        type: 'interactive',
        visible: true,
        triggersDialog: 'storage_dialog',
        icon: '📦'
      },
      {
        id: 'guard_room',
        name: '警卫室',
        x: 350,
        y: 250,
        width: 100,
        height: 150,
        type: 'interactive',
        visible: true,
        triggersDialog: 'guard_room_dialog',
        icon: '🚔'
      },
      {
        id: 'emergency_exit',
        name: '紧急出口',
        x: 550,
        y: 250,
        width: 100,
        height: 150,
        type: 'interactive',
        visible: true,
        triggersDialog: 'emergency_dialog',
        icon: '🚪'
      }
    ],
    nextScenes: ['escape_attempt']
  },
  {
    id: 'escape_attempt',
    name: '最后冲刺',
    chapter: 4,
    background: 'exit',
    objects: [
      {
        id: 'player',
        name: '火柴人',
        x: 400,
        y: 400,
        width: 60,
        height: 100,
        type: 'character',
        visible: true
      },
      {
        id: 'main_exit',
        name: '主出口',
        x: 350,
        y: 150,
        width: 120,
        height: 200,
        type: 'interactive',
        visible: true,
        triggersDialog: 'final_escape',
        icon: '🚪',
        animation: 'pulse'
      },
      {
        id: 'secret_path',
        name: '可疑的墙壁',
        x: 100,
        y: 200,
        width: 80,
        height: 150,
        type: 'interactive',
        visible: true,
        triggersDialog: 'secret_ending',
        icon: '🧱',
        requiresItem: 'key'
      }
    ],
    nextScenes: ['ending']
  }
]

export function getSceneById(id: string): SceneConfig | undefined {
  return scenes.find(s => s.id === id)
}

export function getScenesByChapter(chapterId: number): SceneConfig[] {
  return scenes.filter(s => s.chapter === chapterId)
}
