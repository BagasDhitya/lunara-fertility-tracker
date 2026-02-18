export default defineNuxtRouteMiddleware((to) => {
  // Jangan redirect jika user sedang di /period
  if (to.path === "/period") return;

  const data = localStorage.getItem("cycleData");

  if (!data) return navigateTo("/period");
  if (data && to.path === "/") return navigateTo("/dashboard");
});
