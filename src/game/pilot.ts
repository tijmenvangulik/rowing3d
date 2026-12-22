import { FreeDrive, type Shoal } from './freeDrive'
import { Voyage, type Course } from './course'

export class Pilot {
  voyage: Voyage
  drive?: FreeDrive
  trails=true
  editing=false
  inVR=false
  constructor(course: Course, readonly shoals: Shoal[]=[],spawn?:string) {
    this.voyage=new Voyage(course,localStorage,spawn)
  }
  toggleDrive() {
    this.drive=this.drive?undefined:new FreeDrive(this.voyage.matrix(),this.shoals,this.voyage.course.units)
  }
  get pose() { return this.drive?.pose??this.voyage.matrix() }
  get prompt() {
    return this.drive?(this.drive.blocked?'Shallows - turn away':'Free drive'):this.voyage.prompt
  }
}
