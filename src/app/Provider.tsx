"use client";

import { ThemeProvider } from "@/components/theme-provider";
import store from "@/store/store";
import React from "react";
import { Provider } from "react-redux";
import { Toaster } from "sonner";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Provider store={store}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster position="top-left" richColors closeButton />
          {children}
        </ThemeProvider>
      </Provider>
    </>
  );
};

export default Providers;



// const Provider = () => {
//   return (
//     <div>Provider</div>
//   )
// }

// export default Provider