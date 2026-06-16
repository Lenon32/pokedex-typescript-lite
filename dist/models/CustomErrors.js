export class APIError extends Error {
    constructor(message) {
        super(message);
        this.name = "APIError";
    }
}
export class LocalBoxError extends Error {
    constructor(message) {
        super(message);
        this.name = "LocalBoxError";
    }
}
