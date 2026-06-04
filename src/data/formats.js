export const DEBATE_FORMATS = [
  {
    id: 'bp',
    name: 'British Parliamentary',
    shortLabel: 'BP',
    description:
      'Eight speeches with opening and closing halves. Standard 7-minute substantive speeches with protected first and final minutes.',
    accent: 'from-cyan-500/25 to-blue-600/10',
    defaultSpeechSec: 7 * 60,
    defaultProtectedSec: 60,
    speakers: [
      { role: 'Prime Minister', subtitle: 'Opening Government', side: 'government' },
      { role: 'Leader of Opposition', subtitle: 'Opening Opposition', side: 'opposition' },
      { role: 'Deputy Prime Minister', subtitle: 'Opening Government', side: 'government' },
      { role: 'Deputy Leader of Opposition', subtitle: 'Opening Opposition', side: 'opposition' },
      { role: 'Member of Government', subtitle: 'Closing Government', side: 'government' },
      { role: 'Member of Opposition', subtitle: 'Closing Opposition', side: 'opposition' },
      { role: 'Government Whip', subtitle: 'Closing Government', side: 'government' },
      { role: 'Opposition Whip', subtitle: 'Closing Opposition', side: 'opposition' },
    ],
  },
  {
    id: 'asian',
    name: 'Asian Parliamentary',
    shortLabel: 'Asian',
    description:
      'Three speakers per side across Prime Minister, Opposition, and Whip roles — optimised for regional circuits with clear POI windows.',
    accent: 'from-violet-500/25 to-fuchsia-600/10',
    defaultSpeechSec: 7 * 60,
    defaultProtectedSec: 60,
    speakers: [
      { role: 'Prime Minister', subtitle: 'Government', side: 'government' },
      { role: 'Leader of Opposition', subtitle: 'Opposition', side: 'opposition' },
      { role: 'Deputy Prime Minister', subtitle: 'Government', side: 'government' },
      { role: 'Deputy Leader of Opposition', subtitle: 'Opposition', side: 'opposition' },
      { role: 'Government Whip', subtitle: 'Government', side: 'government' },
      { role: 'Opposition Whip', subtitle: 'Opposition', side: 'opposition' },
    ],
  },
  {
    id: 'world-schools',
    name: 'World Schools',
    shortLabel: 'WSDC',
    description:
      'Six main speeches with POIs between protected edges, followed by two shorter reply speeches with no POIs.',
    accent: 'from-rose-500/20 to-sky-600/10',
    defaultSpeechSec: 8 * 60,
    defaultReplySpeechSec: 4 * 60,
    defaultProtectedSec: 60,
    speakers: [
      { role: 'Proposition Speaker 1', subtitle: 'Main speech', side: 'government' },
      { role: 'Opposition Speaker 1', subtitle: 'Main speech', side: 'opposition' },
      { role: 'Proposition Speaker 2', subtitle: 'Main speech', side: 'government' },
      { role: 'Opposition Speaker 2', subtitle: 'Main speech', side: 'opposition' },
      { role: 'Proposition Speaker 3', subtitle: 'Main speech', side: 'government' },
      { role: 'Opposition Speaker 3', subtitle: 'Main speech', side: 'opposition' },
      {
        role: 'Proposition Reply',
        subtitle: 'Reply speech - no POIs',
        side: 'government',
        speechType: 'reply',
        allowPois: false,
      },
      {
        role: 'Opposition Reply',
        subtitle: 'Reply speech - no POIs',
        side: 'opposition',
        speechType: 'reply',
        allowPois: false,
      },
    ],
  },
  {
    id: 'pf',
    name: 'Public Forum',
    shortLabel: 'PF',
    description:
      'Constructives, rebuttals, summaries, and crossfire-friendly pacing tuned for NSDA-style rounds.',
    accent: 'from-emerald-500/20 to-teal-600/10',
    defaultSpeechSec: 4 * 60,
    defaultProtectedSec: 45,
    speakers: [
      { role: 'Team A — Constructive', side: 'government', durationSec: 4 * 60 },
      { role: 'Team B — Constructive', side: 'opposition', durationSec: 4 * 60 },
      { role: 'Team A — Rebuttal', side: 'government', durationSec: 4 * 60 },
      { role: 'Team B — Rebuttal', side: 'opposition', durationSec: 4 * 60 },
      { role: 'Team A — Summary', side: 'government', durationSec: 2 * 60 },
      { role: 'Team B — Summary', side: 'opposition', durationSec: 2 * 60 },
    ],
  },
  {
    id: 'custom',
    name: 'Custom Mode',
    shortLabel: 'Custom',
    description:
      'Bring your own motion and timings — ideal for practice squads, showcase debates, and experimental formats.',
    accent: 'from-amber-500/20 to-orange-600/10',
    defaultSpeechSec: 7 * 60,
    defaultProtectedSec: 60,
    speakers: [
      { role: 'Speaker 1', side: 'government' },
      { role: 'Speaker 2', side: 'opposition' },
      { role: 'Speaker 3', side: 'government' },
      { role: 'Speaker 4', side: 'opposition' },
      { role: 'Speaker 5', side: 'government' },
      { role: 'Speaker 6', side: 'opposition' },
    ],
  },
]

export function getFormatById(id) {
  return DEBATE_FORMATS.find((f) => f.id === id)
}
