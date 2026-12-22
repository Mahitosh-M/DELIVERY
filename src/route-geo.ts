export interface GeoPoint {lat:number;lng:number;}
export interface DeliveryLocation extends GeoPoint {confirmed:boolean;address?:string;placeId?:string;contactName?:string;phone?:string;alternate?:string;instructions?:string;reminderMinutes?:number;alertsEnabled?:boolean;timeWindow?:{from:string;to:string};}
export function deliveryLocation(value:unknown):DeliveryLocation|null {
 if(value===null||value===undefined)return null;const v=value as DeliveryLocation;if(!validPoint(v))throw new Error('Delivery location needs valid latitude and longitude');
 const result:DeliveryLocation={lat:v.lat,lng:v.lng,confirmed:v.confirmed===true,reminderMinutes:v.reminderMinutes??10,alertsEnabled:v.alertsEnabled!==false};
 if(!Number.isInteger(result.reminderMinutes)||result.reminderMinutes!<1||result.reminderMinutes!>120)throw new Error('Reminder must be 1–120 minutes');
 for(const key of ['address','placeId','contactName','phone','alternate','instructions'] as const)if(v[key]!==undefined){if(typeof v[key]!=='string'||v[key]!.length>1500)throw new Error('Invalid delivery location detail');result[key]=v[key]!.trim();}
 if(v.timeWindow){const time=/^([01]\d|2[0-3]):[0-5]\d$/;if(!time.test(v.timeWindow.from)||!time.test(v.timeWindow.to)||v.timeWindow.from>=v.timeWindow.to)throw new Error('Delivery window must start before it ends');result.timeWindow={from:v.timeWindow.from,to:v.timeWindow.to};}
 return result;
}
export function validPoint(value:unknown):value is GeoPoint {const p=value as GeoPoint;return !!p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&Math.abs(p.lat)<=90&&Math.abs(p.lng)<=180;}
