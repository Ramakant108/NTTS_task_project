


export const rateLimit = (limit, windowMs, request) => {
    return (req, res, next) => {
        const ip = req.ip;

        if (!request[ip]) {
            request[ip] = []
        }

        let now = Date.now()
        request[ip] = request[ip].filter(ts => now - ts < windowMs)

        if (request[ip].length >= limit) {
            res.status(429).send("no more request");
        }
        request[ip].push(now);
        next()
    }
}