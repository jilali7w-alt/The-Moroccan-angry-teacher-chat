
export interface Dialogue {
  text: string;
  translation?: string;
  isAngry: boolean;
}

export enum TeacherState {
  IDLE = 'IDLE',
  TALKING = 'TALKING',
  ANGRY = 'ANGRY',
  SUSPICIOUS = 'SUSPICIOUS'
}
