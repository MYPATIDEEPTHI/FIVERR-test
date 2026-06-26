export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  defaultEmail?: string;
  hideJoinLink?: boolean;
  signInSubtitle?: string;
}

export interface HeaderProps {
  links: string[];
  hideCategories?: boolean;
  isSticky?: boolean;
}
