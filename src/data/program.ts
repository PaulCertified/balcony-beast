export type ExerciseDef = {
  id: string
  name: string
  equipment: string
  prescription: string
  tip: string
  setCount: number
  repsPlaceholder?: string
}

export type PhaseDef = {
  id: string
  title: string
  exercises: ExerciseDef[]
}

export const PROGRAM: PhaseDef[] = [
  {
    id: 'p1',
    title: 'Phase 1 — Explosive power & pull',
    exercises: [
      {
        id: 'pullups',
        name: 'Weighted pull-ups / chins',
        equipment: 'Power tower + 10 lb DB',
        prescription: '4 × failure',
        tip: 'Alternate wide / underhand each session.',
        setCount: 4,
        repsPlaceholder: 'reps',
      },
      {
        id: 'lat_pulldown',
        name: 'Banded lat pulldowns',
        equipment: 'Red (50 lb) band on bar',
        prescription: '3 × 15',
        tip: 'Squeeze hard at the bottom.',
        setCount: 3,
      },
    ],
  },
  {
    id: 'p2',
    title: 'Phase 2 — Heavy push & shoulders',
    exercises: [
      {
        id: 'resisted_pushup',
        name: 'Resisted push-ups',
        equipment: 'Black (40 lb) band',
        prescription: '4 × 15–20',
        tip: 'Band over back; hold ends in hands.',
        setCount: 4,
      },
      {
        id: 'floor_press',
        name: 'DB floor press',
        equipment: 'Dual 45 lb DBs',
        prescription: '3 × 10–12',
        tip: 'Squeeze chest at lockout.',
        setCount: 3,
      },
      {
        id: 'ohp',
        name: 'OHP (standing)',
        equipment: 'Dual 45 lb DBs',
        prescription: '3 × 8–12',
        tip: 'Tight core; avoid excessive arch.',
        setCount: 3,
      },
      {
        id: 'lateral_raise',
        name: 'Lateral raise finisher',
        equipment: '10 lb DB + ankle weights',
        prescription: '3 × 15',
        tip: 'Strap ankle weights to wrists.',
        setCount: 3,
      },
    ],
  },
  {
    id: 'p3',
    title: 'Phase 3 — Lower body (long lever)',
    exercises: [
      {
        id: 'bulgarian_ss',
        name: 'Bulgarian split squat',
        equipment: 'Bench + 45 lb DB',
        prescription: '3 × 12 ea.',
        tip: 'Rear foot on bench; torso tall.',
        setCount: 3,
        repsPlaceholder: 'L/R',
      },
      {
        id: 'good_morning',
        name: 'Banded good mornings',
        equipment: 'Red (50 lb) band',
        prescription: '3 × 15',
        tip: 'Band over neck / under feet; hinge hips.',
        setCount: 3,
      },
      {
        id: 'calf_raise',
        name: 'Weighted calf raises',
        equipment: '45 lb DBs',
        prescription: '4 × 20',
        tip: 'DBs at sides; slow, controlled.',
        setCount: 4,
      },
    ],
  },
  {
    id: 'p4',
    title: 'Phase 4 — Core & triceps',
    exercises: [
      {
        id: 'dips',
        name: 'Dips',
        equipment: 'Power tower',
        prescription: '3 × 10–15',
        tip: 'Lean forward for chest; upright for tris.',
        setCount: 3,
      },
      {
        id: 'leg_raises',
        name: 'Hanging leg raises',
        equipment: 'Power tower',
        prescription: '3 × 15',
        tip: 'Kill the swing; lower abs.',
        setCount: 3,
      },
      {
        id: 'crunches',
        name: 'Weighted crunches',
        equipment: '10 lb DB',
        prescription: '3 × 20',
        tip: 'DB behind head for load.',
        setCount: 3,
      },
    ],
  },
]

export const ALL_EXERCISE_IDS = PROGRAM.flatMap((p) =>
  p.exercises.map((e) => e.id),
)
