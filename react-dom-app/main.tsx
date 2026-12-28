import { useState } from "react";
import { createRoot } from "react-dom/client";
import { App, sayHello } from "react-native-shared";

function Demo() {
  const [showCompose, setShowCompose] = useState(true);

  return (
    <>
      <h1>{sayHello("React DOM")}</h1>
      <button onClick={() => setShowCompose(previous => !previous)}>
        {showCompose ? "Unmount Compose" : "Mount Compose"}
      </button>
      {showCompose && <App style={{ height: 360 }} testID="compose-demo" />}
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
