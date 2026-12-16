import { PageSeo } from "../seo/PageSeo";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <main>
      <PageSeo
        title="Page not found | ResolveMeQ"
        description="The page you requested does not exist on resolvemeq.net."
        path="/404"
        noindex
      />
      <Container className="pt-12 pb-24 text-center">
        <p className="font-mono text-sm text-brand">404</p>
        <h1 className="type-page-title mt-3">This page is not here</h1>
        <p className="type-body mx-auto mt-4 max-w-md">
          The link may be old. Try the home page, docs, or pilot request.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">Home</Button>
          <Button to="/docs" variant="secondary">
            Docs
          </Button>
        </div>
      </Container>
    </main>
  );
}
