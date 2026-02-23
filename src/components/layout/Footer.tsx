export default function Footer() {
  return (
    <footer className="bg-[#1B4332] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-center">
        <h2 className="text-lg font-semibold">
          European B2B Food Tech Startup Tracker
        </h2>
        <p className="mt-2 text-sm text-gray-300">
          Tracking early-stage innovation across Europe
        </p>
        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} FoodTech Tracker. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
