import type { SceneObject, EventResult, Dialog, Choice, Item } from '@/types'
import { getDialogById } from '@/data/dialogs'
import { getSceneById } from '@/data/scenes'
import { getItemById } from '@/data/items'
import { getAchievementById } from '@/data/achievements'
import { useGameStore } from '@/stores/gameStore'

export class EventSystem {
  private gameStore: ReturnType<typeof useGameStore>

  constructor() {
    this.gameStore = useGameStore()
  }

  public handleObjectClick(obj: SceneObject): EventResult | null {
    console.log('Object clicked:', obj.name)

    if (obj.requiresItem && this.gameStore.gameState.selectedItem) {
      const selectedItem = this.gameStore.gameState.selectedItem
      if (!selectedItem.canUseWith.includes(obj.id)) {
        return {
          success: false,
          message: '这个道具在这里没用。'
        }
      }
    }

    if (obj.triggersDialog) {
      const dialog = getDialogById(obj.triggersDialog)
      if (dialog) {
        this.gameStore.setDialog(dialog.id)
        return {
          success: true,
          triggerDialog: dialog.id
        }
      }
    }

    if (obj.triggersEvent) {
      return this.handleEvent(obj.triggersEvent, obj)
    }

    if (obj.unlocksItem) {
      this.gameStore.addItem(obj.unlocksItem)
      return {
        success: true,
        message: `你获得了 ${getItemById(obj.unlocksItem)?.name}！`
      }
    }

    return {
      success: true,
      message: `你检查了${obj.name}。`
    }
  }

  public handleChoice(choice: Choice): EventResult | null {
    console.log('Choice selected:', choice.text)

    this.gameStore.addChoiceMade(choice.id)

    if (choice.unlockItem) {
      this.gameStore.addItem(choice.unlockItem)
    }

    if (choice.unlockAchievement) {
      this.gameStore.unlockAchievement(choice.unlockAchievement)
    }

    if (choice.setFlag) {
      this.gameStore.setFlag(choice.setFlag)
    }

    if (choice.triggerEvent) {
      return this.handleEvent(choice.triggerEvent)
    }

    if (choice.nextDialog) {
      const dialog = getDialogById(choice.nextDialog)
      if (dialog) {
        this.gameStore.setDialog(dialog.id)
        return {
          success: true,
          triggerDialog: dialog.id
        }
      }
    }

    return {
      success: true
    }
  }

  public handleEvent(eventName: string, obj?: SceneObject): EventResult | null {
    console.log('Event triggered:', eventName)

    switch (eventName) {
      case 'eat_cake':
        return this.handleEatCake()
      case 'examine_cake':
        return this.handleExamineCake()
      case 'hide_cake':
        return this.handleHideCake()
      case 'check_window':
        return this.handleCheckWindow()
      case 'check_door':
        return this.handleCheckDoor()
      case 'check_bed':
        return this.handleCheckBed()
      case 'wait':
        return this.handleWait()
      case 'use_file_on_window':
        return this.handleUseFileOnWindow()
      case 'sawing_bars':
        return this.handleSawingBars()
      case 'try_pick_lock':
        return this.handleTryPickLock()
      case 'picking_lock':
        return this.handlePickingLock()
      case 'look_under_bed':
        return this.handleLookUnderBed()
      case 'lift_mattress':
        return this.handleLiftMattress()
      case 'alarm_triggered':
        return this.handleAlarmTriggered()
      case 'game_over_bad':
        return this.handleGameOverBad()
      case 'go_storage':
        return this.handleGoStorage()
      case 'go_guard_room':
        return this.handleGoGuardRoom()
      case 'go_emergency':
        return this.handleGoEmergency()
      case 'take_uniform':
        return this.handleTakeUniform()
      case 'search_tools':
        return this.handleSearchTools()
      case 'sneak_in':
        return this.handleSneakIn()
      case 'sneaking_attempt':
        return this.handleSneakingAttempt()
      case 'use_cookie':
        return this.handleUseCookie()
      case 'cookie_attempt':
        return this.handleCookieAttempt()
      case 'try_key':
        return this.handleTryKey()
      case 'key_attempt':
        return this.handleKeyAttempt()
      case 'pull_alarm':
        return this.handlePullAlarm()
      case 'fire_alarm':
        return this.handleFireAlarm()
      case 'good_ending':
        return this.handleGoodEnding()
      case 'neutral_ending':
        return this.handleNeutralEnding()
      case 'bad_ending':
        return this.handleBadEnding()
      case 'secret_ending':
        return this.handleSecretEnding()
      default:
        return {
          success: false,
          message: '未知事件。'
        }
    }
  }

  private handleEatCake(): EventResult {
    return {
      success: true,
      message: '你吃掉了蛋糕，味道还不错！'
    }
  }

  private handleExamineCake(): EventResult {
    return {
      success: true,
      message: '你仔细检查了蛋糕...'
    }
  }

  private handleHideCake(): EventResult {
    return {
      success: true,
      message: '你把蛋糕藏了起来。'
    }
  }

