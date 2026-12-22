export type ApiErrorResponse = {
    data: {
        message: string;
        form?: {
            field: number;
            format?: boolean;
            length?: boolean;
        };
    };
    status: number;
}