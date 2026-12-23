import type { Collection } from "tinacms";
import IconComponent from "../components/IconComponent";

export const GlobalConfigCollection: Collection = {
  name: "config",
  label: "Global Config",
  path: "src/content/config",
  format: "json",
  ui: {
    global: true,
  },
  fields: [
    {
      name: "seo",
      label: "General site config",
      type: "object",
      fields: [
        {
          name: "title",
          label: "Site title for SEO",
          type: "string",
          required: true,
        },
        {
          name: "description",
          label: "Site description for SEO",
          type: "string",
          required: true,
        },
        {
          name: "siteOwner",
          label: "Your Name, Company Name (Used in the footer",
          required: true,
          type: "string",
          ui: {
            defaultValue: "Your name here"
          },
        },
        // Add more settings here...
      ],
    },
    {
      name: "contact",
      label: "Leasing Contact (shown on every page)",
      type: "object",
      fields: [
        { name: "name", label: "Name", type: "string" },
        { name: "company", label: "Company", type: "string" },
        { name: "address", label: "Office Address", type: "string" },
        { name: "cell", label: "Cell", type: "string" },
        { name: "office", label: "Office Phone", type: "string" },
        { name: "officeExt", label: "Office Extension", type: "string" },
        { name: "email", label: "Email", type: "string" },
      ],
    },
    {
      name: "nav",
      label: "Site Navigation Menu (Reorder, Add, Remove)",
      type: "object",
      list: true,
      ui: {
        itemProps: (item) => {
          return {
            label: item.title
          };
        },
      },
      fields: [
        {
          name: "title",
          label: "Title of Nav Item",
          type: "string",
          required: true
        },
        {
          name: "link",
          label: "Path of the Nav Item",
          type: "string",
          required: false
        },
        {
          name: "subItems",
          label: "Sub Menu Items",
          type: "object",
          list: true,
          ui: {
            itemProps: (item) => {
              return {
                label: item.title,
              };
            },
          },
          fields: [
            {
              name: "title",
              label: "Title",
              type: "string",
              required: true,
            },
            {
              name: "link",
              label: "Link",
              type: "string",
              required: true,
            }
          ]
        }
      ]
    },
    {
      name: "contactLinks",
      label: "Contact Links",
      type: "object",
      list: true,
      ui: {
        itemProps: (item) => {
          return {
            label: item.title
          }
        },
      },
      fields: [
        {
          name: "title",
          label: "Title",
          type: "string"
        },
        {
          name: "link",
          label: "Link",
          type: "string"
        },
        {
          name: "icon",
          label: "Icon",
          type: "string",
          ui: {
            //@ts-ignore
            component: IconComponent
          }
        }
      ],
    }

    // Add other config fields here...
  ]
}