  private handleCheckWindow(): EventResult {
    return {
      success: true,
      message: '窗户上有铁栅栏，但看起来有些松动...'
    }
  }

  private handleCheckDoor(): EventResult {
    return {
      success: true,
      message: '门锁是老式挂锁，也许可以撬开。'
    }
  }

  private handleCheckBed(): EventResult {
    return {
      success: true,
      message: '床垫很硬，但下面好像有东西...'
    }
  }

  private handleWait(): EventResult {
    return {
      success: true,
      message: '你决定等等看...'
    }
  }

  private handleUseFileOnWindow(): EventResult {
    if (!this.gameStore.hasItem('file')) {
      return {
        success: false,
        message: '你需要一把锉刀！'
      }
    }
    return {
      success: true,
      message: '你开始用锉刀锯栅栏...'
    }
  }

  private handleSawingBars(): EventResult {
    const hasFile = this.gameStore.hasItem('file')
    const hasWire = this.gameStore.hasItem('wire')
    const hasToothpick = this.gameStore.hasItem('toothpick')

    if (hasFile) {
      this.gameStore.setFlag('window_open', true)
      this.gameStore.unlockAchievement('lock_picker')
      return {
        success: true,
        message: '你成功锯断了铁栅栏！窗户现在可以打开了。',
        triggerDialog: 'success_escape'
      }
    }

    if (hasWire || hasToothpick) {
      return {
        success: false,
        message: '这个工具不够结实，无法锯断铁栅栏。',
        triggerDialog: 'cell_options'
      }
    }

    return {
      success: false,
      message: '你没有合适的工具。',
      triggerDialog: 'cell_options'
    }
  }

  private handleTryPickLock(): EventResult {
    const hasHairpin = this.gameStore.hasItem('hairpin')
    const hasWire = this.gameStore.hasItem('wire')
    const hasToothpick = this.gameStore.hasItem('toothpick')

    if (hasHairpin || hasWire) {
      return {
        success: true,
        message: '你开始尝试撬锁...'
      }
    }

    if (hasToothpick) {
      return {
        success: false,
        message: '牙签太细了，无法撬开锁。',
        triggerDialog: 'cell_options'
      }
    }

    return {
      success: false,
      message: '你没有合适的工具来撬锁。',
      triggerDialog: 'cell_options'
    }
  }

  private handlePickingLock(): EventResult {
    const hasHairpin = this.gameStore.hasItem('hairpin')
    const hasWire = this.gameStore.hasItem('wire')

    const success = Math.random() > 0.3

    if (hasHairpin && success) {
      this.gameStore.unlockAchievement('lock_picker')
      this.gameStore.setFlag('door_open', true)
      return {
        success: true,
        message: '你成功撬开了锁！',
        triggerDialog: 'success_escape',
        changeScene: 'cell_prep'
      }
    }

    if (hasWire && success) {
      this.gameStore.unlockAchievement('lock_picker')
      this.gameStore.setFlag('door_open', true)
      return {
        success: true,
        message: '你成功撬开了锁！',
        triggerDialog: 'success_escape',
        changeScene: 'cell_prep'
      }
    }

    const isCaught = Math.random() > 0.5
    if (isCaught) {
      return {
        success: false,
        message: '你被狱警发现了！',
        triggerDialog: 'guard_caught',
        gameEnd: 'bad'
      }
    }

    return {
      success: false,
      message: '撬锁失败了，再试试其他方法。',
      triggerDialog: 'cell_options'
    }
  }

  private handleLookUnderBed(): EventResult {
    if (this.gameStore.getFlag('looked_under_bed')) {
      return {
        success: false,
        message: '床底下已经没有东西了。'
      }
    }
    this.gameStore.setFlag('looked_under_bed', true)
    return {
      success: true,
      message: '你找到了一段绳子！'
    }
  }

  private handleLiftMattress(): EventResult {
    if (this.gameStore.getFlag('lifted_mattress')) {
      return {
        success: false,
        message: '床垫下面已经没有东西了。'
      }
    }
    this.gameStore.setFlag('lifted_mattress', true)
    return {
      success: true,
      message: '你找到了发夹和铁丝！'
    }
  }

  private handleAlarmTriggered(): EventResult {
    this.gameStore.setFlag('alarm_active', true)
    return {
      success: true,
      message: '警报响起了！这是混乱的好时机！'
    }
  }

  private handleGameOverBad(): EventResult {
    return {
      success: false,
      message: '你被发现了！',
      gameEnd: 'bad'
    }
  }

  private handleGoStorage(): EventResult {
    return {
      success: true,
      message: '你进入了储物室。'
    }
  }

  private handleGoGuardRoom(): EventResult {
    return {
      success: true,
      message: '你接近了警卫室。'
    }
  }

  private handleGoEmergency(): EventResult {
    return {
      success: true,
      message: '你来到紧急出口前。'
    }
  }

  private handleTakeUniform(): EventResult {
    this.gameStore.setFlag('has_uniform', true)
    return {
      success: true,
      message: '你穿上了狱警制服，还找到了一把钥匙！'
    }
  }

