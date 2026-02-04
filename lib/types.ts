export interface Theme {
  id: string
  name: string
  description?: string
  icon?: string
  category?: string
  color?: string
}

export interface Prompt {
  id: string
  text: string
  themes: string[]
  created_at?: string
  usage_count?: number
}

export interface WashiTape {
  id: string
  name: string
  imageUrl: string
  color?: string
}

export type WashiTapeSlot = 
  | 'top-left'
  | 'top-middle'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-middle'
  | 'bottom-right'

export interface WashiTapeConfig {
  slot: WashiTapeSlot
  washiTapeId: string
}

export interface UserPrompt {
  id: string
  prompt_id: string
  response_text?: string
  washi_tape_config: WashiTapeConfig[]
  image_url?: string
  created_at: string
}

export interface BoardPost {
  id: string
  user_prompt_id: string
  likes_count: number
  created_at: string
}
