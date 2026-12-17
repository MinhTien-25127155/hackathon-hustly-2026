// src/lib/store.tsx -- TypeScript / shared client store / Next.js / links 3 demo screens
'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_MOCK_TEAMS } from './mock-teams';
import {
  buildNewTeam,
  decideApplication,
  submitTeamApplication,
} from './pool-logic';
import type {
  CreateTeamInput,
  QuickAccount,
  Team,
  TeamApplication,
} from './types';

const STORAGE_KEY = 'hustly_teamup_demo_v1';

interface PersistedState {
  teams: Team[];
  registrationOpen: boolean;
  account: QuickAccount | null;
}

interface DemoStoreValue {
  hydrated: boolean;
  teams: Team[];
  registrationOpen: boolean;
  account: QuickAccount | null;
  setRegistrationOpen: (open: boolean) => void;
  signInQuick: (account: QuickAccount) => void;
  signOutQuick: () => void;
  createTeam: (input: CreateTeamInput) => Team;
  applyToTeam: (
    slug: string,
    payload: Omit<TeamApplication, 'id' | 'status' | 'submittedAt'>
  ) => { ok: boolean; error?: string };
  decideTeamApplication: (
    slug: string,
    applicationId: string,
    decision: 'accepted' | 'rejected'
  ) => void;
  resetDemo: () => void;
}

const DemoStoreContext = createContext<DemoStoreValue | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [teams, setTeams] = useState<Team[]>(INITIAL_MOCK_TEAMS);
  const [registrationOpen, setRegistrationOpen] = useState(true);
  const [account, setAccount] = useState<QuickAccount | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (Array.isArray(parsed.teams) && parsed.teams.length > 0) {
          setTeams(parsed.teams);
        }
        if (typeof parsed.registrationOpen === 'boolean') {
          setRegistrationOpen(parsed.registrationOpen);
        }
        if (parsed.account && typeof parsed.account.name === 'string') {
          setAccount(parsed.account);
        }
      }
    } catch {
      // Ignore corrupt localStorage and fall back to fresh mock data
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const state: PersistedState = { teams, registrationOpen, account };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }, [hydrated, teams, registrationOpen, account]);

  const value = useMemo<DemoStoreValue>(
    () => ({
      hydrated,
      teams,
      registrationOpen,
      account,
      setRegistrationOpen,
      signInQuick: (nextAccount) => setAccount(nextAccount),
      signOutQuick: () => setAccount(null),
      createTeam: (input) => {
        const created = buildNewTeam(input, teams);
        setTeams((prev) => [created, ...prev]);
        return created;
      },
      applyToTeam: (slug, payload) => {
        const result = submitTeamApplication(teams, slug, payload, registrationOpen);
        if (result.error) {
          return { ok: false, error: result.error };
        }
        setTeams(result.teams);
        return { ok: true };
      },
      decideTeamApplication: (slug, applicationId, decision) => {
        setTeams((prev) => decideApplication(prev, slug, applicationId, decision));
      },
      resetDemo: () => {
        setTeams(INITIAL_MOCK_TEAMS);
        setRegistrationOpen(true);
        setAccount(null);
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          // No-op
        }
      },
    }),
    [hydrated, teams, registrationOpen, account]
  );

  return (
    <DemoStoreContext.Provider value={value}>
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore(): DemoStoreValue {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) {
    throw new Error('useDemoStore phải được dùng bên trong DemoStoreProvider.');
  }
  return ctx;
}
