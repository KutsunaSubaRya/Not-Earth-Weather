export default defineNuxtRouteMiddleware(({ query }) => {
  if (typeof query.body === 'string') return navigateTo(`/${query.body}`, { replace: true, redirectCode: 301 })
})
