import { useMemo, useState } from 'react';
import { DESIGN_IMAGES, MAP_RESTAURANTS } from '../data/foodCatalog';
import { SafeImage } from './SafeImage';

type MapFilter = 'distance' | 'rating' | 'value';

interface MapScreenProps {
  queryDish: string;
  bookmarkedIds: string[];
  onToggleBookmark: (restaurantId: string, restaurantName: string) => void;
  onShowToast: (msg: string) => void;
}

export function MapScreen({
  queryDish,
  bookmarkedIds,
  onToggleBookmark,
  onShowToast,
}: MapScreenProps) {
  const [filter, setFilter] = useState<MapFilter>('distance');
  const [selectedId, setSelectedId] = useState<string>(MAP_RESTAURANTS[0].id);

  const sortedRestaurants = useMemo(() => {
    const list = [...MAP_RESTAURANTS];
    if (filter === 'rating') {
      return list.sort((a, b) => b.rating - a.rating);
    }
    if (filter === 'value') {
      return list.sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    return list.sort((a, b) => a.distanceMeters - b.distanceMeters);
  }, [filter]);

  const activeRestaurant =
    sortedRestaurants.find((r) => r.id === selectedId) ?? sortedRestaurants[0];
  const isBookmarked = bookmarkedIds.includes(activeRestaurant.id);

  const handleFilterChange = (next: MapFilter) => {
    setFilter(next);
    const ordered = [...MAP_RESTAURANTS].sort((a, b) => {
      if (next === 'rating') return b.rating - a.rating;
      if (next === 'value') return a.priceNumeric - b.priceNumeric;
      return a.distanceMeters - b.distanceMeters;
    });
    setSelectedId(ordered[0].id);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-5 py-4 pb-10 flex flex-col gap-4">
      {/* Search Pill + Filter Row */}
      <div className="flex flex-col gap-2.5">
        <div className="w-full bg-surface-container-lowest rounded-full px-4 py-3 shadow-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
              search
            </span>
            <span className="text-[14px] font-bold text-on-surface truncate">
              {queryDish || '진한 돈코츠 라멘'}
            </span>
          </div>
          <div className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded-full shrink-0 flex items-center gap-1">
            <span className="material-symbols-outlined icon-filled text-[14px]">
              near_me
            </span>
            <span className="text-[11px] font-semibold whitespace-nowrap">
              반경 600m 내 {sortedRestaurants.length}곳
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <button
            type="button"
            onClick={() => handleFilterChange('distance')}
            className={`min-h-[40px] px-4 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1.5 shrink-0 shadow-sm active:translate-y-[1px] transition-all ${
              filter === 'distance'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined icon-filled text-[16px]">
              directions_walk
            </span>
            <span>거리순</span>
          </button>

          <button
            type="button"
            onClick={() => handleFilterChange('rating')}
            className={`min-h-[40px] px-4 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1.5 shrink-0 shadow-sm active:translate-y-[1px] transition-all ${
              filter === 'rating'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined icon-filled text-[16px] text-primary">
              star
            </span>
            <span>평점 4.8+</span>
          </button>

          <button
            type="button"
            onClick={() => handleFilterChange('value')}
            className={`min-h-[40px] px-4 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1.5 shrink-0 shadow-sm active:translate-y-[1px] transition-all ${
              filter === 'value'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined icon-filled text-[16px] text-tertiary">
              savings
            </span>
            <span>가성비</span>
          </button>
        </div>
      </div>

      {/* Main Content Split: Map + Selected Restaurant Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Map Canvas */}
        <div className="lg:col-span-7">
          <div className="relative w-full h-[380px] lg:h-[430px] rounded-[2rem] overflow-hidden shadow-md bg-surface-container">
            <SafeImage
              src={DESIGN_IMAGES.mapBg}
              alt="홍대입구 주변 맛집 지도"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
              fallbackIcon="map"
              fallbackLabel="주변 맛집 탐색 지도"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-transparent to-surface/30 pointer-events-none" />

            {/* User Location Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
              <span className="w-12 h-12 rounded-full bg-primary-container/30 animate-ping absolute" />
              <span className="w-7 h-7 rounded-full bg-surface-container-lowest shadow-md flex items-center justify-center relative">
                <span className="w-4 h-4 rounded-full bg-primary-container" />
              </span>
            </div>

            {/* Restaurant Pins */}
            {sortedRestaurants.map((spot) => {
              const isSelected = spot.id === activeRestaurant.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  style={{ top: spot.pinPosition.top, left: spot.pinPosition.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 transition-transform active:scale-95 z-10"
                >
                  <div
                    className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'bg-secondary text-on-secondary shadow-lg scale-105'
                        : 'bg-surface-container-lowest text-on-surface shadow-md hover:scale-105'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined icon-filled text-[15px] ${
                        isSelected ? '' : 'text-primary'
                      }`}
                    >
                      ramen_dining
                    </span>
                    <span className="text-[12px] font-bold tabular-nums">
                      {spot.rating.toFixed(1)}
                    </span>
                  </div>
                  {isSelected && (
                    <span className="bg-surface-container-lowest/95 text-on-surface px-2.5 py-0.5 rounded-full shadow-sm text-[11px] font-semibold whitespace-nowrap">
                      {spot.shortName}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Recenter Button */}
            <button
              type="button"
              aria-label="내 위치로 이동"
              onClick={() => onShowToast('현재 위치로 지도를 맞췄어요.')}
              className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-surface-container-lowest/95 text-on-surface shadow-md flex items-center justify-center active:translate-y-[1px] transition-all"
            >
              <span className="material-symbols-outlined text-[20px] text-primary">
                my_location
              </span>
            </button>
          </div>
        </div>

        {/* Right/Bottom Detail Panel + Quick Switch List */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="w-full bg-surface-container-lowest rounded-[2rem] p-4 shadow-md flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2 text-[12px] text-on-surface-variant font-medium">
                  <span className="text-primary font-bold">
                    {activeRestaurant.valueBadge}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    평점 {activeRestaurant.ratingLabel}
                  </span>
                </div>
                <h2 className="text-[20px] font-bold text-on-surface truncate">
                  {activeRestaurant.name}
                </h2>
              </div>

              <div className="w-16 h-16 rounded-[1rem] overflow-hidden shrink-0 shadow-sm bg-surface-container">
                <SafeImage
                  src={activeRestaurant.imageUrl}
                  alt={activeRestaurant.name}
                  className="w-full h-full object-cover"
                  fallbackIcon="ramen_dining"
                />
              </div>
            </div>

            <div className="bg-surface-container-low rounded-[1rem] px-3.5 py-3 flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px] text-primary">
                  directions_walk
                </span>
                <span className="text-[12px] tabular-nums">
                  {activeRestaurant.distanceLabel}
                </span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px] text-tertiary">
                  schedule
                </span>
                <span className="text-[12px]">{activeRestaurant.hours}</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface text-[12px] font-semibold">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  payments
                </span>
                <span className="tabular-nums">{activeRestaurant.price}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onShowToast(`${activeRestaurant.name} 길찾기를 시작합니다!`)
                }
                className="flex-1 min-h-[48px] bg-primary-container text-on-primary-container rounded-full py-3 px-5 text-[14px] font-bold flex items-center justify-center gap-2 shadow-sm hover:brightness-105 active:translate-y-[1px] transition-all"
              >
                <span className="material-symbols-outlined icon-filled text-[20px]">
                  navigation
                </span>
                <span>길찾기 시작</span>
              </button>

              <button
                type="button"
                aria-label="저장"
                onClick={() =>
                  onToggleBookmark(activeRestaurant.id, activeRestaurant.name)
                }
                className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 active:translate-y-[1px] transition-all ${
                  isBookmarked
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    isBookmarked ? 'icon-filled' : ''
                  }`}
                >
                  bookmark
                </span>
              </button>
            </div>
          </div>

          {/* Nearby List for quick switching */}
          <div className="bg-surface-container-low rounded-[1.5rem] p-3 flex flex-col gap-1.5">
            <span className="text-[11px] font-bold text-on-surface-variant px-2 py-1">
              주변 추천 식당 ({sortedRestaurants.length})
            </span>
            {sortedRestaurants.map((spot) => {
              const selected = spot.id === activeRestaurant.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  className={`w-full min-h-[48px] px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 text-left transition-colors ${
                    selected
                      ? 'bg-surface-container-lowest shadow-sm'
                      : 'hover:bg-surface-container'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-on-surface truncate">
                      {spot.name}
                    </div>
                    <div className="text-[11px] text-on-surface-variant">
                      {spot.distanceLabel} · {spot.price}
                    </div>
                  </div>
                  <span className="text-[12px] font-bold text-secondary tabular-nums shrink-0">
                    ★ {spot.rating.toFixed(1)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
