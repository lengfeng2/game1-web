import type { Achievement } from '@/types'

export const achievements: Achievement[] = [
  {
    id: 'first_item',
    name: '初有所获',
    description: '找到第一个道具',
    icon: '🎯',
    unlocked: false
  },
  {
    id: 'sharp_eye',
    name: '火眼金睛',
    description: '通过仔细检查蛋糕发现隐藏物品',
    icon: '👁️',
    unlocked: false
  },
  {
    id: 'careful_planner',
    name: '谨慎规划',
    description: '先藏起蛋糕再查看，获得额外信息',
    icon: '📋',
    unlocked: false
  },
  {
    id: 'resourceful',
    name: '足智多谋',
    description: '在床底下找到额外道具',
    icon: '💡',
    unlocked: false
  },
  {
    id: 'lock_picker',
    name: '开锁大师',
    description: '成功撬开门锁',
    icon: '🔓',
    unlocked: false
  },
  {
    id: 'master_of_disguise',
    name: '伪装大师',
    description: '穿上狱警制服',
    icon: '👮',
    unlocked: false
  },
  {
    id: 'sneaky',
    name: '神出鬼没',
    description: '成功潜入警卫室',
    icon: '🥷',
    unlocked: false
  },
  {
    id: 'smooth_talker',
    name: '能言善辩',
    description: '成功贿赂狱警',
    icon: '🗣️',
    unlocked: false
  },
  {
    id: 'lucky',
    name: '幸运儿',
    description: '通过随机事件成功逃脱',
    icon: '🍀',
    unlocked: false
  },
  {
    id: 'good_ending',
    name: '自由之翼',
    description: '达成好结局',
    icon: '🦅',
    unlocked: false
  },
  {
    id: 'neutral_ending',
    name: '逃出生天',
    description: '达成普通结局',
    icon: '🏃',
    unlocked: false
  },
  {
    id: 'bad_ending',
    name: '功败垂成',
    description: '达成坏结局',
    icon: '😢',
    unlocked: false
  },
  {
    id: 'secret_ending',
    name: '真相大白',
    description: '达成隐藏结局',
    icon: '🏆',
    unlocked: false
  },
  {
    id: 'collector',
    name: '收藏家',
    description: '收集5个以上道具',
    icon: '🎒',
    unlocked: false
  },
  {
    id: 'perfectionist',
    name: '完美主义者',
    description: '解锁所有成就',
    icon: '⭐',
    unlocked: false
  }
]

export function getAchievementById(id: string): Achievement | undefined {
  return achievements.find(a => a.id === id)
}
