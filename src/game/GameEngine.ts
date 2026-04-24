import * as PIXI from 'pixi.js'
import type { SceneObject, AnimationConfig, EventResult } from '@/types'
import { getSceneById } from '@/data/scenes'

export interface GameEngineOptions {
  width: number
  height: number
  backgroundColor?: number
}

export type ObjectClickHandler = (object: SceneObject) => void

export class GameEngine {
  private app: PIXI.Application
  private stage: PIXI.Container
  private currentSceneId: string = ''
  private sceneObjects: Map<string, PIXI.Container> = new Map()
  private backgroundGraphics: PIXI.Graphics
  private clickHandler: ObjectClickHandler | null = null
  private isReady: boolean = false
  private isSceneLoading: boolean = false
  private pendingSceneId: string | null = null

  constructor(options: GameEngineOptions) {
    this.app = new PIXI.Application({
      width: options.width,
      height: options.height,
      backgroundColor: options.backgroundColor || 0x1a1a2e,
      antialias: true,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
      eventMode: 'passive'
    })

    this.stage = this.app.stage
    this.backgroundGraphics = new PIXI.Graphics()
    this.stage.addChild(this.backgroundGraphics)

    this.setupGlobalErrorHandling()
  }

  private setupGlobalErrorHandling(): void {
    const originalMapEvent = (this.app.renderer.events as any).mapEvent.bind(this.app.renderer.events)
    
    ;(this.app.renderer.events as any).mapEvent = (event: PointerEvent): void => {
      try {
        return originalMapEvent(event)
      } catch (err: any) {
        if (err.message && err.message.includes('Cannot find propagation path')) {
          console.warn('Caught PixiJS propagation path error - safely ignored:', err.message)
          this.resetEventState()
        } else {
          throw err
        }
      }
    }
  }

  private resetEventState(): void {
    try {
      const events = this.app.renderer.events as any
      if (events._activeEventBoundary) {
        const boundary = events._activeEventBoundary
        
        if (boundary.eventTargets) {
          boundary.eventTargets = []
        }
        if (boundary.target) {
          boundary.target = this.stage
        }
        if (boundary.rootTarget) {
          boundary.rootTarget = this.stage
        }
        if (boundary.lastOverTarget !== undefined) {
          boundary.lastOverTarget = null
        }
        if (boundary.lastPointerDownTarget !== undefined) {
          boundary.lastPointerDownTarget = null
        }
      }
    } catch (err) {
      console.warn('Error resetting event state:', err)
    }
  }

  public getView(): HTMLCanvasElement {
    return this.app.view as HTMLCanvasElement
  }

  public getApplication(): PIXI.Application {
    return this.app
  }

  public setClickHandler(handler: ObjectClickHandler): void {
    this.clickHandler = handler
  }

  public async loadScene(sceneId: string): Promise<void> {
    if (this.isSceneLoading) {
      this.pendingSceneId = sceneId
      return
    }

    this.isSceneLoading = true
    this.pendingSceneId = null

    const scene = getSceneById(sceneId)
    if (!scene) {
      console.error(`Scene not found: ${sceneId}`)
      this.isSceneLoading = false
      this.checkPendingScene()
      return
    }

    this.currentSceneId = sceneId
    
    await this.safeClearScene()
    
    this.drawBackground(scene.background)

    for (const obj of scene.objects) {
      if (obj.visible) {
        await this.createSceneObject(obj)
      }
    }

    this.isReady = true
    this.isSceneLoading = false
    
    this.checkPendingScene()
  }

  private checkPendingScene(): void {
    if (this.pendingSceneId) {
      const pendingId = this.pendingSceneId
      this.pendingSceneId = null
      this.loadScene(pendingId)
    }
  }

