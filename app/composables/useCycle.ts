import { computed } from "vue";

export function useCycle(store: any) {
  const nextPeriod = computed(() => {
    if (!store.lastPeriod) return null;
    const d = new Date(store.lastPeriod);
    d.setDate(d.getDate() + store.cycleLength);
    return d;
  });

  const ovulationDay = computed(() => {
    if (!nextPeriod.value) return null;
    const d = new Date(nextPeriod.value);
    d.setDate(d.getDate() - 14);
    return d;
  });

  const fertileWindow = computed(() => {
    if (!ovulationDay.value) return null;
    const start = new Date(ovulationDay.value);
    start.setDate(start.getDate() - 5);
    return { start, end: ovulationDay.value };
  });

  const currentPhase = computed(() => {
    if (!store.lastPeriod || !ovulationDay.value || !nextPeriod.value)
      return null;
    const today = new Date();

    if (
      today >= fertileWindow?.value!.start &&
      today <= fertileWindow?.value!.end
    )
      return "Fertile Window";
    if (today > ovulationDay.value && today < nextPeriod.value) return "Luteal";
    if (today >= nextPeriod.value) return "Menstrual";
    return "Follicular";
  });

  return {
    nextPeriod,
    ovulationDay,
    fertileWindow,
    currentPhase,
  };
}
