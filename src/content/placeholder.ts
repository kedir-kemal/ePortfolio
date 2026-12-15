// Anything missing becomes a visible placeholder. Search the codebase for "PLACEHOLDER" to list what is still open.
export const PH = (text: string) => `[PLACEHOLDER: ${text}]`
export const isPh = (s?: string) => !!s && s.startsWith('[PLACEHOLDER:')