  private async safeClearScene(): Promise<void> {
    return new Promise<void>((resolve) => {
      for (const [id, container] of this.sceneObjects) {
        try {
          if (!container.destroyed) {
            container.eventMode = 'none'
            container.cursor = 'default'
            container.removeAllListeners()
            container.off('pointertap')
            container.off('pointerover')
            container.off('pointerout')
            container.off('pointermove')
            container.off('pointerdown')
            container.off('pointerup')
            container.off('pointerleave')
            container.off('pointerenter')
          }
        } catch (err) {
          console.warn(`Error removing listeners from ${id}:`, err)
        }
      }

      this.resetEventState()

      requestAnimationFrame(() => {
        for (const [id, container] of this.sceneObjects) {
          try {
            if (!container.destroyed && container.parent) {
              this.stage.removeChild(container)
            }
            if (!container.destroyed) {
              container.destroy({ children: true, texture: false, baseTexture: false })
            }
          } catch (err) {
            console.warn(`Error destroying container ${id}:`, err)
          }
        }
        this.sceneObjects.clear()
        this.resetEventState()
        resolve()
      })
    })
  }

  private drawBackground(type: string): void {
    this.backgroundGraphics.clear()
    
    switch (type) {
      case 'cell':
        this.drawCellBackground()
        break
      case 'corridor':
        this.drawCorridorBackground()
        break
      case 'exit':
        this.drawExitBackground()
        break
      default:
        this.drawDefaultBackground()
    }
  }

  private drawCellBackground(): void {
    const g = this.backgroundGraphics
    
    g.beginFill(0x2c2c54)
    g.drawRect(0, 0, this.app.screen.width, this.app.screen.height)
    g.endFill()

    g.beginFill(0x3d3d70)
    for (let y = 0; y < this.app.screen.height; y += 40) {
      for (let x = (y / 40) % 2 === 0 ? 0 : 40; x < this.app.screen.width; x += 80) {
        g.drawRect(x, y, 80, 40)
      }
    }
    g.endFill()

    g.lineStyle(2, 0x1a1a2e)
    for (let y = 0; y < this.app.screen.height; y += 40) {
      g.moveTo(0, y)
      g.lineTo(this.app.screen.width, y)
    }
    for (let x = 0; x < this.app.screen.width; x += 40) {
      g.moveTo(x, 0)
      g.lineTo(x, this.app.screen.height)
    }

    g.beginFill(0x4a4a6a)
    g.drawRect(530, 130, 160, 190)
    g.endFill()

    g.beginFill(0x87CEEB)
    g.drawRect(540, 140, 140, 170)
    g.endFill()

    g.lineStyle(8, 0x696969)
    for (let i = 0; i < 4; i++) {
      g.moveTo(540 + i * 45, 140)
      g.lineTo(540 + i * 45, 310)
    }
    g.lineStyle(8, 0x696969)
    for (let i = 0; i < 3; i++) {
      g.moveTo(540, 140 + i * 60)
      g.lineTo(680, 140 + i * 60)
    }

    g.beginFill(0x5c3c1e)
    g.drawRect(80, 330, 180, 100)
    g.endFill()

    g.beginFill(0x8B4513)
    g.drawRect(85, 335, 170, 60)
    g.endFill()

    g.beginFill(0xD2B48C)
    g.drawRect(90, 340, 160, 50)
    g.endFill()

    g.beginFill(0x5c4033)
    g.drawRect(580, 380, 140, 80)
    g.endFill()

    g.beginFill(0x4a3728)
    g.drawRect(585, 385, 130, 20)
    g.endFill()

    g.lineStyle(1, 0x2c2c54)
    for (let i = 0; i < 4; i++) {
      g.moveTo(590 + i * 35, 385)
      g.lineTo(590 + i * 35, 405)
    }
    g.lineStyle(0)

    g.beginFill(0x4a4a6a)
    g.drawRect(340, 180, 100, 280)
    g.endFill()

    g.lineStyle(4, 0x333333)
    g.drawRect(340, 180, 100, 280)
    g.lineStyle(0)

    g.beginFill(0x333333)
    g.drawRect(420, 310, 15, 15)
    g.endFill()

    g.beginFill(0xFFD700)
    g.drawCircle(427, 317, 5)
    g.endFill()
  }

