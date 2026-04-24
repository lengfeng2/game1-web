import type { Hint } from '@/types'

export const hints: Hint[] = [
  {
    id: 'hint_1',
    chapter: 1,
    scene: 'cell_initial',
    text: '狱警马上就会送来蛋糕，仔细检查它，里面可能有惊喜。'
  },
  {
    id: 'hint_2',
    chapter: 1,
    scene: 'cake_arrival',
    text: '蛋糕不只是用来吃的，仔细检查或者先藏起来可能会有更多发现。'
  },
  {
    id: 'hint_3',
    chapter: 2,
    scene: 'cell_cake',
    text: '床铺下面可能藏着之前犯人留下的东西，仔细找找。'
  },
  {
    id: 'hint_4',
    chapter: 2,
    scene: 'cell_cake',
    text: '窗户上的铁栅栏看起来有些松动，也许可以用工具把它弄断。'
  },
  {
    id: 'hint_5',
    chapter: 2,
    scene: 'cell_cake',
    text: '门锁是老式挂锁，也许可以用发夹或铁丝撬开。'
  },
  {
    id: 'hint_6',
    chapter: 3,
    scene: 'corridor',
    text: '储物室里可能有狱警的备用制服，穿上它也许能混出去。'
  },
  {
    id: 'hint_7',
    chapter: 3,
    scene: 'corridor',
    text: '警卫室里有狱警，但如果你有饼干，也许可以贿赂他。'
  },
  {
    id: 'hint_8',
    chapter: 3,
    scene: 'corridor',
    text: '紧急出口需要钥匙才能打开，但火警警报器可能会制造混乱。'
  },
  {
    id: 'hint_9',
    chapter: 4,
    scene: 'escape_attempt',
    text: '主出口是最直接的选择，但要小心狱警。'
  },
  {
    id: 'hint_10',
    chapter: 4,
    scene: 'escape_attempt',
    text: '那面墙壁看起来有些不对劲，如果你有钥匙，也许可以看看后面有什么。'
  }
]

export function getHintByScene(sceneId: string, chapterId: number): Hint | undefined {
  return hints.find(h => h.scene === sceneId && h.chapter === chapterId)
}

export function getHintsByChapter(chapterId: number): Hint[] {
  return hints.filter(h => h.chapter === chapterId)
}
