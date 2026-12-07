type TrainingRow = { school: string; trainer: string; klass: string; topic: string; valid: boolean };

// Completion is reported by management, not inferred from individual lecture rows.
const trainingStatuses = [
  { school: 'BCM, 32Sector', training: 'AR/VR', trainer: 'Ritika', status: 'Completed' },
  { school: 'BCM, 32Sector', training: 'AR/VR', trainer: 'Sonia', status: 'Completed' },
  { school: 'BCM, Basant City', training: 'Robotics', trainer: 'Manjot Singh', status: 'Completed' },
  { school: 'BCM BASANT AVENUE', training: 'Robotics', trainer: 'Aman Middha', status: 'Completed' },
];

function schoolKey(value: string): string {
  const name = value.trim().toUpperCase().replace(/\s+/g, ' ');
  if (name === 'BCM BASANT AVENUE' || /^BCM BASANT AVENUE FROM\b/.test(name)) return 'BCM BASANT AVENUE';
  if (name === 'BCM, 32SECTOR') return 'BCM, 32Sector';
  if (name === 'BCM, BASANT CITY') return 'BCM, Basant City';
  return value.trim();
}

function classLabel(value: string): string | null {
  const cleaned = value.trim().toUpperCase().replace(/\s*\(\s*TL\s*\)\s*$/, '');
  const match = cleaned.match(/^(\d{1,2}(?:ST|ND|RD|TH)?|VIII|VII|VI|IX|IV|V|X)\s*[-\s]?\s*([A-J]|ASTER|DAISY|JASMINE|LILY|MARIGOLD|ROSE|TULIP)$/);
  if (!match) return null;
  const grades: Record<string, string> = { '4': 'IV', '5': 'V', '6': 'VI', '7': 'VII', '8': 'VIII', '9': 'IX', '10': 'X' };
  const grade = match[1].replace(/(ST|ND|RD|TH)$/, '');
  return `${grades[grade] || grade}-${match[2]}`;
}

export function CompletionStatus({ rows, loaded }: { rows: TrainingRow[]; loaded: boolean }) {
  const classesFor = (school: string, trainer: string) => {
    const classes = rows.filter(row => row.valid && row.trainer === trainer && schoolKey(row.school) === school && row.topic.trim())
      .map(row => classLabel(row.klass)).filter((value): value is string => value !== null);
    return Array.from(new Set(classes)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  };
  return <section className="completion-overview" aria-label="Training completion status">
    <div className="panelhead"><div><span className="eyebrow">SCHOOL TRAINING</span><h2>Training completion status</h2>
      <p>Completion is reported by management; it is not calculated from individual training records.</p></div></div>
    <div className="table"><table><thead><tr><th>SCHOOL</th><th>TRAINING</th><th>STATUS</th><th>TRAINER</th><th>CLASSES / SECTIONS</th></tr></thead><tbody>
      {trainingStatuses.map(entry => { const classes = classesFor(entry.school, entry.trainer); return <tr key={`${entry.school}:${entry.training}:${entry.trainer}`}><td><b>{entry.school}</b></td><td>{entry.training}</td>
        <td><span className={entry.status === 'Completed' ? 'status-complete' : 'tag'}>{entry.status}</span></td><td>{entry.trainer}</td>
        <td>{!loaded ? 'Loading…' : classes.length ? <details className="class-dropdown"><summary aria-label={`Show classes for ${entry.trainer}`}>{classes.length} classes / sections</summary><ul>{classes.map(item => <li key={item}>{item}</li>)}</ul></details> : 'Not available'}</td></tr>})}
    </tbody></table></div>
    <p>Classes are taken from recorded topic entries for that trainer and school. The sheet does not verify completion for each individual class or identify the program for every topic.</p>
  </section>;
}
