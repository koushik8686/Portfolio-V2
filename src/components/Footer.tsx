const Footer = () => {
  return (
    <footer className="py-12 border-t-2 border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-muted-foreground text-lg">
            © {new Date().getFullYear()} Pinnu Koushik.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
