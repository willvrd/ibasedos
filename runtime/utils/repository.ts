
const baseUrl = '/iblog/v1'

export const ibasedosCategoryRepository = {
  async index(params: Record<string, unknown> = {}): Promise<{ data: Category[] }> {
    const { $apiFetch } = useNuxtApp()
    return $apiFetch<{ data: Category[] }>(`${baseUrl}/categories`, {
      method: 'GET',
      params
    })
  },
}
