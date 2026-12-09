import test from 'node:test';
import assert from 'node:assert/strict';

function purgeDeletedUsersHistory(state) {
  const deletedUserSet = new Set(state.deletedUserIds || []);
  const deletedLkpdSet = new Set(state.deletedLkpdSubmissionIds || []);
  const deletedEvalSet = new Set(state.deletedEvaluationSubmissionIds || []);
  const deletedLatsolSet = new Set(state.deletedLatsolSubmissionIds || []);

  const nextUsers = (state.users || []).filter(u => u?.id && !deletedUserSet.has(u.id));

  const nextLkpd = (state.lkpdSubmissions || []).filter(s => {
    if (!s || !s.studentId) return false;
    if (deletedUserSet.has(s.studentId) || (s.id && deletedLkpdSet.has(s.id))) {
      if (s.id) deletedLkpdSet.add(s.id);
      return false;
    }
    return true;
  });

  const nextEval = (state.evaluationSubmissions || []).filter(s => {
    if (!s || !s.studentId) return false;
    if (deletedUserSet.has(s.studentId) || (s.id && deletedEvalSet.has(s.id))) {
      if (s.id) deletedEvalSet.add(s.id);
      return false;
    }
    return true;
  });

  const nextLatsol = (state.latsolSubmissions || []).filter(s => {
    if (!s || !s.studentId) return false;
    if (deletedUserSet.has(s.studentId) || (s.id && deletedLatsolSet.has(s.id))) {
      if (s.id) deletedLatsolSet.add(s.id);
      return false;
    }
    return true;
  });

  const nextReflections = (state.reflections || []).filter(r => {
    if (!r) return false;
    if (r.studentId && deletedUserSet.has(r.studentId)) return false;
    return true;
  });

  return {
    ...state,
    users: nextUsers,
    deletedLkpdSubmissionIds: Array.from(deletedLkpdSet),
    deletedEvaluationSubmissionIds: Array.from(deletedEvalSet),
    deletedLatsolSubmissionIds: Array.from(deletedLatsolSet),
    excludedRekapUserIds: [],
    lkpdSubmissions: nextLkpd,
    evaluationSubmissions: nextEval,
    latsolSubmissions: nextLatsol,
    reflections: nextReflections
  };
}

function applyRemoteMetaSnapshot(state, meta) {
  const allDeletedUsers = Array.from(new Set([...(state.deletedUserIds || []), ...(meta.deletedUserIds || [])]));
  const allDeletedLkpd = Array.from(new Set([...(state.deletedLkpdSubmissionIds || []), ...(meta.deletedLkpdSubmissionIds || [])]));
  const allDeletedEval = Array.from(new Set([...(state.deletedEvaluationSubmissionIds || []), ...(meta.deletedEvaluationSubmissionIds || [])]));
  const allDeletedLatsol = Array.from(new Set([...(state.deletedLatsolSubmissionIds || []), ...(meta.deletedLatsolSubmissionIds || [])]));

  const deletedUsersSet = new Set(allDeletedUsers);
  const userMap = new Map();
  for (const u of meta.users || []) {
    if (u?.id && !deletedUsersSet.has(u.id)) userMap.set(u.id, u);
  }
  for (const u of state.users || []) {
    if (u?.id && !deletedUsersSet.has(u.id) && !userMap.has(u.id)) userMap.set(u.id, u);
  }

  return purgeDeletedUsersHistory({
    ...state,
    users: Array.from(userMap.values()),
    deletedUserIds: allDeletedUsers,
    deletedLkpdSubmissionIds: allDeletedLkpd,
    deletedEvaluationSubmissionIds: allDeletedEval,
    deletedLatsolSubmissionIds: allDeletedLatsol
  });
}

