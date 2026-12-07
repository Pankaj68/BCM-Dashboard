type SchoolRecord = { school: string; trainer: string; valid: boolean };

// Completion is reported by management, not inferred from individual lecture rows.
const trainingStatuses = [
  { school: 'BCM, 32Sector', training: 'AR/VR', trainer: 'Ritika', status: 'Completed' },
  { school: 'BCM, 32Sector', training: 'AR/VR', trainer: 'Sonia', status: 'Completed' },
  { school: 'BCM, Basant City', training: 'Robotics', trainer: 'Manjot Singh', status: 'Completed' },
  { school: 'BCM BASANT AVENUE', training: 'Robotics', trainer: 'Aman Middha', status: 'Needs confirmation' },
];

function schoolKey(name: string): string {
  const cleaned = name.trim().toUpperCase().replace(/\s+/g, ' ');
  if (cleaned === 'BCM BASANT AVENUE' || /^BCM BASANT AVENUE FROM\b/.test(cleaned)) return 'BCM BASANT AVENUE';
  if (cleaned === 'BCM, 32SECTOR') return 'BCM, 32Sector';
  if (cleaned === 'BCM, BASANT CITY') return 'BCM, Basant City';
  return name.trim();
}

export function CompletionStatus({ rows, loaded }: { rows: SchoolRecord[]; loaded: boolean }) {
  const matches = (school: string, trainer: string) => rows.some(row => row.valid && row.trainer === trainer && schoolKey(row.school) === school);
  return <section className="completion-overview" aria-label="Training completion status">
    <div className="panelhead"><div><span className="eyebrow">SCHOOL TRAINING</span><h2>Training completion status</h2>
      <p>Completion is reported by management; it is not calculated from individual training records.</p></div></div>
    <div className="table"><table><thead><tr><th>SCHOOL</th><th>TRAINING</th><th>STATUS</th><th>TRAINER</th><th>SCHOOL RECORDS</th></tr></thead><tbody>
      {trainingStatuses.map(entry => <tr key={`${entry.school}:${entry.training}:${entry.trainer}`}><td><b>{entry.school}</b></td><td>{entry.training}</td>
        <td><span className={entry.status === 'Completed' ? 'status-complete' : 'tag'}>{entry.status}</span></td><td>{entry.trainer}</td>
        <td>{loaded ? matches(entry.school, entry.trainer) ? 'Found in trainer sheet' : 'Not found — review' : 'Loading…'}</td></tr>)}
    </tbody></table></div><p>Aman’s sheet lists BCM Basant Avenue, while the latest completion report names BCM Basant City. Please confirm the school before treating his completion as verified.</p>
  </section>;
}
