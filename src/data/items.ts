import type { Item } from '@/types'

export const items: Item[] = [
  {
    id: 'toothpick',
    name: '牙签',
    description: '一根细牙签，可以用来打开锁',
    icon: '🪥',
    canUseWith: ['lock', 'window']
  },
  {
    id: 'file',
    name: '锉刀',
    description: '一把小锉刀，可以锉断金属',
    icon: '🔧',
    canUseWith: ['window_bars', 'door']
  },
  {
    id: 'rope',
    name: '绳子',
    description: '一段结实的绳子',
    icon: '🪢',
    canUseWith: ['window', 'bed']
  },
  {
    id: 'key',
    name: '钥匙',
    description: '一把万能钥匙',
    icon: '🔑',
    canUseWith: ['door', 'locker']
  },
  {
    id: 'note',
    name: '纸条',
    description: '上面写着：狱警下午3点会换班',
    icon: '📝',
    canUseWith: []
  },
  {
    id: 'cookie',
    name: '饼干',
    description: '一块看起来很好吃的饼干',
    icon: '🍪',
    canUseWith: ['guard']
  },
  {
    id: 'hairpin',
    name: '发夹',
    description: '一个金属发夹，可以用来开锁',
    icon: '📎',
    canUseWith: ['lock', 'door']
  },
  {
    id: 'wire',
    name: '铁丝',
    description: '一段细铁丝',
    icon: '🪡',
    canUseWith: ['lock', 'door']
  }
]

export function getItemById(id: string): Item | undefined {
  return items.find(item => item.id === id)
}

export function getItemsByIds(ids: string[]): Item[] {
  return items.filter(item => ids.includes(item.id))
}
