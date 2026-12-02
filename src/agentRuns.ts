// Replays of how typical jobs move through my tools. Illustrative runs,
// built from the real workflows I use; labelled as replays on the page.

export type RunStep = { tool: string; phase: string; text: string };
export type Run = { id: string; label: string; title: string; tools: string[]; phases: string[]; steps: RunStep[] };

export const runs: Run[] = [
  {
    id: 'reel',
    label: 'Make a reel',
    title: '30-second SYINQ reel',
    tools: ['Claude', 'Gemini', 'ChatGPT', 'Figma', 'Claude Code', 'FFmpeg', 'Remotion', 'Notion', 'Slack'],
    phases: ['Brief', 'Research', 'Script', 'Edit', 'Caption', 'Review', 'Ship'],
    steps: [
      { tool: 'Claude', phase: 'Brief', text: 'Turned my brief into a shot list and three hooks' },
      { tool: 'Gemini', phase: 'Research', text: 'Watched reference reels and noted the pacing' },
      { tool: 'ChatGPT', phase: 'Script', text: 'Drafted the voiceover script' },
      { tool: 'Claude', phase: 'Script', text: 'Tightened the script to thirty seconds' },
      { tool: 'Figma', phase: 'Edit', text: 'Exported brand frames and caption styles' },
      { tool: 'Claude Code', phase: 'Edit', text: 'Wrote the cut list and the render script' },
      { tool: 'FFmpeg', phase: 'Edit', text: 'Cut clips, trimmed silences, matched colour' },
      { tool: 'Remotion', phase: 'Edit', text: 'Animated titles and lower thirds' },
      { tool: 'ChatGPT', phase: 'Caption', text: 'Whisper transcript aligned, captions timed' },
      { tool: 'Gemini', phase: 'Review', text: 'Watched the cut, flagged one late caption' },
      { tool: 'Claude Code', phase: 'Review', text: 'Fixed the timing and re-rendered' },
      { tool: 'Notion', phase: 'Ship', text: 'Logged the reel in the content calendar' },
      { tool: 'Slack', phase: 'Ship', text: 'Posted the final cut for my approval' },
    ],
  },
  {
    id: 'site',
    label: 'Ship a website',
    title: 'Client website, design to deploy',
    tools: ['Figma', 'Claude', 'Cursor', 'GitHub Copilot', 'Supabase', 'Firebase', 'GitHub', 'Claude Code', 'Netlify'],
    phases: ['Design', 'Plan', 'Build', 'Review', 'Ship'],
    steps: [
      { tool: 'Figma', phase: 'Design', text: 'Final frames and tokens ready for build' },
      { tool: 'Claude', phase: 'Plan', text: 'Planned components and the content model' },
      { tool: 'Cursor', phase: 'Build', text: 'Built the sections against the Figma frames' },
      { tool: 'GitHub Copilot', phase: 'Build', text: 'Filled in small fixes and edge cases' },
      { tool: 'Supabase', phase: 'Build', text: 'Wired the enquiry form to a table' },
      { tool: 'Firebase', phase: 'Build', text: 'Connected analytics and sign-in' },
      { tool: 'GitHub', phase: 'Review', text: 'Opened a pull request with screenshots' },
      { tool: 'Claude Code', phase: 'Review', text: 'Reviewed the diff and fixed two layout bugs' },
      { tool: 'Netlify', phase: 'Ship', text: 'Deployed a preview for the client' },
      { tool: 'GitHub', phase: 'Ship', text: 'Merged after sign-off, production is live' },
    ],
  },
  {
    id: 'ops',
    label: 'Run the company',
    title: 'SYINQ operating brain on n8n',
    tools: ['Slack', 'n8n', 'Claude', 'Notion', 'Gemini', 'ChatGPT'],
    phases: ['Capture', 'Understand', 'File', 'Follow up'],
    steps: [
      { tool: 'Slack', phase: 'Capture', text: 'Meeting notes dropped in #founders' },
      { tool: 'n8n', phase: 'Capture', text: 'Workflow picked up the message' },
      { tool: 'Claude', phase: 'Understand', text: 'Pulled out tasks, owners and decisions' },
      { tool: 'ChatGPT', phase: 'Understand', text: 'Drafted replies to two partner emails' },
      { tool: 'Notion', phase: 'File', text: 'Filed tasks and updated the decision log' },
      { tool: 'Gemini', phase: 'Follow up', text: 'Checked a grant deadline mentioned in the notes' },
      { tool: 'n8n', phase: 'Follow up', text: 'Scheduled a reminder before the deadline' },
      { tool: 'Slack', phase: 'Follow up', text: 'Posted the summary back to the team' },
    ],
  },
];
