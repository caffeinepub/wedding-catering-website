import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SubmissionInput {
    name: string;
    email: string;
    message: string;
    phone: string;
    guests: string;
    eventDate: string;
}
export interface Submission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
    guests: string;
    eventDate: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllSubmissions(): Promise<Array<Submission>>;
    submitContactForm(input: SubmissionInput): Promise<void>;
}
