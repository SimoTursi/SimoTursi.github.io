import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="container-page py-32">
      <p className="eyebrow text-accent">404</p>
      <h1 className="heading-2 mt-4">This page does not exist.</h1>
      <div className="mt-8">
        <ButtonLink href="/" variant="primary" arrow="right">
          Go to the home page
        </ButtonLink>
      </div>
    </div>
  );
}
