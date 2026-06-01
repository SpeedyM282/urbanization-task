import { MapPin, CheckCircle, Hexagon } from 'lucide-react';
import { Card } from '../ui/Card';
import { useStore } from '../../store/useStore';

export function StatsCards() {
  const objects = useStore((s) => s.objects);

  const total = objects.length;
  const active = objects.filter((o) => o.status === 'active').length;
  const polygons = objects.filter((o) => o.isPolygon).length;

  const stats = [
    {
      label: 'Jami obyektlar',
      value: total,
      icon: MapPin,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'Aktiv obyektlar',
      value: active,
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: 'Polygonlar',
      value: polygons,
      icon: Hexagon,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((s) => (
        <Card key={s.label} className="flex items-center gap-4">
          <div className={`rounded-lg p-3 ${s.bg}`}>
            <s.icon className={`h-6 w-6 ${s.color}`} />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
