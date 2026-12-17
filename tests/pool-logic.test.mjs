// tests/pool-logic.test.mjs -- Node native test runner / verifies core Pool 2.0 & Join rules
import assert from 'node:assert/strict';
import test from 'node:test';
import { INITIAL_MOCK_TEAMS } from '../src/lib/mock-teams.ts';
import {
  attachApplicationAiFit,
  buildNewTeam,
  computePoolStats,
  decideApplication,
  filterAndSortTeams,
  isTeamFull,
  submitTeamApplication,
} from '../src/lib/pool-logic.ts';

test('single-source stats match mock teams and shut off open slots when registration closes', () => {
  const openStats = computePoolStats(INITIAL_MOCK_TEAMS, true);
  assert.equal(openStats.totalTeams, 15);
  assert.equal(openStats.size2Count + openStats.size3Count, openStats.totalTeams);
  assert.ok(openStats.recruitingTeams > 0);
  assert.ok(openStats.openSlots > 0);

  const closedStats = computePoolStats(INITIAL_MOCK_TEAMS, false);
  assert.equal(closedStats.totalTeams, 15);
  assert.equal(closedStats.recruitingTeams, 0);
  assert.equal(closedStats.openSlots, 0);
  assert.equal(closedStats.fullTeams, openStats.fullTeams);
});

test('filterAndSortTeams enforces 2-3 team size and pushes Full teams to bottom', () => {
  const size2 = filterAndSortTeams(
    INITIAL_MOCK_TEAMS,
    { teamSize: 2, commitment: 'all', status: 'all', query: '' },
    true
  );
  assert.ok(size2.every((t) => t.maxMembers === 2));

  const sortedClosed = filterAndSortTeams(
    INITIAL_MOCK_TEAMS,
    { teamSize: 'all', commitment: 'all', status: 'all', query: '' },
    false
  );
  let seenFull = false;
  for (const team of sortedClosed) {
    if (isTeamFull(team)) {
      seenFull = true;
    } else {
      assert.equal(seenFull, false, 'Non-full team must never appear after a Full team');
    }
  }
});

test('create -> apply -> accept auto-locks Full and closes remaining pending applications', () => {
  const created = buildNewTeam(
    {
      name: 'Đội Siêu Tốc',
      competition: 'HACK@HUSTLY 2026',
      currentTeamSummary: '1 PM + 1 FE',
      currentMembers: 2,
      maxMembers: 3,
      missingRoles: ['AI Dev'],
      requiredSkills: ['Gemini API'],
      commitment: 'Tryhard',
      screeningQuestions: ['Q1?', 'Q2?'],
    },
    INITIAL_MOCK_TEAMS
  );

  assert.equal(created.slug, 'doi-sieu-toc');
  let list = [created, ...INITIAL_MOCK_TEAMS];

  const a1 = submitTeamApplication(
    list,
    created.slug,
    {
      applicantName: 'An',
      applicantContact: 'discord: an',
      applicantRole: 'AI Dev',
      answers: ['A1', 'A2'],
    },
    true
  );
  assert.ok(a1.created);
  list = a1.teams;

  const a2 = submitTeamApplication(
    list,
    created.slug,
    {
      applicantName: 'Bình',
      applicantContact: 'discord: binh',
      applicantRole: 'AI Dev',
      answers: ['B1', 'B2'],
    },
    true
  );
  assert.ok(a2.created);
  list = a2.teams;

  list = decideApplication(list, created.slug, a1.created.id, 'accepted');
  const updated = list.find((t) => t.slug === created.slug);
  assert.ok(updated);
  assert.equal(isTeamFull(updated), true);
  assert.equal(updated.currentMembers, 3);
  assert.equal(
    updated.applications.find((a) => a.id === a1.created.id)?.status,
    'accepted'
  );
  assert.equal(
    updated.applications.find((a) => a.id === a2.created.id)?.status,
    'closed'
  );

  const blocked = submitTeamApplication(
    list,
    created.slug,
    {
      applicantName: 'Chi',
      applicantContact: 'discord: chi',
      applicantRole: 'AI Dev',
      answers: ['C1', 'C2'],
    },
    true
  );
  assert.ok(blocked.error);
});

test('attachApplicationAiFit attaches AI Fit Brief without mutating other applications', () => {
  const fit = {
    fitScore: 91,
    strength: 'Đúng kỹ năng Gemini API & Next.js.',
    riskOrFollowUp: 'Hỏi thêm link repo demo gần nhất.',
    antiGhostFlag: 'low',
    mode: 'fallback',
  };
  const next = attachApplicationAiFit(
    INITIAL_MOCK_TEAMS,
    'rocket-shippers',
    'app-seed-01',
    fit
  );
  const target = next.find((t) => t.slug === 'rocket-shippers');
  assert.equal(target?.applications[0]?.aiFit?.fitScore, 91);
  assert.equal(target?.applications[0]?.aiFit?.antiGhostFlag, 'low');
});
