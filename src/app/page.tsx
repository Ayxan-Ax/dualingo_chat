import { MessageForm } from "@/components/chat/MessageForm";
import { ErrorBoundary } from "@/components/chat/ErrorBoundary";
import { TeacherPanel } from "@/components/chat/TeacherPanel";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <ErrorBoundary>
        <MessageForm />
        <TeacherPanel />
      </ErrorBoundary>
    </main>
  );
}