import RequireAuth from '../../components/RequireAuth';
import Layout from '../../components/Layout';

export default function Partner() {
  return (
    <RequireAuth roles={['partner', 'admin']}>
      <Layout>
      <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
        <h1>Partner Portal</h1>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <a href="/properties" className="rounded-lg border border-gray-100 bg-white p-5 hover:shadow-sm">
            <div className="text-sm text-gray-500">Manage</div>
            <div className="text-xl font-semibold">Properties</div>
          </a>
          <a href="/pms/bookings" className="rounded-lg border border-gray-100 bg-white p-5 hover:shadow-sm">
            <div className="text-sm text-gray-500">View</div>
            <div className="text-xl font-semibold">Bookings</div>
          </a>
          <a href="/partner/analytics" className="rounded-lg border border-gray-100 bg-white p-5 hover:shadow-sm">
            <div className="text-sm text-gray-500">Analyze</div>
            <div className="text-xl font-semibold">Property KPIs</div>
          </a>
        </div>
      </main>
      </Layout>
    </RequireAuth>
  );
}


