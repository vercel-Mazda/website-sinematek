'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { urlFor } from '@/lib/sanityImage'

type FacilityItem = {
  _id: string
  name: string
  description?: string
  Lantai?: string
  slug?: string
  photo?: any
}

type FacilityGroup = {
  key: string
  label: string
  facilities: FacilityItem[]
}

export function FacilityCategoryTabs({ groups }: { groups: FacilityGroup[] }) {
  const [activeKey, setActiveKey] = useState(groups[0]?.key ?? '')

  const activeGroup = groups.find((group) => group.key === activeKey) ?? groups[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {groups.map((group) => {
          const isActive = activeGroup?.key === group.key
          return (
            <button
              key={group.key}
              type="button"
              onClick={() => setActiveKey(group.key)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-50 shadow-lg shadow-cyan-500/10'
                  : 'border-white/10 bg-white/5 text-slate-100 hover:border-cyan-400/70 hover:bg-cyan-400/10'
              }`}
            >
              {group.label}
            </button>
          )
        })}
      </div>

      {activeGroup ? (
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-black/30 backdrop-blur-md">
            <h2 className="text-xl font-semibold text-white">{activeGroup.label}</h2>
            <p className="mt-2 text-sm text-slate-300">
              {activeGroup.facilities.length > 0
                ? `${activeGroup.facilities.length} ruang untuk kategori ini.`
                : 'Belum ada fasilitas untuk kategori ini.'}
            </p>
          </div>

          {activeGroup.facilities.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/8 p-6 text-slate-300">
              Tidak ada fasilitas untuk kategori ini.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {activeGroup.facilities.map((facility) => (
                <article key={facility._id} className="rounded-3xl border border-white/10 bg-black/20 p-4">
                  {facility.photo && urlFor(facility.photo) ? (
                    <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                      <Image
                        src={urlFor(facility.photo)?.width(900).url() ?? ''}
                        alt={facility.name}
                        width={900}
                        height={540}
                        className="h-44 w-full object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="mt-4">
                    <Link
                      href={`/building/facility/${facility.slug ?? ''}`}
                      className="text-lg font-semibold text-white hover:text-cyan-300"
                    >
                      {facility.name}
                    </Link>
                    {facility.Lantai ? <p className="mt-1 text-sm text-cyan-100">Lantai {facility.Lantai}</p> : null}
                    {facility.description ? (
                      <p className="mt-2 text-sm text-slate-300">{facility.description}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
