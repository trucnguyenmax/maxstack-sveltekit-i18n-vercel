
export const slugMap: Record<string, { en: string; vi: string; zh: string }> = {
  home: { en: '/en', vi: '/vi', zh: '/zh' },
  services: { en: '/en/services', vi: '/vi/dich-vu', zh: '/zh/fu-wu' }
  // Add more route keys and their localized paths here
};

export type RouteKey = keyof typeof slugMap;