test('Admin Account Cascade Delete: Deleting student removes LKPD, Evaluasi, Latsol, Refleksi, Rekap, and Anti-Cheat', () => {
  const initialState = {
    users: [
      { id: 'std_1', name: 'Aisyah', role: 'siswa' },
      { id: 'std_2', name: 'Budi', role: 'siswa' }
    ],
    deletedUserIds: ['std_2'],
    deletedLkpdSubmissionIds: [],
    deletedEvaluationSubmissionIds: [],
    deletedLatsolSubmissionIds: [],
    lkpdSubmissions: [
      { id: 'sub_1', studentId: 'std_1', studentName: 'Aisyah', antiCheat: { switchCount: 0, totalLeaveSeconds: 0 } },
      { id: 'sub_2', studentId: 'std_2', studentName: 'Budi', antiCheat: { switchCount: 3, totalLeaveSeconds: 18 } },
      { lkpdSubmissions: {} } // malformed legacy entry without studentId
    ],
    evaluationSubmissions: [
      { id: 'eval_1', studentId: 'std_1', studentName: 'Aisyah', score: 95, antiCheat: { switchCount: 0, totalLeaveSeconds: 0 } },
      { id: 'eval_2', studentId: 'std_2', studentName: 'Budi', score: 60, antiCheat: { switchCount: 4, totalLeaveSeconds: 25 } }
    ],
    latsolSubmissions: [
      { id: 'lat_1', studentId: 'std_1', studentName: 'Aisyah', score: 90, antiCheat: { switchCount: 0, totalLeaveSeconds: 0 } },
      { id: 'lat_2', studentId: 'std_2', studentName: 'Budi', score: 50, antiCheat: { switchCount: 2, totalLeaveSeconds: 12 } }
    ],
    reflections: [
      { id: 'ref_1', studentId: 'std_1', studentName: 'Aisyah' },
      { id: 'ref_2', studentId: 'std_2', studentName: 'Budi' }
    ]
  };

  const cleaned = purgeDeletedUsersHistory(initialState);

  assert.deepEqual(cleaned.users.map(u => u.id), ['std_1']);
  assert.deepEqual(cleaned.lkpdSubmissions.map(s => s.id), ['sub_1']);
  assert.deepEqual(cleaned.evaluationSubmissions.map(s => s.id), ['eval_1']);
  assert.deepEqual(cleaned.latsolSubmissions.map(s => s.id), ['lat_1']);
  assert.deepEqual(cleaned.reflections.map(r => r.id), ['ref_1']);
  assert.ok(cleaned.deletedLkpdSubmissionIds.includes('sub_2'));
  assert.ok(cleaned.deletedEvaluationSubmissionIds.includes('eval_2'));
  assert.ok(cleaned.deletedLatsolSubmissionIds.includes('lat_2'));

  const antiCheatIncidents = [
    ...cleaned.evaluationSubmissions.filter(s => (s.antiCheat?.switchCount || 0) > 0),
    ...cleaned.lkpdSubmissions.filter(s => (s.antiCheat?.switchCount || 0) > 0),
    ...cleaned.latsolSubmissions.filter(s => (s.antiCheat?.switchCount || 0) > 0)
  ];
  assert.equal(antiCheatIncidents.length, 0, 'No lingering Anti-Cheat incidents remain for deleted student');
});

