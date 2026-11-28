import React from 'react';
import {
  ScanSearch,
  Compass,
  Eye,
  Lock,
  MessageSquare,
  Users,
  Scale,
  RefreshCw,
} from 'lucide-react';
import type { StrengthItem } from '../data/translations';

interface StrengthIconProps {
  name: StrengthItem['iconName'];
  className?: string;
}

export const StrengthIcon: React.FC<StrengthIconProps> = ({ name, className = 'w-4 h-4' }) => {
  switch (name) {
    case 'scan-search':
      return <ScanSearch className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'eye':
      return <Eye className={className} aria-hidden="true" />;
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'message-square':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'refresh-cw':
      return <RefreshCw className={className} aria-hidden="true" />;
  }
};
