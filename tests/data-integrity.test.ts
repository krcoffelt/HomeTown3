import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { blogPosts, plannedBlogTopics } from "@/data/blog";
import { industries } from "@/data/industries";
import { locations } from "@/data/locations";
import { projects } from "@/data/projects";
import { allServices, services } from "@/data/services";
import { site } from "@/data/site";
import { coreRouteSeoEntries } from "@/lib/seo/routes";

function expectUnique(values: string[], label: string) {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  expect(duplicates, `${label} should be unique`).toEqual([]);
}

function stripHash(path: string) {
  return path.split("#")[0] ?? path;
}

function parseKeywordMonitoringRows() {
  const csv = readFileSync(join(process.cwd(), "docs/seo/keyword-monitoring.csv"), "utf8").trim();
  const [header, ...lines] = csv.split(/\r?\n/);

  return {
    header,
    rows: lines.map((line, index) => {
      const columns = line.split(",");

      if (columns.length !== 5) {
        throw new Error(`keyword-monitoring.csv row ${index + 2} should have 5 columns`);
      }

      const [cluster, keyword, location, priority, targetUrl] = columns;

      return { cluster, keyword, location, priority, targetUrl };
    })
  };
}

const serviceRoutes = allServices.map((service) => `/services/${service.slug}`);
const locationRoutes = locations.map((location) => `/locations/${location.slug}`);
const industryRoutes = industries.map((industry) => `/industries/${industry.slug}`);
const caseStudyRoutes = projects
  .filter((project) => project.problem && project.solution && project.result)
  .map((project) => `/case-studies/${project.slug}`);
const blogRoutes = blogPosts.map((post) => post.href);
const knownInternalRoutes = new Set([
  ...coreRouteSeoEntries.map((entry) => entry.path),
  ...serviceRoutes,
  ...locationRoutes,
  ...industryRoutes,
  ...caseStudyRoutes,
  ...blogRoutes
]);
const projectSlugs = new Set(projects.map((project) => project.slug));
const serviceSlugs = new Set(services.map((service) => service.slug));
const keywordMonitoring = parseKeywordMonitoringRows();

describe("content slugs", () => {
  it("keeps service, location, blog, industry, and project slugs unique", () => {
    expectUnique(services.map((service) => service.slug), "Service slugs");
    expectUnique(locations.map((location) => location.slug), "Location slugs");
    expectUnique(blogPosts.map((post) => post.slug), "Blog slugs");
    expectUnique(industries.map((industry) => industry.slug), "Industry slugs");
    expectUnique(projects.map((project) => project.slug), "Project slugs");
  });
});

describe("priority SEO routes", () => {
  it("keeps important services, industries, blogs, and core routes configured", () => {
    expect(Array.from(serviceSlugs)).toEqual(
      expect.arrayContaining([
        "website-design",
        "search-engine-optimization",
        "google-ads-management"
      ])
    );
    expect(industries.map((industry) => industry.slug)).toEqual(
      expect.arrayContaining([
        "construction-website-design-kansas-city",
        "home-services-website-design-kansas-city",
        "restaurant-website-design-kansas-city"
      ])
    );
    expect(blogPosts.map((post) => post.href)).toEqual(
      expect.arrayContaining([
        "/deck-contractor-website-design-kansas-city",
        "/website-builder-vs-custom-website-for-small-businesses"
      ])
    );
    expect(coreRouteSeoEntries.map((entry) => entry.path)).toEqual(
      expect.arrayContaining(["/", "/services", "/work", "/blog", "/contact"])
    );
  });
});

