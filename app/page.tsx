export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1170px] px-4 py-12 sm:px-0">
      <div className="rounded-[12px] border border-[#e5e5e5] bg-[#f5f5f5] p-8 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d37643]">
          Phase 1
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.06em] text-[#202c46]">
          App shell ready
        </h1>
        <p className="mt-3 text-base text-[#202c46]/70">
          Header and footer are now aligned with the shared storefront
          structure.
        </p>
      </div>
    </div>
  );
}
