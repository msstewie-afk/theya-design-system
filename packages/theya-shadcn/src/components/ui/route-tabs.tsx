'use client';

import { useCallback, useEffect, useState, type ComponentProps } from 'react';
import { Tabs } from './tabs';

/** Receives the new URL (path + query + hash) for a router to navigate to. */
export type RouteTabsNavigate = (url: string) => void;

export interface RouteTabsOptions {
  /** Query-string parameter that holds the tab. Default "tab". */
  param?: string;
  /** The tab shown when the parameter is missing or unknown; it keeps the URL clean. */
  defaultValue: string;
  /** Hand URL changes to a router instead of the History API. */
  navigate?: RouteTabsNavigate;
  /** The valid tab values. A stale or foreign value falls back to defaultValue. */
  values?: readonly string[];
}

function readParam(param: string, defaultValue: string, values?: readonly string[]): string {
  if (typeof window === 'undefined') return defaultValue;
  const raw = new URLSearchParams(window.location.search).get(param);
  if (!raw) return defaultValue;
  if (values && !values.includes(raw)) return defaultValue;
  return raw;
}

/**
 * Keeps a Tabs value in the URL query string: links open the right tab,
 * reload and back / forward keep it. Returns props for any Tabs.
 */
export function useRouteTabs({ param = 'tab', defaultValue, navigate, values }: RouteTabsOptions) {
  // Compare the allowed values by content, so an inline array literal
  // doesn't restart the subscription on every render.
  const valuesKey = values ? JSON.stringify(values) : '';
  const [value, setValue] = useState(() => readParam(param, defaultValue, values));

  useEffect(() => {
    const allowed: string[] | undefined = valuesKey ? JSON.parse(valuesKey) : undefined;
    const sync = () => setValue(readParam(param, defaultValue, allowed));
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [param, defaultValue, valuesKey]);

  const onValueChange = useCallback(
    (next: string) => {
      setValue(next);
      if (typeof window === 'undefined') return;
      const url = new URL(window.location.href);
      if (next === defaultValue) url.searchParams.delete(param);
      else url.searchParams.set(param, next);
      const target = `${url.pathname}${url.search}${url.hash}`;
      if (navigate) navigate(target);
      // Replace, don't push: Radix tabs activate on arrow keys, and a push
      // per arrow press would fill the history with tab steps.
      else window.history.replaceState(window.history.state, '', target);
    },
    [param, defaultValue, navigate],
  );

  return { value, onValueChange };
}

export type RouteTabsProps = Omit<ComponentProps<typeof Tabs>, 'value' | 'onValueChange' | 'defaultValue'> &
  RouteTabsOptions;

/** Page-level Tabs whose value lives in the URL. */
export function RouteTabs({ param, defaultValue, navigate, values, ...props }: RouteTabsProps) {
  const state = useRouteTabs({ param, defaultValue, navigate, values });
  return <Tabs data-component="route-tabs" {...props} value={state.value} onValueChange={state.onValueChange} />;
}
