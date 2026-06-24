export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-4">
          SFM Visualization
        </h1>
        <p className="text-center text-muted-foreground">
          Institutional analysis visualization for SFM Core
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Network Graphs</h2>
            <p className="text-sm text-muted-foreground">
              Interactive network visualization using React Flow
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Data Analytics</h2>
            <p className="text-sm text-muted-foreground">
              Rich charts and visualizations with Plotly.js
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">API Integration</h2>
            <p className="text-sm text-muted-foreground">
              Connected to SFM Core for real-time data
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
