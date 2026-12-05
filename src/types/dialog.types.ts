import type { ReactNode } from 'react';

export type DialogSize = 'md' | 'lg' | 'xl' | 'full';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: DialogSize;
}
