import { MessageForm } from "@/components/chat/MessageForm";
import { ErrorBoundary } from "@/components/chat/ErrorBoundary";
import { TeacherPanel } from "@/components/chat/TeacherPanel";
import { TutorBox } from "@/components/chat/TutorBox";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <ErrorBoundary>
        <TutorBox/>
        <MessageForm />
        <TeacherPanel />
      </ErrorBoundary>
    </main>
  );
}