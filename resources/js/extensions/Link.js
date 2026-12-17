import Link from "@tiptap/extension-link";

export const CustomLink = Link.extend({
  addOptions() {
    return {
      ...this.parent?.(),
      openOnClick: true,
      linkOnPaste: true,
      autolink: true,
      protocols: [],
      HTMLAttributes: {},
    };
  },

  parseHTML() {
    return [
      ...(this.parent?.() ?? []),
      // Links without href but with an id are used as anchors.
      { tag: 'a[id]:not([href])' },
    ];
  },

  addAttributes() {
    return {
      href: {
        default: null,
      },
      id: {
        default: null,
      },
      target: {
        default: this.options.HTMLAttributes.target || null,
      },
      hreflang: {
        default: null,
      },
      rel: {
        default: null,
      },
      referrerpolicy: {
        default: null,
      },
      class: {
        default: null,
      },
      as_button: {
        default: null,
        parseHTML: element => element.getAttribute('data-as-button') === 'true' ? true : null,
        renderHTML: attributes => {
          // Only links shown as buttons get the attribute, "false" is never rendered.
          if (attributes.as_button !== true && attributes.as_button !== 'true') {
            return {}
          }

          return {
            'data-as-button': 'true',
          }
        }
      },
      button_theme: {
        default: null,
        parseHTML: element => element.getAttribute('data-as-button-theme'),
        renderHTML: attributes => {
          if (! attributes.button_theme) {
            return {}
          }

          return {
            'data-as-button-theme': attributes.button_theme,
          }
        }
      },
    };
  },
});
