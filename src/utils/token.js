export function decodeToken(token){
    try{
        const payload = token.split(".")[1];
        const base64 = payload.replace(/-/g,"+").replace(/_/g,"/");
        const json = decodeURIComponent(atob(base64).split("").map((c)=>"%"+("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
    );
    return JSON.parse(json)
    } catch {
        return null;
    }
}

export function getTokenExpiry(token){
    const data = decodeToken(token);
    return data?.exp ? data.exp * 1000 : null;
}

export function isTokenExpired(token){
    const expiry = getTokenExpiry(token);
    return !expiry || expiry <= Date.now();
}