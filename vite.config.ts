import vike from "vike/plugin";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "node:path";

export default defineConfig(() => {
	const vueSettings = {
		languageServer: {
			enabled: true,
			typecheck: true,
			editor: true,
			lint: false,
			corsa: false,
			formatting: true,
			completion: true,
			references: true,
			diagnostics: false,
			codeActions: true,
			fileRename: true,
			foldingRanges: true,
			rename: true,
			inlayHints: false,
			hover: true,
			codeLens: false,
			signatureHelp: true,
			definition: true,
			crossFile: false,
			semanticTokens: true,
		},

		files: ["src/**/*.ts", "src/**/*.vue"],
		typeChecker: {
			enabled: true,
			servers: 4,
			tsconfig: resolve(import.meta.dirname, "./tsconfig.json"),
			corsaPath: resolve(
				import.meta.dirname,
				"./node_modules/@typescript/typescript-win32-x64/lib/tsc.exe",
        // uncomment the following line. the same shit happens
				// "./node_modules/@tsrs/win32-x64/tsrs.exe",
			),
		},
		basePath: import.meta.dirname,
	};
	return {
		plugins: [vike(), vue()],
		vue: vueSettings,
	};
});
