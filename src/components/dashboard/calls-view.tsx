
'use client';

import * as React from 'react';
import type { Call, CallStatus } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  CheckCircle2,
  Clock,
  FileText,
  Phone,
  User,
  XCircle,
} from 'lucide-react';
import { Separator } from '../ui/separator';

interface CallsViewProps {
  calls: Call[];
}

const statusIcons: Record<CallStatus, React.ElementType> = {
  Completed: CheckCircle2,
  'In Progress': Clock,
  Failed: XCircle,
};

const statusColors: Record<CallStatus, string> = {
  Completed: 'bg-green-500',
  'In Progress': 'bg-yellow-500',
  Failed: 'bg-red-500',
};

// A new component to render timestamp on client side only
function ClientOnlyTimestamp({ timestamp }: { timestamp: string }) {
  const [localeTimestamp, setLocaleTimestamp] = React.useState('');

  React.useEffect(() => {
    setLocaleTimestamp(new Date(timestamp).toLocaleString());
  }, [timestamp]);

  if (!localeTimestamp) {
    // You can return a placeholder here if you want
    return null;
  }

  return <>{localeTimestamp}</>;
}

export function CallsView({ calls }: CallsViewProps) {
  const [selectedCall, setSelectedCall] = React.useState<Call | null>(
    calls[0] || null
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone /> All Calls
          </CardTitle>
          <CardDescription>
            Select a call to view its details.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[calc(100vh-16rem)]">
            <div className="flex flex-col">
              {calls.map((call) => (
                <button
                  key={call.id}
                  className={cn(
                    'flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors border-b',
                    selectedCall?.id === call.id && 'bg-muted'
                  )}
                  onClick={() => setSelectedCall(call)}
                >
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold">{call.customerName}</p>
                    <p className="text-sm text-muted-foreground">
                      <ClientOnlyTimestamp timestamp={call.timestamp} />
                    </p>
                  </div>
                  <Badge
                    variant={
                      call.status === 'Completed'
                        ? 'default'
                        : call.status === 'Failed'
                          ? 'destructive'
                          : 'secondary'
                    }
                    className={cn(
                      'capitalize',
                      call.status === 'Completed' &&
                        'bg-accent text-accent-foreground'
                    )}
                  >
                    {call.status}
                  </Badge>
                </button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        {selectedCall ? (
          <>
            <CardHeader>
              <CardTitle className="flex justify-between items-start">
                <div className="space-y-1.5">
                  <p>Call Details</p>
                  <CardDescription>ID: {selectedCall.id}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {React.createElement(statusIcons[selectedCall.status], {
                    className: cn(
                      'size-5',
                      statusColors[selectedCall.status]
                        ?.replace('bg-', 'text-')
                        .replace('-500', '')
                    ),
                  })}
                  <span
                    className={cn(
                      'text-sm font-medium',
                      statusColors[selectedCall.status]
                        ?.replace('bg-', 'text-')
                        .replace('-500', '')
                    )}
                  >
                    {selectedCall.status}
                  </span>
                </div>
              </CardTitle>
              <Separator />
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[calc(100vh-18rem)] pr-4">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-primary">
                      <User /> Customer Information
                    </h3>
                    <p>
                      <strong>Name:</strong> {selectedCall.customerName}
                    </p>
                    <p>
                      <strong>Time:</strong>{' '}
                      <ClientOnlyTimestamp timestamp={selectedCall.timestamp} />
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-primary">
                      <FileText />
                      AI Summary
                    </h3>
                    <p className="text-muted-foreground bg-muted/50 p-3 rounded-md">
                      {selectedCall.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-primary">
                      <FileText />
                      Transcript
                    </h3>
                    <div className="text-sm text-muted-foreground whitespace-pre-wrap font-mono bg-slate-900 text-slate-100 p-4 rounded-md">
                      {selectedCall.transcript}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">
              Select a call to see details.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
