// TODO: Build a form here reading/writing to the SiteContent model
// (key/value pairs like "hero_heading", "stat_clients") so the homepage
// can pull dynamic content instead of hardcoded text in app/page.tsx.
export default function AdminContentPage() {
  return (
    <section className="min-h-screen px-6 pt-28 pb-12 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Site Content Editor</h1>
      <p className="text-gray-400">
        Not built yet. Plan: add input fields here for each SiteContent key
        (hero_heading, stat_clients, stat_stores, stat_happy_clients, etc.),
        save via a PUT /api/content route, then update app/page.tsx to fetch
        these values instead of using hardcoded text.
      </p>
    </section>
  );
}
