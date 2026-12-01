/**
 * Cada entrada dice qué paquetes sustituye Node y desde qué versión.
 * `v24` / `v26`: versión mínima dentro de esa línea LTS, o null si no está.
 * `isNew`: llegó o se estabilizó entre finales de 2025 y finales de 2026.
 */
export type Replacement = {
  packages: string[];
  builtin: string;
  v24: string | null;
  v26: string;
  status: string;
  note?: string;
  isNew?: boolean;
};

export const replacements: Replacement[] = [
  {
    packages: ["tsx", "ts-node", "esbuild-register", "@swc-node/register"],
    builtin: "node archivo.ts",
    v24: "24.12",
    v26: "26.0",
    status: "Estable",
    note: "Solo quita los tipos: no los comprueba. Para eso sigues usando tsc.",
    isNew: true,
  },
  {
    packages: ["better-sqlite3", "sqlite3"],
    builtin: "node:sqlite",
    v24: "24.15",
    v26: "26.0",
    status: "Release candidate",
    note: "Desde Node 26.11 la clase se llama Database. Antes, y en Node 24, DatabaseSync.",
    isNew: true,
  },
  {
    packages: [
      "moment",
      "dayjs",
      "date-fns",
      "luxon",
      "@js-temporal/polyfill",
      "temporal-polyfill",
    ],
    builtin: "Temporal",
    v24: null,
    v26: "26.0",
    status: "Activado por defecto",
    isNew: true,
  },
  {
    packages: ["uuid"],
    builtin: "crypto.randomUUID() y crypto.randomUUIDv7()",
    v24: "24.16",
    v26: "26.1",
    status: "Estable",
    note: "randomUUID() (v4) existe desde Node 14. Lo nuevo es la v7.",
    isNew: true,
  },
  {
    packages: ["pkg", "@yao-pkg/pkg", "nexe", "postject"],
    builtin: "node --build-sea",
    v24: null,
    v26: "26.0",
    status: "En desarrollo activo",
    note: "En macOS tienes que firmar el binario con codesign.",
    isNew: true,
  },
  {
    packages: ["dotenv"],
    builtin: "--env-file y process.loadEnvFile()",
    v24: "24.10",
    v26: "26.0",
    status: "Estable",
    isNew: true,
  },
  {
    packages: ["base64-js", "js-base64"],
    builtin: "Uint8Array.fromBase64() y .toBase64()",
    v24: null,
    v26: "26.0",
    status: "Del lenguaje",
    note: "En Node 24 tienes Buffer.from(texto, 'base64').",
    isNew: true,
  },
  {
    packages: [
      "lodash.debounce",
      "lodash.throttle",
      "debounce",
      "throttle-debounce",
      "p-debounce",
      "p-throttle",
    ],
    builtin: "util.debounce() y util.throttle()",
    v24: null,
    v26: "26.10",
    status: "Nuevo",
    note: "Devuelven promesas, así que la API no es igual que la de lodash.",
    isNew: true,
  },
  {
    packages: ["node-localstorage"],
    builtin: "localStorage",
    v24: null,
    v26: "26.0",
    status: "Release candidate",
    note: "En Node 26 necesitas --localstorage-file o lanza un error al usarlo.",
    isNew: true,
  },
  {
    packages: ["ffi-napi", "koffi"],
    builtin: "node:ffi",
    v24: null,
    v26: "26.1",
    status: "Experimental",
    isNew: true,
  },
  {
    packages: ["tmp", "tempy"],
    builtin: "fsPromises.mkstemp()",
    v24: null,
    v26: "26.14",
    status: "Experimental",
    note: "Solo crea archivos temporales. Para carpetas ya tenías fs.mkdtemp().",
    isNew: true,
  },
  {
    packages: ["jest", "vitest", "mocha", "ava", "sinon"],
    builtin: "node --test",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
    note: "Para tests unitarios. Si usas JSX, tests en navegador o muchos mocks de módulos, quédate con tu framework.",
  },
  {
    packages: ["minimist"],
    builtin: "util.parseArgs()",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
    note: "Para una CLI con subcomandos, commander sigue teniendo sentido.",
  },
  {
    packages: ["chalk", "kleur", "picocolors", "colorette", "ansi-colors"],
    builtin: "util.styleText()",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
    note: "Los colores hexadecimales (#ff5733) llegaron en Node 26.1.",
  },
  {
    packages: ["escape-string-regexp", "lodash.escaperegexp"],
    builtin: "RegExp.escape()",
    v24: "24.0",
    v26: "26.0",
    status: "Del lenguaje",
  },
  {
    packages: ["url-pattern", "urlpattern-polyfill"],
    builtin: "URLPattern",
    v24: "24.0",
    v26: "26.0",
    status: "Experimental",
  },
  {
    packages: ["glob", "fast-glob", "globby"],
    builtin: "fs.glob()",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
    note: "globby además respeta .gitignore. fs.glob no.",
  },
  {
    packages: ["rimraf", "del"],
    builtin: "fs.rm(ruta, { recursive: true, force: true })",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
  },
  {
    packages: ["mkdirp", "make-dir"],
    builtin: "fs.mkdir(ruta, { recursive: true })",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
  },
  {
    packages: ["node-fetch", "cross-fetch", "isomorphic-fetch"],
    builtin: "fetch()",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
  },
  {
    packages: ["nodemon"],
    builtin: "node --watch",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
  },
  {
    packages: ["ws"],
    builtin: "WebSocket",
    v24: "24.0",
    v26: "26.0",
    status: "Estable",
    note: "Solo el cliente. Para montar un servidor sigues necesitando ws.",
  },
];
