import type { Dialog } from '@/types'

export const dialogs: Dialog[] = [
  {
    id: 'intro',
    speaker: '旁白',
    content: '你被冤枉入狱，现在被关在一间阴暗的牢房里。墙上有一扇小窗户，外面传来鸟叫声。突然，你听到了脚步声...',
    nextDialog: 'guard_knock'
  },
  {
    id: 'guard_knock',
    speaker: '狱警',
    content: '喂！新来的！监狱长给你送了个蛋糕，庆祝你"入狱"！哈哈哈哈！',
    nextDialog: 'cake_intro'
  },
  {
    id: 'cake_intro',
    speaker: '旁白',
    content: '狱警把一个蛋糕放在你的桌上。这个蛋糕看起来很普通，但你总觉得有些不对劲...',
    nextDialog: 'cake_choice'
  },
  {
    id: 'cake_choice',
    speaker: '旁白',
    content: '你打算怎么处理这个蛋糕？',
    choices: [
      {
        id: 'eat_cake',
        text: '直接吃掉',
        nextDialog: 'eat_cake_dialog',
        triggerEvent: 'eat_cake'
      },
      {
        id: 'examine_cake',
        text: '仔细检查',
        nextDialog: 'examine_cake_dialog',
        triggerEvent: 'examine_cake'
      },
      {
        id: 'hide_cake',
        text: '先藏起来',
        nextDialog: 'hide_cake_dialog',
        triggerEvent: 'hide_cake'
      }
    ]
  },
  {
    id: 'eat_cake_dialog',
    speaker: '旁白',
    content: '你狼吞虎咽地吃完了蛋糕。嗯，味道还不错！但吃完后你发现蛋糕底部好像藏着什么东西...',
    nextDialog: 'find_toothpick'
  },
  {
    id: 'find_toothpick',
    speaker: '旁白',
    content: '你在蛋糕盘底部发现了一根牙签！这是个好东西，也许能派上用场。',
    unlockItem: 'toothpick',
    nextDialog: 'after_cake_choice'
  },
  {
    id: 'examine_cake_dialog',
    speaker: '旁白',
    content: '你仔细观察这个蛋糕...蛋糕的奶油层似乎有些不均匀，像是被重新涂抹过。你决定切开看看...',
    nextDialog: 'find_file'
  },
  {
    id: 'find_file',
    speaker: '旁白',
    content: '果然！蛋糕里藏着一把小锉刀！这正是你需要的工具！',
    unlockItem: 'file',
    unlockAchievement: 'sharp_eye',
    nextDialog: 'after_cake_choice'
  },
  {
    id: 'hide_cake_dialog',
    speaker: '旁白',
    content: '你把蛋糕藏在了床底下。等等，狱警已经走了，现在去拿出来看看也不迟...',
    nextDialog: 'get_hidden_cake'
  },
  {
    id: 'get_hidden_cake',
    speaker: '旁白',
    content: '你从床底下拿出蛋糕，发现上面有一张小纸条！',
    unlockItem: 'note',
    nextDialog: 'read_note'
  },
  {
    id: 'read_note',
    speaker: '旁白',
    content: '纸条上写着："狱警下午3点会换班，那时是最好的机会。蛋糕里还有其他东西。" 你立刻切开蛋糕，找到了一把锉刀！',
    unlockItem: 'file',
    unlockAchievement: 'careful_planner',
    nextDialog: 'after_cake_choice'
  },
  {
    id: 'after_cake_choice',
    speaker: '旁白',
    content: '现在你有了一些工具，是时候开始你的越狱计划了。你观察了一下牢房...',
    nextDialog: 'cell_options'
  },
  {
    id: 'cell_options',
    speaker: '旁白',
    content: '你可以选择：',
    choices: [
      {
        id: 'check_window',
        text: '查看窗户',
        nextDialog: 'check_window_dialog',
        triggerEvent: 'check_window'
      },
      {
        id: 'check_door',
        text: '检查门锁',
        nextDialog: 'check_door_dialog',
        triggerEvent: 'check_door'
      },
      {
        id: 'check_bed',
        text: '检查床铺',
        nextDialog: 'check_bed_dialog',
        triggerEvent: 'check_bed'
      },
      {
        id: 'wait',
        text: '等等看',
        nextDialog: 'wait_dialog',
        triggerEvent: 'wait'
      }
    ]
  },
  {
    id: 'check_window_dialog',
    speaker: '旁白',
    content: '你走到窗户边。窗户上有铁栅栏，间隙很小。窗外可以看到远处的自由...等等，栅栏上有几根螺丝看起来有些松动！',
    nextDialog: 'window_options'
  },
  {
    id: 'window_options',
    speaker: '旁白',
    content: '你想要：',
    choices: [
      {
        id: 'use_file_on_window',
        text: '用锉刀锯断栅栏',
        nextDialog: 'use_file_window',
        triggerEvent: 'use_file_on_window',
        setFlag: 'used_file_on_window'
      },
      {
        id: 'check_window_closer',
        text: '再仔细看看',
        nextDialog: 'check_window_closer_dialog'
      },
      {
        id: 'leave_window',
        text: '先离开',
        nextDialog: 'cell_options'
      }
    ]
  },
  {
    id: 'use_file_window',
    speaker: '旁白',
    content: '你用锉刀开始锯栅栏...',
    triggerEvent: 'sawing_bars'
  },
  {
    id: 'check_window_closer_dialog',
    speaker: '旁白',
    content: '你仔细观察后发现，栅栏底部有一个很小的缝隙，也许可以用什么东西把螺丝拧松...',
    nextDialog: 'window_options'
  },
  {
    id: 'check_door_dialog',
    speaker: '旁白',
    content: '你走到门边。门锁是一个老式的挂锁，看起来很坚固，但也许可以用工具打开。门外传来狱警巡逻的脚步声...',
    nextDialog: 'door_options'
  },
  {
    id: 'door_options',
    speaker: '旁白',
    content: '你想要：',
    choices: [
      {
        id: 'try_pick_lock',
        text: '尝试撬锁',
        nextDialog: 'try_pick_lock_dialog',
        triggerEvent: 'try_pick_lock'
      },
      {
        id: 'listen_door',
        text: '听门外的动静',
        nextDialog: 'listen_door_dialog'
      },
      {
        id: 'leave_door',
        text: '先离开',
        nextDialog: 'cell_options'
      }
    ]
  },
  {
    id: 'try_pick_lock_dialog',
    speaker: '旁白',
    content: '你用找到的工具尝试撬锁...',
    triggerEvent: 'picking_lock'
  },
  {
    id: 'listen_door_dialog',
    speaker: '旁白',
    content: '你把耳朵贴在门上，听到两个狱警在聊天。"今天的晚饭好像不错" "是啊，听说有牛排。对了，我把备用钥匙放在储物室了，你记得拿。"',
    nextDialog: 'door_options'
  },
  {
    id: 'check_bed_dialog',
    speaker: '旁白',
    content: '你检查了一下床铺。床垫很硬，是典型的监狱配置。等等，床垫下好像有什么东西在硌着...',
    nextDialog: 'bed_choices'
  },
  {
    id: 'bed_choices',
    speaker: '旁白',
    content: '你想要：',
    choices: [
      {
        id: 'look_under_bed',
        text: '查看床底',
        nextDialog: 'look_under_bed_dialog',
        triggerEvent: 'look_under_bed'
      },
      {
        id: 'lift_mattress',
        text: '掀开床垫',
        nextDialog: 'lift_mattress_dialog',
        triggerEvent: 'lift_mattress'
      },
      {
        id: 'leave_bed',
        text: '先离开',
        nextDialog: 'cell_options'
      }
    ]
  },
  {
    id: 'look_under_bed_dialog',
    speaker: '旁白',
    content: '你趴在地上看向床底。床底下除了一些灰尘什么都没有...等等，角落里好像有一团东西！',
    unlockItem: 'rope',
    nextDialog: 'found_rope'
  },
  {
    id: 'found_rope',
    speaker: '旁白',
    content: '你找到了一段绳子！这可能会派上用场。',
    nextDialog: 'bed_choices'
  },
  {
    id: 'lift_mattress_dialog',
    speaker: '旁白',
    content: '你掀开床垫，发现了一个发夹和一段铁丝！这是之前的犯人留下的。',
    unlockItem: 'hairpin',
    unlockItem: 'wire',
    unlockAchievement: 'resourceful',
    nextDialog: 'found_bed_items'
  },
  {
    id: 'found_bed_items',
    speaker: '旁白',
    content: '太好了，你又获得了一些有用的工具！',
    nextDialog: 'bed_choices'
  },
  {
    id: 'wait_dialog',
    speaker: '旁白',
    content: '你决定先等等看。时间一分一秒过去...突然，你听到远处传来警铃声！',
    nextDialog: 'alarm_dialog'
  },
  {
    id: 'alarm_dialog',
    speaker: '旁白',
    content: '警报响起！狱警们开始骚动。这是混乱的好时机，但也意味着你的时间不多了！',
    triggerEvent: 'alarm_triggered',
    nextDialog: 'cell_options'
  },
  {
    id: 'guard_caught',
    speaker: '狱警',
    content: '喂！你在干什么？！不许动！',
    nextDialog: 'caught_dialog'
  },
  {
    id: 'caught_dialog',
    speaker: '旁白',
    content: '你被狱警发现了！他们冲进来把你按倒在地。你的越狱计划失败了...',
    triggerEvent: 'game_over_bad'
  },
  {
    id: 'success_escape',
    speaker: '旁白',
    content: '你成功打开了门锁！现在是逃跑的最佳时机！',
    nextDialog: 'escape_chapter'
  },
  {
    id: 'escape_chapter',
    speaker: '旁白',
    content: '你小心翼翼地走出牢房，走廊里空无一人...',
    changeChapter: 3
  },
  {
    id: 'chapter3_intro',
    speaker: '旁白',
    content: '你现在在监狱的走廊里。前方是储物室，左边是警卫室，右边是紧急出口。你需要做出选择...',
    nextDialog: 'chapter3_choices'
  },
  {
    id: 'chapter3_choices',
    speaker: '旁白',
    content: '你想要：',
    choices: [
      {
        id: 'go_storage',
        text: '去储物室',
        nextDialog: 'storage_dialog',
        triggerEvent: 'go_storage'
      },
      {
        id: 'go_guard_room',
        text: '去警卫室',
        nextDialog: 'guard_room_dialog',
        triggerEvent: 'go_guard_room'
      },
      {
        id: 'go_emergency',
        text: '去紧急出口',
        nextDialog: 'emergency_dialog',
        triggerEvent: 'go_emergency'
      }
    ]
  },
  {
    id: 'storage_dialog',
    speaker: '旁白',
    content: '你进入储物室。里面堆满了各种物品：清洁用具、维修工具、备用制服...',
    nextDialog: 'storage_choices'
  },
  {
    id: 'storage_choices',
    speaker: '旁白',
    content: '你想要：',
    choices: [
      {
        id: 'take_uniform',
        text: '穿上备用制服',
        nextDialog: 'take_uniform_dialog',
        unlockItem: 'key',
        triggerEvent: 'take_uniform'
      },
      {
        id: 'search_tools',
        text: '搜索更多工具',
        nextDialog: 'search_tools_dialog',
        triggerEvent: 'search_tools'
      },
      {
        id: 'leave_storage',
        text: '离开储物室',
        nextDialog: 'chapter3_choices'
      }
    ]
  },
  {
    id: 'take_uniform_dialog',
    speaker: '旁白',
    content: '你穿上了狱警制服，感觉自己像个真正的狱警了！等等，制服口袋里有一把钥匙！',
    unlockAchievement: 'master_of_disguise',
    nextDialog: 'storage_choices'
  },
  {
    id: 'search_tools_dialog',
    speaker: '旁白',
    content: '你搜索了一下，找到了一些饼干！也许可以用来贿赂狱警？',
    unlockItem: 'cookie',
    nextDialog: 'storage_choices'
  },
  {
    id: 'guard_room_dialog',
    speaker: '旁白',
    content: '你小心翼翼地靠近警卫室。里面有一名狱警正在看报纸。桌上放着一串钥匙和一把枪...',
    nextDialog: 'guard_room_choices'
  },
  {
    id: 'guard_room_choices',
    speaker: '旁白',
    content: '你想要：',
    choices: [
      {
        id: 'sneak_in',
        text: '悄悄溜进去',
        nextDialog: 'sneak_in_dialog',
        triggerEvent: 'sneak_in'
      },
      {
        id: 'use_cookie',
        text: '用饼干贿赂',
        nextDialog: 'use_cookie_dialog',
        triggerEvent: 'use_cookie'
      },
      {
        id: 'leave_guard_room',
        text: '先离开',
        nextDialog: 'chapter3_choices'
      }
    ]
  },
  {
    id: 'sneak_in_dialog',
    speaker: '旁白',
    content: '你试图悄悄溜进去...',
    triggerEvent: 'sneaking_attempt'
  },
  {
    id: 'use_cookie_dialog',
    speaker: '旁白',
    content: '你拿着饼干走了进去...',
    triggerEvent: 'cookie_attempt'
  },
  {
    id: 'emergency_dialog',
    speaker: '旁白',
    content: '你来到紧急出口前。门上有一把锁，需要钥匙才能打开。门旁边有一个火警警报器...',
    nextDialog: 'emergency_choices'
  },
  {
    id: 'emergency_choices',
    speaker: '旁白',
    content: '你想要：',
    choices: [
      {
        id: 'try_key',
        text: '尝试用钥匙开门',
        nextDialog: 'try_key_dialog',
        triggerEvent: 'try_key'
      },
      {
        id: 'pull_alarm',
        text: '拉响火警警报',
        nextDialog: 'pull_alarm_dialog',
        triggerEvent: 'pull_alarm'
      },
      {
        id: 'leave_emergency',
        text: '先离开',
        nextDialog: 'chapter3_choices'
      }
    ]
  },
  {
    id: 'try_key_dialog',
    speaker: '旁白',
    content: '你尝试用钥匙开门...',
    triggerEvent: 'key_attempt'
  },
  {
    id: 'pull_alarm_dialog',
    speaker: '旁白',
    content: '你拉下了火警警报！整个监狱响起了刺耳的警报声！这是混乱的好时机，但也意味着所有狱警都会警觉起来！',
    triggerEvent: 'fire_alarm',
    nextDialog: 'after_alarm_escape'
  },
  {
    id: 'after_alarm_escape',
    speaker: '旁白',
    content: '所有狱警都在疏散人员。紧急出口的门被打开了！这是你逃跑的机会！',
    nextDialog: 'final_escape'
  },
  {
    id: 'final_escape',
    speaker: '旁白',
    content: '你冲出紧急出口，看到了久违的阳光！你成功了！',
    gameEnd: 'good',
    triggerEvent: 'good_ending'
  },
  {
    id: 'neutral_ending',
    speaker: '旁白',
    content: '你成功逃出了监狱，但你也知道，逃亡的生活才刚刚开始...',
    gameEnd: 'neutral',
    triggerEvent: 'neutral_ending'
  },
  {
    id: 'bad_ending',
    speaker: '旁白',
    content: '你的越狱计划失败了。狱警们把你抓了回去，这次被关进了更加严密的禁闭室。看来下次需要更加周密的计划...',
    gameEnd: 'bad',
    triggerEvent: 'bad_ending'
  },
  {
    id: 'secret_ending',
    speaker: '旁白',
    content: '就在你即将走出大门的时候，你发现了一个隐藏的通道。你好奇地走了进去，发现这里竟然是监狱长的秘密办公室！桌上放着一份文件，上面写着你被冤枉入狱的真相！原来这一切都是监狱长为了掩盖自己的罪行而策划的。你带着证据成功逃出，并将真相公之于众。不仅恢复了清白，还揭露了一个巨大的阴谋！',
    gameEnd: 'secret',
    triggerEvent: 'secret_ending'
  }
]

export function getDialogById(id: string): Dialog | undefined {
  return dialogs.find(d => d.id === id)
}
