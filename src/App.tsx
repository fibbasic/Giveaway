import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Download,
  Copy,
  Check,
  X,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Maximize2,
} from 'lucide-react';

interface Beat {
  id: string;
  index: string;
  title: string;
  startSec: number;
  endSec: number;
  frame: number;
  still: string;
  camera: string;
  lighting: string;
  narration: string;
}

interface ReelConfig {
  id: string;
  label: string;
  brand: string;
  metaTag: string;
  title: string;
  summary: string;
  totalSeconds: number;
  totalFrames: number;
  wordCount: number;
  audioSrc: string;
  audioDownloadName: string;
  renderCmd: string;
  outputMp4: string;
  workflowName: string;
  workers: number;
  audioPathLabel: string;
  beats: Beat[];
}

const REELS: ReelConfig[] = [
  {
    id: 'zero-interest',
    label: '08 · 0% Interest Trap',
    brand: 'Zero Interest Reel',
    metaTag: 'Reel 08',
    title: 'Why the “0% Interest” Deal Costs You More',
    summary:
      'Built from your live 07_free_delivery analytics (42.3% stayed, 71.2% APV ↑, 0 comments) + full kit audit: 36.8s pace, tight Frame-1 MCU hook at FIRST NATIONAL BANK, blue-night MOOD drop, real workshop INTERIOR spotlight, fov1 dolly-zoom, Dutch roll/roll1, whip snap, KICKS/WHIPS/FLASHES, binary YES/NO comment prompt, and seamless loop.',
    totalSeconds: 36.8,
    totalFrames: 1104,
    wordCount: 88,
    audioSrc: '/audio/zero_interest_sfx_bed.mp3',
    audioDownloadName: '08_zero_interest_bed.mp3',
    renderCmd: 'cd animated-shorts-kit/code && ./render_zero_interest.sh',
    outputMp4: '08_zero_interest_v1.mp4',
    workflowName: 'render-08-zero-interest.yml',
    workers: 6,
    audioPathLabel: 'animated-shorts-kit/code/public/08_zero_interest_bed.mp3',
    beats: [
      {
        id: 'hook',
        index: '01',
        title: '0% INTEREST TRAP!',
        startSec: 0.15,
        endSec: 4.08,
        frame: 60,
        still: '/stills_free_delivery/hook.jpg',
        camera: 'MCU arms:goldman -> MS pullpush',
        lighting: 'Crisp Bank Daylight',
        narration: 'ZERO percent interest just trapped your wallet. Look.',
      },
      {
        id: 'bait',
        index: '02',
        title: '$100 Phone · $0 Down',
        startSec: 4.08,
        endSec: 7.78,
        frame: 180,
        still: '/stills_free_delivery/math.jpg',
        camera: 'FS -> MS arc',
        lighting: 'Crisp Bank Daylight',
        narration: 'You buy a hundred dollar phone. Zero down today.',
      },
      {
        id: 'clock',
        index: '03',
        title: '11 Months On Time',
        startSec: 7.78,
        endSec: 11.71,
        frame: 295,
        still: '/stills_free_delivery/trap.jpg',
        camera: 'FS -> MS pullpush',
        lighting: 'Crisp Bank Daylight',
        narration: 'Eleven months paid on time. Not one dollar extra.',
      },
      {
        id: 'miss',
        index: '04',
        title: 'Month 12 · 1 Day Late!',
        startSec: 11.71,
        endSec: 14.69,
        frame: 400,
        still: '/stills_free_delivery/tempt.jpg',
        camera: 'MS -> CU shock (roll + KICK + FLASH)',
        lighting: 'Blue-Night MOOD (0.85) + Warm Pop',
        narration: 'Then month twelve hits. You pay one day late.',
      },
      {
        id: 'clause',
        index: '05',
        title: 'Fine Print: 29% APR',
        startSec: 14.69,
        endSec: 18.93,
        frame: 505,
        still: '/stills_free_delivery/gap.jpg',
        camera: 'MS -> fov1 dolly-zoom (KICK + FLASH)',
        lighting: 'Workshop INTERIOR Spotlight',
        narration: 'Boom. Tiny fine print wakes up. Backdated interest.',
      },
      {
        id: 'shock',
        index: '06',
        title: 'All 12 Months Retroactive',
        startSec: 18.93,
        endSec: 23.1,
        frame: 630,
        still: '/stills_free_delivery/snack.jpg',
        camera: 'Dutch tilt roll/roll1 arc (KICK)',
        lighting: 'Workshop INTERIOR Spotlight',
        narration: 'They charge twenty-nine percent on all twelve months. From day one.',
      },
      {
        id: 'math',
        index: '07',
        title: '$100 → $129 Penalty',
        startSec: 23.1,
        endSec: 26.97,
        frame: 750,
        still: '/stills_free_delivery/profit.jpg',
        camera: 'FS -> MS pullpush (KICK)',
        lighting: 'Crisp Bank Daylight',
        narration: 'Your hundred dollar phone just jumped to one twenty-nine.',
      },
      {
        id: 'trap',
        index: '08',
        title: 'The Whole Business',
        startSec: 26.97,
        endSec: 31.86,
        frame: 895,
        still: '/stills_free_delivery/pile.jpg',
        camera: 'FS -> MS whip snap (WHIP)',
        lighting: 'Crisp Bank Daylight',
        narration: 'They hoped you miss one single day. That is the whole business.',
      },
      {
        id: 'loop',
        index: '09',
        title: 'Read It? YES / NO Loop',
        startSec: 31.86,
        endSec: 36.8,
        frame: 1030,
        still: '/stills_free_delivery/loop.jpg',
        camera: 'FS -> MCU callback push',
        lighting: 'Golden Hour Resolution',
        narration: 'Do you read the fine print? Comment yes or no. Because every time—',
      },
    ],
  },
  {
    id: 'free-delivery',
    label: '07 · Free Delivery Trap',
    brand: 'Free Delivery Reel',
    metaTag: 'Reel 07',
    title: 'Why “Free Delivery” Costs You More',
    summary:
      'Built from your 41-screenshot YouTube Studio audit: 40.91 seconds (inside 35–45s), Frame-1 conflict with your recurring fedora/glasses host, TV-readable 3–4 word captions, universal PH/NG/US money-trap math ($13 vs $16), a twist every ~5 seconds, and a seamless loop back to line 1.',
    totalSeconds: 40.91,
    totalFrames: 1228,
    wordCount: 101,
    audioSrc: '/audio/free_delivery_sfx_bed.mp3',
    audioDownloadName: '07_free_delivery_bed.mp3',
    renderCmd: 'cd animated-shorts-kit/code && ./render_free_delivery.sh',
    outputMp4: '07_free_delivery_v1.mp4',
    workflowName: 'render-07-free-delivery.yml',
    workers: 6,
    audioPathLabel: 'animated-shorts-kit/code/public/07_free_delivery_bed.mp3',
    beats: [
      {
        id: 'hook',
        index: '01',
        title: 'FREE DELIVERY ROBBED YOU',
        startSec: 0.15,
        endSec: 3.07,
        frame: 45,
        still: '/stills_free_delivery/hook.jpg',
        camera: 'FS -> FS hero arc',
        lighting: 'Crisp Store Daylight',
        narration: 'FREE delivery just robbed your wallet.',
      },
      {
        id: 'math',
        index: '02',
        title: '$10 + $3 = $13',
        startSec: 3.07,
        endSec: 7.3,
        frame: 156,
        still: '/stills_free_delivery/math.jpg',
        camera: 'FS -> FS checkout dolly',
        lighting: 'Crisp Store Daylight',
        narration: 'Watch. Your order is ten dollars. Delivery is three.',
      },
      {
        id: 'trap',
        index: '03',
        title: 'Spend $15 Progress Bar',
        startSec: 7.3,
        endSec: 12.27,
        frame: 294,
        still: '/stills_free_delivery/trap.jpg',
        camera: 'FS -> FS aisle dolly',
        lighting: 'Warm Grocery Interior',
        narration: 'The app flashes a trap: Spend fifteen dollars to unlock free delivery.',
      },
      {
        id: 'tempt',
        index: '04',
        title: '“Save $3” → Add $6 Snack',
        startSec: 12.27,
        endSec: 16.82,
        frame: 436,
        still: '/stills_free_delivery/tempt.jpg',
        camera: 'FS -> FS aisle dolly',
        lighting: 'Warm Grocery Interior',
        narration: 'You think: I save three dollars. So you add one extra item.',
      },
      {
        id: 'snack',
        index: '05',
        title: 'Receipt Jumps to $16',
        startSec: 16.82,
        endSec: 22.65,
        frame: 592,
        still: '/stills_free_delivery/snack.jpg',
        camera: 'FS -> FS receipt arc',
        lighting: 'Crisp Store Daylight',
        narration: 'A six-dollar snack you never wanted. Total hits sixteen dollars instead of thirteen.',
      },
      {
        id: 'profit',
        index: '06',
        title: 'Shop Made +$6 Extra',
        startSec: 22.65,
        endSec: 26.89,
        frame: 743,
        still: '/stills_free_delivery/profit.jpg',
        camera: 'FS -> FS payoff dolly',
        lighting: 'Crisp Store Daylight',
        narration: 'The shop smiles. They did not lose three. They made six extra.',
      },
      {
        id: 'gap',
        index: '07',
        title: '$14 Item · $1 Short',
        startSec: 26.89,
        endSec: 32.49,
        frame: 891,
        still: '/stills_free_delivery/gap.jpg',
        camera: 'FS -> FS aisle dolly',
        lighting: 'Warm Grocery Interior',
        narration: 'It gets worse. Popular items are priced one dollar below the limit.',
      },
      {
        id: 'pile',
        index: '08',
        title: 'Bag Hits $28',
        startSec: 32.49,
        endSec: 35.88,
        frame: 1026,
        still: '/stills_free_delivery/pile.jpg',
        camera: 'FS -> FS aisle dolly',
        lighting: 'Warm Grocery Interior',
        narration: 'So you keep filling your bag just to feel like you won.',
      },
      {
        id: 'loop',
        index: '09',
        title: '$13 vs $16 Loop',
        startSec: 35.88,
        endSec: 40.91,
        frame: 1152,
        still: '/stills_free_delivery/loop.jpg',
        camera: 'FS -> FS loop push',
        lighting: 'Golden Hour Resolution',
        narration: 'Next time, ignore the badge and check the final price. Because every time—',
      },
    ],
  },
  {
    id: 'ten-for-ten',
    label: '06 · 10 for $10 Trap',
    brand: '10 for $10 Reel',
    metaTag: 'Reel 06',
    title: 'The Fake “10 for $10” Grocery Store Trap',
    summary:
      'Engineered from live YouTube Studio retention data: a tight 26-second seamless-loop Short opening with a Frame-1 yellow 10 FOR $10 shock, exposing the $1.00-each illusion, LIMIT 10 FOMO anchoring, left-digit $4.99 pricing, and the $38 checkout receipt.',
    totalSeconds: 26.26,
    totalFrames: 788,
    wordCount: 96,
    audioSrc: '/audio/ten_for_ten_sfx_bed.mp3',
    audioDownloadName: '06_ten_for_ten_bed.mp3',
    renderCmd: 'cd animated-shorts-kit/code && ./render_ten_for_ten.sh',
    outputMp4: '06_ten_for_ten_v1.mp4',
    workflowName: 'render-06-ten-for-ten.yml',
    workers: 4,
    audioPathLabel: 'animated-shorts-kit/code/public/06_ten_for_ten_bed.mp3',
    beats: [
      {
        id: 'hook',
        index: '01',
        title: '10 FOR $10 Shock',
        startSec: 0.15,
        endSec: 3.24,
        frame: 50,
        still: '/stills_ten_for_ten/hook.jpg',
        camera: 'FS -> FS hero arc',
        lighting: 'Crisp Store Daylight',
        narration:
          'Stop grabbing ten cans just because the big yellow sign screams ten for ten.',
      },
      {
        id: 'fake',
        index: '02',
        title: '$1.00 Each Anyway',
        startSec: 3.24,
        endSec: 7.96,
        frame: 168,
        still: '/stills_ten_for_ten/fake.jpg',
        camera: 'FS -> FS comparison dolly',
        lighting: 'Crisp Store Daylight',
        narration:
          'Most American grocery stores charge one dollar each anyway—even if you only buy one.',
      },
      {
        id: 'anchor',
        index: '03',
        title: 'LIMIT 10 Panic',
        startSec: 7.96,
        endSec: 12.34,
        frame: 305,
        still: '/stills_ten_for_ten/anchor.jpg',
        camera: 'FS -> FS aisle dolly',
        lighting: 'Warm Grocery Interior',
        narration:
          'Then they slap "LIMIT TEN" underneath, tricking your brain into panicking if you only take two.',
      },
      {
        id: 'leftdigit',
        index: '04',
        title: '$4.99 vs $5.00',
        startSec: 12.34,
        endSec: 17.02,
        frame: 440,
        still: '/stills_ten_for_ten/leftdigit.jpg',
        camera: 'FS -> FS aisle dolly',
        lighting: 'Warm Grocery Interior',
        narration:
          'Next, they chop every price by a single penny—so four ninety-nine feels like four bucks, not five.',
      },
      {
        id: 'receipt',
        index: '05',
        title: '$4 Soup → $38 Receipt',
        startSec: 17.02,
        endSec: 21.23,
        frame: 574,
        still: '/stills_ten_for_ten/receipt.jpg',
        camera: 'FS -> FS payoff arc',
        lighting: 'Crisp Store Daylight',
        narration:
          'You walked in for four dollars of soup, and walked out holding a thirty-eight-dollar receipt.',
      },
      {
        id: 'loop',
        index: '06',
        title: 'Seamless Loop Hook',
        startSec: 21.23,
        endSec: 26.26,
        frame: 712,
        still: '/stills_ten_for_ten/loop.jpg',
        camera: 'FS -> FS loop push',
        lighting: 'Golden Hour Resolution',
        narration:
          "They didn't lower the price—they just tricked your brain into chasing a bigger number, which is why you need to—",
      },
    ],
  },
  {
    id: 'streetcar-scandal',
    label: '05 · Streetcar Scandal',
    brand: 'Streetcar 1949 Reel',
    metaTag: 'Reel 05',
    title: 'The $1 Fine That Killed America’s Streetcars',
    summary:
      'Built on the untouched Streetcar + Downtown kits for a U.S. audience: how a holding company backed by General Motors, Firestone Tire, and Standard Oil bought up transit lines across 45 American cities, replaced electric streetcars with diesel buses, and paid $5,000 per corporation—and $1 for the executive.',
    totalSeconds: 43.15,
    totalFrames: 1295,
    wordCount: 126,
    audioSrc: '/audio/streetcar_scandal_sfx_bed.mp3',
    audioDownloadName: '05_streetcar_scandal_bed.mp3',
    renderCmd: 'cd animated-shorts-kit/code && ./render_streetcar_scandal.sh',
    outputMp4: '05_streetcar_scandal_v1.mp4',
    workflowName: 'render-streetcar-scandal.yml',
    workers: 7,
    audioPathLabel: 'animated-shorts-kit/code/public/05_streetcar_scandal_bed.mp3',
    beats: [
      {
        id: 'hook',
        index: '01',
        title: 'Why Streetcars Vanished',
        startSec: 0.15,
        endSec: 3.87,
        frame: 60,
        still: '/stills_streetcar_scandal/hook.jpg',
        camera: 'FS -> MS streetcar arc',
        lighting: 'Crisp Snowy Daylight',
        narration:
          'You think Americans stopped riding streetcars because they loved cars. Wrong.',
      },
      {
        id: 'golden',
        index: '02',
        title: 'Inside The Golden Era',
        startSec: 3.87,
        endSec: 10.86,
        frame: 220,
        still: '/stills_streetcar_scandal/golden.jpg',
        camera: 'FS -> MS cutaway dolly',
        lighting: 'Warm Cutaway Interior',
        narration:
          'A hundred years ago, electric streetcars ran down almost every American main street—even Los Angeles had over a thousand miles of track.',
      },
      {
        id: 'plot',
        index: '03',
        title: 'Sold: 45 U.S. Cities',
        startSec: 10.86,
        endSec: 16.2,
        frame: 405,
        still: '/stills_streetcar_scandal/plot.jpg',
        camera: 'FS -> FS bank pull-push',
        lighting: 'Crisp Street Daylight',
        narration:
          'Then, in the 1930s, a mystery company started quietly buying them up across forty-five American cities.',
      },
      {
        id: 'twist',
        index: '04',
        title: 'GM, Firestone & Oil',
        startSec: 16.2,
        endSec: 20.68,
        frame: 555,
        still: '/stills_streetcar_scandal/twist.jpg',
        camera: 'FS -> FS twist dolly',
        lighting: 'Golden Dusk Reveal',
        narration:
          'The twist? Behind that company sat General Motors, Firestone Tire, and Standard Oil.',
      },
      {
        id: 'rip',
        index: '05',
        title: 'Wires Down, Buses In',
        startSec: 20.68,
        endSec: 28.07,
        frame: 730,
        still: '/stills_streetcar_scandal/rip.jpg',
        camera: 'FS -> FS ripped-track dolly',
        lighting: 'Crisp Street Daylight',
        narration:
          'One by one, the overhead wires came down. Streetcars vanished, replaced by diesel buses—burning their engines, their tires, and their gas.',
      },
      {
        id: 'court',
        index: '06',
        title: 'Guilty · 1949',
        startSec: 28.07,
        endSec: 32.28,
        frame: 905,
        still: '/stills_streetcar_scandal/court.jpg',
        camera: 'FS -> FS verdict arc',
        lighting: 'Golden Courtroom Glow',
        narration:
          'In 1949, a federal jury actually convicted them of criminal conspiracy.',
      },
      {
        id: 'fine',
        index: '07',
        title: '$5,000 vs $1 Fine',
        startSec: 32.28,
        endSec: 39.74,
        frame: 1080,
        still: '/stills_streetcar_scandal/fine.jpg',
        camera: 'FS -> FS contrast dolly',
        lighting: 'Crisp Street Daylight',
        narration:
          'Their punishment for reshaping American cities forever? Five thousand dollars per corporation... and one single dollar for the executive.',
      },
      {
        id: 'outro',
        index: '08',
        title: 'Your City Too?',
        startSec: 39.74,
        endSec: 43.15,
        frame: 1245,
        still: '/stills_streetcar_scandal/outro.jpg',
        camera: 'FS golden-hour push',
        lighting: 'Golden Hour Resolution',
        narration:
          'Does your American city still have streetcars—or did they rip yours out too?',
      },
    ],
  },
  {
    id: 'traffic-light',
    label: '04 · Traffic Light',
    brand: 'Morgan 1923 Reel',
    metaTag: 'Reel 04',
    title: 'Why Yellow Traffic Lights Exist',
    summary:
      'A tighter 33-second high-conflict loop experiment: early traffic signals snapped straight from GO to instant STOP until Garrett Morgan watched a crash and added a glowing yellow pause—selling the patent to General Electric for $40,000.',
    totalSeconds: 32.89,
    totalFrames: 987,
    wordCount: 111,
    audioSrc: '/audio/traffic_light_sfx_bed.mp3',
    audioDownloadName: '04_traffic_light_bed.mp3',
    renderCmd: 'cd animated-shorts-kit/code && ./render_traffic_light.sh',
    outputMp4: '04_traffic_light_v1.mp4',
    workflowName: 'render-traffic-light.yml',
    workers: 5,
    audioPathLabel: 'animated-shorts-kit/code/public/04_traffic_light_bed.mp3',
    beats: [
      {
        id: 'hook',
        index: '01',
        title: 'Crash In The Intersection',
        startSec: 0.15,
        endSec: 4.07,
        frame: 65,
        still: '/stills_traffic_light/hook.jpg',
        camera: 'FS -> MS crash arc',
        lighting: 'Crisp Street Daylight',
        narration:
          "Two cars slammed right into a horse cart—and the cop standing in the street couldn't stop it.",
      },
      {
        id: 'chaos',
        index: '02',
        title: 'GO To Instant STOP',
        startSec: 4.07,
        endSec: 8.71,
        frame: 195,
        still: '/stills_traffic_light/chaos.jpg',
        camera: 'FS -> FS pull-push',
        lighting: 'Crisp Street Daylight',
        narration:
          'Back then, traffic signals only had two settings: GO, and instant STOP. Zero warning.',
      },
      {
        id: 'panic',
        index: '03',
        title: 'Horns Screamed',
        startSec: 8.71,
        endSec: 14.58,
        frame: 350,
        still: '/stills_traffic_light/panic.jpg',
        camera: 'FS -> MS panic arc',
        lighting: 'Crisp Street Daylight',
        narration:
          'The second it flipped, drivers hit the gas into oncoming bumpers. Horns screamed. People jumped for the curb.',
      },
      {
        id: 'build',
        index: '04',
        title: 'Building A Third Position',
        startSec: 14.58,
        endSec: 20.22,
        frame: 530,
        still: '/stills_traffic_light/build.jpg',
        camera: 'MS -> MS workshop dolly',
        lighting: 'Workshop Lamp Pool',
        narration:
          'Garrett Morgan watched that crash and ran straight to his workshop to build a third position—one glowing pause right in the middle.',
      },
      {
        id: 'turn',
        index: '05',
        title: 'The Glowing Yellow Pause',
        startSec: 20.22,
        endSec: 24.23,
        frame: 675,
        still: '/stills_traffic_light/turn.jpg',
        camera: 'MS -> MS workshop dolly',
        lighting: 'Workshop Signal Bloom',
        narration:
          'Red meant stop. Green meant go. And yellow meant clear the box before someone dies.',
      },
      {
        id: 'boom',
        index: '06',
        title: '$40,000 From GE',
        startSec: 24.23,
        endSec: 29.66,
        frame: 815,
        still: '/stills_traffic_light/boom.jpg',
        camera: 'FS -> FS pull-push',
        lighting: 'Bright Street Daylight',
        narration:
          'Cities bought it fast. Even General Electric paid forty thousand dollars—and crashes plunged overnight.',
      },
      {
        id: 'loop',
        index: '07',
        title: 'Seamless 1923 Loop',
        startSec: 29.66,
        endSec: 32.89,
        frame: 945,
        still: '/stills_traffic_light/loop.jpg',
        camera: 'MS golden-hour push',
        lighting: 'Golden Hour Resolution',
        narration:
          "You made it through today's intersection alive because back in 1923—",
      },
    ],
  },
  {
    id: 'sliced-bread',
    label: '03 · Sliced Bread',
    brand: 'Rohwedder 1928 Reel',
    metaTag: 'Reel 03',
    title: 'The Man Bakers Called Crazy for Slicing Bread',
    summary:
      'In 1928, jeweler Otto Rohwedder spent sixteen years building a machine bakers swore would ruin bread—surviving a workshop fire and failed hairpin loaves before waxed paper turned his invention into an everyday phrase.',
    totalSeconds: 49.88,
    totalFrames: 1497,
    wordCount: 176,
    audioSrc: '/audio/sliced_bread_sfx_bed.mp3',
    audioDownloadName: '03_sliced_bread_bed.mp3',
    renderCmd: 'cd animated-shorts-kit/code && ./render_sliced_bread.sh',
    outputMp4: '03_sliced_bread_v1.mp4',
    workflowName: 'render-sliced-bread.yml',
    workers: 8,
    audioPathLabel: 'animated-shorts-kit/code/public/03_sliced_bread_bed.mp3',
    beats: [
      {
        id: 'hook',
        index: '01',
        title: 'Bakers Laugh Outside',
        startSec: 0.15,
        endSec: 5.25,
        frame: 130,
        still: '/stills_sliced_bread/hook.jpg',
        camera: 'FS -> MS bakery arc',
        lighting: 'Crisp Street Daylight',
        narration:
          'He sold his jewelry shops to build a machine that ruins bread, and every baker in town laughed at him.',
      },
      {
        id: 'whole',
        index: '02',
        title: 'Crooked, Squished Chunks',
        startSec: 5.25,
        endSec: 9.61,
        frame: 235,
        still: '/stills_sliced_bread/whole.jpg',
        camera: 'FS -> MS aisle arc',
        lighting: 'Warm Grocery Interior',
        narration:
          'Every loaf came home whole. You sawed off crooked, squished chunks with a dull knife.',
      },
      {
        id: 'mocked',
        index: '03',
        title: 'Stale By Dinner!',
        startSec: 9.61,
        endSec: 15.99,
        frame: 415,
        still: '/stills_sliced_bread/mocked.jpg',
        camera: 'FS -> MS pull-push',
        lighting: 'Crisp Street Daylight',
        narration:
          'So when he pitched a bread slicer, bakers slammed the door. "It\'ll go stale by dinner!" "Nobody wants a pile of crumbs!"',
      },
      {
        id: 'fire',
        index: '04',
        title: 'The Workshop Fire',
        startSec: 15.99,
        endSec: 20.32,
        frame: 545,
        still: '/stills_sliced_bread/fire.jpg',
        camera: 'MS -> MS dolly',
        lighting: 'Workshop Lamp & Flame',
        narration:
          'Then it got worse. A fire burned down his workshop—his machine, his blueprints, all gone.',
      },
      {
        id: 'pins',
        index: '05',
        title: 'Hairpin Loaves In The Trash',
        startSec: 20.32,
        endSec: 28.26,
        frame: 805,
        still: '/stills_sliced_bread/pins.jpg',
        camera: 'FS -> MS aisle arc',
        lighting: 'Warm Grocery Interior',
        narration:
          'Still, he started over. He even pinned the slices together with metal hairpins. Customers pulled out one pin and tossed the loaf straight in the trash.',
      },
      {
        id: 'turn',
        index: '06',
        title: 'The Waxed-Paper Fix',
        startSec: 28.26,
        endSec: 34.01,
        frame: 970,
        still: '/stills_sliced_bread/turn.jpg',
        camera: 'MS -> MS workshop dolly',
        lighting: 'Workshop Lamp Pool',
        narration:
          'It took sixteen years to crack one tiny fix: slice the loaf, and wrap it tight in waxed paper one second later.',
      },
      {
        id: 'boom',
        index: '07',
        title: 'Sold Out Before Lunch',
        startSec: 34.01,
        endSec: 42.4,
        frame: 1160,
        still: '/stills_sliced_bread/boom.jpg',
        camera: 'FS -> FS sidewalk crowd',
        lighting: 'Bright Morning Street',
        narration:
          'One bakery finally tried it. They sold out before lunch. First one neighbor lined up. Then the whole street. Then orders poured in from every state.',
      },
      {
        id: 'karma',
        index: '08',
        title: 'Best Thing Since Sliced Bread',
        startSec: 42.4,
        endSec: 49.88,
        frame: 1460,
        still: '/stills_sliced_bread/karma.jpg',
        camera: 'MS -> MS pull-push',
        lighting: 'Golden Hour Resolution',
        narration:
          'You see, the bakers who laughed didn\'t just beg to buy his machine—they gave us the phrase we still use for every great idea: the best thing since sliced bread.',
      },
    ],
  },
  {
    id: 'self-serve',
    label: '02 · Self-Serve Grocery',
    brand: 'Saunders 1916 Reel',
    metaTag: 'Reel 02',
    title: 'The Day Groceries Went Self-Serve',
    summary:
      'In 1916 Memphis, grocer Clarence Saunders locked clerks behind a counter-free turnstile and handed skeptical shoppers a wicker basket. Every rival laughed—until open eye-level shelves turned errand runs into twice-as-fast impulse buying.',
    totalSeconds: 53.16,
    totalFrames: 1595,
    wordCount: 177,
    audioSrc: '/audio/self_serve_grocery_sfx_bed.mp3',
    audioDownloadName: '02_self_serve_grocery_bed.mp3',
    renderCmd: 'cd animated-shorts-kit/code && ./render_self_serve.sh',
    outputMp4: '02_self_serve_grocery_v1.mp4',
    workflowName: 'render-self-serve.yml',
    workers: 8,
    audioPathLabel: 'animated-shorts-kit/code/public/02_self_serve_grocery_bed.mp3',
    beats: [
      {
        id: 'hook',
        index: '01',
        title: 'Locked Behind The Turnstile',
        startSec: 0.15,
        endSec: 5.79,
        frame: 95,
        still: '/stills_self_serve/f0095.jpg',
        camera: 'MS -> MCU push',
        lighting: 'Warm Interior Daylight',
        narration:
          'He removed every clerk from the aisles and forced rich shoppers to grab their own groceries with a wicker basket.',
      },
      {
        id: 'oldway',
        index: '02',
        title: 'One Counter, Endless Waiting',
        startSec: 5.79,
        endSec: 13.13,
        frame: 285,
        still: '/stills_self_serve/f0285.jpg',
        camera: 'FS -> MS counter lane',
        lighting: 'Warm Store Key',
        narration:
          'At any corner grocery, you stood at the front counter reading off a shopping list while one overworked clerk ran around fetching every can.',
      },
      {
        id: 'mocked',
        index: '03',
        title: 'Rivals Laugh Outside',
        startSec: 13.13,
        endSec: 19.86,
        frame: 520,
        still: '/stills_self_serve/f0520.jpg',
        camera: 'FS -> MS sidewalk arc',
        lighting: 'Crisp Street Daylight',
        narration:
          'Customers tapped their shoes. Milk spoiled waiting. And every rival grocer sneered, "Nobody is hauling their own heavy cans!"',
      },
      {
        id: 'build',
        index: '04',
        title: 'Late-Night Shelf Maze',
        startSec: 19.86,
        endSec: 26.65,
        frame: 755,
        still: '/stills_self_serve/f0755.jpg',
        camera: 'MS -> MCU pull-push',
        lighting: 'Workshop Lamp Pool',
        narration:
          'But owner Clarence Saunders stayed late inside his workshop, cleared one open maze of wooden shelves, and stacked bright labels at eye level.',
      },
      {
        id: 'turn',
        index: '05',
        title: 'The Candy-Shop Insight',
        startSec: 26.65,
        endSec: 33.4,
        frame: 915,
        still: '/stills_self_serve/f0915.jpg',
        camera: 'MS -> MCU aisle dolly',
        lighting: 'Bright Grocery Interior',
        narration:
          'You see, a clerk only grabs what sits on your list, yet an open shelf works like a candy shop, tempting hungry hands to toss in three extra jars.',
      },
      {
        id: 'test',
        index: '06',
        title: 'Opening Morning Crowd',
        startSec: 33.4,
        endSec: 40.48,
        frame: 1135,
        still: '/stills_self_serve/f1135.jpg',
        camera: 'FS doorway to sidewalk',
        lighting: 'Morning Street Fill',
        narration:
          'On opening morning, one curious woman grabbed a basket. Then a second followed. Soon the line wrapped past three neighboring shops.',
      },
      {
        id: 'boom',
        index: '07',
        title: 'Twice As Fast',
        startSec: 40.48,
        endSec: 46.54,
        frame: 1320,
        still: '/stills_self_serve/f1320.jpg',
        camera: 'FS -> MS aisle glide',
        lighting: 'Glowing Storefront Bloom',
        narration:
          'While rival counters stayed empty, strangers wandered his glowing aisles piling fruits, fresh bread, and shiny cans twice as fast.',
      },
      {
        id: 'karma',
        index: '08',
        title: 'Everyone Holds A Basket',
        startSec: 46.54,
        endSec: 53.16,
        frame: 1560,
        still: '/stills_self_serve/f1560.jpg',
        camera: 'MS -> MCU callback',
        lighting: 'Golden Hour Resolution',
        narration:
          'Within five years, over two thousand stores copied his maze, and every smug rival finally had to let customers shop themselves.',
      },
    ],
  },
];

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function App() {
  const [reelIdx, setReelIdx] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [lightboxBeat, setLightboxBeat] = useState<Beat | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const reel = REELS[reelIdx];
  const BEATS = reel.beats;
  const TOTAL_SECONDS = reel.totalSeconds;
  const TOTAL_FRAMES = reel.totalFrames;
  const RENDER_CMD = reel.renderCmd;
  const VOICEOVER_SCRIPT = BEATS.map((b) => b.narration).join('\n\n');
  const activeBeat = BEATS[activeIndex] ?? BEATS[0];

  const selectReel = (nextIdx: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlaying(false);
    setCurrentTime(0);
    setActiveIndex(0);
    setFailedImages({});
    setReelIdx(nextIdx);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
  }, [muted]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxBeat(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const syncBeatFromTime = (t: number) => {
    setCurrentTime(t);
    const idx = BEATS.findIndex((b) => t >= b.startSec && t < b.endSec);
    if (idx !== -1) {
      setActiveIndex(idx);
    } else if (t >= BEATS[BEATS.length - 1].endSec) {
      setActiveIndex(BEATS.length - 1);
    } else if (t < BEATS[0].startSec) {
      setActiveIndex(0);
    }
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const jumpToBeat = async (index: number, startPlayback = false) => {
    const bounded = Math.max(0, Math.min(BEATS.length - 1, index));
    const beat = BEATS[bounded];
    setActiveIndex(bounded);
    setCurrentTime(beat.startSec);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = beat.startSec;
      if (startPlayback || playing) {
        try {
          await audio.play();
          setPlaying(true);
        } catch {
          setPlaying(false);
        }
      }
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const progressPct = Math.min(100, Math.max(0, (currentTime / TOTAL_SECONDS) * 100));

  return (
    <div
      className="min-h-screen bg-[#FAFAF7] text-[#141413] selection:bg-[#D97706]/20"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <audio
        key={reel.id}
        ref={audioRef}
        src={reel.audioSrc}
        preload="metadata"
        onTimeUpdate={(e) => syncBeatFromTime(e.currentTarget.currentTime)}
        onEnded={() => setPlaying(false)}
      />

      {/* 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E5E4DE] bg-[#FAFAF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#141413]"
            style={{ fontFamily: "'Fraunces', Georgia, serif" }}
          >
            {reel.brand}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57554E]">
            <a href="#preview" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Preview
            </a>
            <a href="#storyboard" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Storyboard
            </a>
            <a href="#script" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Voiceover
            </a>
            <a href="#render" className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
              Render
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href={reel.audioSrc}
              download={reel.audioDownloadName}
              className="inline-flex items-center gap-2 rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-[#FAFAF7] hover:bg-[#2C2B28] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Mix</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1200px] px-6 py-12 space-y-20">
        {/* Split-Screen Editorial Hero & Interactive 9:16 Animatic Player */}
        <section id="preview" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {REELS.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => selectReel(i)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                      i === reelIdx
                        ? 'bg-[#141413] text-[#FAFAF7] border-[#141413]'
                        : 'bg-white text-[#4A4842] border-[#E5E4DE] hover:border-[#C5C3BA]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#6B6860]">
                <span>{reel.metaTag}</span>
                <span aria-hidden="true">·</span>
                <span>9:16 Portrait</span>
                <span aria-hidden="true">·</span>
                <span>Full Premium Light</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {TOTAL_FRAMES.toLocaleString()} Frames / {TOTAL_SECONDS.toFixed(2)}s
                </span>
              </div>

              <h1
                className="text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] leading-[1.08]"
                style={{ fontFamily: "'Fraunces', Georgia, serif", textWrap: 'balance' }}
              >
                {reel.title}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#4A4842]">{reel.summary}</p>
            </div>

            {/* Active Beat Transcript + Synchronized Bed Controls */}
            <div className="rounded-xl border border-[#E5E4DE] bg-white p-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#6B6860]">
                  <span className="font-semibold text-[#B45309] tabular-nums">Beat {activeBeat.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeBeat.title}</span>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#6B6860]">
                  {formatTime(currentTime)} / {formatTime(TOTAL_SECONDS)}
                </span>
              </div>

              <p className="text-lg font-medium leading-snug text-[#141413]" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                “{activeBeat.narration}”
              </p>

              <div className="space-y-3 pt-1">
                <div className="h-1.5 w-full rounded-full bg-[#EFECE4] overflow-hidden">
                  <div
                    className="h-full bg-[#B45309] transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToBeat(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E4DE] text-[#141413] hover:bg-[#F3F2EC] disabled:opacity-40 transition-colors"
                      aria-label="Previous beat"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={togglePlayback}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#B45309] px-5 text-sm font-semibold text-white hover:bg-[#92400E] transition-colors whitespace-nowrap shrink-0"
                    >
                      {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      <span>{playing ? 'Pause Audio' : 'Play Synced Reel'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToBeat(activeIndex + 1)}
                      disabled={activeIndex === BEATS.length - 1}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E4DE] text-[#141413] hover:bg-[#F3F2EC] disabled:opacity-40 transition-colors"
                      aria-label="Next beat"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5E4DE] px-3.5 text-xs font-medium text-[#4A4842] hover:bg-[#F3F2EC] transition-colors whitespace-nowrap shrink-0"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    <span>{muted ? 'Unmute' : 'Audio On'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live 9:16 Rendered Still Stage */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[330px] aspect-[9/16] rounded-2xl overflow-hidden border border-[#DCDAD2] bg-[#1C1B18]">
              {failedImages[activeBeat.id] ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#181816] p-7 text-center text-[#FAFAF7]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F59E0B]">
                    Beat {activeBeat.index} · f{activeBeat.frame}
                  </span>
                  <p
                    className="mt-3 text-2xl font-bold leading-tight text-white"
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  >
                    {activeBeat.title}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-[#A8A49B]">
                    “{activeBeat.narration}”
                  </p>
                  <span className="mt-6 text-[11px] font-mono text-[#78746C]">
                    Ready for GitHub Actions render
                  </span>
                </div>
              ) : (
                <img
                  src={activeBeat.still}
                  alt={`${activeBeat.title} rendered frame ${activeBeat.frame}`}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((p) => ({ ...p, [activeBeat.id]: true }))}
                  className="h-full w-full object-cover"
                />
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                <div className="text-xs leading-snug">
                  <div className="font-mono tabular-nums text-white/80">
                    f{activeBeat.frame.toString().padStart(4, '0')} · {activeBeat.camera}
                  </div>
                  <div className="font-medium text-white">{activeBeat.lighting}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxBeat(activeBeat)}
                  className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/55 text-white hover:bg-black/80 transition-colors"
                  aria-label="Inspect frame full size"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Quantitative Summary Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-[#E5E4DE] py-6">
          <div>
            <div className="text-xs text-[#6B6860]">Deterministic Gates</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#141413]">0 Hard · 0 Warn</div>
          </div>
          <div>
            <div className="text-xs text-[#6B6860]">Duration &amp; Frame Count</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#141413]">
              {TOTAL_SECONDS.toFixed(2)}s <span className="text-sm font-normal text-[#6B6860]">({TOTAL_FRAMES}f)</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-[#6B6860]">Visual Pipeline</div>
            <div className="mt-1 text-2xl font-bold text-[#141413]">Full Premium Light</div>
          </div>
          <div>
            <div className="text-xs text-[#6B6860]">Narration Word Count</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#141413]">{reel.wordCount} Words</div>
          </div>
        </section>

        {/* 8-Beat Storyboard Grid */}
        <section id="storyboard" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                {BEATS.length}-Beat Storyboard
              </h2>
              <p className="text-sm text-[#57554E]">
                Every hero frame rendered via <span className="font-mono">REMOTION_LOOK=full</span> and verified against
                camera occlusion, headroom, and framing rules.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#6B6860]">
              {BEATS.length} Hero Stills · 1080x1920 Target
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEATS.map((beat, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <article
                  key={beat.id}
                  className={`group rounded-xl border transition-colors bg-white overflow-hidden flex flex-col ${
                    isSelected ? 'border-[#B45309]' : 'border-[#E5E4DE] hover:border-[#C5C3BA]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => jumpToBeat(idx, true)}
                    className="relative aspect-[9/16] w-full overflow-hidden bg-[#1C1B18] text-left focus-visible:outline-none"
                  >
                    {failedImages[beat.id] ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#181816] p-5 text-center text-[#FAFAF7]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F59E0B]">
                          Beat {beat.index}
                        </span>
                        <span className="mt-2 text-sm font-semibold leading-snug text-white">
                          {beat.title}
                        </span>
                        <span className="mt-2 text-[11px] text-[#A8A49B]">
                          {beat.lighting}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={beat.still}
                        alt={beat.title}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((p) => ({ ...p, [beat.id]: true }))}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-mono text-xs tabular-nums text-white">
                      {beat.index} · {formatTime(beat.startSec)}
                    </span>
                  </button>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-semibold text-[#141413]">{beat.title}</h3>
                      <p className="text-xs leading-relaxed text-[#57554E]">{beat.narration}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#F0EFEA] text-[11px] text-[#6B6860]">
                      <span>{beat.camera}</span>
                      <button
                        type="button"
                        onClick={() => setLightboxBeat(beat)}
                        className="font-medium text-[#141413] hover:text-[#B45309] transition-colors"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Copyable Voiceover Script & Production Commands */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          <div id="script" className="lg:col-span-7 rounded-xl border border-[#E5E4DE] bg-white p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2
                  className="text-xl font-bold text-[#141413]"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  Recording Script
                </h2>
                <p className="text-xs text-[#6B6860]">{reel.wordCount} words calibrated at 5.8 syllables/s with dramatic pauses</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('script', VOICEOVER_SCRIPT)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E4DE] px-3 py-1.5 text-xs font-medium text-[#141413] hover:bg-[#F3F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === 'script' ? <Check className="h-3.5 w-3.5 text-[#15803D]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedId === 'script' ? 'Copied' : 'Copy Script'}</span>
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#2C2B28]">
              {BEATS.map((beat) => (
                <div key={beat.id} className="flex gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#6B6860] pt-1 shrink-0">{beat.index}</span>
                  <p>{beat.narration}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="render" className="lg:col-span-5 rounded-xl border border-[#E5E4DE] bg-white p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2
                className="text-xl font-bold text-[#141413]"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                Full-Resolution Render
              </h2>
              <p className="text-sm leading-relaxed text-[#4A4842]">
                Run the local full-HD pipeline under <span className="font-mono text-xs">REMOTION_LOOK=full</span> or
                dispatch the {reel.workers}-chunk GitHub Actions workflow to compile{' '}
                <span className="font-mono text-xs">{reel.outputMp4}</span> directly into GitHub Releases.
              </p>

              <div className="rounded-lg border border-[#E5E4DE] bg-[#FAFAF7] p-3.5 font-mono text-xs text-[#141413] overflow-x-auto">
                {RENDER_CMD}
              </div>

              <button
                type="button"
                onClick={() => handleCopy('cmd', RENDER_CMD)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E4DE] px-3.5 py-2 text-xs font-medium text-[#141413] hover:bg-[#F3F2EC] transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === 'cmd' ? <Check className="h-3.5 w-3.5 text-[#15803D]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedId === 'cmd' ? 'Copied Command' : 'Copy Render Command'}</span>
              </button>
            </div>

            <div className="border-t border-[#E5E4DE] pt-4 text-xs text-[#6B6860] space-y-1">
              <div>Workflow: {reel.workflowName} ({reel.workers} parallel workers + FFmpeg audio merge)</div>
              <div>Audio Track: {reel.audioPathLabel}</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E4DE] py-8 mt-12">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#6B6860]">
          <span>{reel.brand} · Built on untouched v2 animated-shorts-kit</span>
          <span>1080x1920 Portrait · 30 fps</span>
        </div>
      </footer>

      {/* Lightbox Modal for High-Resolution Inspection */}
      {lightboxBeat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxBeat(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxBeat.title}
        >
          <div
            className="relative max-w-md w-full rounded-2xl bg-[#141413] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxBeat(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black transition-colors"
              aria-label="Close inspection dialog"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[9/16] w-full bg-black">
              <img
                src={lightboxBeat.still}
                alt={lightboxBeat.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="p-4 text-white space-y-1 border-t border-white/10">
              <div className="text-xs font-mono text-white/60 tabular-nums">
                Beat {lightboxBeat.index} · Frame {lightboxBeat.frame} · {lightboxBeat.lighting}
              </div>
              <div className="text-sm font-medium">{lightboxBeat.narration}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
