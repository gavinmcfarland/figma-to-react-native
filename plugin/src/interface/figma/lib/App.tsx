import { on, emit } from "@create-figma-plugin/utilities";
import { useEffect, useState } from "react";

import { F2RN_UI_WIDTH_MIN } from "config/consts";
import { useWindowResize } from "interface/figma/hooks/use-window-resize";
import { App as PlugmaApp } from "interface/App";
import { init, auth, ErrorBoundary } from "interface/telemetry";

import type {
  EventAppReady,
  EventAppResize,
  EventAppStart,
} from "types/events";

init();

export default function App() {
  const [user, setUser] = useState<User>(null);
  const [name, setName] = useState<string>(null);
  const [devMode, setDevMode] = useState<boolean>(null);
  const [vscode, setVSCode] = useState<boolean>(null);
  const [ready, setReady] = useState<boolean>(false);

  useEffect(
    () =>
      on<EventAppStart>(
        "APP_START",
        (nextUser, nextVSCode, nextDevMode, projectName) => {
          auth(nextUser);
          setUser(nextUser);
          setVSCode(nextVSCode);
          setDevMode(nextDevMode);
          setName(projectName);
          setReady(true);
        }
      ),
    []
  );

  useEffect(() => {
    emit<EventAppReady>("APP_READY");
  }, []);

  useWindowResize((event) => emit<EventAppResize>("APP_RESIZE", event), {
    minHeight: 200,
    minWidth: F2RN_UI_WIDTH_MIN,
    resizeBehaviorOnDoubleClick: "minimize",
  });

  return (
    <div style={{ width: "100%" }}>
      <ErrorBoundary>
        <PlugmaApp
          user={user}
          isReady={ready}
          isVSCode={vscode}
          isDevMode={devMode}
          projectName={name}
        />
      </ErrorBoundary>
    </div>
  );
}
