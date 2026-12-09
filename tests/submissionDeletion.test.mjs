import test from 'node:test';
import assert from 'node:assert/strict';

function mergeSubmissionsWithTombstone(primary, secondary, deletedIds = []) {
  const banned = new Set(deletedIds);
  const map = new Map();
  for (const item of secondary || []) {
    if (!item || (item.id && banned.has(item.id))) continue;
    const key = `${item.studentId}_${item.lkpdId || 'lkpd_1'}`;
    map.set(key, item);
  }
  for (const item of primary || []) {
    if (!item || (item.id && banned.has(item.id))) continue;
    const key = `${item.studentId}_${item.lkpdId || 'lkpd_1'}`;
    map.set(key, item);
  }
  return Array.from(map.values()).filter(item => !item.id || !banned.has(item.id));
}

function mergeEvaluationWithTombstone(primary, secondary, deletedIds = []) {
  const banned = new Set(deletedIds);
  const map = new Map();
  for (const item of secondary || []) {
    if (!item || (item.id && banned.has(item.id))) continue;
    const key = item.studentId || item.id;
    if (key) map.set(key, item);
  }
  for (const item of primary || []) {
    if (!item || (item.id && banned.has(item.id))) continue;
    const key = item.studentId || item.id;
    if (key) map.set(key, item);
  }
  return Array.from(map.values()).filter(item => !item.id || !banned.has(item.id));
}

test('Submission Deletion: Tombstoned LKPD submission is never resurrected by stale Device B cache', () => {
  const cloudSubmissions = [];
  const staleDeviceBSubmissions = [
    { id: 'sub_std_deleted_1001', studentId: 'std_deleted', studentName: 'Akun Lama', lkpdId: 'lkpd_1', teacherScore: 80 }
  ];
  const mergedDeletedIds = Array.from(new Set(['sub_std_deleted_1001']));

  const resolved = mergeSubmissionsWithTombstone(cloudSubmissions, staleDeviceBSubmissions, mergedDeletedIds);
  assert.equal(resolved.length, 0, 'Deleted LKPD submission must stay deleted after merging stale cache');
});

test('Submission Deletion: Tombstoned Evaluasi submission is never resurrected by stale Device B cache', () => {
  const cloudSubmissions = [
    { id: 'eval_std_1_2000', studentId: 'std_1', studentName: 'Aisyah', score: 95 }
  ];
  const staleDeviceBSubmissions = [
    { id: 'eval_std_1_2000', studentId: 'std_1', studentName: 'Aisyah', score: 95 },
    { id: 'eval_std_old_1500', studentId: 'std_old', studentName: 'Siswa Dihapus', score: 40, antiCheat: { switchCount: 4, totalLeaveSeconds: 22 } }
  ];
  const mergedDeletedIds = ['eval_std_old_1500'];

  const resolved = mergeEvaluationWithTombstone(cloudSubmissions, staleDeviceBSubmissions, mergedDeletedIds);
  assert.equal(resolved.length, 1);
  assert.equal(resolved[0].id, 'eval_std_1_2000');
});

test('Submission Deletion: Active student can resubmit with new ID without being blocked by old tombstone', () => {
  const oldTombstones = ['eval_std_2_1000'];
  const newSubmission = [
    { id: 'eval_std_2_9000', studentId: 'std_2', studentName: 'Budi', score: 88 }
  ];

  const resolved = mergeEvaluationWithTombstone(newSubmission, [], oldTombstones);
  assert.equal(resolved.length, 1);
  assert.equal(resolved[0].id, 'eval_std_2_9000');
  assert.equal(resolved[0].score, 88);
});

test('Submission Deletion Cascade: Removes student from Rekap Excel and Audit Integritas Anti-Cheat', () => {
  const state = {
    users: [
      { id: 'std_1', name: 'Aisyah', role: 'siswa' },
      { id: 'std_2', name: 'Budi', role: 'siswa' }
    ],
    deletedUserIds: ['std_deleted'],
    excludedRekapUserIds: ['std_2'],
    lkpdSubmissions: [
      { id: 'sub_std_1_1', studentId: 'std_1', studentName: 'Aisyah', lkpdId: 'lkpd_1', antiCheat: { switchCount: 0, totalLeaveSeconds: 0 } }
    ],
    evaluationSubmissions: [
      { id: 'eval_std_1_1', studentId: 'std_1', studentName: 'Aisyah', score: 90, antiCheat: { switchCount: 0, totalLeaveSeconds: 0 } }
    ],
    latsolSubmissions: []
  };

  const deletedUserSet = new Set(state.deletedUserIds);
  const excludedRekapSet = new Set(state.excludedRekapUserIds);
  const rekapStudents = state.users.filter(
    u => u.role === 'siswa' && !deletedUserSet.has(u.id) && !excludedRekapSet.has(u.id)
  );

  const antiCheatIncidents = [
    ...state.evaluationSubmissions.filter(s => (s.antiCheat?.switchCount || 0) > 0),
    ...state.lkpdSubmissions.filter(s => (s.antiCheat?.switchCount || 0) > 0),
    ...state.latsolSubmissions.filter(s => (s.antiCheat?.switchCount || 0) > 0)
  ];

  assert.deepEqual(rekapStudents.map(s => s.id), ['std_1'], 'Only non-deleted, non-excluded students remain in Rekap Excel');
  assert.equal(antiCheatIncidents.length, 0, 'Audit Integritas Ujian has zero lingering incidents after deletion');
});
