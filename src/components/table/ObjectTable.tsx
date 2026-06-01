import { useState } from 'react';
import { Pencil, Trash2, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { GeoObject } from '../../types';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { ConfirmModal } from '../ui/ConfirmModal';
import { useDebounce } from '../../hooks/useDebounce';

const PAGE_SIZE = 5;

interface Props {
  onEdit: (obj: GeoObject) => void;
  onFocus: (obj: GeoObject) => void;
}

export function ObjectTable({ onEdit, onFocus }: Props) {
  const objects = useStore((s) => s.objects);
  const deleteObject = useStore((s) => s.deleteObject);

  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const debouncedQuery = useDebounce(query, 300);

  const filtered = objects.filter(
    (o) =>
      o.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      o.description.toLowerCase().includes(debouncedQuery.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleDelete = (id: string) => setConfirmId(id);

  return (
  <>
    <Card className="overflow-hidden p-0">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          Obyektlar ro'yxati
          <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
            {filtered.length}
          </span>
        </h2>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:focus:ring-blue-800"
            placeholder="Qidirish..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-y border-gray-100 bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Nomi</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Latitude</th>
              <th className="px-4 py-3">Longitude</th>
              <th className="px-4 py-3">Amal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {slice.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-gray-400">
                  {debouncedQuery ? 'Hech narsa topilmadi' : 'Hali obyektlar yo\'q'}
                </td>
              </tr>
            ) : (
              slice.map((obj) => (
                <tr
                  key={obj.id}
                  className="group cursor-pointer hover:bg-blue-50/50 dark:hover:bg-blue-900/10"
                  onClick={() => onFocus(obj)}
                >
                  <td className="px-4 py-3 font-mono text-xs text-gray-400">#{obj.id.slice(-4)}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900 dark:text-white">{obj.name}</div>
                    <div className="truncate max-w-[180px] text-xs text-gray-500 dark:text-gray-400">
                      {obj.description}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge status={obj.status} />
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-600 dark:text-gray-300">
                    {obj.lat.toFixed(4)}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-600 dark:text-gray-300">
                    {obj.lng.toFixed(4)}
                  </td>
                  <td className="px-4 py-3">
                    <div
                      className="flex gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => onEdit(obj)}
                        className="rounded-md p-1.5 text-gray-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30"
                        title="Tahrirlash"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(obj.id)}
                        className="rounded-md p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30"
                        title="O'chirish"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} / {filtered.length}
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 disabled:opacity-40 dark:hover:bg-gray-700"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`h-8 w-8 rounded-lg text-xs font-medium transition ${
                  p === safePage
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 disabled:opacity-40 dark:hover:bg-gray-700"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </Card>

    {confirmId && (
      <ConfirmModal
        message="Ushbu obyekt butunlay o'chiriladi. Bu amalni qaytarib bo'lmaydi."
        onConfirm={() => {
          deleteObject(confirmId);
          setConfirmId(null);
        }}
        onCancel={() => setConfirmId(null)}
      />
    )}
  </>
  );
}
