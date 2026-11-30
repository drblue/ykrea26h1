interface ViteTypeOptions {
	strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
	readonly VITE_API_BASEURL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
