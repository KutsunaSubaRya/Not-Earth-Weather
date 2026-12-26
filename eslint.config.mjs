import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({ ignores: ['.github/**'] }, {
  rules: {
    'func-style': ['error', 'expression'],
    'vue/max-attributes-per-line': ['error', { singleline: 5 }],
    'vue/singleline-html-element-content-newline': 'off'
  }
})
