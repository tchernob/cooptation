import { create } from 'zustand'

interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  message: string
  duration?: number
}

interface UiState {
  sidebarOpen: boolean
  toasts: Toast[]
  confettiActive: boolean

  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  showToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
  triggerConfetti: () => void
}

export const useUiStore = create<UiState>((set, get) => ({
  sidebarOpen: true,
  toasts: [],
  confettiActive: false,

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),

  showToast: (toast) => {
    const id = Math.random().toString(36).substring(7)
    const newToast = { ...toast, id }
    set((state) => ({ toasts: [...state.toasts, newToast] }))

    // Auto remove after duration
    setTimeout(() => {
      get().removeToast(id)
    }, toast.duration || 4000)
  },

  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
  },

  triggerConfetti: () => {
    set({ confettiActive: true })
    setTimeout(() => set({ confettiActive: false }), 3000)
  },
}))
