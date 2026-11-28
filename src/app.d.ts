import type { BookingStep } from '$lib/modules/Booking';
import type { User } from '$lib/modules/Auth';

declare global {
	namespace App {
		interface Locals {
			user: User | null;
		}
		interface PageData {
			user?: User | null;
		}
		interface PageState {
			bookingStep?: BookingStep;
		}
	}
}

export {};
