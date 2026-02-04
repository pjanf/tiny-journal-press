import { supabase } from './supabase'
import { Theme, Prompt, UserPrompt, BoardPost } from './types'

export async function getThemes(): Promise<Theme[]> {
  const { data, error } = await supabase
    .from('themes')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching themes:', error)
    return []
  }

  return data || []
}

export async function getRandomPrompt(): Promise<Prompt | null> {
  try {
    const { data, error } = await supabase
      .from('prompts')
      .select('*')

    if (error) {
      console.error('Error fetching prompts:', error)
      return null
    }

    if (!data || data.length === 0) {
      console.warn('No prompts found in database')
      return null
    }

    // Get a random prompt
    const randomIndex = Math.floor(Math.random() * data.length)
    const selectedPrompt = data[randomIndex]

    // Increment usage count
    await supabase
      .from('prompts')
      .update({ usage_count: (selectedPrompt.usage_count || 0) + 1 })
      .eq('id', selectedPrompt.id)

    return selectedPrompt
  } catch (error) {
    console.error('Error in getRandomPrompt:', error)
    return null
  }
}

export async function getPromptByThemes(themeIds: string[]): Promise<Prompt | null> {
  if (themeIds.length === 0) {
    return getRandomPrompt()
  }

  try {
    // Get all prompts and filter client-side for better compatibility
    const { data, error } = await supabase
      .from('prompts')
      .select('*')

    if (error) {
      console.error('Error fetching prompts:', error)
      return null
    }

    if (!data || data.length === 0) {
      console.warn('No prompts found in database')
      return null
    }

    // Filter prompts that contain any of the selected themes
    const matchingPrompts = data.filter((prompt: any) => {
      if (!prompt.themes || !Array.isArray(prompt.themes)) return false
      return themeIds.some(themeId => prompt.themes.includes(themeId))
    })

    if (matchingPrompts.length === 0) {
      // If no exact match, use any prompt as fallback
      console.warn('No prompts match selected themes, using random prompt')
      const randomIndex = Math.floor(Math.random() * data.length)
      const selectedPrompt = data[randomIndex]
      
      // Increment usage count
      await supabase
        .from('prompts')
        .update({ usage_count: (selectedPrompt.usage_count || 0) + 1 })
        .eq('id', selectedPrompt.id)
      
      return selectedPrompt
    }

    // Sort by usage count and randomly select from matches
    matchingPrompts.sort((a: any, b: any) => (a.usage_count || 0) - (b.usage_count || 0))
    const randomIndex = Math.floor(Math.random() * Math.min(matchingPrompts.length, 10))
    const selectedPrompt = matchingPrompts[randomIndex]

    // Increment usage count
    await supabase
      .from('prompts')
      .update({ usage_count: (selectedPrompt.usage_count || 0) + 1 })
      .eq('id', selectedPrompt.id)

    return selectedPrompt
  } catch (error) {
    console.error('Error in getPromptByThemes:', error)
    return null
  }
}

export async function saveUserPrompt(userPrompt: Omit<UserPrompt, 'id' | 'created_at'>): Promise<UserPrompt | null> {
  const { data, error } = await supabase
    .from('user_prompts')
    .insert(userPrompt)
    .select()
    .single()

  if (error) {
    console.error('Error saving user prompt:', error)
    return null
  }

  return data
}

export async function getBoardPosts(limit = 20, offset = 0): Promise<BoardPost[]> {
  const { data, error } = await supabase
    .from('board_posts')
    .select('*')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error('Error fetching board posts:', error)
    return []
  }

  return data || []
}

export interface CommunityPost {
  id: string
  prompt_text: string
  response_text: string
  theme_name?: string
  theme_icon?: string
  created_at: string
  likes_count: number
}

export async function getCommunityPosts(limit = 20, offset = 0): Promise<CommunityPost[]> {
  try {
    // Get board posts with user_prompt data
    const { data: boardPosts, error: boardError } = await supabase
      .from('board_posts')
      .select(`
        id,
        likes_count,
        created_at,
        user_prompt_id
      `)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (boardError || !boardPosts) {
      console.error('Error fetching board posts:', boardError)
      return []
    }

    // Get user_prompts for these board posts
    const userPromptIds = boardPosts.map(bp => bp.user_prompt_id)
    const { data: userPrompts, error: upError } = await supabase
      .from('user_prompts')
      .select('id, prompt_id, response_text')
      .in('id', userPromptIds)

    if (upError || !userPrompts) {
      console.error('Error fetching user prompts:', upError)
      return []
    }

    // Get prompts for these user_prompts
    const promptIds = userPrompts.map(up => up.prompt_id)
    const { data: prompts, error: promptError } = await supabase
      .from('prompts')
      .select('id, text, themes')
      .in('id', promptIds)

    if (promptError || !prompts) {
      console.error('Error fetching prompts:', promptError)
      return []
    }

    // Get all themes
    const { data: themes } = await supabase
      .from('themes')
      .select('id, name, icon')

    // Build the community posts
    const communityPosts: CommunityPost[] = boardPosts.map(bp => {
      const userPrompt = userPrompts.find(up => up.id === bp.user_prompt_id)
      const prompt = prompts.find(p => p.id === userPrompt?.prompt_id)
      const themeId = prompt?.themes?.[0]
      const theme = themes?.find(t => t.id === themeId)

      return {
        id: bp.id,
        prompt_text: prompt?.text || '',
        response_text: userPrompt?.response_text || '',
        theme_name: theme?.name,
        theme_icon: theme?.icon,
        created_at: bp.created_at,
        likes_count: bp.likes_count || 0
      }
    })

    return communityPosts
  } catch (error) {
    console.error('Error in getCommunityPosts:', error)
    return []
  }
}

export async function createBoardPost(
  promptId: string,
  responseText: string
): Promise<{ userPrompt: UserPrompt; boardPost: BoardPost } | null> {
  try {
    // 1. Save to user_prompts table
    const userPrompt = await saveUserPrompt({
      prompt_id: promptId,
      response_text: responseText,
      washi_tape_config: [],
      image_url: undefined
    })

    if (!userPrompt) {
      console.error('Failed to create user prompt')
      return null
    }

    // 2. Create board_posts entry
    const { data: boardPost, error } = await supabase
      .from('board_posts')
      .insert({
        user_prompt_id: userPrompt.id,
        likes_count: 0
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating board post:', error)
      return null
    }

    return { userPrompt, boardPost }
  } catch (error) {
    console.error('Error in createBoardPost:', error)
    return null
  }
}
