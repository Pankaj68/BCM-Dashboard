type SchoolRecord = { school: string; trainer: string; valid: boolean };
const confirmations = [
  { school: 'BCM BASANT AVENUE', training: 'Robotics', status: 'Completed' },
  { school: 'BCM, 32Sector', training: 'AR/VR', status: 'Completed' },
];

function schoolKey(name: string): string {
  const cleaned = name.trim().toUpperCase().replace(/\s+/g, ' ');
  if (cleaned === 'BCM BASANT AVENUE' || /^BCM BASANT AVENUE FROM\b/.test(cleaned)) return 'BCM BASANT AVENUE';
  if (cleaned === 'BCM, 32SECTOR') return 'BCM, 32Sector';
  return name.trim();
}

export function CompletionStatus({ rows, loaded }: { rows: SchoolRecord[]; loaded: boolean }) {
  const trainersBySchool = new Map<string, Set<string>>();
  for (const row of rows) {
    if (!row.valid || !row.school || !row.trainer) continue;
    const school = schoolKey(row.school);
    if (!trainersBySchool.has(school)) trainersBySchool.set(school, new Set());
    trainersBySchool.get(school)!.add(row.trainer);
  }
  const entries = [
    ...confirmations,
    ...Array.from(trainersBySchool.keys()).filter(school => !confirmations.some(item => item.school === school))
      .sort().map(school => ({ school, training: 'Not specified', status: 'Not confirmed' })),
  ];
  return <section className="completion-overview" aria-label="Training completion status">
    <div className="panelhead"><div><span className="eyebrow">SCHOOL TRAINING</span><h2>Training completion status</h2>
      <p>Completion statuses are management-confirmed and apply across all dates. Other statuses have not been confirmed.</p></div></div>
    <div className="table"><table><thead><tr><th>SCHOOL</th><th>TRAINING</th><th>STATUS</th><th>TRAINERS WITH SCHOOL RECORDS</th></tr></thead><tbody>
      {entries.map(entry => <tr key={`${entry.school}:${entry.training}`}><td><b>{entry.school}</b></td><td>{entry.training}</td>
        <td><span className={entry.status === 'Completed' ? 'status-complete' : 'tag'}>{entry.status}</span></td>
        <td>{loaded ? Array.from(trainersBySchool.get(entry.school) || []).sort().join(', ') || 'Not available' : 'Loading…'}</td></tr>)}
    </tbody></table></div><p>Trainer names indicate records at the school; they do not confirm who taught the listed program.</p>
  </section>;
}
