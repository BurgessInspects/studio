'use client';

import type { Booking, BookingStatus } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { CalendarCheck } from 'lucide-react';

interface BookingsViewProps {
  bookings: Booking[];
}

const statusColors: Record<BookingStatus, string> = {
  Pending: 'border-yellow-500/50 text-yellow-600',
  Confirmed: 'border-green-500/50 text-green-600',
  Cancelled: 'border-red-500/50 text-red-600',
};

export function BookingsView({ bookings }: BookingsViewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarCheck /> Pending Bookings
        </CardTitle>
        <CardDescription>
          A list of recent booking requests from the voice agent.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Requested Slot</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell className="font-medium">
                  {booking.customerName}
                </TableCell>
                <TableCell>{booking.customerPhone}</TableCell>
                <TableCell>
                  {booking.date} @ {booking.time}
                </TableCell>
                <TableCell>{booking.location}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant="outline"
                    className={cn('capitalize', statusColors[booking.status])}
                  >
                    {booking.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
