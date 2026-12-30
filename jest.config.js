module.exports = {
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['js', 'json', 'vue'],
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '^.+\\.js$': 'babel-jest'
  },
  moduleNameMapper: {
    '\\.(svg|png|jpg|scss|css)$': '<rootDir>/config/jest/fileStub.js'
  },
  testMatch: ['**/*.test.js'],
  transformIgnorePatterns: ['/node_modules/(?!(vuedraggable|vue-select|sortablejs)/)']
}
