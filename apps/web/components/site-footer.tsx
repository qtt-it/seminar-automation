export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="container-page flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-display font-bold text-ink">MiniShop</span> · a demo store built as the system under test for a software testing seminar.
        </p>
        <p>Free shipping on orders from $100.</p>
      </div>
    </footer>
  );
}
