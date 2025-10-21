import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/500')({
  component: ServerErrorComponent,
});

function ServerErrorComponent() {
  return (
    <div style={{ padding: 10 }}>
      <h1>500: Server Error</h1>
      <p>Something went wrong on our end.</p>
      <a href="/">Go to the Home page</a>
    </div>
  );
}
