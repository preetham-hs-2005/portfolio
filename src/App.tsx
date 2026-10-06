import Home from './pages/Home';

export default function App({ initialMode }: { initialMode: 'light' | 'dark' }) {
  return <Home initialMode={initialMode} />;
}
