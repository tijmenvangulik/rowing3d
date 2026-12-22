// Provisional arcade handling, in metres and seconds.
export class Rowing {
  distance = 0
  speed = 0

  stroke() {
    this.speed = Math.min(6, this.speed + 1.6)
  }

  advance(seconds: number) {
    const drag = 0.35
    const next = this.speed * Math.exp(-drag * seconds)
    this.distance += (this.speed - next) / drag
    this.speed = next
  }
}
