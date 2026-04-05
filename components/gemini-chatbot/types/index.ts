export interface Message {
  role: "user" | "model"
  text: string
}

export interface ChatApiSuccess {
  reply: string
}

export interface ChatApiError {
  code?: string
  message?: string
}

export interface SendMessageResult {
  nextMessages: Message[]
  error?: string
}
