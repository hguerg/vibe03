import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from '@/components/layout/Layout';
import {
  HomePage,
  HorsesPage,
  HorseDetailPage,
  RacesPage,
  RaceDetailPage,
  SearchPage,
  NotFoundPage,
} from '@/pages';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="horses" element={<HorsesPage />} />
            <Route path="horses/:id" element={<HorseDetailPage />} />
            <Route path="races" element={<RacesPage />} />
            <Route path="races/:id" element={<RaceDetailPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
