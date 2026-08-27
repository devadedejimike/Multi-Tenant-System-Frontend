import { classNames, initials, avatarColor } from '../../lib/utils';

interface AvatarProps { name: string; first?: string; last?: string; src?: string; size?: 'sm' | 'md' | 'lg'; className?: string; }
const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-12 w-12 text-base' };

export function Avatar({ name, first = '', last = '', src, size = 'md', className }: AvatarProps) {
  const text = first && last ? initials(first, last) : initials(name.slice(0, 1), name.slice(1, 2));
  if (src) return <img src={src} alt={name} className={classNames('rounded-full object-cover', sizes[size], className)} />;
  return <div className={classNames('flex items-center justify-center rounded-full font-semibold text-white', avatarColor(name), sizes[size], className)}>{text}</div>;
}
