'use client';
import { useEffect, useState } from 'react';

const INCLUDE_SELF = true;
const CHANNEL_TOPIC = 'realtime:live-visitors';
const STORAGE_KEY = 'ats_live_uid';

function getPresenceKey(): string {
  try {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem(STORAGE_KEY, id);
    }
    return id;
  } catch {
    return Math.random().toString(36).slice(2);
  }
}

export default function LiveUsers({ onJoin }: { onJoin?: () => void }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
    if (!url || !anonKey) return;

    let wsUrl: string;
    try {
      const parsed = new URL(url);
      const proto = parsed.protocol === 'http:' ? 'ws:' : 'wss:';
      wsUrl = `${proto}//${parsed.host}/realtime/v1/websocket?apikey=${encodeURIComponent(anonKey)}&vsn=1.0.0`;
    } catch {
      return;
    }

    const visitorId = getPresenceKey();
    const presenceState: Record<string, { metas: any[] }> = {};
    let refCounter = 1;
    let joinRef = '';
    let hbTimer: ReturnType<typeof setInterval> | null = null;
    let closed = false;

    const recompute = () => {
      const raw = Object.keys(presenceState).length;
      setCount(INCLUDE_SELF ? raw : Math.max(0, raw - 1));
    };

    let ws: WebSocket;
    try {
      ws = new WebSocket(wsUrl);
    } catch {
      return;
    }

    const send = (topic: string, event: string, payload: any) => {
      if (ws.readyState !== WebSocket.OPEN) return '';
      const ref = String(refCounter++);
      ws.send(JSON.stringify({ topic, event, payload, ref }));
      return ref;
    };

    ws.onopen = () => {
      if (closed) {
        ws.close();
        return;
      }
      joinRef = send(CHANNEL_TOPIC, 'phx_join', {
        config: {
          broadcast: { self: false, ack: false },
          presence: { key: visitorId },
        },
        access_token: anonKey,
      });

      hbTimer = setInterval(() => {
        send('phoenix', 'heartbeat', {});
      }, 25000);
    };

    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.topic !== CHANNEL_TOPIC) return;

        if (msg.event === 'phx_reply' && msg.ref === joinRef) {
          if (msg.payload?.status === 'ok') {
            send(CHANNEL_TOPIC, 'presence', {
              type: 'presence',
              event: 'track',
              payload: { online_at: new Date().toISOString() },
            });
            recompute();
          } else {
            setCount(null);
          }
          return;
        }

        if (msg.event === 'presence_state') {
          for (const k of Object.keys(presenceState)) delete presenceState[k];
          const state = msg.payload || {};
          for (const [k, v] of Object.entries(state)) {
            presenceState[k] = v as { metas: any[] };
          }
          recompute();
          return;
        }

        if (msg.event === 'presence_diff') {
          const joins = msg.payload?.joins || {};
          const leaves = msg.payload?.leaves || {};
          let newExternalJoin = false;
          for (const [k, v] of Object.entries(joins)) {
            if (!presenceState[k] && k !== visitorId) newExternalJoin = true;
            presenceState[k] = v as { metas: any[] };
          }
          for (const [k, v] of Object.entries(leaves)) {
            const leftMetas = (v as { metas?: any[] })?.metas || [];
            if (!presenceState[k]) continue;
            const leftRefs = new Set(leftMetas.map((m: any) => m.phx_ref));
            const remaining = (presenceState[k].metas || []).filter((m: any) => !leftRefs.has(m.phx_ref));
            if (remaining.length > 0) {
              presenceState[k] = { metas: remaining };
            } else {
              delete presenceState[k];
            }
          }
          recompute();
          if (newExternalJoin) onJoin?.();
        }
      } catch { }
    };

    ws.onerror = () => {
      setCount(null);
    };

    ws.onclose = () => {
      if (hbTimer) clearInterval(hbTimer);
      if (!closed) setCount(null);
    };

    const cleanup = () => {
      if (closed) return;
      closed = true;
      if (hbTimer) clearInterval(hbTimer);
      try {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ topic: CHANNEL_TOPIC, event: 'phx_leave', payload: {}, ref: String(refCounter++) }));
        }
        ws.close();
      } catch { }
    };

    window.addEventListener('beforeunload', cleanup);
    window.addEventListener('pagehide', cleanup);

    return () => {
      window.removeEventListener('beforeunload', cleanup);
      window.removeEventListener('pagehide', cleanup);
      cleanup();
    };
  }, []);

  if (count === null) return null;

  return (
    <span className="visitor-pill" title="Live users online right now">
      <span className="visitor-dot" />
      {count.toLocaleString()} online
    </span>
  );
}
