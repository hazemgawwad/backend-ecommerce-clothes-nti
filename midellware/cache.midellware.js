import NodeCache from 'node-cache';

const myCache = new NodeCache({ stdTTL: 600 });

export const cacheMiddleware = (duration) => (req, res, next) => {
    const key = `__express__${req.originalUrl || req.url}`;
    const cachedResponse = myCache.get(key);

    if (cachedResponse) {
        return res.json(cachedResponse); 
    } else {
        const originalJson = res.json;
        res.json = function (body) {
            myCache.set(key, body, duration);
            return originalJson.call(this, body);
        };
        next();
    }
};