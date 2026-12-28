import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="section-card text-center text-text-primary">
      <h1 className="text-2xl font-bold">404 Not Found</h1>
      <p className="text-text-muted font-light">
        The page you’re looking for doesn’t exist. Go to the{" "}
        <Link to="/home" className="underline hover:opacity-70">
          Home
        </Link>{" "}
        page.
      </p>
    </main>
  );
}
