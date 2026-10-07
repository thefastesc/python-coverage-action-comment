// @actions/* (core v3+, github v9+, and their deps) are ESM-only: their package
// "exports" only define an "import" condition, which Jest's CommonJS resolver
// can't resolve. Add the "import" condition for those packages only.
module.exports = (request, options) => {
  if (request.startsWith('@actions/')) {
    return options.defaultResolver(request, {
      ...options,
      conditions: [...(options.conditions ?? []), 'import']
    })
  }
  return options.defaultResolver(request, options)
}
