import "./App.css";
import React from "react";
import RoutesPages from "./Routes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
//   {
//   defaultOptions: {
//     queries: {
//       staleTime: 5 * 60 * 1000, // 5 minutes
//       cacheTime: 10 * 60 * 1000, // 10 minutes
//       refetchOnWindowFocus: false,
//     },
//   },
// }

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <RoutesPages />
        <ToastContainer />
      </QueryClientProvider>
    </>
  );
}

export default App;
