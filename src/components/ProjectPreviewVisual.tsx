import { useState } from 'react';
import { Car, Lock, MessageSquare, Search } from 'lucide-react';

interface ProjectPreviewVisualProps {
  type: 'drivesphere' | 'chatspace';
}

const SAMPLE_VEHICLES = [
  { name: 'Civic Touring', body: 'Sedan', fuel: 'Hybrid', variants: '4 variants' },
  { name: 'Tucson N-Line', body: 'SUV', fuel: 'Petrol', variants: '5 variants' },
  { name: 'Golf GTI', body: 'Hatchback', fuel: 'Turbo', variants: '3 variants' },
];

const SAMPLE_CHANNELS = [
  {
    id: 'team',
    name: 'Project Sprint',
    members: '4 members',
    messages: [
      { sender: 'Aarav', time: '10:14', text: 'REST validation tests for auth routes are passing.' },
      { sender: 'Manan', time: '10:15', text: 'Pushed the real-time socket sync update to staging.' },
    ],
  },
  {
    id: 'design',
    name: 'UI Review',
    members: '3 members',
    messages: [
      { sender: 'Neha', time: '09:42', text: 'Responsive layout holds up well on narrow screens.' },
      { sender: 'Manan', time: '09:44', text: 'Refined mobile spacing and keyboard focus order.' },
    ],
  },
];

export function ProjectPreviewVisual({ type }: ProjectPreviewVisualProps) {
  const [bodyFilter, setBodyFilter] = useState<'All' | 'Sedan' | 'SUV' | 'Hatchback'>('All');
  const [activeChannelId, setActiveChannelId] = useState<string>('team');

  if (type === 'drivesphere') {
    const visibleVehicles =
      bodyFilter === 'All'
        ? SAMPLE_VEHICLES
        : SAMPLE_VEHICLES.filter((vehicle) => vehicle.body === bodyFilter);

    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-blue-200/80 bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#E0F2FE] p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200/70 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3A8A]">
              <Car className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <span>DriveSphere Catalog Preview</span>
            </div>
            <span className="font-mono text-[11px] font-medium text-[#1D4ED8]">
              REST API · /api/cars
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Search className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <span>Browse by body type</span>
            </div>

            <div className="flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-blue-100/80 p-1">
              {(['All', 'Sedan', 'SUV', 'Hatchback'] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setBodyFilter(filter)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer ${
                    bodyFilter === filter
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {visibleVehicles.map((vehicle) => (
              <div
                key={vehicle.name}
                className="flex items-center justify-between gap-4 rounded-lg border border-blue-200/70 bg-white/95 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-950 truncate">{vehicle.name}</p>
                  <p className="text-xs text-slate-600">
                    {vehicle.body} · {vehicle.fuel}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#1D4ED8] whitespace-nowrap shrink-0">
                  {vehicle.variants}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-blue-200/70 pt-3 text-xs text-slate-600">
          <span>Auth &amp; Validation Enabled</span>
          <span className="font-mono font-medium text-[#1E3A8A] tabular-nums">
            Showing {visibleVehicles.length} of {SAMPLE_VEHICLES.length}
          </span>
        </div>
      </div>
    );
  }

  const activeChannel =
    SAMPLE_CHANNELS.find((channel) => channel.id === activeChannelId) ?? SAMPLE_CHANNELS[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-teal-200/80 bg-gradient-to-br from-[#ECFDF5] via-[#F8FAFC] to-[#CCFBF1] p-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-200/70 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#115E59]">
            <MessageSquare className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
            <span>Chat-Space Interface Preview</span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#0F766E]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>Authenticated Session</span>
          </span>
        </div>

        <div className="mt-4 flex items-center gap-1 rounded-lg bg-teal-100/80 p-1">
          {SAMPLE_CHANNELS.map((channel) => (
            <button
              key={channel.id}
              type="button"
              onClick={() => setActiveChannelId(channel.id)}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                activeChannel.id === channel.id
                  ? 'bg-[#0D9488] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              {channel.name}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-2.5">
          {activeChannel.messages.map((msg) => (
            <div
              key={`${msg.sender}-${msg.time}`}
              className="rounded-lg border border-teal-200/70 bg-white/95 px-3.5 py-2.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F766E]">{msg.sender}</span>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">{msg.time}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{msg.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-teal-200/70 pt-3 text-xs text-slate-600">
        <span className="font-medium text-[#115E59]">{activeChannel.name}</span>
        <span>{activeChannel.members} · Instant Sync</span>
      </div>
    </div>
  );
}
