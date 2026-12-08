export default function MobileBar({ label }: { label: string }) {
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between gap-3 rounded-full bg-white/90 p-2 pl-5 shadow-xl backdrop-blur md:hidden">
      <p className="text-sm font-bold">{label}</p><a href="/#book" className="btn-main !px-5 !py-3 text-sm">Book</a>
    </div>
  );
}
