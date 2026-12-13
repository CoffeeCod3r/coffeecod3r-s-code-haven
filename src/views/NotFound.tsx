const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Tej strony nie ma. Kawa się wylała.</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Wróć na stronę główną
        </a>
      </div>
    </div>
  );
};

export default NotFound;
