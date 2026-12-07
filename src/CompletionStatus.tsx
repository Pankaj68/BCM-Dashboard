// Completion is reported by management, not inferred from individual lecture rows.
const trainingStatuses = [
  { school: 'BCM, 32Sector', training: 'AR/VR', trainer: 'Ritika', status: 'Completed' },
  { school: 'BCM, 32Sector', training: 'AR/VR', trainer: 'Sonia', status: 'Completed' },
  { school: 'BCM, Basant City', training: 'Robotics', trainer: 'Manjot Singh', status: 'Completed' },
  { school: 'BCM BASANT AVENUE', training: 'Robotics', trainer: 'Aman Middha', status: 'Completed' },
];

export function CompletionStatus() {
  return <section className="completion-overview" aria-label="Training completion status">
    <div className="panelhead"><div><span className="eyebrow">SCHOOL TRAINING</span><h2>Training completion status</h2>
      <p>Completion is reported by management; it is not calculated from individual training records.</p></div></div>
    <div className="table"><table><thead><tr><th>SCHOOL</th><th>TRAINING</th><th>STATUS</th><th>TRAINER</th></tr></thead><tbody>
      {trainingStatuses.map(entry => <tr key={`${entry.school}:${entry.training}:${entry.trainer}`}><td><b>{entry.school}</b></td><td>{entry.training}</td>
        <td><span className={entry.status === 'Completed' ? 'status-complete' : 'tag'}>{entry.status}</span></td><td>{entry.trainer}</td></tr>)}
    </tbody></table></div>
  </section>;
}
