import { ComposeXApp } from '@/components/compose-x/app';

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <main className="flex-1">
        <ComposeXApp />
      </main>
    </div>
  );
}
