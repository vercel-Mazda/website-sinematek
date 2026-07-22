// components/BuildingClient.tsx
'use client';
import React, { useState } from 'react';
import Image from 'next/image';

type ImageItem = { url: string; alt?: string };
type Facility = { name: string; description?: string; images?: ImageItem[] };
type Floor = { title: string; facilities?: Facility[] };
type Building = { name: string; slug?: string; description?: string; floors?: Floor[] };

export default function BuildingClient({ initialData }: { initialData: Building }) {
  const [currentView, setCurrentView] = useState<'overview' | 'facilities'>('overview');
  const [activeFloorIndex, setActiveFloorIndex] = useState<number>(0);

  const floors: Floor[] = initialData?.floors ?? [];
  const activeFacilities: Facility[] = floors[activeFloorIndex]?.facilities ?? [];

  return (
    <div className="flex gap-6 p-6">
      <aside className="w-56 shrink-0">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Floors</h2>
          <button
            onClick={() => setCurrentView('overview')}
            className="text-sm text-gray-500"
          >
            Overview
          </button>
        </div>

        <nav className="space-y-2">
          {floors.length === 0 && (
            <div className="text-gray-500 text-sm">No floors defined</div>
          )}

          {floors.map((floor, i) => (
            <button
              key={`${floor.title}-${i}`}
              onClick={() => {
                setActiveFloorIndex(i);
                setCurrentView('facilities');
              }}
              className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                i === activeFloorIndex
                  ? 'bg-gray-100 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {floor.title}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1">
        {currentView === 'overview' ? (
          <section>
            <h1 className="text-2xl font-bold mb-2">{initialData.name}</h1>
            <p className="text-gray-700">{initialData.description}</p>
            <div className="mt-6 text-sm text-gray-500">Select a floor to view facilities.</div>
          </section>
        ) : (
          <section className="space-y-6">
            <h2 className="text-xl font-semibold mb-2">
              {floors[activeFloorIndex]?.title ?? 'Floor'}
            </h2>

            {activeFacilities.length === 0 && (
              <div className="text-gray-500">No facilities on this floor.</div>
            )}

            {activeFacilities.map((fac, idx) => (
              <article key={`${fac.name}-${idx}`} className="border rounded p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg">{fac.name}</h3>
                    <p className="text-sm text-gray-700 mt-1">{fac.description}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="overflow-x-auto snap-x snap-mandatory flex gap-3 no-scrollbar py-2">
                    {fac.images && fac.images.length > 0 ? (
                      fac.images.map((img, i) => (
                        <div
                          key={i}
                          className="snap-center min-w-[70%] md:min-w-[40%] lg:min-w-[30%] rounded overflow-hidden"
                        >
                          <Image
                            src={img.url}
                            alt={img.alt ?? fac.name}
                            width={1200}
                            height={800}
                            className="object-cover w-full h-56 rounded"
                          />
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-500">No images for this facility.</div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}