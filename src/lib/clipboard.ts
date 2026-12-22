'use client';

import { toast } from 'sonner';

export async function copyToClipboard(text: string, label = 'Email copied to clipboard'): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(label, { description: text });
    return true;
  } catch {
    toast.error('Could not copy to clipboard', {
      description: 'Select and copy the address manually instead.',
    });
    return false;
  }
}
