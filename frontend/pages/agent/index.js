import RequireAuth from '../../components/RequireAuth';
import Layout from '../../components/Layout';

export default function Agent() {
  return (
    <RequireAuth roles={['agent', 'admin']}>
      <Layout>
      <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
        <h1>Agent Portal</h1>
        <p>Search and book hotels with commission tracking.</p>
      </main>
      </Layout>
    </RequireAuth>
  );
}


