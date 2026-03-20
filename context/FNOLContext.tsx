"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { Message, ClaimType, FNOLReport } from "@/lib/types";

interface FNOLState {
  claimType: ClaimType | null;
  messages: Message[];
  reportData: FNOLReport | null;
  sessionId: string;
}

interface FNOLContextType extends FNOLState {
  setClaimType: (type: ClaimType) => void;
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  setReportData: (report: FNOLReport) => void;
  resetSession: () => void;
}

function generateSessionId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

const FNOLContext = createContext<FNOLContextType | null>(null);

export function FNOLProvider({ children }: { children: React.ReactNode }) {
  const [claimType, setClaimTypeState] = useState<ClaimType | null>(null);
  const [messages, setMessagesState] = useState<Message[]>([]);
  const [reportData, setReportDataState] = useState<FNOLReport | null>(null);
  const [sessionId, setSessionId] = useState(() => generateSessionId());

  const setClaimType = useCallback((type: ClaimType) => {
    setClaimTypeState(type);
  }, []);

  const addMessage = useCallback((message: Message) => {
    setMessagesState((prev) => [...prev, message]);
  }, []);

  const setMessages = useCallback((messages: Message[]) => {
    setMessagesState(messages);
  }, []);

  const setReportData = useCallback((report: FNOLReport) => {
    setReportDataState(report);
  }, []);

  const resetSession = useCallback(() => {
    setClaimTypeState(null);
    setMessagesState([]);
    setReportDataState(null);
    setSessionId(generateSessionId());
  }, []);

  return (
    <FNOLContext.Provider
      value={{
        claimType,
        messages,
        reportData,
        sessionId,
        setClaimType,
        addMessage,
        setMessages,
        setReportData,
        resetSession,
      }}
    >
      {children}
    </FNOLContext.Provider>
  );
}

export function useFNOL() {
  const context = useContext(FNOLContext);
  if (!context) {
    throw new Error("useFNOL must be used within FNOLProvider");
  }
  return context;
}
