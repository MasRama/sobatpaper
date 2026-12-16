import { defineConfig } from 'vitest/config';

// A git hook (pre-push runs `npm run verify`) exports GIT_DIR, GIT_INDEX_FILE and
// friends. Tests that build throwaway repositories in a temp directory would
// otherwise run git against the repository being pushed. Workers inherit this.
for (const name of Object.keys(process.env)) {
  if (/^GIT_(?:DIR|WORK_TREE|INDEX_FILE|OBJECT_DIRECTORY|ALTERNATE_OBJECT_DIRECTORIES|COMMON_DIR|PREFIX|NAMESPACE|QUARANTINE_PATH)$/.test(name)) {
    delete process.env[name];
  }
}

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/integration/**/*.test.ts'],
    testTimeout: 300_000,
  },
});