describe("required SEO fields", () => {
  it("requires service SEO fields", () => {
    for (const service of allServices) {
      expect(service.seoTitle, `${service.slug} seoTitle`).toBeTruthy();
      expect(service.seoDescription, `${service.slug} seoDescription`).toBeTruthy();
      expect(`${service.seoTitle} | ${site.brand.seoName}`.length, `${service.slug} rendered title length`).toBeLessThanOrEqual(60);
      expect(service.seoDescription!.length, `${service.slug} seoDescription length`).toBeLessThanOrEqual(160);
      expect(service.title, `${service.slug} title`).toBeTruthy();
      expect(service.shortDescription, `${service.slug} shortDescription`).toBeTruthy();
      expect(service.updatedAt, `${service.slug} updatedAt`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("requires location, blog, and industry SEO fields", () => {
    for (const location of locations) {
      expect(location.seoTitle, `${location.slug} seoTitle`).toBeTruthy();
      expect(location.seoDescription, `${location.slug} seoDescription`).toBeTruthy();
      expect(location.updatedAt, `${location.slug} updatedAt`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(location.faqItems.length, `${location.slug} FAQ items`).toBeGreaterThan(0);
    }

    for (const post of blogPosts) {
      expect(post.title, `${post.slug} title`).toBeTruthy();
      expect(post.href, `${post.slug} href`).toMatch(/^\//);
      expect(post.excerpt, `${post.slug} excerpt`).toBeTruthy();
      expect(post.publishedAt, `${post.slug} publishedAt`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.readingTime, `${post.slug} readingTime`).toBeTruthy();
      expect(post.targetKeywords.length, `${post.slug} targetKeywords`).toBeGreaterThan(0);
    }

    for (const industry of industries) {
      expect(industry.seoTitle, `${industry.slug} seoTitle`).toBeTruthy();
      expect(industry.seoDescription, `${industry.slug} seoDescription`).toBeTruthy();
      expect(`${industry.seoTitle} | ${site.brand.seoName}`.length, `${industry.slug} rendered title length`).toBeLessThanOrEqual(60);
      expect(industry.seoDescription.length, `${industry.slug} seoDescription length`).toBeLessThanOrEqual(160);
      expect(industry.updatedAt, `${industry.slug} updatedAt`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(industry.faqItems.length, `${industry.slug} FAQ items`).toBeGreaterThan(0);
    }
  });

  it("keeps project and case-study media complete", () => {
    for (const project of projects) {
      expect(project.featuredImageUrl, `${project.slug} featured image`).toMatch(/^\/images\//);
      expect(project.imageAlt, `${project.slug} featured image alt`).toBeTruthy();

      for (const image of project.galleryImages ?? []) {
        expect(image.url, `${project.slug} gallery image`).toMatch(/^\/images\//);
        expect(image.alt, `${project.slug} gallery image alt`).toBeTruthy();
        expect(image.label, `${project.slug} gallery image label`).toBeTruthy();
      }

      for (const metric of project.metrics ?? []) {
        expect(metric.value, `${project.slug} metric value`).toBeTruthy();
        expect(metric.label, `${project.slug} metric label`).toBeTruthy();
      }

      if (project.metrics?.length) {
        expect(project.measurementSource, `${project.slug} measurement source`).toBeTruthy();
      }

      if (project.testimonial) {
        expect(project.testimonial.quote, `${project.slug} testimonial quote`).toBeTruthy();
        expect(project.testimonial.name, `${project.slug} testimonial name`).toBeTruthy();
        expect(project.testimonial.role, `${project.slug} testimonial role`).toBeTruthy();
      }

      if (project.problem && project.solution && project.result) {
        expect(project.liveUrl, `${project.slug} live website`).toMatch(/^https:\/\//);
        expect(project.updatedAt, `${project.slug} updatedAt`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });
});

describe("configured internal links", () => {
  it("points service related links and planned blog topics to known internal routes", () => {
    const configuredLinks = [
      ...services.flatMap((service) => service.relatedLinks?.map((link) => link.href) ?? []),
      ...plannedBlogTopics.map((topic) => topic.target)
    ];

    for (const href of configuredLinks) {
      if (href.startsWith("#")) {
        expect(href, `${href} should be a valid same-page anchor`).toMatch(/^#[A-Za-z][A-Za-z0-9_-]*$/);
        continue;
      }

      expect(knownInternalRoutes.has(stripHash(href)), `${href} should be a known route`).toBe(true);
    }
  });

  it("points project and service references to known data records", () => {
    for (const service of services) {
      for (const slug of service.proofProjectSlugs ?? []) {
        expect(projectSlugs.has(slug), `${service.slug} proof project ${slug}`).toBe(true);
      }
    }

    for (const location of locations) {
      for (const slug of location.priorityServices) {
        expect(serviceSlugs.has(slug), `${location.slug} priority service ${slug}`).toBe(true);
      }
      for (const slug of location.relatedProjectSlugs ?? []) {
        expect(projectSlugs.has(slug), `${location.slug} related project ${slug}`).toBe(true);
      }
    }

    for (const industry of industries) {
      for (const slug of industry.proofProjectSlugs ?? []) {
        expect(projectSlugs.has(slug), `${industry.slug} proof project ${slug}`).toBe(true);
      }
    }
  });
});

describe("keyword monitoring targets", () => {
  it("points every tracked keyword to a known Hometown route", () => {
    expect(keywordMonitoring.header).toBe("cluster,keyword,location,priority,target_url");
    expect(keywordMonitoring.rows.length).toBeGreaterThan(100);

    for (const row of keywordMonitoring.rows) {
      expect(row.cluster, `${row.keyword} cluster`).toBeTruthy();
      expect(row.keyword, `${row.keyword} keyword`).toBeTruthy();
      expect(row.location, `${row.keyword} location`).toBeTruthy();
      expect(row.priority, `${row.keyword} priority`).toMatch(/^[1-4]$/);

      const url = new URL(row.targetUrl);
      expect(url.origin, `${row.keyword} target origin`).toBe(site.url);
      expect(knownInternalRoutes.has(stripHash(url.pathname)), `${row.keyword} target route`).toBe(true);
    }
  });

  it("keeps one target URL per tracked keyword phrase", () => {
    const normalizedKeywords = keywordMonitoring.rows.map((row) => row.keyword.trim().toLowerCase());
    expectUnique(normalizedKeywords, "Keyword monitoring phrases");
  });
});

describe("positioning alignment", () => {
  it("keeps the public service architecture focused on websites, SEO, and paid ads", () => {
    expect(services.map((service) => service.slug)).toEqual([
      "website-design",
      "search-engine-optimization",
      "google-ads-management"
    ]);
  });
});
