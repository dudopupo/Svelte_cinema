export { requestOtp, signIn, signOut } from './api/auth';
export { default as AuthOtpForm } from './components/auth-otp-form.svelte';
export { default as AuthPhoneForm } from './components/auth-phone-form.svelte';
export { default as AuthPage } from './pages/auth-page.svelte';
export type { AuthOtpResponse, SignInPayload, SignInResponse, User } from './types';
export {
	authPhoneDigits,
	formatAuthPhone,
	isAuthPhoneValid,
	isOtpCodeValid,
	retrySeconds
} from './utils/auth';
