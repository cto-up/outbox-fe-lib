/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OutboxMessageStatus } from './OutboxMessageStatus';
export type OutboxMessage = {
    id: string;
    /**
     * Identifies the kind of outbound call (e.g. trainer_session_feedback)
     */
    event_type: string;
    /**
     * HTTP endpoint that receives the POST
     */
    target_url: string;
    /**
     * Arbitrary JSON payload persisted at enqueue time
     */
    payload?: Record<string, any>;
    status: OutboxMessageStatus;
    /**
     * Number of delivery attempts made so far
     */
    attempts: number;
    /**
     * Maximum attempts before marking as dead
     */
    max_attempts: number;
    next_retry_at: string;
    /**
     * Error message from the last failed attempt
     */
    last_error?: string | null;
    sent_at?: string | null;
    tenant_id?: string | null;
    created_by?: string | null;
    created_at: string;
    updated_at: string;
};

