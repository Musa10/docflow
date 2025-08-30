export async function apiClient<T>(url: string, options?: RequestInit): Promise<T> {
  const endpoint = `${process.env.HOST + url}`
  const res = await fetch(endpoint, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include', // if Odoo needs session cookies
    ...options,
  })

  if (!res.ok) {
    throw new Error((await res.text()) || 'API request failed')
  }

  return res.json() as Promise<T>
}
