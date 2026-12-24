export function NotFound() {
  return (
    <div className="wrap grid min-h-[60vh] place-content-center justify-items-center py-20 text-center">
      <h1 className="h2">This page does not exist</h1>
      <p className="lede">The link may be old, or the address may have a typo.</p>
      <a href="/" className="btn btn-main mt-8">
        Go to the home page
      </a>
    </div>
  );
}
