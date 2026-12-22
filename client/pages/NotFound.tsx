import { Navbar } from "@/components/portfolio/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main"
        className="wrap grid min-h-[70vh] place-content-center text-center"
      >
        <h1 className="section-title">This page isn't here</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The link may be old or mistyped. My work is on the home page.
        </p>
        <a href="/" className="btn btn-primary mx-auto mt-8">
          Go to the home page
        </a>
      </main>
    </>
  );
}
