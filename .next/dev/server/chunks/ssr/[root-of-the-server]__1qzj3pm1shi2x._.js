module.exports=["[project]/pages/index.js [ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$framer$2d$motion$29$__ = __turbopack_context__.i("[externals]/framer-motion [external] (framer-motion, esm_import, [project]/node_modules/framer-motion)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/content.json.[json].cjs [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$framer$2d$motion$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$framer$2d$motion$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
function Home() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    // When user scrolls (wheel or touch), navigate to projects page with animation
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const handleScroll = ()=>{
            router.push('/projects');
        };
        window.addEventListener('wheel', handleScroll, {
            passive: true
        });
        window.addEventListener('touchstart', handleScroll, {
            passive: true
        });
        return ()=>{
            window.removeEventListener('wheel', handleScroll);
            window.removeEventListener('touchstart', handleScroll);
        };
    }, [
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$framer$2d$motion__$5b$external$5d$__$28$framer$2d$motion$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$framer$2d$motion$29$__["motion"].main, {
        className: "flex flex-col items-center justify-center min-h-screen px-4",
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "text-center max-w-2xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                    src: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"].profile.photo,
                    alt: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"].profile.name,
                    width: 200,
                    height: 200,
                    className: "rounded-full mx-auto mb-6"
                }, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                    className: "text-4xl font-bold text-gold mb-4",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"].profile.name
                }, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                    className: "text-2xl text-gray-300 mb-4",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"].profile.title
                }, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-lg text-white mb-6 whitespace-pre-line",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"].profile.bio
                }, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                    className: "text-xl font-semibold text-gold mb-2",
                    children: "Educación"
                }, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 41,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                    className: "text-gray-200 list-disc list-inside mb-8",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$content$2e$json$2e5b$json$5d2e$cjs__$5b$ssr$5d$__$28$ecmascript$29$__["default"].profile.education.map((ed, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                            children: ed
                        }, i, false, {
                            fileName: "[project]/pages/index.js",
                            lineNumber: 44,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-gray-400",
                    children: "(Desplaza la página o haz scroll para ver mis proyectos)"
                }, void 0, false, {
                    fileName: "[project]/pages/index.js",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/pages/index.js",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/pages/index.js",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[project]/data/content.json.[json].cjs [ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "profile": {
        "name": "Andrés Felipe Barragán Parra",
        "title": "Arquitecto Profesional",
        "photo": "https://source.unsplash.com/featured/300x300?portrait",
        "bio": "Arquitecto egresado de la Universidad La Gran Colombia – Seccional Armenia y Especialista en Gestión de la Construcción en Edificaciones, con formación y experiencia en diseño arquitectónico, desarrollo técnico y gestión de proyectos. Mi perfil integra la concepción y materialización de propuestas arquitectónicas, articulando criterios funcionales, estéticos, constructivos y ambientales para desarrollar soluciones viables, eficientes y coherentes con las necesidades de cada proyecto.",
        "education": [
            "Arquitecto – Universidad La Gran Colombia, Seccional Armenia",
            "Especialista en Gestión de la Construcción en Edificaciones (BIM)",
            "Inglés – Nivel B1"
        ],
        "contact": {
            "email": "arqbarraganandres05@gmail.com",
            "phone": "+57 311 2535638",
            "address": "Armenia, Colombia"
        }
    },
    "projects": [
        {
            "id": "terminal-multi-modal",
            "title": "Terminal Multi‑Modal",
            "location": "Sevilla, Valle del Cauca",
            "description": "Organizar el transporte del municipio de Sevilla alineado al plan de movilidad, concentrando flujos de transporte en un punto regulado para mejorar la distribución del transporte público y reducir la congestión urbana.",
            "image": "https://source.unsplash.com/featured/800x600?transport"
        },
        {
            "id": "salsodromo-arenal",
            "title": "Salsodromo Arenal – Centro Cultural Punto, Pique y Cultura",
            "location": "Cali, Valle del Cauca",
            "description": "Intervención y reciclaje de la antigua plaza de toros de Cali, revitalizándola como motor cultural que alberga arte, cohesión social y eventos, creando espacios innovadores y accesibles para la comunidad.",
            "image": "https://source.unsplash.com/featured/800x600?cultural"
        },
        {
            "id": "okama-raiz-viva",
            "title": "Okama Raíz Viva",
            "location": "Desafío Alacero",
            "description": "Centro de transmisión de saberes ancestrales que fortalece la identidad cultural mediante espacios de danza, canto y encuentro comunitario, además de un laboratorio de semillas para la sostenibilidad.",
            "image": "https://source.unsplash.com/featured/800x600?culture"
        },
        {
            "id": "casa-zaguanes",
            "title": "Casa Zaguanes",
            "location": "",
            "description": "Remodelación interior con propuestas de interiorismo y mobiliario a medida, usando metodología BIM para modelado 3D y documentación técnica, entregando planos de carpintería y detalles constructivos.",
            "image": "https://source.unsplash.com/featured/800x600?interior"
        }
    ]
};
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1qzj3pm1shi2x._.js.map