import type { onceUiTheme } from "@/resources/once-ui.config"

type OnceUiThemeConfig = typeof onceUiTheme

const createThemeScript = (config: OnceUiThemeConfig) => {
  const serializedConfig = JSON.stringify(config).replace(/</g, "\\u003c")

  return `
    (function () {
      try {
        var root = document.documentElement;
        var config = ${serializedConfig};

        Object.keys(config).forEach(function (key) {
          root.setAttribute("data-" + key, String(config[key]));
        });

        var savedTheme = localStorage.getItem("data-theme");
        var requestedTheme = savedTheme || config.theme;
        var resolvedTheme = requestedTheme === "system"
          ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
          : requestedTheme;

        root.setAttribute("data-theme", resolvedTheme || "dark");

        Object.keys(config).forEach(function (key) {
          var savedValue = localStorage.getItem("data-" + key);
          if (savedValue) root.setAttribute("data-" + key, savedValue);
        });
      } catch (_) {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    })();
  `
}

export default function OnceUiThemeInit({ config }: { config: OnceUiThemeConfig }) {
  return (
    <script
      id="theme-init"
      dangerouslySetInnerHTML={{ __html: createThemeScript(config) }}
    />
  )
}
