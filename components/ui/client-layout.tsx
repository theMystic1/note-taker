import ThemeProvider from "@/contexts/theme-context";

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return <ThemeProvider>{children}</ThemeProvider>;
};

export default ClientLayout;
