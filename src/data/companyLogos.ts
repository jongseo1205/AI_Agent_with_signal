export const companyLogos: Record<string, string> = {
  '삼성전자': '/logos/samsung.svg',
  '마이크론 테크놀로지': '/logos/micron.svg',
  'AMD': '/logos/amd.svg',
  '셀트리온': '/logos/celltrion.svg',
  'SK하이닉스': '/logos/skhynix.svg',
  '애플': '/logos/apple.svg',
  '넷플릭스': '/logos/netflix.svg',
  '현대차': '/logos/hyundai.svg',
};

// Fallback high quality SVG Data URIs if remote image fails
export const companyFallbackSvgDataUri: Record<string, string> = {
  '삼성전자': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30" fill="%23034EA2"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1 14h-2v-2h2v2zm0-4h-2V7h2v5z"/><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="%23034EA2">SAMSUNG</text></svg>',
  '마이크론 테크놀로지': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30"><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="extrabold" font-size="14" fill="%2300529B">Micron</text></svg>',
  'AMD': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30"><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="extrabold" font-size="16" fill="%23ED1C24">AMD</text></svg>',
  '셀트리온': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30"><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="%2300A859">CELLTRION</text></svg>',
  'SK하이닉스': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30"><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="11" fill="%23EA0029">SK hynix</text></svg>',
  '애플': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30"><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="%23000000">Apple</text></svg>',
  '넷플릭스': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30"><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="extrabold" font-size="14" fill="%23E50914">NETFLIX</text></svg>',
  '현대차': 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 30"><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="extrabold" font-size="13" fill="%23002C5F">HYUNDAI</text></svg>',
};

export function getCompanyLogo(companyName: string): string {
  return companyLogos[companyName] || companyFallbackSvgDataUri[companyName] || '';
}
