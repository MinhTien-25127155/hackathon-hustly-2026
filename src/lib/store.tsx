// src/lib/store.tsx -- TypeScript / shared store backed by Supabase (auto-fallback to localStorage)
'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { INITIAL_MOCK_TEAMS } from './mock-teams';
import {
  attachApplicationAiFit,
  buildNewTeam,
  decideApplication,
  submitTeamApplication,
} from './pool-logic';
import type {
  ApplicationAiFit,
  CreateTeamInput,
  QuickAccount,
  StorageMode,
  Team,
  TeamApplication,
} from './types';

const STORAGE_KEY = 'hustly_teamup_demo_v2';
const ACCOUNT_STORAGE_KEY = 'hustly_teamup_account_v1';

interface PersistedState {
  teams: Team[];
  registrationOpen: boolean;
}

interface DemoStoreValue {
  hydrated: boolean;
  syncing: boolean;
  storageMode: StorageMode;
  teams: Team[];
  registrationOpen: boolean;
  account: QuickAccount | null;
  refreshPool: () => Promise<void>;
  setRegistrationOpen: (open: boolean) => Promise<void>;
  signInQuick: (account: QuickAccount) => void;
  signOutQuick: () => void;
  createTeam: (input: CreateTeamInput) => Promise<Team>;
  applyToTeam: (
    slug: string,
    payload: Omit<TeamApplication, 'id' | 'status' | 'submittedAt'>
  ) => Promise<{ ok: boolean; application?: TeamApplication; error?: string }>;
  saveApplicationAiFit: (
    slug: string,
    applicationId: string,
    aiFit: ApplicationAiFit
  ) => Promise<void>;
  decideTeamApplication: (
    slug: string,
    applicationId: string,
    decision: 'accepted' | 'rejected'
  ) => Promise<void>;
  resetDemo: () => Promise<void>;
}

const DemoStoreContext = createContext<DemoStoreValue | null>(null);

function readLocalState(): PersistedState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      teams:
        Array.isArray(parsed.teams) && parsed.teams.length > 0
          ? parsed.teams
          : INITIAL_MOCK_TEAMS,
      registrationOpen:
        typeof parsed.registrationOpen === 'boolean' ? parsed.registrationOpen : true,
    };
  } catch {
    return null;
  }
}

