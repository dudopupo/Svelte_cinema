import type { BaseResponse } from '$lib/common/api/types';
import type { User } from '$lib/modules/Auth';

export interface UpdateProfilePayload {
	firstname?: string;
	middlename?: string;
	lastname?: string;
	email?: string;
	city?: string;
}

export interface ProfileResponse extends BaseResponse {
	user: User;
}