  private drawCorridorBackground(): void {
    const g = this.backgroundGraphics
    
    g.beginFill(0x3d3d70)
    g.drawRect(0, 0, this.app.screen.width, this.app.screen.height)
    g.endFill()

    g.beginFill(0x4a4a6a)
    g.drawRect(0, 480, this.app.screen.width, 120)
    g.endFill()

    g.lineStyle(2, 0x333355)
    for (let x = 0; x < this.app.screen.width; x += 60) {
      g.moveTo(x, 480)
      g.lineTo(x, this.app.screen.height)
    }

    g.lineStyle(4, 0x666688)
    g.drawRect(130, 230, 140, 190)
    g.drawRect(330, 230, 140, 190)
    g.drawRect(530, 230, 140, 190)

    g.lineStyle(2, 0x888888)
    g.moveTo(0, 200)
    g.lineTo(this.app.screen.width, 200)

    for (let x = 100; x < this.app.screen.width; x += 200) {
      g.beginFill(0xFFFFE0)
      g.drawCircle(x, 50, 25)
      g.endFill()

      g.beginFill(0xFFFFFF)
      g.drawCircle(x, 50, 15)
      g.endFill()
    }
  }

  private drawExitBackground(): void {
    const g = this.backgroundGraphics
    
    g.beginFill(0x1a1a2e)
    g.drawRect(0, 0, this.app.screen.width, this.app.screen.height)
    g.endFill()

    g.beginFill(0x0a5c0a)
    g.drawRect(340, 130, 140, 240)
    g.endFill()

    g.beginFill(0x228B22)
    g.drawRect(345, 135, 130, 230)
    g.endFill()

    g.lineStyle(6, 0x666666)
    g.drawRect(340, 130, 140, 240)
    g.lineStyle(0)

    g.beginFill(0xFFFFFF)
    g.drawRect(380, 200, 60, 80)
    g.endFill()

    g.beginFill(0x228B22)
    g.drawRect(385, 205, 50, 70)
    g.endFill()

    g.lineStyle(3, 0xFFFFFF)
    g.moveTo(410, 210)
    g.lineTo(410, 270)
    g.moveTo(390, 240)
    g.lineTo(430, 240)

    g.beginFill(0x3a3a3a)
    g.drawRect(80, 180, 100, 200)
    g.endFill()

    g.beginFill(0x2a2a2a)
    g.drawRect(85, 185, 90, 190)
    g.endFill()

    g.lineStyle(2, 0x444444)
    for (let y = 185; y < 375; y += 40) {
      g.moveTo(85, y)
      g.lineTo(175, y)
    }
    g.lineStyle(0)

    g.beginFill(0x4a4a4a)
    g.drawRect(0, 450, this.app.screen.width, 150)
    g.endFill()

    g.lineStyle(2, 0x333333)
    for (let x = 0; x < this.app.screen.width; x += 50) {
      g.moveTo(x, 450)
      g.lineTo(x, this.app.screen.height)
    }
  }

  private drawDefaultBackground(): void {
    const g = this.backgroundGraphics
    g.beginFill(0x1a1a2e)
    g.drawRect(0, 0, this.app.screen.width, this.app.screen.height)
    g.endFill()
  }

  private async createSceneObject(obj: SceneObject): Promise<void> {
    const container = new PIXI.Container()
    container.x = obj.x
    container.y = obj.y
    container.width = obj.width
    container.height = obj.height

    const graphic = new PIXI.Graphics()
    
    if (obj.type === 'character') {
      this.drawStickman(graphic, obj.width, obj.height)
    } else {
      if (obj.icon) {
        const text = new PIXI.Text(obj.icon, {
          fontSize: Math.min(obj.width, obj.height) * 0.7,
          fill: 0xffffff
        })
        text.anchor.set(0.5)
        text.x = obj.width / 2
        text.y = obj.height / 2
        container.addChild(text)
      }

      graphic.lineStyle(2, 0xffffff, 0.3)
      graphic.drawRoundedRect(0, 0, obj.width, obj.height, 5)
      graphic.lineStyle(0)

      if (obj.type === 'interactive' || obj.type === 'item') {
        container.eventMode = 'static'
        container.cursor = 'pointer'

        container.on('pointertap', () => {
          if (container.destroyed || !container.parent) return
          if (this.isSceneLoading) return
          
          try {
            if (this.clickHandler) {
              this.clickHandler(obj)
            }
          } catch (err) {
            console.warn('Error in click handler:', err)
          }
        })

        container.on('pointerover', () => {
          if (container.destroyed || !container.parent) return
          
          try {
            container.scale.set(1.1)
            graphic.clear()
            graphic.lineStyle(2, 0xFFD700, 0.8)
            graphic.drawRoundedRect(0, 0, obj.width, obj.height, 5)
          } catch (err) {
            console.warn('Error in pointerover handler:', err)
          }
        })

        container.on('pointerout', () => {
          if (container.destroyed || !container.parent) return
          
          try {
            container.scale.set(1)
            graphic.clear()
            graphic.lineStyle(2, 0xffffff, 0.3)
            graphic.drawRoundedRect(0, 0, obj.width, obj.height, 5)
          } catch (err) {
            console.warn('Error in pointerout handler:', err)
          }
        })
      }
    }

    container.addChild(graphic)
    this.stage.addChild(container)
    this.sceneObjects.set(obj.id, container)

    if (obj.animation) {
      this.applyAnimation(container, {
        type: obj.animation as any,
        duration: 1000,
        repeat: -1
      })
    }
  }

