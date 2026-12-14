/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OutboxMessage } from '../models/OutboxMessage';
import type { OutboxMessageStatus } from '../models/OutboxMessageStatus';
import type { CancelablePromise } from 'core-fe-lib/openapi/core/core/CancelablePromise';
import { OpenAPI } from 'core-fe-lib/openapi/core/core/OpenAPI';
import { request as __request } from 'core-fe-lib/openapi/core/core/request';
export class DefaultService {
    /**
     * List outbox messages. SUPER_ADMIN sees all tenants; ADMIN sees only their own tenant. Supports filtering by status and event_type.
     * @param status Filter by status (pending, sent, failed, dead)
     * @param eventType Filter by event type
     * @param tenantId Filter by tenant ID (SUPER_ADMIN only)
     * @param page
     * @param pageSize
     * @returns OutboxMessage List of outbox messages
     * @throws ApiError
     */
    public static listOutboxMessages(
        status?: OutboxMessageStatus,
        eventType?: string,
        tenantId?: string,
        page: number = 1,
        pageSize: number = 50,
    ): CancelablePromise<Array<OutboxMessage>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/admin-api/v1/outbox/messages',
            query: {
                'status': status,
                'event_type': eventType,
                'tenant_id': tenantId,
                'page': page,
                'page_size': pageSize,
            },
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Hard-delete an outbox message (any status). Requires ADMIN or above.
     * @param id Outbox message ID
     * @returns void
     * @throws ApiError
     */
    public static deleteOutboxMessage(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/admin-api/v1/outbox/messages/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                404: `Not found`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Reset a message to pending so the dispatcher will retry it immediately. Works on any status including dead, up to 20 attempts in all. Requires ADMIN or above.
     * @param id Outbox message ID
     * @returns OutboxMessage Message reset to pending
     * @throws ApiError
     */
    public static retryOutboxMessage(
        id: string,
    ): CancelablePromise<OutboxMessage> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/admin-api/v1/outbox/messages/{id}/retry',
            path: {
                'id': id,
            },
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                404: `Not found`,
                409: `The message had 20 attempts already, retries included`,
                500: `Internal server error`,
            },
        });
    }
}
