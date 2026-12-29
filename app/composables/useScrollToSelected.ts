export const useScrollToSelected = (listElement: Ref<HTMLElement | undefined>, getSelectedId: () => string): void => {
  const scrollToSelected = (behavior: ScrollBehavior): void => {
    const list = listElement.value
    const item = list?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!list || !item) return
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
      top: item.offsetTop - (list.clientHeight - item.offsetHeight) / 2,
      behavior
    })
  }

  watch(getSelectedId, () => scrollToSelected('smooth'), { flush: 'post' })
  onMounted(() => scrollToSelected('instant'))
}
