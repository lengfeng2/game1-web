import type { Chapter } from '@/types'

export const chapters: Chapter[] = [
  {
    id: 1,
    name: '第一章：入狱',
    description: '你被冤枉入狱，开始了你的越狱计划。',
    scenes: ['cell_initial', 'cake_arrival'],
    startScene: 'cell_initial'
  },
  {
    id: 2,
    name: '第二章：探索',
    description: '寻找狱警送来的蛋糕中隐藏的物品。',
    scenes: ['cell_cake', 'guard_patrol'],
    startScene: 'cell_cake'
  },
  {
    id: 3,
    name: '第三章：行动',
    description: '使用找到的道具，实施越狱计划。',
    scenes: ['cell_prep', 'corridor'],
    startScene: 'cell_prep'
  },
  {
    id: 4,
    name: '第四章：逃脱',
    description: '最后的机会，能否成功逃脱就看现在了！',
    scenes: ['escape_attempt', 'ending'],
    startScene: 'escape_attempt'
  }
]

export function getChapterById(id: number): Chapter | undefined {
  return chapters.find(ch => ch.id === id)
}

export function getNextChapter(currentId: number): Chapter | undefined {
  const currentIndex = chapters.findIndex(ch => ch.id === currentId)
  if (currentIndex !== -1 && currentIndex < chapters.length - 1) {
    return chapters[currentIndex + 1]
  }
  return undefined
}
