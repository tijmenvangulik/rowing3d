// Seated coordinates, in metres. Positive Z is the drive toward the stern.
export const trackingDefaults={reachCm:16,driveCm:20,smoothingMs:55,leanPercent:100}

export class Motion {
  private readonly settings:typeof trackingDefaults
  constructor(settings=trackingDefaults) { this.settings=settings }
  private last?: number
  private filtered = 0
  private extreme = 0
  private armed = false
  private elapsed = 0
  reset() { this.last = undefined }

  sample(z: number, dt: number) {
    if (this.last === undefined || dt <= 0 || dt > .15 || Math.abs(z - this.last) > .12) {
      this.last = this.extreme = this.filtered = z
      this.armed = false
      return false
    }
    this.last = z
    this.filtered += (z - this.filtered) * (1 - Math.exp(-dt*1000 / this.settings.smoothingMs))
    this.elapsed += dt
    if (!this.armed) {
      this.extreme = Math.max(this.extreme, this.filtered)
      if (this.extreme - this.filtered >= this.settings.reachCm/100) {
        this.armed = true
        this.extreme = this.filtered
        this.elapsed = 0
      }
    } else {
      this.extreme = Math.min(this.extreme, this.filtered)
      if (this.elapsed > 4 || this.filtered - this.extreme >= this.settings.driveCm/100) {
        this.extreme = this.filtered
        this.armed = false
        return this.elapsed >= .18 && this.elapsed <= 4
      }
    }
    return false
  }
}

export class Lean {
  selected = 0
  private held = 0
  sample(x: number, dt: number, exits=2) {
    if (Math.abs(x) < .09 || dt > .15) this.held = 0
    else {
      if (Math.sign(x) !== Math.sign(this.held)) this.held = 0
      this.held += Math.sign(x) * dt
      if (Math.abs(this.held) >= .25) this.selected = x > 0 ? exits-1 : 0
    }
  }
}
