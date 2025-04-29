'use client';
import { useFavoriteStore } from '../../store/favoritesStore';

interface LaunchCardProps {
  id: string;
  name: string;
}

export function LaunchCard({ id, name }: LaunchCardProps) {
  const { favorites, toggleFavorite } = useFavoriteStore();
  const isFavorite = favorites.includes(id);

  return (
    <div className="border p-4 rounded shadow-md flex justify-between items-center">
      <span>{name}</span>
      <button
        className="text-blue-500"
        onClick={() => toggleFavorite(id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </div>
  );
}
