import { http } from './http'

export async function sendAiMessage(message: string): Promise<string> {
  const response = await http.post<{ response: string }>('/ai/chat', { message })
  return response.data.response
}