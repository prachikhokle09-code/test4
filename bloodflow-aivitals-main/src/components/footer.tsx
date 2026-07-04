export function Footer() {
  return (
    <footer className="mt-10 border-t border-border py-6 px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()} <span className="font-semibold text-foreground">BloodIQ</span> · Predict. Prevent. Save Lives.
        </p>
        <p className="flex items-center gap-2">
          <span className="opacity-70">Built by</span>
          <span className="font-medium text-foreground">Team BloodFlow AI</span>
          <span className="hidden sm:inline opacity-70">— Vedashree Khokle · Shrutika · Aditi · Bhoomi</span>
        </p>
      </div>
    </footer>
  );
}
