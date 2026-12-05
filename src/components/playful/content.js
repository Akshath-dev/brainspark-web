export const games = [
  {
    id: 'memory', icon: 'memory', title: 'Memory Meadow', skill: 'Memory', age: 'Ages 4+', color: 'mint', tag: 'A little remembering', minutes: '2–4 min',
    description: 'Little cards. Big discoveries. Can you find every matching pair?',
    instructions: 'Turn over two cards at a time. Find the matching pictures to make a pair. Find them all to collect a star!',
  },
  {
    id: 'patterns', icon: 'puzzle', title: 'Pattern Party', skill: 'Logic', age: 'Ages 4+', color: 'peach', tag: 'A little detective work', minutes: '2–3 min',
    description: 'Spot what comes next and keep the colourful party going!',
    instructions: 'Look at the row of shapes, then choose the shape that comes next. Solve three patterns to collect a star!',
  },
  {
    id: 'chess', icon: 'chess', title: 'Knight’s Adventure', skill: 'Strategy', age: 'Ages 6+', color: 'lavender', tag: 'A little clever thinking', minutes: '3–5 min',
    description: 'Hop, skip, think! Help our friendly knight find the right star.',
    instructions: 'Our knight hops in an L shape: two squares, then one sideways. Choose a star it can reach. Solve three boards to collect a star!',
  },
  {
    id: 'cube-shift', icon: 'cube', title: 'Cube Shift', skill: 'Spatial reasoning', age: 'Ages 4+', color: 'yellow', tag: 'Think a move ahead', minutes: '3–6 min',
    description: 'Shift rows and columns to turn a mixed-up board into the target pattern.',
    instructions: 'Use the arrows to shift a whole row or column. Look at where each tile lands, then line up the board with the target.',
  },
  {
    id: 'rhythm-relay', icon: 'juggle', title: 'Rhythm Relay', skill: 'Sequencing', age: 'Ages 4+', color: 'blue', tag: 'Echo the beat', minutes: '3–5 min',
    description: 'Study a sequence of left, right and clap moves, then tap back the whole rhythm.',
    instructions: 'Study the moves at your own pace. When you’re ready, hide the pattern and tap the buttons in the same order.',
  },
];

export const programs = [
  {
    id: 'chess', title: 'Chess Club', icon: 'chess', color: 'lavender',
    summary: 'Small moves. Wonderful possibilities.',
    detail: 'Start with the pieces and how they move, then practise planning ahead through friendly games and guided puzzles.',
    skills: [
      ['Planning ahead', 'Picture what happens after a move before choosing it, like working out the next step in a puzzle.'],
      ['Weighing choices', 'Compare two possible moves and explain why one fits the plan better.'],
      ['Adapting a plan', 'Notice when another player changes the board and find a new way forward.'],
    ],
    activities: ['Learn the pieces through stories', 'Solve small chess puzzles', 'Practise with a coach'],
    take: 'A chessboard, or an online board for live online lessons.',
  },
  {
    id: 'cubing', title: 'Cube Explorers', icon: 'cube', color: 'peach',
    summary: 'Turn curiosity into “I did it!”',
    detail: 'Explore colours, patterns and step-by-step problem solving with a 3×3 cube. Build confidence with one small milestone at a time.',
    skills: [
      ['Spatial reasoning', 'Imagine where a piece will go after a turn, like picturing how a rotated puzzle piece will fit.'],
      ['Sequencing', 'Remember which turns come first and follow them in order, one step at a time.'],
      ['Spotting mistakes', 'Compare the cube with the goal, retrace a turn and try a different move.'],
    ],
    activities: ['Discover how a cube works', 'Learn a beginner solving method', 'Practise at your own pace'],
    take: 'A standard 3×3 cube.',
  },
  {
    id: 'puzzles', title: 'Puzzle Lab', icon: 'puzzle', color: 'mint',
    summary: 'A happy place for curious thinkers.',
    detail: 'Try hands-on shape challenges, logic puzzles and age-appropriate number games. Talk through ideas and explore different solutions.',
    skills: [
      ['Recognising patterns', 'Notice what repeats and predict what comes next in a row of shapes or numbers.'],
      ['Using clues', 'Rule out squares that break a Sudoku rule and narrow down the choices.'],
      ['Explaining ideas', 'Say why a piece belongs in a spot so someone else can follow the reasoning.'],
    ],
    activities: ['Make pictures with tangrams', 'Explore patterns and beginner Sudoku', 'Explain and share your thinking'],
    take: 'Paper, pencils and a little curiosity.',
  },
  {
    id: 'memory', title: 'Memory & Focus', icon: 'memory', color: 'yellow',
    summary: 'Notice a little more. Remember a little more.',
    detail: 'Play matching, observation and recall games with a coach. Sessions introduce simple strategies and give children time to practise.',
    skills: [
      ['Holding details in mind', 'Remember a card’s picture and location, like keeping two short instructions in mind.'],
      ['Focusing attention', 'Look for the detail that matters, such as the one change between two pictures.'],
      ['Using memory cues', 'Group pictures or make up a short story to remember a series of items.'],
    ],
    activities: ['Play visual matching games', 'Try observation challenges', 'Build a short practice routine'],
    take: 'A quiet space and paper and pencils.',
  },
  {
    id: 'juggling', title: 'Juggle & Move', icon: 'juggle', color: 'blue',
    summary: 'A little movement. A lot of smiles.',
    detail: 'Explore rhythm and coordination with beginner juggling activities. Start slowly with scarves before progressing to soft balls when ready.',
    skills: [
      ['Hand–eye coordination', 'Watch a scarf travel and move a hand to where it will land, as in other catching games.'],
      ['Using both hands', 'Alternate throws and catches so each hand gets a turn leading.'],
      ['Timing and rhythm', 'Space out each throw to keep a steady beat, like following a clapping pattern.'],
    ],
    activities: ['Try one-scarf throws', 'Practise catching and rhythm', 'Build up a simple juggling pattern'],
    take: 'Light scarves or soft juggling balls and a clear space.',
  },
];

export const faqs = [
  ['Can my child play without an account?', 'Yes. The browser games are free to try here without signing in. Stars celebrate games completed during this visit; they are not a learning assessment.'],
  ['Which age group should I choose?', 'Use the age buttons to find games and challenges for your child. For classes, tell us your child’s age and interests when requesting a trial. We’ll discuss a suitable starting point with you. Younger children may enjoy playing alongside a grown-up.'],
  ['Are classes online or in person?', 'BrainSpark offers live online sessions and apartment or community batches in Bengaluru. Ask us about availability in your area and a format that works for your family.'],
  ['How does the free trial work?', 'Choose an activity and share your preferences using the parent form. You can then send the request to BrainSpark on WhatsApp. Your session is confirmed only after the team replies with an available slot.'],
  ['What are the fees and class timings?', 'Fees, batch timings and availability depend on the program and format. Ask the BrainSpark team for the current options before enrolling.'],
];
