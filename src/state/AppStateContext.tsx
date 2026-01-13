import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import type { Action, AppState } from './types';
import { reducer } from './reducer';
import { loadState, saveState } from './storage';
import { getInitialState } from './types';

type AppStateValue = {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  hydrated: boolean;
};

const Ctx = createContext<AppStateValue | null>(null);

export function AppStateProvider(props: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => getInitialState());
  const [hydrated, setHydrated] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestStateRef = useRef(state);
  latestStateRef.current = state;

  useEffect(() => {
    let active = true;
    loadState()
      .then((loaded) => {
        if (!active) return;
        dispatch({ type: 'HYDRATE', state: loaded });
        setHydrated(true);
      })
      .catch(() => {
        if (!active) return;
        setHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveState(latestStateRef.current).catch(() => {});
    }, 250);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [state, hydrated]);

  const value = useMemo<AppStateValue>(() => ({ state, dispatch, hydrated }), [state, hydrated]);
  return <Ctx.Provider value={value}>{props.children}</Ctx.Provider>;
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error('AppStateProvider missing');
  return v;
}

export function useAppDispatch() {
  return useAppState().dispatch;
}

export function useAppSelector<T>(selector: (state: AppState) => T) {
  const { state } = useAppState();
  return selector(state);
}