  private drawStickman(graphic: PIXI.Graphics, width: number, height: number): void {
    const centerX = width / 2
    const headRadius = height * 0.12
    const bodyStart = headRadius * 2
    const bodyEnd = height * 0.55
    const armLength = width * 0.35
    const legLength = height * 0.35

    graphic.lineStyle(4, 0xFFFFFF)
    graphic.beginFill(0xFFFFFF)
    graphic.drawCircle(centerX, headRadius, headRadius)
    graphic.endFill()

    graphic.moveTo(centerX, bodyStart)
    graphic.lineTo(centerX, bodyEnd)

    graphic.moveTo(centerX, bodyStart + (bodyEnd - bodyStart) * 0.3)
    graphic.lineTo(centerX - armLength, bodyStart + (bodyEnd - bodyStart) * 0.5)

    graphic.moveTo(centerX, bodyStart + (bodyEnd - bodyStart) * 0.3)
    graphic.lineTo(centerX + armLength, bodyStart + (bodyEnd - bodyStart) * 0.5)

    graphic.moveTo(centerX, bodyEnd)
    graphic.lineTo(centerX - armLength * 0.7, bodyEnd + legLength)

    graphic.moveTo(centerX, bodyEnd)
    graphic.lineTo(centerX + armLength * 0.7, bodyEnd + legLength)

    graphic.lineStyle(2, 0x000000)
    graphic.beginFill(0x000000)
    graphic.drawCircle(centerX - headRadius * 0.3, headRadius - headRadius * 0.2, 2)
    graphic.drawCircle(centerX + headRadius * 0.3, headRadius - headRadius * 0.2, 2)
    graphic.endFill()

    graphic.lineStyle(2, 0x000000)
    graphic.moveTo(centerX - headRadius * 0.3, headRadius + headRadius * 0.3)
    graphic.lineTo(centerX + headRadius * 0.3, headRadius + headRadius * 0.3)
  }

  public applyAnimation(container: PIXI.Container, config: AnimationConfig): void {
    const duration = config.duration / 1000
    const delay = (config.delay || 0) / 1000

    switch (config.type) {
      case 'pulse':
        this.pulseAnimation(container, duration, delay, config.repeat)
        break
      case 'shake':
        this.shakeAnimation(container, duration, delay)
        break
      case 'fade':
        this.fadeAnimation(container, duration, delay, config.target?.opacity)
        break
      case 'move':
        this.moveAnimation(container, duration, delay, config.target?.x, config.target?.y)
        break
      case 'scale':
        this.scaleAnimation(container, duration, delay, config.target?.scale)
        break
    }
  }

  private pulseAnimation(container: PIXI.Container, duration: number, delay: number, repeat?: number): void {
    const originalScale = container.scale.x
    let time = delay
    let growing = true
    const amplitude = 0.1

    const ticker = () => {
      if (container.destroyed) {
        this.app.ticker.remove(ticker)
        return
      }
      
      time += this.app.ticker.elapsedMS / 1000
      
      if (time >= duration) {
        time = 0
        growing = !growing
      }

      const progress = time / duration
      const scaleOffset = amplitude * Math.sin(progress * Math.PI)
      container.scale.set(originalScale + (growing ? scaleOffset : -scaleOffset))
    }

    this.app.ticker.add(ticker)
  }

