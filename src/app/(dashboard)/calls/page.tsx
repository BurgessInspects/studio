import { CallsView } from '@/components/dashboard/calls-view';
import { calls } from '@/lib/data';

export default function CallsPage() {
  // In a real app, you'd fetch this data from Firestore
  const callData = calls;

  return (
    <div className="h-full">
      <h1 className="text-3xl font-bold font-headline mb-6">Call Information</h1>
      <CallsView calls={callData} />
    </div>
  );
}
