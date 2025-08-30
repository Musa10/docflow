import { StateCreator, create } from 'zustand'
import { DevtoolsOptions, devtools } from 'zustand/middleware'
import { PersistOptions, persist } from 'zustand/middleware'

export function createBaseStore<T>(store: StateCreator<T, [], []>, name: string) {
  return create<T>()(
    devtools(persist(store, { name } as PersistOptions<T, T>), {
      name: `${name}-devtools`,
    } as DevtoolsOptions)
  )
}
