import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { GeoObject, ObjectFormData, FormErrors } from '../../types';
import { cn } from '../../utils/cn';

interface ObjectFormProps {
  editTarget?: GeoObject | null;
  onClose: () => void;
  onMapPick?: (cb: (lat: number, lng: number) => void) => void;
}

const empty: ObjectFormData = {
  name: '',
  description: '',
  status: 'active',
  lat: '',
  lng: '',
};

function validate(data: ObjectFormData): FormErrors {
  const e: FormErrors = {};
  if (!data.name.trim()) e.name = 'Nomi majburiy';
  if (!data.description.trim()) e.description = 'Tavsif majburiy';
  const lat = parseFloat(data.lat);
  const lng = parseFloat(data.lng);
  if (!data.lat || isNaN(lat) || lat < -90 || lat > 90)
    e.lat = 'Latitude -90 dan 90 gacha bo\'lishi kerak';
  if (!data.lng || isNaN(lng) || lng < -180 || lng > 180)
    e.lng = 'Longitude -180 dan 180 gacha bo\'lishi kerak';
  return e;
}

export function ObjectForm({ editTarget, onClose, onMapPick }: ObjectFormProps) {
  const addObject = useStore((s) => s.addObject);
  const updateObject = useStore((s) => s.updateObject);

  const [form, setForm] = useState<ObjectFormData>(empty);
  const [errors, setErrors] = useState<FormErrors>({});
  const [pickingFromMap, setPickingFromMap] = useState(false);

  useEffect(() => {
    if (editTarget) {
      setForm({
        name: editTarget.name,
        description: editTarget.description,
        status: editTarget.status,
        lat: String(editTarget.lat),
        lng: String(editTarget.lng),
      });
    } else {
      setForm(empty);
    }
    setErrors({});
  }, [editTarget]);

  const set = (field: keyof ObjectFormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const obj: GeoObject = {
      id: editTarget?.id ?? Date.now().toString(),
      name: form.name.trim(),
      description: form.description.trim(),
      status: form.status,
      lat: parseFloat(form.lat),
      lng: parseFloat(form.lng),
      createdAt: editTarget?.createdAt ?? new Date().toISOString().split('T')[0],
      isPolygon: editTarget?.isPolygon ?? false,
    };
    if (editTarget) {
      updateObject(editTarget.id, obj);
    } else {
      addObject(obj);
    }
    setForm(empty);
    onClose();
  };

  const handlePickFromMap = () => {
    if (!onMapPick) return;
    setPickingFromMap(true);
    onMapPick((lat, lng) => {
      setForm((f) => ({ ...f, lat: lat.toFixed(6), lng: lng.toFixed(6) }));
      setErrors((e) => ({ ...e, lat: undefined, lng: undefined }));
      setPickingFromMap(false);
    });
  };

  const inputCls = (err?: string) =>
    cn(
      'w-full rounded-lg border px-3 py-2 text-sm outline-none transition',
      'bg-white dark:bg-gray-900 text-gray-900 dark:text-white',
      err
        ? 'border-red-400 focus:ring-2 focus:ring-red-300'
        : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800'
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl dark:bg-gray-800" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-gray-100 p-5 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {editTarget ? 'Obyektni tahrirlash' : 'Yangi obyekt qo\'shish'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Nomi <span className="text-red-500">*</span>
            </label>
            <input
              className={inputCls(errors.name)}
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Obyekt nomi"
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Tavsif <span className="text-red-500">*</span>
            </label>
            <textarea
              className={cn(inputCls(errors.description), 'resize-none')}
              rows={3}
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Obyekt haqida qisqacha ma'lumot"
            />
            {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              className={inputCls()}
              value={form.status}
              onChange={(e) => set('status', e.target.value)}
            >
              <option value="active">Aktiv</option>
              <option value="inactive">Nofaol</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Latitude <span className="text-red-500">*</span>
              </label>
              <input
                className={inputCls(errors.lat)}
                value={form.lat}
                onChange={(e) => set('lat', e.target.value)}
                placeholder="41.2995"
                type="number"
                step="any"
              />
              {errors.lat && <p className="mt-1 text-xs text-red-500">{errors.lat}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Longitude <span className="text-red-500">*</span>
              </label>
              <input
                className={inputCls(errors.lng)}
                value={form.lng}
                onChange={(e) => set('lng', e.target.value)}
                placeholder="69.2401"
                type="number"
                step="any"
              />
              {errors.lng && <p className="mt-1 text-xs text-red-500">{errors.lng}</p>}
            </div>
          </div>


          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 active:scale-95 transition"
            >
              {editTarget ? 'Saqlash' : 'Qo\'shish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
