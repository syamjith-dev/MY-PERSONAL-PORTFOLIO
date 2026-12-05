(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/ui/CustomCursor.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CustomCursor",
    ()=>CustomCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function CustomCursor() {
    _s();
    const ringRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isHoveringInteractive, setIsHoveringInteractive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CustomCursor.useEffect": ()=>{
            const isFinePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (!isFinePointer || prefersReducedMotion) return;
            document.documentElement.classList.add("has-custom-cursor");
            const ring = ringRef.current;
            const canvas = canvasRef.current;
            if (!ring || !canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            const resizeCanvas = {
                "CustomCursor.useEffect.resizeCanvas": ()=>{
                    const dpr = Math.min(window.devicePixelRatio || 1, 2);
                    canvas.width = window.innerWidth * dpr;
                    canvas.height = window.innerHeight * dpr;
                    canvas.style.width = `${window.innerWidth}px`;
                    canvas.style.height = `${window.innerHeight}px`;
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                }
            }["CustomCursor.useEffect.resizeCanvas"];
            resizeCanvas();
            window.addEventListener("resize", resizeCanvas);
            const xTo = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(ring, "x", {
                duration: 0.08,
                ease: "power3.out"
            });
            const yTo = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].quickTo(ring, "y", {
                duration: 0.08,
                ease: "power3.out"
            });
            const points = [];
            let cursorX = -100;
            let cursorY = -100;
            let lastX = 0;
            let lastY = 0;
            let hasLast = false;
            let rafId = 0;
            let hovering = false;
            const handleMouseMove = {
                "CustomCursor.useEffect.handleMouseMove": (e)=>{
                    setVisible(true);
                    cursorX = e.clientX;
                    cursorY = e.clientY;
                    xTo(e.clientX);
                    yTo(e.clientY);
                    const dx = hasLast ? e.clientX - lastX : 0;
                    const dy = hasLast ? e.clientY - lastY : 0;
                    lastX = e.clientX;
                    lastY = e.clientY;
                    hasLast = true;
                    const speed = Math.hypot(dx, dy);
                    if (speed > 0.4) {
                        points.push({
                            x: e.clientX,
                            y: e.clientY,
                            life: 1
                        });
                        if (points.length > 22) {
                            points.shift();
                        }
                    }
                    const target = e.target;
                    const interactive = Boolean(target?.closest("a, button, input, textarea, select, label, [role='button']"));
                    hovering = interactive;
                    setIsHoveringInteractive(interactive);
                }
            }["CustomCursor.useEffect.handleMouseMove"];
            const handleMouseDown = {
                "CustomCursor.useEffect.handleMouseDown": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(ring, {
                        scale: 0.8,
                        duration: 0.1,
                        ease: "power2.out"
                    });
                }
            }["CustomCursor.useEffect.handleMouseDown"];
            const handleMouseUp = {
                "CustomCursor.useEffect.handleMouseUp": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(ring, {
                        scale: 1,
                        duration: 0.16,
                        ease: "power2.out"
                    });
                }
            }["CustomCursor.useEffect.handleMouseUp"];
            const handleMouseLeave = {
                "CustomCursor.useEffect.handleMouseLeave": ()=>{
                    setVisible(false);
                }
            }["CustomCursor.useEffect.handleMouseLeave"];
            const render = {
                "CustomCursor.useEffect.render": ()=>{
                    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
                    const isDark = document.documentElement.classList.contains("dark");
                    const rgb = isDark ? "255, 255, 255" : "20, 20, 20";
                    for(let i = points.length - 1; i >= 0; i--){
                        points[i].life -= 0.055;
                        if (points[i].life <= 0) {
                            points.splice(i, 1);
                        }
                    }
                    // Draw smooth glowing comet/meteor tail
                    if (points.length > 1) {
                        ctx.save();
                        ctx.shadowBlur = isDark ? 8 : 4;
                        ctx.shadowColor = `rgba(${rgb}, 0.55)`;
                        for(let i = 1; i < points.length; i++){
                            const prev = points[i - 1];
                            const curr = points[i];
                            const t = i / points.length;
                            const alpha = Math.max(0, curr.life * t * 0.85);
                            ctx.beginPath();
                            ctx.moveTo(prev.x, prev.y);
                            ctx.lineTo(curr.x, curr.y);
                            ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
                            ctx.lineWidth = Math.max(0.4, t * curr.life * 2.8);
                            ctx.lineCap = "round";
                            ctx.stroke();
                        }
                        ctx.restore();
                    }
                    // Draw small comet head when not hovering an interactive element
                    if (!hovering && cursorX > 0 && cursorY > 0) {
                        ctx.save();
                        ctx.shadowBlur = isDark ? 10 : 5;
                        ctx.shadowColor = `rgba(${rgb}, 0.7)`;
                        ctx.beginPath();
                        ctx.arc(cursorX, cursorY, 2.4, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(${rgb}, 0.95)`;
                        ctx.fill();
                        ctx.restore();
                    }
                    rafId = window.requestAnimationFrame(render);
                }
            }["CustomCursor.useEffect.render"];
            rafId = window.requestAnimationFrame(render);
            window.addEventListener("mousemove", handleMouseMove, {
                passive: true
            });
            window.addEventListener("mousedown", handleMouseDown);
            window.addEventListener("mouseup", handleMouseUp);
            document.addEventListener("mouseleave", handleMouseLeave);
            return ({
                "CustomCursor.useEffect": ()=>{
                    document.documentElement.classList.remove("has-custom-cursor");
                    window.cancelAnimationFrame(rafId);
                    window.removeEventListener("resize", resizeCanvas);
                    window.removeEventListener("mousemove", handleMouseMove);
                    window.removeEventListener("mousedown", handleMouseDown);
                    window.removeEventListener("mouseup", handleMouseUp);
                    document.removeEventListener("mouseleave", handleMouseLeave);
                }
            })["CustomCursor.useEffect"];
        }
    }["CustomCursor.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: `pointer-events-none fixed inset-0 z-200 transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "fixed inset-0 pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/CustomCursor.tsx",
                lineNumber: 183,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: ringRef,
                className: `fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-neutral-900 dark:border-white transition-[width,height,opacity] duration-200 will-change-transform ${isHoveringInteractive ? "w-5 h-5 opacity-100" : "w-2 h-2 opacity-0"}`
            }, void 0, false, {
                fileName: "[project]/src/components/ui/CustomCursor.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/CustomCursor.tsx",
        lineNumber: 177,
        columnNumber: 5
    }, this);
}
_s(CustomCursor, "w3Mz7W3RV/gm/Q3SrsvYKMDH/Tk=");
_c = CustomCursor;
var _c;
__turbopack_context__.k.register(_c, "CustomCursor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/ThemeProvider.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    theme: "light",
    toggleTheme: ()=>{},
    mounted: false
});
const STORAGE_KEY = "syamjith-theme";
function ThemeProvider({ children }) {
    _s();
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("light");
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            const saved = window.localStorage.getItem(STORAGE_KEY);
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            const initial = saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
            setTheme(initial);
            document.documentElement.classList.toggle("dark", initial === "dark");
            setMounted(true);
        }
    }["ThemeProvider.useEffect"], []);
    const toggleTheme = ()=>{
        setTheme((prev)=>{
            const next = prev === "dark" ? "light" : "dark";
            document.documentElement.classList.toggle("dark", next === "dark");
            window.localStorage.setItem(STORAGE_KEY, next);
            return next;
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: {
            theme,
            toggleTheme,
            mounted
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui/ThemeProvider.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_s(ThemeProvider, "yJRom449FMCLHbV8U85fR4UAvks=");
_c = ThemeProvider;
function useTheme() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
}
_s1(useTheme, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_components_ui_0g1td-h02itl6._.js.map