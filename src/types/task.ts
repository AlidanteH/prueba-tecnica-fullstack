export interface Task {
  id: string
  title: string
  description: string | null
  completed: boolean
  created_at: string
}

export interface CreateTaskPayload {
  title: string
  description?: string
}

export interface UpdateTaskPayload {
  id: string
  title?: string
  description?: string
  completed?: boolean
}

