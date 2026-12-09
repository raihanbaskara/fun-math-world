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

function applyRemoteMetaSnapshot(state, meta, isRecentLocalWrite) {
  const allDeletedUsers = Array.from(new Set([...(state.deletedUserIds || []), ...(meta.deletedUserIds || [])]));
  const allDeletedLkpd = Array.from(new Set([...(state.deletedLkpdSubmissionIds || []), ...(meta.deletedLkpdSubmissionIds || [])]));
  const allDeletedEval = Array.from(new Set([...(state.deletedEvaluationSubmissionIds || []), ...(meta.deletedEvaluationSubmissionIds || [])]));
  const allDeletedLatsol = Array.from(new Set([...(state.deletedLatsolSubmissionIds || []), ...(meta.deletedLatsolSubmissionIds || [])]));

  const deletedUsersSet = new Set(allDeletedUsers);
  const lkpdBanned = new Set(allDeletedLkpd);
  const evalBanned = new Set(allDeletedEval);
  const latsolBanned = new Set(allDeletedLatsol);

  const userMap = new Map();
  for (const u of meta.users || []) {
    if (u?.id && !deletedUsersSet.has(u.id)) userMap.set(u.id, u);
  }
  for (const u of state.users || []) {
    if (u?.id && !deletedUsersSet.has(u.id) && !userMap.has(u.id)) userMap.set(u.id, u);
  }

  const localContentTime = state.contentUpdatedAt || 0;
  const remoteContentTime = typeof meta.contentUpdatedAt === 'number' ? meta.contentUpdatedAt : 0;
  let resolvedExcludedRekap = state.excludedRekapUserIds || [];
  let resolvedContentTime = localContentTime;
  if (Array.isArray(meta.excludedRekapUserIds)) {
    if (remoteContentTime > localContentTime || (!isRecentLocalWrite && remoteContentTime >= localContentTime)) {
      resolvedExcludedRekap = meta.excludedRekapUserIds;
      resolvedContentTime = Math.max(localContentTime, remoteContentTime);
    }
  }

  return {
    ...state,
    users: Array.from(userMap.values()),
    deletedUserIds: allDeletedUsers,
    deletedLkpdSubmissionIds: allDeletedLkpd,
    deletedEvaluationSubmissionIds: allDeletedEval,
    deletedLatsolSubmissionIds: allDeletedLatsol,
    excludedRekapUserIds: resolvedExcludedRekap,
    contentUpdatedAt: resolvedContentTime,
    lkpdSubmissions: (state.lkpdSubmissions || []).filter(s => !s?.id || !lkpdBanned.has(s.id)),
    evaluationSubmissions: (state.evaluationSubmissions || []).filter(s => !s?.id || !evalBanned.has(s.id)),
    latsolSubmissions: (state.latsolSubmissions || []).filter(s => !s?.id || !latsolBanned.has(s.id))
  };
}

test('Cross-Device Meta Poll: Device 2 purges deleted users, LKPD, Evaluasi, Latsol, and updates Rekap exclusion', () => {
  const device2State = {
    users: [
      { id: 'std_1', name: 'Aisyah', role: 'siswa' },
      { id: 'std_2', name: 'Budi', role: 'siswa' }
    ],
    deletedUserIds: [],
    deletedLkpdSubmissionIds: [],
    deletedEvaluationSubmissionIds: [],
    deletedLatsolSubmissionIds: [],
    excludedRekapUserIds: [],
    contentUpdatedAt: 1000,
    lkpdSubmissions: [
      { id: 'sub_1', studentId: 'std_1', studentName: 'Aisyah' },
      { id: 'sub_2', studentId: 'std_2', studentName: 'Budi' }
    ],
    evaluationSubmissions: [
      { id: 'eval_2', studentId: 'std_2', studentName: 'Budi' }
    ],
    latsolSubmissions: [
      { id: 'lat_2', studentId: 'std_2', studentName: 'Budi' }
    ]
  };

  const cloudMetaFromDevice1 = {
    users: [{ id: 'std_1', name: 'Aisyah', role: 'siswa' }],
    deletedUserIds: ['std_2'],
    deletedLkpdSubmissionIds: ['sub_2'],
    deletedEvaluationSubmissionIds: ['eval_2'],
    deletedLatsolSubmissionIds: ['lat_2'],
    excludedRekapUserIds: ['std_1'],
    contentUpdatedAt: 2000
  };

  const updated = applyRemoteMetaSnapshot(device2State, cloudMetaFromDevice1, false);
  assert.deepEqual(updated.users.map(u => u.id), ['std_1']);
  assert.deepEqual(updated.lkpdSubmissions.map(s => s.id), ['sub_1']);
  assert.equal(updated.evaluationSubmissions.length, 0);
  assert.equal(updated.latsolSubmissions.length, 0);
  assert.deepEqual(updated.excludedRekapUserIds, ['std_1']);
});

test('Cross-Device Meta Poll: Recent local write on Device 2 is not reverted by stale cloud excludedRekapUserIds', () => {
  const device2State = {
    users: [{ id: 'std_1', name: 'Aisyah', role: 'siswa' }],
    deletedUserIds: [],
    deletedLkpdSubmissionIds: ['sub_local_deleted'],
    deletedEvaluationSubmissionIds: [],
    deletedLatsolSubmissionIds: [],
    excludedRekapUserIds: ['std_1'],
    contentUpdatedAt: 5000,
    lkpdSubmissions: [],
    evaluationSubmissions: [],
    latsolSubmissions: []
  };

  const staleCloudMeta = {
    users: [{ id: 'std_1', name: 'Aisyah', role: 'siswa' }],
    deletedUserIds: [],
    deletedLkpdSubmissionIds: [],
    deletedEvaluationSubmissionIds: [],
    deletedLatsolSubmissionIds: [],
    excludedRekapUserIds: [],
    contentUpdatedAt: 4000
  };

  const updated = applyRemoteMetaSnapshot(device2State, staleCloudMeta, true);
  assert.deepEqual(updated.deletedLkpdSubmissionIds, ['sub_local_deleted']);
  assert.deepEqual(updated.excludedRekapUserIds, ['std_1']);
});
