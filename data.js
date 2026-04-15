// ─── Exercise Library ────────────────────────────────────────────────────────
const EXERCISES = {
  "glute-bridges": {
    name: "Glute bridges",
    equipment: "Bodyweight · Mat",
    url: "https://www.youtube.com/watch?v=wPM8icPu6H8",
    muscles: ["Glutes", "Hamstrings", "Core"],
    desc: "Lie on your back, knees bent, feet flat on the floor hip-width apart. Press through your heels and squeeze your glutes to lift your hips until your body forms a straight line from shoulders to knees. Hold 1–2 seconds at the top, then lower slowly. Strengthens glutes and hamstrings — key stabilizers for running."
  },
  "glute-bridges-weighted": {
    name: "Glute bridges (weighted)",
    equipment: "5 lb dumbbell · Mat",
    url: "https://www.youtube.com/watch?v=wPM8icPu6H8",
    muscles: ["Glutes", "Hamstrings", "Core"],
    desc: "Same movement as a standard glute bridge, but rest a 5 lb dumbbell on your hips and hold it in place with both hands. The added resistance increases glute activation. Keep your core braced throughout."
  },
  "squats": {
    name: "Bodyweight squats",
    equipment: "Bodyweight",
    url: "https://www.youtube.com/watch?v=aclHkVaku9U",
    muscles: ["Quads", "Glutes", "Hamstrings"],
    desc: "Stand feet shoulder-width apart, toes slightly turned out. Sit back and down as if into a chair, keeping your chest up and knees tracking over your toes. Go to at least parallel if comfortable. Drive through your heels to stand. Builds quad and glute strength that transfers directly to running."
  },
  "goblet-squats": {
    name: "Goblet squats",
    equipment: "5–8 lb dumbbell",
    url: "https://www.youtube.com/watch?v=MeIiIdhvXT4",
    muscles: ["Quads", "Glutes", "Core"],
    desc: "Hold a dumbbell vertically at your chest with both hands cupped under the top end. Stand feet shoulder-width apart. Squat down, letting your elbows track inside your knees, keeping your chest tall. The weight in front acts as a counterbalance, making it easier to squat with good depth and an upright torso."
  },
  "goblet-squats-8lb": {
    name: "Goblet squats (8 lb)",
    equipment: "8 lb dumbbell",
    url: "https://www.youtube.com/watch?v=MeIiIdhvXT4",
    muscles: ["Quads", "Glutes", "Core"],
    desc: "Hold an 8 lb dumbbell vertically at your chest. Squat down, elbows tracking inside your knees, chest tall. Focus on controlled depth and a strong drive through the heels on the way up. At this weight the last few reps should feel challenging."
  },
  "reverse-lunges": {
    name: "Reverse lunges",
    equipment: "Bodyweight",
    url: "https://www.youtube.com/watch?v=xrjEsWZChTI",
    muscles: ["Quads", "Glutes", "Balance"],
    desc: "Stand tall. Step one foot backward and lower your back knee toward the floor, stopping an inch above it. Your front knee stays over your ankle. Push off your front foot to return. Reverse lunges are gentler on the knees than forward lunges and build single-leg stability essential for running."
  },
  "reverse-lunges-weighted": {
    name: "Reverse lunges (weighted)",
    equipment: "5 lb dumbbells each hand",
    url: "https://www.youtube.com/watch?v=xrjEsWZChTI",
    muscles: ["Quads", "Glutes", "Balance"],
    desc: "Hold a 5 lb dumbbell in each hand at your sides. Step one foot backward and lower your back knee toward the floor. Keep your torso upright and core engaged. The dumbbells add load without compromising balance."
  },
  "calf-raises": {
    name: "Calf raises",
    equipment: "Bodyweight",
    url: "https://www.youtube.com/watch?v=-M4-G8p1fCI",
    muscles: ["Calves"],
    desc: "Stand with feet hip-width apart. Rise up onto the balls of your feet as high as you can, hold 1 second, then lower slowly over 3 seconds. Hold a wall lightly for balance if needed. Strong calves reduce injury risk and improve running push-off."
  },
  "single-leg-calf": {
    name: "Single-leg calf raises",
    equipment: "Bodyweight",
    url: "https://www.youtube.com/watch?v=gBsLBM6xXI8",
    muscles: ["Calves", "Ankle stability"],
    desc: "Stand on one foot near a wall for light balance support. Rise onto the ball of your foot, hold 1 second at the top, then lower slowly. The single-leg version dramatically increases the challenge and better mimics the demands of running."
  },
  "dead-bugs": {
    name: "Dead bugs",
    equipment: "Mat",
    url: "https://www.youtube.com/watch?v=4XLEnwUr1d8",
    muscles: ["Deep core", "Hip flexors"],
    desc: "Lie on your back, arms pointing to the ceiling, knees bent at 90° above your hips. Press your lower back firmly into the mat. Slowly lower your right arm overhead and extend your left leg toward the floor simultaneously — without letting your back arch. Return and switch sides. One of the best core exercises for runners."
  },
  "plank": {
    name: "Plank hold",
    equipment: "Mat",
    url: "https://www.youtube.com/watch?v=ASdvN_XEl_c",
    muscles: ["Core", "Shoulders", "Glutes"],
    desc: "Support your body on forearms and toes, elbows under your shoulders. Keep your body in a straight line from head to heels — no sagging hips or raised backside. Brace your core as if bracing for a punch. Breathe steadily throughout the hold."
  },
  "plank-45": {
    name: "Plank hold (45 sec)",
    equipment: "Mat",
    url: "https://www.youtube.com/watch?v=ASdvN_XEl_c",
    muscles: ["Core", "Shoulders", "Glutes"],
    desc: "Same as the standard plank but held for 45 seconds. If form breaks before time is up, stop — quality over duration. Squeeze glutes and brace core hard. You should be unable to hold a comfortable conversation."
  },
  "incline-pushups": {
    name: "Incline push-ups",
    equipment: "Wall or counter",
    url: "https://www.youtube.com/watch?v=4dF1DOWzf20",
    muscles: ["Chest", "Shoulders", "Triceps"],
    desc: "Place hands on a counter or wall at a comfortable height — the higher the surface, the easier. Body forms a straight line. Lower your chest toward the surface, then press back. Great entry-level push-up that builds upper body strength without excessive wrist strain."
  },
  "knee-pushups": {
    name: "Knee push-ups",
    equipment: "Bodyweight",
    url: "https://www.youtube.com/watch?v=jWxvty2KROs",
    muscles: ["Chest", "Shoulders", "Triceps"],
    desc: "From a kneeling position with hands slightly wider than shoulder-width, lower your chest toward the floor keeping body straight from knees to shoulders. Hips should not sag or pike. Press back up. A step up from incline push-ups toward full push-ups."
  },
  "full-pushups": {
    name: "Full push-ups",
    equipment: "Bodyweight",
    url: "https://www.youtube.com/watch?v=IODxDxX7oi4",
    muscles: ["Chest", "Shoulders", "Triceps", "Core"],
    desc: "Hands slightly wider than shoulders, body in a straight line from head to heels. Lower until chest nearly touches the floor, then press back up. Do as many as you can with good form — even 2–3 full push-ups is real progress. Drop to knee push-ups to finish the set if needed."
  },
  "band-rows": {
    name: "Resistance band rows",
    equipment: "Resistance band",
    url: "https://www.youtube.com/watch?v=xQNrFHEMhI4",
    muscles: ["Upper back", "Rear delts", "Biceps"],
    desc: "Anchor the band at chest height around a door handle. Hold one end in each hand and step back until there's tension. Pull both handles toward your lower ribs, squeezing your shoulder blades together. Slowly return. Builds the upper back strength that keeps your posture tall when running."
  },
  "band-curls": {
    name: "Band bicep curls",
    equipment: "Resistance band or 3 lb dumbbells",
    url: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    muscles: ["Biceps"],
    desc: "Stand on the center of the band with feet hip-width apart. Hold one end in each hand, palms facing forward. Keep elbows pinned to your sides and curl your hands toward your shoulders. Lower slowly. Builds arm strength that supports arm drive during running."
  },
  "dumbbell-curls-5": {
    name: "Dumbbell bicep curls",
    equipment: "5 lb dumbbells",
    url: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    muscles: ["Biceps"],
    desc: "Hold a 5 lb dumbbell in each hand, palms facing forward. Keep upper arms still and elbows at your sides. Curl the weights toward your shoulders, then lower slowly over 2–3 seconds. Avoid swinging your back to lift the weight."
  },
  "dumbbell-curls-8": {
    name: "Dumbbell bicep curls",
    equipment: "8 lb dumbbells",
    url: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    muscles: ["Biceps"],
    desc: "Hold an 8 lb dumbbell in each hand, palms facing forward. Keep elbows pinned to your sides and curl with control. The last 2–3 reps should feel genuinely challenging. Lower slowly — the lowering phase is where a lot of the benefit comes from."
  },
  "band-shoulder-press": {
    name: "Band shoulder press",
    equipment: "Resistance band or 3 lb dumbbells",
    url: "https://www.youtube.com/watch?v=eF7B7j0gLNI",
    muscles: ["Shoulders", "Triceps"],
    desc: "Stand on the center of the band, hold one end in each hand at shoulder height, palms facing forward. Press overhead until arms are fully extended, then lower back to shoulder height. Builds shoulder stability and overhead pressing strength."
  },
  "dumbbell-shoulder-press-5": {
    name: "Dumbbell shoulder press",
    equipment: "5 lb dumbbells",
    url: "https://www.youtube.com/watch?v=qEwKCR5JCog",
    muscles: ["Shoulders", "Triceps"],
    desc: "Hold a 5 lb dumbbell in each hand at shoulder height, palms facing forward. Press both dumbbells straight overhead until arms are fully extended. Lower back to shoulder height with control. Keep your core braced and avoid arching your lower back."
  },
  "dumbbell-shoulder-press-8": {
    name: "Dumbbell shoulder press",
    equipment: "8 lb dumbbells",
    url: "https://www.youtube.com/watch?v=qEwKCR5JCog",
    muscles: ["Shoulders", "Triceps"],
    desc: "Hold an 8 lb dumbbell in each hand at shoulder height. Press overhead with control, fully extending arms. Lower slowly. Keep your core tight and ribs from flaring. At this weight the last few reps should require real effort."
  },
  "bird-dogs": {
    name: "Bird-dogs",
    equipment: "Mat",
    url: "https://www.youtube.com/watch?v=wiFNA3sqjCA",
    muscles: ["Core", "Glutes", "Lower back"],
    desc: "Start on all fours — hands under shoulders, knees under hips. Brace your core, then simultaneously extend your right arm forward and left leg back until both are parallel to the floor. Hold 2 seconds, return to start, switch sides. Keep hips level throughout — don't rotate or let one hip drop."
  },
  "band-lateral-walks": {
    name: "Band lateral walks",
    equipment: "Resistance band",
    url: "https://www.youtube.com/watch?v=YMkn_DXxDFQ",
    muscles: ["Hip abductors", "Glutes"],
    desc: "Place the band just above or below your knees. Stand feet hip-width apart in a slight squat position. Step sideways one foot at a time, maintaining tension in the band throughout. Keep your chest up and knees tracking over your toes. Strengthens hip abductors — a key injury-prevention group for runners."
  },
  "band-pull-aparts": {
    name: "Band pull-aparts",
    equipment: "Resistance band",
    url: "https://www.youtube.com/watch?v=YBNOPbdMH7c",
    muscles: ["Rear delts", "Upper back"],
    desc: "Hold the band with both hands at shoulder height, arms straight out in front, palms facing down. Pull the band apart horizontally by squeezing your shoulder blades together until the band touches your chest. Slowly return. Directly counters the forward-hunching posture that develops from running."
  },
  "rdl": {
    name: "Romanian deadlifts",
    equipment: "8 lb dumbbells",
    url: "https://www.youtube.com/watch?v=JCXUYuzwNrM",
    muscles: ["Hamstrings", "Glutes", "Lower back"],
    desc: "Hold an 8 lb dumbbell in each hand in front of your thighs. With feet hip-width apart, push your hips back (not down) while keeping a soft bend in your knees and a flat back. Lower the dumbbells along your legs until you feel a strong hamstring stretch. Drive your hips forward to return to standing. One of the best exercises for preventing hamstring strains."
  },
  "side-plank": {
    name: "Side plank",
    equipment: "Mat",
    url: "https://www.youtube.com/watch?v=K2VljzCC16g",
    muscles: ["Obliques", "Hip abductors", "Core"],
    desc: "Lie on your side, forearm on the floor directly below your shoulder. Stack your feet or stagger them for stability. Lift your hips off the floor so your body forms a straight diagonal line. Hold without letting your hips sag. Builds lateral core strength and hip stability — helps prevent the hip drop that causes inefficiency and injury in runners."
  }
};

