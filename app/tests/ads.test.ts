import {test} from 'node:test';
import assert from 'node:assert/strict';
import {adSenseConfig} from '../src/ads';
test('AdSense stays off until explicitly enabled with both real-format identifiers',()=>{
 const ids={VITE_ADSENSE_CLIENT:'ca-pub-1234567890123456',VITE_ADSENSE_SLOT:'1234567890'};
 assert.equal(adSenseConfig({}).enabled,false);
 assert.equal(adSenseConfig(ids).enabled,false);
 assert.equal(adSenseConfig({...ids,VITE_ADSENSE_ENABLED:'true'}).enabled,true);
 assert.equal(adSenseConfig({...ids,VITE_ADSENSE_ENABLED:'true',VITE_ADSENSE_CLIENT:'not-an-id'}).enabled,false);
 assert.equal(adSenseConfig({...ids,VITE_ADSENSE_ENABLED:'true',VITE_ADSENSE_SLOT:''}).enabled,false);
 assert.equal(adSenseConfig(ids).publisherValid,true);
});