  private handleSearchTools(): EventResult {
    if (this.gameStore.getFlag('searched_tools')) {
      return {
        success: false,
        message: '储物室里已经没有有用的东西了。'
      }
    }
    this.gameStore.setFlag('searched_tools', true)
    return {
      success: true,
      message: '你找到了一些饼干！'
    }
  }

  private handleSneakIn(): EventResult {
    return {
      success: true,
      message: '你试图悄悄溜进去...'
    }
  }

  private handleSneakingAttempt(): EventResult {
    const hasUniform = this.gameStore.getFlag('has_uniform')
    const success = hasUniform ? Math.random() > 0.1 : Math.random() > 0.6

    if (success) {
      this.gameStore.unlockAchievement('sneaky')
      if (!this.gameStore.hasItem('key')) {
        this.gameStore.addItem('key')
      }
      return {
        success: true,
        message: '你成功潜入！在桌上找到了一把钥匙！',
        triggerDialog: 'emergency_dialog',
        changeScene: 'corridor'
      }
    }

    const isCaught = Math.random() > 0.3
    if (isCaught) {
      return {
        success: false,
        message: '你被发现了！',
        triggerDialog: 'guard_caught',
        gameEnd: 'bad'
      }
    }

    return {
      success: false,
      message: '潜入失败，你退了出来。',
      triggerDialog: 'chapter3_choices'
    }
  }

  private handleUseCookie(): EventResult {
    if (!this.gameStore.hasItem('cookie')) {
      return {
        success: false,
        message: '你没有饼干！',
        triggerDialog: 'guard_room_choices'
      }
    }
    return {
      success: true,
      message: '你拿着饼干走了进去...'
    }
  }

  private handleCookieAttempt(): EventResult {
    if (!this.gameStore.hasItem('cookie')) {
      return {
        success: false,
        message: '你没有饼干！',
        triggerDialog: 'chapter3_choices'
      }
    }

    this.gameStore.removeItem('cookie')
    const success = Math.random() > 0.2

    if (success) {
      this.gameStore.unlockAchievement('smooth_talker')
      if (!this.gameStore.hasItem('key')) {
        this.gameStore.addItem('key')
      }
      return {
        success: true,
        message: '狱警很高兴地接受了饼干，并给了你一把备用钥匙！',
        triggerDialog: 'emergency_dialog',
        changeScene: 'corridor'
      }
    }

    return {
      success: false,
      message: '狱警怀疑地看着你，你赶紧退了出来。',
      triggerDialog: 'chapter3_choices'
    }
  }

  private handleTryKey(): EventResult {
    if (!this.gameStore.hasItem('key')) {
      return {
        success: false,
        message: '你没有钥匙！',
        triggerDialog: 'emergency_choices'
      }
    }
    return {
      success: true,
      message: '你尝试用钥匙开门...'
    }
  }

  private handleKeyAttempt(): EventResult {
    if (!this.gameStore.hasItem('key')) {
      return {
        success: false,
        message: '你没有钥匙！',
        triggerDialog: 'chapter3_choices'
      }
    }

    const success = Math.random() > 0.1

    if (success) {
      return {
        success: true,
        message: '门开了！',
        triggerDialog: 'final_escape',
        changeScene: 'escape_attempt'
      }
    }

    return {
      success: false,
      message: '钥匙断在了锁里！也许应该试试其他方法。',
      triggerDialog: 'emergency_choices'
    }
  }

  private handlePullAlarm(): EventResult {
    this.gameStore.setFlag('fire_alarm_active', true)
    return {
      success: true,
      message: '你拉下了火警警报！'
    }
  }

  private handleFireAlarm(): EventResult {
    this.gameStore.unlockAchievement('lucky')
    return {
      success: true,
      message: '所有狱警都在疏散，紧急出口打开了！',
      changeScene: 'escape_attempt'
    }
  }

  private handleGoodEnding(): EventResult {
    this.gameStore.gameEnd('good')
    return {
      success: true,
      message: '你成功逃出了监狱！',
      gameEnd: 'good'
    }
  }

  private handleNeutralEnding(): EventResult {
    this.gameStore.gameEnd('neutral')
    return {
      success: true,
      message: '你逃出了监狱，但逃亡生活才刚刚开始...',
      gameEnd: 'neutral'
    }
  }

  private handleBadEnding(): EventResult {
    this.gameStore.gameEnd('bad')
    return {
      success: false,
      message: '你的越狱计划失败了。',
      gameEnd: 'bad'
    }
  }

  private handleSecretEnding(): EventResult {
    if (!this.gameStore.hasItem('key')) {
      return {
        success: false,
        message: '这面墙壁看起来有些不对劲，但你需要钥匙才能打开隐藏的机关。',
        triggerDialog: 'chapter3_choices'
      }
    }

    this.gameStore.gameEnd('secret')
    return {
      success: true,
      message: '你发现了监狱长的秘密！',
      gameEnd: 'secret'
    }
  }
}
