export type Mood = 'calm' | 'restless' | 'heavy' | 'light' | 'curious' | 'grateful' | 'raw' | 'hopeful'

export interface Reflection {
  id: string
  body: string
  mood: Mood
  tags: string[]
  createdAt: string // ISO
  echoes?: string[] // ids of related past reflections
}

export type View = 'write' | 'feed' | 'constellation' | 'detail'
