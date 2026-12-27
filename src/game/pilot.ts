import { Accelerator } from './accelerator'
import { profiles, seed } from '../saves'
import { FreeDrive, type Shoal, type DriveSurface } from './freeDrive'
import { Voyage, type Course } from './course'

export class Pilot {
  voyage: Voyage
  drive?: FreeDrive
  accelerator?:Accelerator
  trails=true
  review?: (draw:import("../noclip/gfx/helpers/DebugDraw").DebugDraw)=>void
  editing=false
  constructor(course: Course, readonly shoals: Shoal[]=[],spawn?:string, private surface?:DriveSurface) {
    this.voyage=new Voyage(course,profiles.data,spawn,seed)
    this.resetAccelerator()
  }
  resetAccelerator() {
    const rings=this.voyage.course.rings
    this.accelerator=rings?new Accelerator(rings):undefined
  }
  toggleDrive() {
    this.drive=this.drive?undefined:new FreeDrive(this.voyage.matrix(),this.shoals,this.voyage.course.units,this.surface)
  }
  get grade() { return this.drive?.grade??this.voyage.track.grade(this.voyage.progress) }
  get pose() { return this.drive?.pose??this.voyage.matrix() }
  get prompt() {
    return this.drive?(this.drive.blocked?'Shallows - turn away':'Free drive'):this.voyage.prompt
  }
}
