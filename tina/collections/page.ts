import type { Collection } from "tinacms";

export const PageCollection: Collection = {
  name: "page",
  label: "Pages",
  path: "src/content/page",
  format: "mdx",
  ui: {
    router: ({ document }) => {
      return `/${document._sys.filename}`;
    },
  },
  fields: [
    {
      name: "title",
      label: "Title",
      type: "string",
      isTitle: true,
      required: true
    },
    {
      name: "description",
      label: "SEO Description",
      description: "Used for the page meta description and social share text (~150-160 chars).",
      type: "string",
      ui: { component: "textarea" },
    },
    {
      name: "heroImage",
      label: "Hero / Social Image",
      description: "Image used for social sharing (OpenGraph/Twitter).",
      type: "image",
    },
    {
      name: "tagline",
      label: "Tagline",
      type: "string",
      ui: { component: "textarea" },
    },
    {
      name: "keyFacts",
      label: "Key Facts",
      type: "object",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.value || "Fact" }) },
      fields: [
        { name: "value", label: "Value", type: "string" },
        { name: "label", label: "Label", type: "string" },
      ],
    },
    {
      name: "body",
      type: "rich-text",
      isBody: true,
      templates: [
        {
          name: "img",
          label: "Image",
          ui: {
            itemProps: (item) => {
              return { label: item?.alt || "Image" };
            },
          },
          fields: [
            {
              name: "src",
              label: "Image Source",
              type: "image",
            },
            {
              name: "alt",
              label: "Alt Text",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "blocks",
      label: "Blocks",
      type: "object",
      list: true,
      templates: [
        {
          name: "content",
          label: "Content",
          ui: {
            itemProps: (item) => {
              const text = item?.body?.children?.[0]?.children?.[0]?.text;
              return { label: text ? (text.length > 30 ? text.slice(0, 30) + "..." : text) : "Content" };
            },
          },
          fields: [
            {
              name: "body",
              label: "Body",
              type: "rich-text",
            },
          ],
        },
        {
          name: "image",
          label: "Image",
          ui: {
            itemProps: (item) => {
              return { label: item?.src || "Image" };
            },
          },
          fields: [
            {
              name: "src",
              label: "Image Source",
              type: "image",
            },
            {
              name: "alt",
              label: "Alt Text",
              type: "string",
            },
          ],
        },
        {
          name: "heading",
          label: "Heading",
          ui: {
            itemProps: (item) => {
              return { label: item?.title || "Heading" };
            },
          },
          fields: [
            {
              name: "title",
              label: "Title",
              type: "string",
            },
          ],
        },
        {
          name: "html",
          label: "HTML Code",
          ui: {
            itemProps: (item) => {
              return { label: "HTML Code" };
            },
          },
          fields: [
            {
              name: "code",
              label: "Code",
              type: "string",
              ui: {
                component: "textarea",
              },
            },
          ],
        },
      ],
    }
  ]
}
