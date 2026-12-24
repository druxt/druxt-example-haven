<!-- What is inside it, as a link when there is an address, and with nothing
     around it when there is none. -->
<script>
import { internal, linkable } from '~/utils/haven'

export default {
  functional: true,
  props: {
    url: { type: String, default: '' },
  },
  render(h, { children, data, props: { url } }) {
    // Haven also has words for no address.
    if (!linkable(url) || url === 'No URL') return children
    return internal(url)
      ? h('NuxtLink', { ...data, props: { to: url } }, children)
      : h('a', { ...data, attrs: { ...data.attrs, href: url } }, children)
  },
}
</script>
