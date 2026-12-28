// The visitor's choice is kept under this key. Without one, the site follows the device.
export const THEME_KEY = "theme";

export const themeScript = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}
document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)})()`;
