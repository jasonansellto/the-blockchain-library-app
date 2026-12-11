import { useEffect } from 'react';

export default function Accessibility() {
  useEffect(() => {
    document.title = 'Accessibility | The Blockchain Library';
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="mb-5 text-3xl font-bold sm:text-4xl">Accessibility</h1>
      <div className="space-y-7 text-base leading-relaxed">
        <p>We want The Blockchain Library to be usable by as many people as possible. We are working toward <a className="underline underline-offset-4" href="https://www.w3.org/TR/WCAG22/">WCAG 2.2 Level AA</a>. We have not yet verified conformance across the site.</p>
        <section aria-labelledby="accessibility-review">
          <h2 id="accessibility-review" className="mb-2 text-xl font-semibold">What we’re reviewing</h2>
          <p>There is a keyboard skip link to bypass the main navigation. We are reviewing keyboard navigation, screen-reader access and contrast in lessons and search.</p>
        </section>
        <section aria-labelledby="accessibility-feedback">
          <h2 id="accessibility-feedback" className="mb-2 text-xl font-semibold">Report an accessibility barrier</h2>
          <p>Email <a className="font-semibold underline underline-offset-4" href="mailto:contact@ansellpublishing.com?subject=Accessibility%20feedback%20%E2%80%93%20The%20Blockchain%20Library">contact@ansellpublishing.com</a> if something is hard to use or you need content in another format. If you can, include the page address, what you were trying to do and what got in the way.</p>
        </section>
        <p className="text-sm">Updated December 11, 2026.</p>
      </div>
    </section>
  );
}
