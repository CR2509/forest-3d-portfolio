export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030712] text-gray-200">
      <div className="text-center">
        <h1 className="text-2xl font-light text-white/90">404</h1>
        <p className="mt-2 text-sm text-[#10b981]/80">Page not found</p>
        <a href="/" className="mt-4 inline-block text-sm text-[#d4af37] hover:underline">
          Back home
        </a>
      </div>
    </div>
  );
}