  private shakeAnimation(container: PIXI.Container, duration: number, delay: number): void {
    const originalX = container.x
    const shakeAmplitude = 5
    let time = delay
    const totalShakes = 5

    const ticker = () => {
      if (container.destroyed) {
        this.app.ticker.remove(ticker)
        return
      }
      
      time += this.app.ticker.elapsedMS / 1000
      
      if (time < duration) {
        const progress = time / duration
        const shakeCount = Math.floor(progress * totalShakes * 2)
        const offset = shakeAmplitude * (shakeCount % 2 === 0 ? 1 : -1) * (1 - progress)
        container.x = originalX + offset
      } else {
        container.x = originalX
        this.app.ticker.remove(ticker)
      }
    }

    this.app.ticker.add(ticker)
  }

  private fadeAnimation(container: PIXI.Container, duration: number, delay: number, targetOpacity?: number): void {
    const startOpacity = container.alpha
    const endOpacity = targetOpacity ?? 0
    let time = delay

    const ticker = () => {
      if (container.destroyed) {
        this.app.ticker.remove(ticker)
        return
      }
      
      time += this.app.ticker.elapsedMS / 1000
      
      if (time < duration) {
        const progress = time / duration
        container.alpha = startOpacity + (endOpacity - startOpacity) * progress
      } else {
        container.alpha = endOpacity
        this.app.ticker.remove(ticker)
      }
    }

    this.app.ticker.add(ticker)
  }

  private moveAnimation(container: PIXI.Container, duration: number, delay: number, targetX?: number, targetY?: number): void {
    const startX = container.x
    const startY = container.y
    const endX = targetX ?? startX
    const endY = targetY ?? startY
    let time = delay

    const ticker = () => {
      if (container.destroyed) {
        this.app.ticker.remove(ticker)
        return
      }
      
      time += this.app.ticker.elapsedMS / 1000
      
      if (time < duration) {
        const progress = time / duration
        container.x = startX + (endX - startX) * progress
        container.y = startY + (endY - startY) * progress
      } else {
        container.x = endX
        container.y = endY
        this.app.ticker.remove(ticker)
      }
    }

    this.app.ticker.add(ticker)
  }

  private scaleAnimation(container: PIXI.Container, duration: number, delay: number, targetScale?: number): void {
    const startScale = container.scale.x
    const endScale = targetScale ?? 1
    let time = delay

    const ticker = () => {
      if (container.destroyed) {
        this.app.ticker.remove(ticker)
        return
      }
      
      time += this.app.ticker.elapsedMS / 1000
      
      if (time < duration) {
        const progress = time / duration
        const scale = startScale + (endScale - startScale) * progress
        container.scale.set(scale)
      } else {
        container.scale.set(endScale)
        this.app.ticker.remove(ticker)
      }
    }

    this.app.ticker.add(ticker)
  }

  public animateObject(objectId: string, animation: string): void {
    const container = this.sceneObjects.get(objectId)
    if (!container) return

    switch (animation) {
      case 'shake':
        this.shakeAnimation(container, 0.5, 0)
        break
      case 'disappear':
        this.fadeAnimation(container, 0.5, 0, 0)
        setTimeout(() => {
          if (!container.destroyed) {
            container.visible = false
          }
        }, 500)
        break
      case 'appear':
        container.alpha = 0
        container.visible = true
        this.fadeAnimation(container, 0.5, 0, 1)
        break
    }
  }

  public hideObject(objectId: string): void {
    const container = this.sceneObjects.get(objectId)
    if (container && !container.destroyed) {
      container.visible = false
    }
  }

  public showObject(objectId: string): void {
    const container = this.sceneObjects.get(objectId)
    if (container && !container.destroyed) {
      container.visible = true
    }
  }

  public resize(width: number, height: number): void {
    this.app.renderer.resize(width, height)
    if (this.currentSceneId && !this.isSceneLoading) {
      this.loadScene(this.currentSceneId)
    }
  }

  public destroy(): void {
    this.safeClearScene().then(() => {
      this.app.destroy(true)
    })
  }

  public getCurrentSceneId(): string {
    return this.currentSceneId
  }
}
