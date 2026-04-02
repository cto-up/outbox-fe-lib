/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Delivery status of an outbox message
 */
export enum OutboxMessageStatus {
    PENDING = 'pending',
    SENT = 'sent',
    FAILED = 'failed',
    DEAD = 'dead',
}
