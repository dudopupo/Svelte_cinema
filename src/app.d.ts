import type { User } from '$lib/modules/Auth';
import type { BookingStep } from '$lib/modules/Booking';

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
