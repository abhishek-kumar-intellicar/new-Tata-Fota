import { useEffect, useRef, useState, useCallback } from "react";

export type OutgoingMessage =
  | {
      type: "CHAT" | "AUTH";
      payload: unknown;
    }
  | {
      action: "replace" | "subscribe";
      device_ids: string[];
    };

export type IncomingMessage = {
  type: "CHAT" | "SYSTEM";
  payload: unknown;
};

export type DeviceStateMessage = {
  seqNumber: number;
  deviceId: string;
  cmdId: string;
  stateType: string;
  data: { value: string };
};

type WebSocketHookProps<TReceive> = {
  url: string;
  protocols?: string | string[];
  onMessage?: (data: TReceive) => void;
  onOpen?: (event: Event) => void;
  onClose?: (event: CloseEvent) => void;
  onError?: (event: Event) => void;
  reconnect?: boolean;
  reconnectInterval?: number;
};

export function useWebSocket<TSend = unknown, TReceive = unknown>({
  url,
  protocols,
  onMessage,
  onOpen,
  onClose,
  onError,
  reconnect = true,
  reconnectInterval = 3000,
}: WebSocketHookProps<TReceive>) {
  const ws = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const shouldReconnectRef = useRef(reconnect);
  const onMessageRef = useRef(onMessage);
  const onOpenRef = useRef(onOpen);
  const onCloseRef = useRef(onClose);
  const onErrorRef = useRef(onError);
  const [isConnected, setIsConnected] = useState(false);

  const connect = useCallback(() => {
    if (!url) return;
    const readyState = ws.current?.readyState;

    if (readyState === WebSocket.OPEN || readyState === WebSocket.CONNECTING) {
      return;
    }

    shouldReconnectRef.current = reconnect;

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    ws.current = new WebSocket(url, protocols);

    ws.current.onopen = (event) => {
      setIsConnected(true);
      onOpenRef.current?.(event);
    };

    ws.current.onmessage = (event) => {
      try {
        const parsed: TReceive = JSON.parse(event.data);
        onMessageRef.current?.(parsed);
      } catch {
        // fallback if not JSON
        onMessageRef.current?.(event.data as unknown as TReceive);
      }
    };

    ws.current.onerror = (event) => {
      onErrorRef.current?.(event);
    };

    ws.current.onclose = (event) => {
      setIsConnected(false);
      onCloseRef.current?.(event);

      if (shouldReconnectRef.current && reconnect) {
        reconnectTimeoutRef.current = setTimeout(() => {
          connect?.();
        }, reconnectInterval);
      }
    };
  }, [url, protocols, reconnect, reconnectInterval]);

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    onOpenRef.current = onOpen;
  }, [onOpen]);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    shouldReconnectRef.current = reconnect;
  }, [reconnect]);

  useEffect(() => {
    connect();

    return () => {
      shouldReconnectRef.current = false;
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      ws.current?.close();
    };
  }, [connect]);

  const sendMessage = useCallback((data: TSend) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(data));
    } else {
      console.warn("WebSocket is not connected");
    }
  }, []);

  const disconnect = useCallback(() => {
    shouldReconnectRef.current = false;
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    ws.current?.close();
  }, []);

  return {
    connect,
    sendMessage,
    disconnect,
    isConnected,
  };
}
