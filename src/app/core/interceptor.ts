import { HttpInterceptorFn } from "@angular/common/http";


export const InterceptorPrueba: HttpInterceptorFn = (req, next) => {

    const token = 'eyJhbGciOiJFUzI1NiIsImtpZCI6IjdkNzVkMGY2LTlmY2ItNGY1ZC05ZWMwLWIxNTk5ZDg4YzFhMCIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL2pxYXpmdXhxeXpvZGVhZm1qaGd4LnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiI3ODY3NWUzMS1mZWZkLTRkNjgtODU2ZC03ODBiNGJkMzc2ZGYiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzk3NTMwOTY1LCJpYXQiOjE3OTc1MjczNjUsImVtYWlsIjoicGVwaXRvQGdtYWlsLmNvbSIsInBob25lIjoiIiwiYXBwX21ldGFkYXRhIjp7InByb3ZpZGVyIjoiZW1haWwiLCJwcm92aWRlcnMiOlsiZW1haWwiXX0sInVzZXJfbWV0YWRhdGEiOnsiZW1haWxfdmVyaWZpZWQiOnRydWV9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzk3NTI3MzY1fV0sInNlc3Npb25faWQiOiJmMmM3ZmE4Mi0xYjIwLTQxMWYtYTZmOS03MTJkZDk0Mzc5ODkiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.hvMqF2JMVT8FaFMloNDppeBHXeb5MOdYeHmk6m0sYHQLwAbVN2_koPcS1LyP3SekFNcoJ8liSNU5vZl0vortPw';

    const modifiedReq = req.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`,
            apikey: 'sb_publishable_SN4UQggOtsqmkT7GHz2Ijg_xiix8zJk'
        }
    });

    return next(modifiedReq);
};