// ─── Plan Data ────────────────────────────────────────────────────────────────
const PHASES = [
  {
    id: 1,
    label: "Phase 1",
    weeks: "Weeks 1–3",
    focus: "Foundation",
    intensity: "Easy",
    restSec: 75,
    tip: "Rest 60–90 seconds between sets. Focus entirely on form — slow and controlled movements. Stop a set if form breaks down. It's normal to feel it the next day; that's your muscles adapting.",
    days: [
      {
        day: "Wednesday",
        title: "Lower body + core",
        exercises: [
          { key: "glute-bridges",    sets: 2, reps: "10" },
          { key: "squats",           sets: 2, reps: "10" },
          { key: "reverse-lunges",   sets: 2, reps: "8 each leg" },
          { key: "calf-raises",      sets: 2, reps: "12" },
          { key: "dead-bugs",        sets: 2, reps: "6 each side" },
          { key: "plank",            sets: 2, reps: "20 sec" }
        ]
      },
      {
        day: "Friday",
        title: "Upper body + core",
        exercises: [
          { key: "incline-pushups",      sets: 2, reps: "8" },
          { key: "band-rows",            sets: 2, reps: "10" },
          { key: "band-curls",           sets: 2, reps: "10" },
          { key: "band-shoulder-press",  sets: 2, reps: "8" },
          { key: "bird-dogs",            sets: 2, reps: "6 each side" },
          { key: "plank",               sets: 2, reps: "20 sec" }
        ]
      }
    ]
  },
  {
    id: 2,
    label: "Phase 2",
    weeks: "Weeks 4–6",
    focus: "Building",
    intensity: "Moderate",
    restSec: 52,
    tip: "Increase to 3 sets and add light load. Rest 45–60 seconds between sets. You should feel challenged by the last 2–3 reps of each set. Drink water before you start.",
    days: [
      {
        day: "Wednesday",
        title: "Lower body + core",
        exercises: [
          { key: "glute-bridges-weighted", sets: 3, reps: "12" },
          { key: "goblet-squats",          sets: 3, reps: "10" },
          { key: "reverse-lunges",         sets: 3, reps: "10 each leg" },
          { key: "band-lateral-walks",     sets: 3, reps: "12 each way" },
          { key: "single-leg-calf",        sets: 3, reps: "10 each" },
          { key: "plank",                  sets: 3, reps: "30 sec" }
        ]
      },
      {
        day: "Friday",
        title: "Upper body + core",
        exercises: [
          { key: "knee-pushups",             sets: 3, reps: "8–10" },
          { key: "band-rows",                sets: 3, reps: "12" },
          { key: "dumbbell-curls-5",         sets: 3, reps: "10" },
          { key: "dumbbell-shoulder-press-5",sets: 3, reps: "10" },
          { key: "band-pull-aparts",         sets: 3, reps: "12" },
          { key: "dead-bugs",               sets: 3, reps: "8 each side" }
        ]
      }
    ]
  },
  {
    id: 3,
    label: "Phase 3",
    weeks: "Weeks 7–10",
    focus: "Strength",
    intensity: "Challenging",
    restSec: 45,
    tip: "Full push-ups and heavier load — you've earned it. Rest 45 seconds max. The last 2 reps should be genuinely hard. If soreness is limiting your runs, scale back a set.",
    days: [
      {
        day: "Wednesday",
        title: "Lower body + core",
        exercises: [
          { key: "rdl",                    sets: 3, reps: "10" },
          { key: "goblet-squats-8lb",      sets: 3, reps: "12" },
          { key: "reverse-lunges-weighted",sets: 3, reps: "10 each leg" },
          { key: "band-lateral-walks",     sets: 3, reps: "15 each way" },
          { key: "single-leg-calf",        sets: 3, reps: "12 each" },
          { key: "side-plank",             sets: 3, reps: "25 sec each" }
        ]
      },
      {
        day: "Friday",
        title: "Upper body + core",
        exercises: [
          { key: "full-pushups",               sets: 3, reps: "max" },
          { key: "band-rows",                  sets: 3, reps: "15" },
          { key: "dumbbell-curls-8",           sets: 3, reps: "10" },
          { key: "dumbbell-shoulder-press-8",  sets: 3, reps: "10" },
          { key: "band-pull-aparts",           sets: 3, reps: "15" },
          { key: "plank-45",                   sets: 3, reps: "45 sec" }
        ]
      }
    ]
  }
];

// Each workout in the 10-week program: phaseIndex (0-based), dayIndex (0-based)
// Week 1-3 = phase 0, Week 4-6 = phase 1, Week 7-10 = phase 2
// Each week has Wed + Fri
function buildWorkoutSchedule() {
  const schedule = [];
  const weekConfig = [
    [0,0],[0,1], // Week 1
    [0,0],[0,1], // Week 2
    [0,0],[0,1], // Week 3
    [1,0],[1,1], // Week 4
    [1,0],[1,1], // Week 5
    [1,0],[1,1], // Week 6
    [2,0],[2,1], // Week 7
    [2,0],[2,1], // Week 8
    [2,0],[2,1], // Week 9
    [2,0],[2,1], // Week 10
  ];
  weekConfig.forEach(([pi, di], i) => {
    const week = Math.floor(i / 2) + 1;
    const day = i % 2 === 0 ? "Wednesday" : "Friday";
    schedule.push({ week, day, phaseIndex: pi, dayIndex: di });
  });
  return schedule;
}

const WORKOUT_SCHEDULE = buildWorkoutSchedule();
