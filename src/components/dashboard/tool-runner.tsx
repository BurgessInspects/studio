'use client';
import { useState, useTransition } from 'react';
import { useFormState } from 'react-dom';
import { runTool } from '@/app/actions';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Wrench, Loader2 } from 'lucide-react';

const toolExamples = {
  lookupAvailability: JSON.stringify(
    {
      date: '2024-08-15',
      time: '10:00',
      location: 'Anytown, USA',
    },
    null,
    2
  ),
  createPendingBooking: JSON.stringify(
    {
      date: '2024-08-15',
      time: '10:00',
      location: 'Anytown, USA',
      customerName: 'Test Customer',
      phoneNumber: '555-555-1212',
    },
    null,
    2
  ),
  sendBookingSummarySMS: JSON.stringify(
    {
      phoneNumber: '555-555-1212',
      bookingDetails: 'Your booking is confirmed for Aug 15 at 10:00 AM.',
    },
    null,
    2
  ),
};

type ToolName = keyof typeof toolExamples;

export function ToolRunner() {
  const [selectedTool, setSelectedTool] = useState<ToolName>('lookupAvailability');
  const [toolInput, setToolInput] = useState(toolExamples[selectedTool]);
  const [isPending, startTransition] = useTransition();

  const [state, formAction] = useFormState(runTool, {
    success: false,
    data: null,
    error: null,
  });

  const handleToolChange = (value: ToolName) => {
    setSelectedTool(value);
    setToolInput(toolExamples[value]);
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <form onSubmit={handleFormSubmit}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench /> Genkit Tool Runner
            </CardTitle>
            <CardDescription>
              Select a tool and provide its input as JSON to test the Genkit
              flows.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="toolName">Tool Name</Label>
              <Select
                name="toolName"
                value={selectedTool}
                onValueChange={(v) => handleToolChange(v as ToolName)}
                required
              >
                <SelectTrigger id="toolName">
                  <SelectValue placeholder="Select a tool" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lookupAvailability">
                    lookupAvailability
                  </SelectItem>
                  <SelectItem value="createPendingBooking">
                    createPendingBooking
                  </SelectItem>
                  <SelectItem value="sendBookingSummarySMS">
                    sendBookingSummarySMS
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="toolInput">Tool Input (JSON)</Label>
              <Textarea
                id="toolInput"
                name="toolInput"
                value={toolInput}
                onChange={(e) => setToolInput(e.target.value)}
                rows={10}
                className="font-mono"
                required
              />
              {state.error?.toolInput && (
                <p className="text-sm text-destructive">{state.error.toolInput[0]}</p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Run Tool
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Output</CardTitle>
          <CardDescription>The result from the tool will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="bg-slate-900 text-slate-100 p-4 rounded-md text-sm overflow-x-auto min-h-[200px]">
            {state.success
              ? JSON.stringify(state.data, null, 2)
              : state.error?._form
              ? `Error: ${state.error._form[0]}`
              : '// Waiting for tool execution...'}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
