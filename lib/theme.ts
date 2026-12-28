// The visitor's choice is kept under this key. Without one, the site follows the device.
export const THEME_KEY = "theme";

// "js" lets styles hide things that a script will show. "still" is the visitor's choice to pause animations.
export const themeScript = `(function(){var c=document.documentElement.classList,t;c.add("js");
try{if(localStorage.getItem("motion")==="off")c.add("still")}catch(e){}
try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}
c.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)})()`;
