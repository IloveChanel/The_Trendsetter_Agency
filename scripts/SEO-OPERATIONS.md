# SEO operations

Run `npm run build` to regenerate static product metadata, visible breadcrumbs and FAQ content, the catalog files and sitemap entries. The build uses only Node's standard library. Review the generated changes before committing them locally. Product descriptions and links come from the existing product pages and the catalog list in seo-build.mjs.

The scheduled GitHub Actions workflow runs at 03:00 UTC. It generates a review report and never rewrites published copy or sends outreach. Configure the repository secret GSC_SERVICE_ACCOUNT_JSON with a Google service account JSON and the repository variable GSC_PROPERTY with the exact Search Console property identifier. Grant that service account read access to the property and enable the Search Console API in its Google project. Without configuration, reporting exits without making requests. GitHub Actions usage is subject to the account's included quota and settings.

IndexNow is opt-in. Successful production deployment events trigger submission when the key is configured. Publish a valid key as a root-level file named KEY.txt containing that key, configure the INDEXNOW_KEY repository secret, then manually run the SEO monitoring workflow with indexnow selected after deployment. This notifies participating IndexNow engines about the sitemap URLs. Google does not offer a general-purpose indexing ping for ordinary product pages. Use Search Console for sitemap and indexing requests.

The site does not declare hreflang for machine-translated views without separately addressable, indexable language URLs. FAQ structured data does not guarantee rich results. Calculators use visitor-supplied assumptions and do not promise outcomes. The scope builder prepares an email for the visitor to review and send.
