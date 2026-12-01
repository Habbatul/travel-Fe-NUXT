export const parseNumericPrice = (price: unknown): number | null => {
  if (typeof price === 'number') {
    return Number.isFinite(price) ? price : null
  }
  if (typeof price === 'string') {
    const trimmed = price.trim()
    if (/^\d+(\.\d+)?$/.test(trimmed)) {
      const parsed = Number(trimmed)
      return Number.isFinite(parsed) ? parsed : null
    }
  }
  return null
}

export const isNumericPrice = (price: unknown): boolean => {
  return parseNumericPrice(price) !== null
}

export const formatIdrNumber = (price: unknown): string => {
  const num = parseNumericPrice(price)
  if (num !== null) {
    return new Intl.NumberFormat('id-ID').format(num)
  }
  const str = price !== null && price !== undefined ? String(price).trim() : ''
  return str || '-'
}

export const formatRupiahOrText = (price: unknown): string => {
  const num = parseNumericPrice(price)
  if (num !== null) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num)
  }
  const str = price !== null && price !== undefined ? String(price).trim() : ''
  return str || '-'
}