test('Cross-Device Meta Poll: Device 2 automatically purges all Guru history when Device 1 deletes student account', () => {
  const device2State = {
    users: [
      { id: 'std_1', name: 'Aisyah', role: 'siswa' },
      { id: 'std_2', name: 'Budi', role: 'siswa' }
    ],
    deletedUserIds: [],
    deletedLkpdSubmissionIds: [],
    deletedEvaluationSubmissionIds: [],
    deletedLatsolSubmissionIds: [],
    lkpdSubmissions: [
      { id: 'sub_1', studentId: 'std_1', studentName: 'Aisyah' },
      { id: 'sub_2', studentId: 'std_2', studentName: 'Budi' }
    ],
    evaluationSubmissions: [
      { id: 'eval_2', studentId: 'std_2', studentName: 'Budi' }
    ],
    latsolSubmissions: [
      { id: 'lat_2', studentId: 'std_2', studentName: 'Budi' }
    ],
    reflections: [
      { id: 'ref_2', studentId: 'std_2', studentName: 'Budi' }
    ]
  };

  // Even if Device 2 ONLY receives deletedUserIds in the 7KB poll, all history of std_2 is purged!
  const cloudMetaFromDevice1 = {
    users: [{ id: 'std_1', name: 'Aisyah', role: 'siswa' }],
    deletedUserIds: ['std_2'],
    deletedLkpdSubmissionIds: [],
    deletedEvaluationSubmissionIds: [],
    deletedLatsolSubmissionIds: []
  };

  const updated = applyRemoteMetaSnapshot(device2State, cloudMetaFromDevice1);
  assert.deepEqual(updated.users.map(u => u.id), ['std_1']);
  assert.deepEqual(updated.lkpdSubmissions.map(s => s.id), ['sub_1']);
  assert.equal(updated.evaluationSubmissions.length, 0);
  assert.equal(updated.latsolSubmissions.length, 0);
  assert.equal(updated.reflections.length, 0);
});

test('New Device Deletion Sync: Device 3 deleting student C never resurrects student B deleted on Device 1', () => {
  const cloudAfterDevice1 = {
    users: [
      { id: 'std_1', name: 'Aisyah', role: 'siswa' },
      { id: 'std_3', name: 'Citra', role: 'siswa' }
    ],
    deletedUserIds: ['std_2'],
    deletedLkpdSubmissionIds: ['sub_2'],
    deletedEvaluationSubmissionIds: ['eval_2'],
    deletedLatsolSubmissionIds: []
  };

  // Device 3 had stale cache containing std_2, and just deleted std_3 locally
  const device3StaleState = {
    users: [
      { id: 'std_1', name: 'Aisyah', role: 'siswa' },
      { id: 'std_2', name: 'Budi', role: 'siswa' }
    ],
    deletedUserIds: ['std_3'],
    deletedLkpdSubmissionIds: ['sub_3'],
    deletedEvaluationSubmissionIds: [],
    deletedLatsolSubmissionIds: [],
    lkpdSubmissions: [
      { id: 'sub_1', studentId: 'std_1', studentName: 'Aisyah' },
      { id: 'sub_2', studentId: 'std_2', studentName: 'Budi' }
    ],
    evaluationSubmissions: [
      { id: 'eval_2', studentId: 'std_2', studentName: 'Budi' }
    ],
    latsolSubmissions: [],
    reflections: []
  };

  const mergedForUpload = applyRemoteMetaSnapshot(device3StaleState, cloudAfterDevice1);
  assert.deepEqual(mergedForUpload.users.map(u => u.id), ['std_1']);
  assert.deepEqual(mergedForUpload.deletedUserIds.sort(), ['std_2', 'std_3']);
  assert.deepEqual(mergedForUpload.lkpdSubmissions.map(s => s.id), ['sub_1']);
  assert.equal(mergedForUpload.evaluationSubmissions.length, 0);
});

test('Local-to-Cloud Tombstone Healing: Detects un-uploaded local deletions so Cloud and Device 2 catch up', () => {
  const hasMissingIds = (localIds = [], remoteIds = []) => {
    const remoteSet = new Set(remoteIds);
    return localIds.some(id => Boolean(id) && !remoteSet.has(id));
  };

  const device1Local = { deletedUserIds: ['usr_old_1', 'usr_deleted_offline'] };
  const cloudMissing = { deletedUserIds: ['usr_old_1'] };
  const cloudSynced = { deletedUserIds: ['usr_old_1', 'usr_deleted_offline'] };

  assert.equal(hasMissingIds(device1Local.deletedUserIds, cloudMissing.deletedUserIds), true);
  assert.equal(hasMissingIds(device1Local.deletedUserIds, cloudSynced.deletedUserIds), false);
});
