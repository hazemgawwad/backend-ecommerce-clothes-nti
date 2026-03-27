const cache =new Map();

export const setCache = (Key,data, durationInSeconds)=>{
    const expiresAt = Date.now() + (durationInSeconds*1000);
    cache.set(Key,{data,expiresAt});
};

export const getCache = (Key)=>{
    const cachedItem = cache.get(Key);
    if(!cachedItem) return null;
    if(Data.now()> cachedItem.expiresAt){
        cache.delete(Key);
        return null;
    }
    return cachedItem.data;
};