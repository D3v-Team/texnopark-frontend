import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api, auth, refreshSession } from '../lib/api';
import {
  BUDGETS, COMPANY_SIZES, CONTACT_METHODS, DISTRICTS, PROBLEM_AGE, PROBLEM_TYPES, SECTORS, URGENCY,
} from '../data/business';
import { STATUS } from './meta';
import { T, fromApiLabel } from './lib';

/* ───────────── Auth ───────────── */

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', user: null, reason: null });

  useEffect(() => {
    auth.onLost(() => {
      auth.clear();
      setState((s) => (s.status === 'authed' ? { status: 'guest', user: null, reason: 'expired' } : { ...s, status: 'guest', user: null }));
    });
    let alive = true;
    // Sahifa yangilanganda sessiyani cookie orqali tiklaymiz
    (async () => {
      try {
        await refreshSession();
        const user = await api('/auth/me');
        if (alive) setState({ status: 'authed', user, reason: null });
      } catch {
        if (alive) setState({ status: 'guest', user: null, reason: null });
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const login = useCallback(async (username, password) => {
    const res = await api('/auth/login', { method: 'POST', body: { username, password }, auth: false });
    auth.set(res.access_token);
    setState({ status: 'authed', user: res.user, reason: null });
    return res.user;
  }, []);

  const logout = useCallback(async (reason = 'logout') => {
    try {
      if (auth.token) await api('/auth/logout', { method: 'POST' });
    } catch {
      /* baribir chiqamiz */
    }
    auth.clear();
    setState({ status: 'guest', user: null, reason });
  }, []);

  /** Parol almashtirilgandan keyin — server barcha sessiyalarni bekor qiladi */
  const dropSession = useCallback((reason) => {
    auth.clear();
    setState({ status: 'guest', user: null, reason });
  }, []);

  const reloadUser = useCallback(async () => {
    const user = await api('/auth/me');
    setState((s) => ({ ...s, user }));
    return user;
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      isSuper: !!state.user?.role?.is_super,
      login,
      logout,
      dropSession,
      reloadUser,
    }),
    [state, login, logout, dropSession, reloadUser]
  );
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  return useContext(AuthCtx);
}

/* ───────────── Tanlovlar (id → nom) ───────────── */

const LOCAL = {
  sectors: SECTORS,
  districts: DISTRICTS,
  company_sizes: COMPANY_SIZES,
  problem_types: PROBLEM_TYPES,
  problem_age: PROBLEM_AGE,
  budgets: BUDGETS,
  urgency: URGENCY,
  pilot: [
    { id: 'yes', label: T('Ha, korxonada sinash mumkin', 'Да, можно тестировать') },
    { id: 'discuss', label: T('Muhokama qilamiz', 'Обсудим') },
    { id: 'no', label: T('Yo‘q', 'Нет') },
  ],
  contact_methods: CONTACT_METHODS,
  statuses: Object.entries(STATUS).map(([id, s]) => ({ id, label: s.label })),
};

const OPT_CACHE_KEY = 'texno-admin-options-v1';
const OptionsCtx = createContext(null);

function normalize(raw) {
  const out = { ...LOCAL };
  if (raw && typeof raw === 'object') {
    Object.entries(raw).forEach(([k, list]) => {
      if (Array.isArray(list)) out[k] = list.map((o) => ({ ...o, label: fromApiLabel(o.label) }));
    });
  }
  return out;
}

export function OptionsProvider({ children }) {
  const [opts, setOpts] = useState(() => {
    try {
      return normalize(JSON.parse(sessionStorage.getItem(OPT_CACHE_KEY) || 'null'));
    } catch {
      return normalize(null);
    }
  });

  useEffect(() => {
    let alive = true;
    api('/appeals/options', { auth: false })
      .then((raw) => {
        if (!alive) return;
        try {
          sessionStorage.setItem(OPT_CACHE_KEY, JSON.stringify(raw));
        } catch {
          /* ignore */
        }
        setOpts(normalize(raw));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const value = useMemo(() => {
    const maps = {};
    Object.entries(opts).forEach(([k, list]) => {
      maps[k] = new Map(list.map((o) => [o.id, o.label]));
    });
    /** label('sectors', 'agro') → { lat, ru } yoki id o'zi */
    const label = (kind, id) => (id == null || id === '' ? null : maps[kind]?.get(id) ?? id);
    return { list: opts, label };
  }, [opts]);

  return <OptionsCtx.Provider value={value}>{children}</OptionsCtx.Provider>;
}

export function useOptions() {
  return useContext(OptionsCtx);
}

/* ───────────── Murojaatlar sonlari (menyu belgilari) ───────────── */

const CountsCtx = createContext(null);
const POLL_MS = 60_000;

export function CountsProvider({ children }) {
  const [counts, setCounts] = useState(null);
  const [newSince, setNewSince] = useState(0);
  const prev = useRef(null);
  const { isSuper } = useAuth();

  const reload = useCallback(async () => {
    try {
      const c = await api('/admin/appeals/counts');
      // Yangi murojaat tushganini sezish: super adminda `new`, rolda `assigned`
      const key = isSuper ? 'new' : 'assigned';
      if (prev.current && c[key] > prev.current[key]) setNewSince((n) => n + (c[key] - prev.current[key]));
      prev.current = c;
      setCounts(c);
      return c;
    } catch {
      return null;
    }
  }, [isSuper]);

  useEffect(() => {
    reload();
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') reload();
    }, POLL_MS);
    const onVis = () => document.visibilityState === 'visible' && reload();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reload]);

  const clearNew = useCallback(() => setNewSince(0), []);
  const value = useMemo(() => ({ counts, reload, newSince, clearNew }), [counts, reload, newSince, clearNew]);
  return <CountsCtx.Provider value={value}>{children}</CountsCtx.Provider>;
}

export function useCounts() {
  return useContext(CountsCtx);
}

/* ───────────── Faol rollar (yuborish va filtr uchun) ───────────── */

export function useRolesList({ activeOnly = true, enabled = true } = {}) {
  const [roles, setRoles] = useState(null);
  const load = useCallback(async () => {
    const res = await api('/admin/roles', { query: { limit: 100, ...(activeOnly ? { is_active: true } : {}) } });
    setRoles(res.records || []);
    return res.records;
  }, [activeOnly]);
  useEffect(() => {
    if (enabled) load().catch(() => setRoles([]));
  }, [load, enabled]);
  return { roles, reload: load };
}
