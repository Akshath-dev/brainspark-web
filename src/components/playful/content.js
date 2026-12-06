import {
  Box, Brain, Crosshair, Eye, Focus, GitFork, Hand, Hourglass, Layers, Lightbulb, ListOrdered,
  MessageSquare, Move, Music, Puzzle, RefreshCw, Repeat, Route, Scale, ScanSearch, Shapes, Timer, Waypoints,
} from 'lucide-react';

export const games = [
  {
    id: 'memory', icon: 'memory', title: 'Memory Meadow', skill: 'Memory', age: 'Ages 4+', color: 'mint', tag: 'A little remembering', minutes: '2–4 min', hasDifficulty: true,
    description: 'Little cards. Big discoveries. Can you find every matching pair?',
    instructions: 'Turn over two cards at a time. Find the matching pictures to make a pair. Find them all to collect a star!',
  },
  {
    id: 'patterns', icon: 'puzzle', title: 'Pattern Party', skill: 'Logic', age: 'Ages 4+', color: 'peach', tag: 'A little detective work', minutes: '2–3 min', hasDifficulty: true,
    description: 'Spot what comes next and keep the colourful party going!',
    instructions: 'Look at the row of shapes, then choose the shape that comes next. Solve three patterns to collect a star!',
  },
  {
    id: 'chess', icon: 'chess', title: 'Knight’s Adventure', skill: 'Strategy', age: 'Ages 6+', color: 'lavender', tag: 'A little clever thinking', minutes: '3–5 min',
    description: 'Hop, skip, think! Help our friendly knight find the right star.',
    instructions: 'Our knight hops in an L shape: two squares, then one sideways. Choose a star it can reach. Solve three boards to collect a star!',
  },
  {
    id: 'cube-shift', icon: 'cube', title: 'Cube Shift', skill: 'Spatial reasoning', age: 'Ages 4+', color: 'yellow', tag: 'Think a move ahead', minutes: '3–6 min', hasDifficulty: true,
    description: 'Shift rows and columns to turn a mixed-up board into the target pattern.',
    instructions: 'Use the arrows to shift a whole row or column. Look at where each tile lands, then line up the board with the target.',
  },
  {
    id: 'rhythm-relay', icon: 'juggle', title: 'Rhythm Relay', skill: 'Sequencing', age: 'Ages 4+', color: 'blue', tag: 'Echo the beat', minutes: '3–5 min', hasDifficulty: true,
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
      ['Planning ahead', Route],
      ['Concentration', Focus],
      ['Problem solving', Puzzle],
      ['Weighing choices', Scale],
      ['Patience', Hourglass],
      ['Adapting plans', RefreshCw],
    ],
    activities: ['Learn the pieces through stories', 'Solve small chess puzzles', 'Practise with a coach'],
    take: 'A chessboard, or an online board for live online lessons.',
  },
  {
    id: 'cubing', title: 'Cube Explorers', icon: 'cube', color: 'peach',
    summary: 'Turn curiosity into “I did it!”',
    detail: 'Explore colours, patterns and step-by-step problem solving with a 3×3 cube. Build confidence with one small milestone at a time.',
    skills: [
      ['Spatial reasoning', Box],
      ['Sequencing', ListOrdered],
      ['Pattern spotting', Shapes],
      ['Spotting mistakes', ScanSearch],
      ['Visual memory', Eye],
      ['Persistence', Repeat],
    ],
    activities: ['Discover how a cube works', 'Learn a beginner solving method', 'Practise at your own pace'],
    take: 'A standard 3×3 cube.',
  },
  {
    id: 'puzzles', title: 'Puzzle Lab', icon: 'puzzle', color: 'mint',
    summary: 'A happy place for curious thinkers.',
    detail: 'Try hands-on shape challenges, logic puzzles and age-appropriate number games. Talk through ideas and explore different solutions.',
    skills: [
      ['Pattern spotting', Shapes],
      ['Logical thinking', Waypoints],
      ['Using clues', Lightbulb],
      ['Flexible thinking', GitFork],
      ['Attention to detail', ScanSearch],
      ['Explaining ideas', MessageSquare],
    ],
    activities: ['Make pictures with tangrams', 'Explore patterns and beginner Sudoku', 'Explain and share your thinking'],
    take: 'Paper, pencils and a little curiosity.',
  },
  {
    id: 'memory', title: 'Memory & Focus', icon: 'memory', color: 'yellow',
    summary: 'Notice a little more. Remember a little more.',
    detail: 'Play matching, observation and recall games with a coach. Sessions introduce simple strategies and give children time to practise.',
    skills: [
      ['Working memory', Brain],
      ['Focus', Crosshair],
      ['Recall', RefreshCw],
      ['Observation', Eye],
      ['Grouping information', Layers],
      ['Following steps', ListOrdered],
    ],
    activities: ['Play visual matching games', 'Try observation challenges', 'Build a short practice routine'],
    take: 'A quiet space and paper and pencils.',
  },
  {
    id: 'juggling', title: 'Juggle & Move', icon: 'juggle', color: 'blue',
    summary: 'A little movement. A lot of smiles.',
    detail: 'Explore rhythm and coordination with beginner juggling activities. Start slowly with scarves before progressing to soft balls when ready.',
    skills: [
      ['Hand–eye coordination', Focus],
      ['Using both hands', Hand],
      ['Timing', Timer],
      ['Rhythm', Music],
      ['Visual tracking', Eye],
      ['Controlled movement', Move],
    ],
    activities: ['Try one-scarf throws', 'Practise catching and rhythm', 'Build up a simple juggling pattern'],
    take: 'Light scarves or soft juggling balls and a clear space.',
  },
];

export const faqs = [
  ['Can my child play without an account?', 'Yes. The browser games are free to try here without signing in. Stars celebrate games completed during this visit; they are not a learning assessment.'],
  ['How do I find the right game or class?', 'Browse games by skill and check the suggested age on each card. For classes, tell us your child’s age and interests when requesting a trial. We’ll help you choose a starting point.'],
  ['Are classes online or in person?', 'BrainSpark offers live online sessions and apartment or community batches in Bengaluru. Ask us about availability in your area and a format that works for your family.'],
  ['How does the free trial work?', 'Choose an activity and share your preferences using the parent form. You can then send the request to BrainSpark on WhatsApp. Your session is confirmed only after the team replies with an available slot.'],
  ['What are the fees and class timings?', 'Fees, batch timings and availability depend on the program and format. Ask the BrainSpark team for the current options before enrolling.'],
];
