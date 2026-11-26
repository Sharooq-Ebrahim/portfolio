import { profile } from "../data/portfolio";
export function Footer() {
  return (
    <footer className="page-shell footer">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <a href="#home">Back to top</a>
    </footer>
  );
}