function readLocalAccount(): QuickAccount | null {
  try {
    const raw = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<QuickAccount>;
    if (parsed && typeof parsed.name === 'string' && typeof parsed.contact === 'string') {
      return {
        name: parsed.name,
        contact: parsed.contact,
        role: typeof parsed.role === 'string' ? parsed.role : 'Thành viên',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [storageMode, setStorageMode] = useState<StorageMode>('local');
  const [teams, setTeams] = useState<Team[]>(INITIAL_MOCK_TEAMS);
  const [registrationOpen, setRegistrationOpenState] = useState(true);
  const [account, setAccount] = useState<QuickAccount | null>(null);

  const fetchServerPool = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await fetch('/api/teams', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as {
          mode?: StorageMode;
          teams?: Team[] | null;
          registrationOpen?: boolean;
        };
        if (data.mode === 'supabase' && Array.isArray(data.teams)) {
          setStorageMode('supabase');
          setTeams(data.teams);
          if (typeof data.registrationOpen === 'boolean') {
            setRegistrationOpenState(data.registrationOpen);
          }
          return true;
        }
      }
      return false;
    } catch {
      return false;
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const savedAccount = readLocalAccount();
    if (savedAccount) {
      setAccount(savedAccount);
    }

    (async () => {
      const usedSupabase = await fetchServerPool();
      if (!active) return;
      if (!usedSupabase) {
        const local = readLocalState();
        if (local) {
          setTeams(local.teams);
          setRegistrationOpenState(local.registrationOpen);
        }
        setStorageMode('local');
      }
      setHydrated(true);
    })();

    return () => {
      active = false;
    };
  }, [fetchServerPool]);

  // Keep cross-device Supabase views fresh when switching back to tab/window
  useEffect(() => {
    if (!hydrated || storageMode !== 'supabase') return;
    const onFocus = () => {
      void fetchServerPool();
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [hydrated, storageMode, fetchServerPool]);

  // Persist local fallback state when running in local mode
  useEffect(() => {
    if (!hydrated || storageMode !== 'local') return;
    try {
      const state: PersistedState = { teams, registrationOpen };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [hydrated, storageMode, teams, registrationOpen]);

  // Always persist quick account locally in browser session
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (account) {
        window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
      } else {
        window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [hydrated, account]);

  const refreshPool = useCallback(async () => {
    if (storageMode === 'supabase') {
      await fetchServerPool();
    } else {
      const local = readLocalState();
      if (local) {
        setTeams(local.teams);
        setRegistrationOpenState(local.registrationOpen);
      }
    }
  }, [storageMode, fetchServerPool]);

  const setRegistrationOpen = useCallback(
    async (open: boolean) => {
      setRegistrationOpenState(open);
      if (storageMode === 'supabase') {
        try {
          await fetch('/api/pool/settings', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ registrationOpen: open }),
          });
        } catch {
          // Keep optimistic state
        }
      }
    },
    [storageMode]
  );

  const createTeam = useCallback(
    async (input: CreateTeamInput): Promise<Team> => {
      if (storageMode === 'supabase') {
        const res = await fetch('/api/teams', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        });
        if (res.ok) {
          const data = (await res.json()) as { team: Team };
          setTeams((prev) => [data.team, ...prev.filter((t) => t.slug !== data.team.slug)]);
          return data.team;
        }
      }
      const created = buildNewTeam(input, teams);
      setTeams((prev) => [created, ...prev]);
      return created;
    },
    [storageMode, teams]
  );

  const applyToTeam = useCallback(
    async (
      slug: string,
      payload: Omit<TeamApplication, 'id' | 'status' | 'submittedAt'>
    ): Promise<{ ok: boolean; application?: TeamApplication; error?: string }> => {
      if (storageMode === 'supabase') {
        try {
          const res = await fetch(`/api/teams/${encodeURIComponent(slug)}/applications`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = (await res.json()) as {
            application?: TeamApplication;
            teams?: Team[];
            error?: string;
          };
          if (!res.ok) {
            return { ok: false, error: data.error || 'Không thể gửi đơn.' };
          }
          if (Array.isArray(data.teams)) {
            setTeams(data.teams);
          }
          return { ok: true, application: data.application };
        } catch {
          return { ok: false, error: 'Lỗi kết nối máy chủ khi gửi đơn.' };
        }
      }

      const result = submitTeamApplication(teams, slug, payload, registrationOpen);
      if (result.error) {
        return { ok: false, error: result.error };
      }
      setTeams(result.teams);
      return { ok: true, application: result.created };
    },
    [storageMode, teams, registrationOpen]
  );

  const saveApplicationAiFit = useCallback(
    async (slug: string, applicationId: string, aiFit: ApplicationAiFit) => {
      setTeams((prev) => attachApplicationAiFit(prev, slug, applicationId, aiFit));
      if (storageMode === 'supabase') {
        try {
          const res = await fetch(
            `/api/teams/${encodeURIComponent(slug)}/applications/${encodeURIComponent(applicationId)}`,
            {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ aiFit }),
            }
          );
          if (res.ok) {
            const data = (await res.json()) as { teams?: Team[] };
            if (Array.isArray(data.teams)) setTeams(data.teams);
          }
        } catch {
          // Keep optimistic fit brief
        }
      }
    },
    [storageMode]
  );

  const decideTeamApplication = useCallback(
    async (slug: string, applicationId: string, decision: 'accepted' | 'rejected') => {
      setTeams((prev) => decideApplication(prev, slug, applicationId, decision));
      if (storageMode === 'supabase') {
        try {
          const res = await fetch(
            `/api/teams/${encodeURIComponent(slug)}/applications/${encodeURIComponent(applicationId)}`,
            {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ decision }),
            }
          );
          if (res.ok) {
            const data = (await res.json()) as { teams?: Team[] };
            if (Array.isArray(data.teams)) setTeams(data.teams);
          }
        } catch {
          // Keep optimistic decision
        }
      }
    },
    [storageMode]
  );

  const resetDemo = useCallback(async () => {
    setAccount(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
    } catch {
      // No-op
    }

    if (storageMode === 'supabase') {
      try {
        const res = await fetch('/api/demo/reset', { method: 'POST' });
        if (res.ok) {
          const data = (await res.json()) as {
            teams?: Team[];
            registrationOpen?: boolean;
          };
          if (Array.isArray(data.teams)) setTeams(data.teams);
          setRegistrationOpenState(
            typeof data.registrationOpen === 'boolean' ? data.registrationOpen : true
          );
          return;
        }
      } catch {
        // Fall through
      }
    }

    setTeams(INITIAL_MOCK_TEAMS);
    setRegistrationOpenState(true);
  }, [storageMode]);

  const value = useMemo<DemoStoreValue>(
    () => ({
      hydrated,
      syncing,
      storageMode,
      teams,
      registrationOpen,
      account,
      refreshPool,
      setRegistrationOpen,
      signInQuick: (nextAccount) => setAccount(nextAccount),
      signOutQuick: () => setAccount(null),
      createTeam,
      applyToTeam,
      saveApplicationAiFit,
      decideTeamApplication,
      resetDemo,
    }),
    [
      hydrated,
      syncing,
      storageMode,
      teams,
      registrationOpen,
      account,
      refreshPool,
      setRegistrationOpen,
      createTeam,
      applyToTeam,
      saveApplicationAiFit,
      decideTeamApplication,
      resetDemo,
    ]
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
