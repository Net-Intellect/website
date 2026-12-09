import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    name: z.string(),
    seoTitle: z.string().optional(), // browser tab title, if different from name
    order: z.number(),
    summary: z.string(),
    whoFor: z.array(z.string()),
    outcomes: z.array(z.string()),
    included: z.array(z.string()),
    proofPointClient: z.string(),
    proofPointQuote: z.string(),
    heroImage: z.string().optional(),
    // Shows the Microsoft Solutions Partner (AI Business Solutions) strip under the hero.
    microsoftPartner: z.boolean().optional(),
    offerings: z
      .array(
        z.object({
          group: z.string(),
          intro: z.string().optional(),
          items: z.array(
            z.object({
              name: z.string(),
              platform: z.string().optional(),
              summary: z.string(),
              features: z.array(z.string()).optional(),
              bestFor: z.string().optional(),
            }),
          ),
        }),
      )
      .optional(),
    // Service-specific offer replacing the default cybersecurity review button
    // (top of page and the blue band). href may be a site path or a mailto: link.
    cta: z
      .object({
        label: z.string(),
        href: z.string(),
        headline: z.string(),
        body: z.string(),
      })
      .optional(),
    relatedPage: z
      .object({
        title: z.string(),
        href: z.string(),
        blurb: z.string(),
      })
      .optional(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/testimonials" }),
  schema: z.object({
    client: z.string(),
    segment: z.enum(["Aged Care", "Community Health", "NDIS", "Manufacturing", "Wholesale & Distribution", "Winery", "Not-for-Profit", "Consultants", "Fire Protection", "General Business"]),
    attribution: z.string().optional(),
    // Path under public/, e.g. "images/clients/acme.png" — the client's own
    // logo, pulled from their current public website. Omit if none found.
    logo: z.string().optional(),
    tenure: z.string(),
    quote: z.string(),
    outcome: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
    summary: z.string(),
    // Optional picture at the top of the post and on the blog list: a path under public/, e.g. "/images/blog/x.jpg".
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/team" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    order: z.number(),
    bio: z.string().optional(),
    // Path under public/, e.g. "images/team/jane-smith.jpg". A placeholder picture shows when omitted.
    photo: z.string().optional(),
  }),
});

export const collections = { services, testimonials, blog, team };
