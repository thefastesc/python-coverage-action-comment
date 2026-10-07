module.exports = {
  clearMocks: true,
  moduleFileExtensions: ['js', 'ts'],
  testMatch: ['**/*.test.ts'],
  // @actions/* v3+ are ESM-only — resolve via "import" condition and transform them
  resolver: '<rootDir>/jest.resolver.js',
  transform: {
    '^.+\\.ts$': ['ts-jest', {tsconfig: 'tsconfig.test.json'}],
    '^.+\\.js$': ['ts-jest', {useESM: true, tsconfig: 'tsconfig.test.json'}]
  },
  transformIgnorePatterns: ['node_modules/(?!(markdown-table|@actions|@octokit|universal-user-agent|before-after-hook)/)'],
  verbose: true
}
