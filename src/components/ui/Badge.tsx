import { cn } from '../../utils/cn';
import type { ObjectStatus } from '../../types';

interface BadgeProps {
  status: ObjectStatus;
}

export function Badge({ status }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
        status === 'active'
          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
          : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          status === 'active' ? 'bg-green-500' : 'bg-gray-400'
        )}
      />
      {status === 'active' ? 'Aktiv' : 'Nofaol'}
    </span>
  );
}
