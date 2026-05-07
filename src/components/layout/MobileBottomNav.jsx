export default function MobileBottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-200 flex items-center justify-around lg:hidden z-50">

      <button className="text-indigo-600 font-semibold">
        Dashboard
      </button>

      <button className="text-slate-500">
        Chat
      </button>

      <button className="text-slate-500">
        Tasks
      </button>

      <button className="text-slate-500">
        Settings
      </button>
    </div>
  );
}