import { usePage } from '@inertiajs/react';
import type { SharedProps } from '@/types/index';

export function useTranslation() {
  const { translations } = usePage<SharedProps>().props;

  function t(key: string, replace?: Record<string, string>): string {
    const [group, ...rest] = key.split('.');
    const groupKeys = translations[group as keyof typeof translations];
    let value: string = (groupKeys?.[rest.join('.')] ?? key);

    if (replace) {
      Object.entries(replace).forEach(([k, v]) => {
        value = value.replace(`:${k}`, v);
      });
    }
    return value;
  }

  return { t };
}
