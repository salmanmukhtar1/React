"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const timer = setInterval(callback, 1000);
  return () => clearInterval(timer);
}

const getTime = () => new Date().toLocaleTimeString();
const getServerTime = () => null; // the server does not know the time of the user

export default function BrowserTime() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return <p>Your time: {time ?? "..."}</p>;
}
