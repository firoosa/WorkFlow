import Sidebar from "../components/layout/Sidebar";

export default function Dashboard() {
  return (
    <Sidebar>
      <div className="space-y-8">

        <div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900">
            Office Dashboard
          </h1>
        </div>
      </div>
    </Sidebar>
  );
}