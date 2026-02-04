import { NextRequest, NextResponse } from 'next/server'
import { getPromptByThemes, getRandomPrompt } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { themeIds, random } = await request.json()

    let prompt

    // If random flag is set or no themes provided, get a random prompt from all
    if (random || !themeIds || themeIds.length === 0) {
      prompt = await getRandomPrompt()
    } else {
      prompt = await getPromptByThemes(themeIds)
    }

    if (!prompt) {
      return NextResponse.json(
        { error: 'No prompts found' },
        { status: 404 }
      )
    }

    return NextResponse.json(prompt)
  } catch (error) {
    console.error('Error generating prompt:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
