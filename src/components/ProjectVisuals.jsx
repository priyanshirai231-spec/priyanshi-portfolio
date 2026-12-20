/**
 * Custom lightweight SVG & UI mini-mockup preview banners for each project card.
 * Gives every project immediate visual identity instead of plain text-only boxes.
 */

function GodSignVisual() {
  // Hand landmark nodes & skeleton connections inside a simulated bounding box
  const nodes = [
    [136, 108], // wrist
    [118, 92], [104, 78], [94, 65], [86, 54], // thumb
    [122, 74], [118, 52], [115, 36], [113, 24], // index
    [136, 70], [136, 46], [136, 28], [136, 16], // middle
    [150, 74], [154, 52], [157, 36], [159, 25], // ring
    [162, 82], [169, 66], [174, 53], [178, 43], // pinky
  ]
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [0, 9], [9, 10], [10, 11], [11, 12],
    [0, 13], [13, 14], [14, 15], [15, 16],
    [0, 17], [17, 18], [18, 19], [19, 20],
    [5, 9], [9, 13], [13, 17],
  ]

  return (
    <div className="relative h-44 sm:h-48 w-full overflow-hidden border-b-[1.5px] border-[#18181B] bg-gradient-to-br from-[#EEF2FF] via-[#F5F3FF] to-[#E0E7FF]">
      {/* Subtle coordinate grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(79,70,229,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(79,70,229,0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Simulated camera feed status bar */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3 font-mono text-[10px] font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4F46E5]/30 bg-white/90 px-2.5 py-0.5 text-[#4338CA]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          CAM_LIVE · 30 FPS
        </span>
        <span className="rounded-md border border-[#18181B]/20 bg-white/90 px-2 py-0.5 text-[#111827]">
          MediaPipelines · 21 pts
        </span>
      </div>

      {/* Bounding box + hand skeleton */}
      <div className="relative z-10 mx-auto mt-1 flex h-[132px] max-w-[440px] items-center justify-center gap-5 px-4">
        <div className="relative h-[122px] w-[220px] rounded-lg border-[1.5px] border-dashed border-[#4F46E5]/80 bg-white/40 backdrop-blur-[2px] overflow-hidden">
          {/* Corner brackets */}
          <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#4F46E5]" />
          <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[#4F46E5]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#4F46E5]" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#4F46E5]" />

          {/* Animated scanline */}
          <div
            aria-hidden="true"
            className="scan-sweep absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-[#4F46E5]/18 to-transparent"
          />

          <svg viewBox="60 6 146 116" className="h-full w-full" aria-hidden="true">
            {edges.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={nodes[a][0]}
                y1={nodes[a][1]}
                x2={nodes[b][0]}
                y2={nodes[b][1]}
                stroke="#4F46E5"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.85"
              />
            ))}
            {nodes.map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx === 0 ? 4 : 2.6}
                fill={idx === 0 ? '#111827' : '#FFFFFF'}
                stroke="#4F46E5"
                strokeWidth="1.6"
              />
            ))}
          </svg>
        </div>

        {/* Live classification readout */}
        <div className="hidden sm:flex flex-col gap-2 w-[176px]">
          <div className="rounded-lg border-[1.5px] border-[#18181B] bg-white px-3 py-2 shadow-[2px_2px_0px_#4F46E5]">
            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B7280]">
              Detected Gesture
            </div>
            <div className="mt-0.5 flex items-baseline justify-between">
              <span className="font-display text-sm font-bold text-[#111827]">
                “Namaste”
              </span>
              <span className="font-mono text-[10px] font-bold text-[#059669]">
                98.4%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EDE9FE]">
              <div className="h-full w-[94%] rounded-full bg-[#4F46E5]" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-md border border-[#4F46E5]/25 bg-white/85 px-2.5 py-1.5 font-mono text-[10px] text-[#374151]">
            <span>Latency</span>
            <span className="font-semibold text-[#4338CA]">~28 ms</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function DocumentAiVisual() {
  return (
    <div className="relative h-44 w-full overflow-hidden border-b-[1.5px] border-[#18181B] bg-gradient-to-br from-[#F5F3FF] via-[#EDE9FE] to-[#EEF2FF] p-4">
      <div className="flex items-center justify-between font-mono text-[10px] font-semibold">
        <span className="rounded-full border border-[#4F46E5]/30 bg-white/90 px-2.5 py-0.5 text-[#4338CA]">
          RAG Pipeline · Active
        </span>
        <span className="text-[#4338CA]/80">top_k = 4 · cos_sim</span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        {/* PDF Card */}
        <div className="w-[30%] rounded-lg border-[1.5px] border-[#18181B] bg-white p-2.5 shadow-[2px_2px_0px_#18181B]">
          <div className="flex items-center justify-between">
            <span className="rounded bg-[#EDE9FE] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#4338CA]">
              PDF
            </span>
            <span className="font-mono text-[8px] text-[#6B7280]">42p</span>
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-[#111827]/15" />
            <div className="h-1.5 w-4/5 rounded bg-[#111827]/15" />
            <div className="h-1.5 w-3/4 rounded bg-[#4F46E5]/35" />
            <div className="h-1.5 w-5/6 rounded bg-[#111827]/12" />
          </div>
        </div>

        {/* Arrow */}
        <span className="font-mono text-xs font-bold text-[#4F46E5]">→</span>

        {/* Vector Chunks */}
        <div className="w-[24%] space-y-1.5">
          {['0.94', '0.91', '0.87'].map((score, i) => (
            <div
              key={score}
              className="flex items-center justify-between rounded border border-[#4F46E5]/35 bg-white/95 px-2 py-1 font-mono text-[8.5px]"
            >
              <span className="font-semibold text-[#4338CA]">c{i + 1}</span>
              <span className="text-[#059669] font-semibold">{score}</span>
            </div>
          ))}
        </div>

        {/* Arrow */}
        <span className="font-mono text-xs font-bold text-[#4F46E5]">→</span>

        {/* JSON Answer Card */}
        <div className="w-[38%] rounded-lg border-[1.5px] border-[#18181B] bg-[#18181B] p-2.5 font-mono text-[8.5px] leading-[1.55] text-[#E4E4E7] shadow-[2px_2px_0px_#4F46E5]">
          <div className="text-[#A5B4FC]">{'{'}</div>
          <div className="pl-2">
            <span className="text-[#93C5FD]">"ans"</span>: <span className="text-[#6EE7B7]">"grounded"</span>,
          </div>
          <div className="pl-2">
            <span className="text-[#93C5FD]">"src"</span>: <span className="text-[#FCD34D]">"p.14"</span>
          </div>
          <div className="text-[#A5B4FC]">{'}'}</div>
        </div>
      </div>
    </div>
  )
}

function CollabrixVisual() {
  return (
    <div className="relative h-44 w-full overflow-hidden border-b-[1.5px] border-[#18181B] bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5]/70 to-[#F0FDFA] p-4">
      <div className="flex items-center justify-between font-mono text-[10px] font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#059669]/30 bg-white/90 px-2.5 py-0.5 text-[#065F46]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#059669] animate-pulse" />
          3 engineers online
        </span>
        <div className="flex -space-x-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#18181B] bg-[#4F46E5] font-mono text-[8px] font-bold text-white">
            PR
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#18181B] bg-[#059669] font-mono text-[8px] font-bold text-white">
            AK
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#18181B] bg-[#D97706] font-mono text-[8px] font-bold text-white">
            MS
          </span>
        </div>
      </div>

      {/* Mini Kanban / Workspace columns */}
      <div className="mt-3.5 grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border-[1.5px] border-[#18181B] bg-white p-2 shadow-[2px_2px_0px_#059669]">
          <div className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#065F46]">
            In Progress
          </div>
          <div className="mt-1.5 space-y-1.5">
            <div className="rounded bg-[#ECFDF5] p-1.5 font-mono text-[8px] font-medium text-[#111827]">
              WS sync hook
            </div>
            <div className="rounded bg-[#F3F4F6] p-1.5 font-mono text-[8px] text-[#374151]">
              API schema
            </div>
          </div>
        </div>

        <div className="rounded-lg border-[1.5px] border-[#18181B] bg-white p-2">
          <div className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#4338CA]">
            Review
          </div>
          <div className="mt-1.5 space-y-1.5">
            <div className="rounded bg-[#EEF2FF] p-1.5 font-mono text-[8px] font-medium text-[#111827]">
              PR #42 UI
            </div>
            <div className="h-5 rounded bg-[#F3F4F6]" />
          </div>
        </div>

        <div className="rounded-lg border-[1.5px] border-[#18181B] bg-white p-2">
          <div className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#6B7280]">
            Shipped
          </div>
          <div className="mt-1.5 space-y-1.5">
            <div className="rounded bg-[#D1FAE5] p-1.5 font-mono text-[8px] font-semibold text-[#065F46]">
              Auth live ✓
            </div>
            <div className="rounded bg-[#D1FAE5]/70 p-1.5 font-mono text-[8px] text-[#065F46]">
              Docs v1 ✓
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AuthEngineVisual() {
  return (
    <div className="relative h-44 w-full overflow-hidden border-b-[1.5px] border-[#18181B] bg-gradient-to-br from-[#F0FDFA] via-[#ECFDF5] to-[#D1FAE5]/60 p-4">
      <div className="overflow-hidden rounded-xl border-[1.5px] border-[#18181B] bg-[#18181B] shadow-[3px_3px_0px_#059669]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#27272A] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[9px] text-[#D4D4D8]">auth.middleware.js</span>
        </div>

        <div className="space-y-1.5 p-3 font-mono text-[10px] leading-[1.5]">
          <div className="flex items-center justify-between">
            <span className="text-[#E4E4E7]">
              <span className="text-[#34D399]">POST</span> /api/auth/login
            </span>
            <span className="rounded bg-[#059669]/25 px-1.5 py-0.5 text-[9px] font-semibold text-[#6EE7B7]">
              200 OK
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#E4E4E7]">
              <span className="text-[#93C5FD]">JWT</span> verify(Bearer)
            </span>
            <span className="text-[#6EE7B7]">valid ✓</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#E4E4E7]">
              <span className="text-[#FCD34D]">RBAC</span> role: 'admin'
            </span>
            <span className="text-[#6EE7B7]">allowed</span>
          </div>
          <div className="text-[#A1A1AA]">
            mongoose.validate(payload) <span className="text-[#6EE7B7]">→ pass</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectVisual({ projectId }) {
  switch (projectId) {
    case 'god-sign-isl':
      return <GodSignVisual />
    case 'custom-document-ai':
      return <DocumentAiVisual />
    case 'collabrix':
      return <CollabrixVisual />
    case 'mern-auth-engine':
      return <AuthEngineVisual />
    default:
      return null
  }
}
