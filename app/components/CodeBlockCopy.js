"use client";

import { useEffect } from "react";
import { copyToClipboard } from "../lib/runtimeInstall";

// Delegation also handles HTML blurbs and code blocks inserted by tabs/navigation.
export function CodeBlockCopy() {
  useEffect(() => {
    const resets = new Map();
    let active = true;

    async function copy(event) {
      const button = event.target instanceof Element && event.target.closest(".code-block-copy");
      if (!button || button.dataset.copyPending) return;
      const block = button.closest(".code-block");
      const code = block?.querySelector("pre code");
      const status = block?.querySelector('[role="status"]');
      if (!code || !status) return;

      window.clearTimeout(resets.get(button));
      button.dataset.copyPending = "true";
      let message;
      let state;
      try {
        await copyToClipboard(code.textContent);
        message = "Copied to clipboard";
        state = "copied";
      } catch {
        message = "Copy failed. Select the code and copy it manually.";
        state = "error";
      } finally {
        delete button.dataset.copyPending;
      }

      if (!active || !button.isConnected) return;
      button.dataset.copyState = state;
      button.title = message;
      status.textContent = message;
      resets.set(button, window.setTimeout(() => {
        delete button.dataset.copyState;
        button.title = "Copy code";
        status.textContent = "";
        resets.delete(button);
      }, 2500));
    }

    document.addEventListener("click", copy);
    return () => {
      active = false;
      document.removeEventListener("click", copy);
      resets.forEach(timeout => window.clearTimeout(timeout));
    };
  }, []);

  return null;
}
