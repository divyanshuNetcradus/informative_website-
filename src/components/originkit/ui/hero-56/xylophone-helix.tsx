/* eslint-disable */
// @ts-nocheck
"use client";

import * as React from "react";
import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { jsx, jsxs } from "react/jsx-runtime";

var Gt = useEffect;
var Ze = useRef;
var Dr = useState;
var Ir = useMemo;
var mr = useCallback;
var Y = jsx;
var Re = jsxs;

var Yt=640,$t=3072,fA=[.09999996423721313,.19999998807907104,1.2510347366333008],$e=[1.6,.55,1],BA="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cQJjAmICcQJuAHwCcQJsAG4AYQJiAlICbgJtAmgAagBuAmgAagBvAm4CnwGPAUsAnwGuAa8BnwFLAEkAvgGwAa8BvgGvAb0BvgHMAc0BvgG9AcwBCgExAAkBCgEJARkBCgELATEACgEZAQsBOAE5ASoBJgE1ATYBSAE5ATgBvAG9Aa4BvAHMAb0BuQG4AcgBuQGqAbgBuQGrAaoBuQG6AasBqQGoAbgBqQG4AaoBnAGqAasBnAGbAaoBnAFHAJsBnAGNAUcAnAGdAY0BlwGYAUEAlwGmAZgBlwFBAJYBlwGWAaYBpwGoAZgBpwGYAaYBEAIAAg8CAgIRAgMCDgIAAv8BDgIPAgACGwIqAisCSAJJAjoCswHCAbQBswG0AaQBowGzAaQB0AHRAcIB0AHCAcEB/gEOAv8B/gENAg4CBwEWAQgBBwEtAPsABwEIAS0ABwH7AAYBBwEGARYBBAH5APcABAEFAfkABAETAQUBEgETAQQBFAEFARMBFAEiASMBFAETASIBFAEjASQBFAEkARUBFAEGAQUBFAEVAQYBMgEkASMBMgEzASQBMgFCATMBMgFBAUIB5AACAAQA5AAEAAYApQGWAaQBpQGkAbQBpQGmAZYBpQG0AaYBGwEcAQwBGwEqARwBGwEMARoBGwEaASoBPAEtASwBPAEsATsBPAE9AS0BPAFLAT0BHgEOAR0BHgEsAS0BHgEdASwBTQE+AT0BTQEYAD4BTAE9AUsBTAFbAU0BTAFNAT0B6QDoAAwA6QDaAOgA6QAMAOoA6QDqANoACgDoAPEACgAMAOgA2ADnANkA2ADZALcAuAC3ANkAuADZANoAuADaALkAZgF0AHABZgFlAXQAZgFwAXUAZgFWAWUBnQCNAJwAnQCcAKsAWgFbAUwBWgFMAUsBggByAYEA7gDfAO0A7gASABQA7gDtABIA7gAUABYA7gAWAO8AugDbALsAugC7AKsAugCrALkAugDaANsAugC5ANoA3gDtAN8A3gDdAO0AvAC7AN0AvADdAN4AcgJjAnECcgJxAnwCZAJUAmMCZAJjAnICZAJyAnMCZAJzAk0AfgJNAHMCfgJyAnwCfgJzAnICGAIXAicCJQIkAjMCJQIzAjQCJQImAhcCFgIlAhcCFgIVAiQCFgIkAiUCFAIkAhUCyQHIAdgByQG5AcgByQG6AbkB1gHGAdUB1gHVAeQB1gHkAeUB5gHlAfUB5gHWAeUBMQIwAkACMQJAAjICPwJAAjACQQIyAkACQQIzAjICZgBoAG0CZgBtAnoCTgJAAj8CbAJcAmsCbAJrAnoCbAJ6Am0CagJ2AmsCagJ0AnYCagJpAnQCagJrAlwCeAJ6AmsCeAJrAnYCQgJRAlICQgJSAkMCQgJDAjMCQgIzAkECQgJBAlECUwJSAmICUwJiAmMCUwJjAlQCRAI0AkMCRAJDAlICRAJSAlMCRAJFAjYCRAJUAkUCRAJTAlQCcAJxAmICcAJiAmECcAJsAHECcAJqAGwAcAJvAmoAYAJRAl8CYAJvAnACYAJwAmECYAJSAlECYAJhAlICYAJfAm4CYAJuAm8CoQFNAJEBoQGwAU0AoAGPAZ8BoAGfAa8BoAGRAY8BoAGhAZEBoAGvAbABoAGwAaEBRAE2ATUBRAFFATYBRAFUAUUBVQFUAWQBVQFkAVYBRgE2AUUBRgFFAVQBRgFUAVUBRgFVAVYBKQEqARoBKQE4ASoBKQEoATgBKQEZASgBKQEaARkBJwE2ASgBJwEmATYBJwEoARkBgACBAHUAcQF1AIEAcQGBAHIBaAFZAVgBaAF1AHEBaAFaAVkBaAFxAXIBSQFYAVkBSQE5AUgBngGfAUkAngGuAZ8BngFJAI0BngGNAZ0BuwGrAboBuwHKAbwBuwHJAcoBuwG6AckBywHMAbwBywG8AcoBmgGbAYkBmgGJAZkBmgGqAZsBmgGpAaoBmgGZAagBmgGoAakB1AHVAcYB1AHGAcUB1AHkAdUB8AH+Af8B8AHvAf4B8AH/AQAC8QEAAvIB8QHyAeIB8QHwAQAC8QHiAfABAQLyAQACAQIAAhACAQIQAhECAQIRAgICLAIrAjoCHwIRAhACDAL9AfwBDAIbAg0CDAL+Af0BDAINAv4BHAIbAisCHAINAhsCVwJmAmcCVwJnAlgCVwJYAkkCVwJJAkgCVgJmAlcCVgJXAkgCGgIbAgwCGgIqAhsCOQI6AioCOQJIAjoClQE9AIcBlQGjAaQBlQGkAZYBlQE/AD0AlQGWAT8A7gH9Af4B7gH+Ae8B7gH8Af0BzwHQAcEBJQEWARUBJQEVASQBJQEmARYBAwEEAfcAAwESAQQBAwH3AMEAAwHBABIBbAHBAHYAUAFBAUABUAFRAUIBUAFCAUEBYgFyAGMBYgFjAVQB0gHCAdEBDwEOAR4BDwE3ADUADwE1AA4BDwE5ADcADwEQATkALgEtAT0BLgEeAS0BdAEYAGsBdAGEABgAEQEBARABEQEQASABEQEYAAEBEQEgARgALwE+ARgALwEYACABLwE9AT4BLwEuAT0BXAFNAVsBXAFrARgAXAEYAE0BqgC5AKsAZwFYAWYBZwFmAXUAZwFoAVgBZwF1AGgBVwFIAVYBVwFWAWYBVwFmAVgBVwFYAUkBVwFJAUgBrACrALsArACdAKsArACeAJ0AaQFoAXIBaQFaAWgBkACeAJ8AvQDeAN8AvQC8AN4AVQJUAmQCVQJGAkUCVQJFAlQCVQJNAEYCVQJkAk0A6wH6AewB6wHbAeoB6wH5AfoB6wHqAfkBCAL6AfkBCAIXAhgCCAIWAhcCBAL1AQMC6QH5AeoB6QHqAdsBBQL1AQQC8wHyAQEC8wEBAgIC8wEDAvQB8wECAgMC8wH0AeUB8wHlAeQBxwHWAcgBxwHGAdYBxwHIAbgBxwG4AcYB5wHoAdgB5wHYAeYB5wHmAfUB1wHYAcgB1wHmAdgB1wHIAdYB1wHWAeYBIgIxAjICIgIhAjACIgIwAjECPgJOAj8CPgI/AjACUAJfAlECUAJRAkECTwJfAlACTwJAAk4CTwJBAkACTwJQAkECXQJOAlwCXQJcAmwCWwJqAlwCLwAtAAkBLwAJATEANQI0AkQCNQImAiUCNQIlAjQCNQJEAjYCNQInAiYCNQI2AicCQwFEATUBQwFRAVIBQwFCAVEBNwE2AUYBNwFGATgBNwEoATYBNwE4ASgBRwFGAVYBRwE4AUYBRwFWAUgBRwFIATgBGAEmAScBGAEJAQgBGAEZAQkBGAEnARkBfwB+AI0AfwBwAXQAfwB0AH4AfwB1AHABfwCAAHUASgFJAVkBSgFZAVoBSgFaAUsBSgE8ATsBSgFLATwBOgEsASsBOgE7ASwBOgE5AUkBOgFKATsBOgFJAUoBOgErASoBOgEqATkBrQG8Aa4BrQGuAZ4B2QHLAcoB2QHYAegB2QHoAekB2QHKAckB2QHJAdgBtQGnAaYBtQG2AacBtQGmAbQBtQG0AcQBtQHEAcUBtQHFAbYBtwHFAcYBtwG2AcUBtwG4AagBtwHGAbgBtwGoAacBtwGnAbYB0wHiAdQB0wHFAcQB0wHUAcUB4wHkAdQB4wHyAfMB4wHzAeQB4wHiAfIB4wHUAeIBOwIsAjoCaAJYAmcCaAJZAlgCaAJnAmQAaAJkAHQCaAJ0AmkCHgIPAg4CHgIQAg8CHgIfAhACIAIhAhECIAIRAh8CIAIwAiECHQIeAg4CHQIOAg0CHQINAhwCHQIrAiwCHQIcAisCZQJ1AV4AZQJWAnUBZQJeAGYCZQJmAlYCRwI4AnUBRwJ1AVYCRwJWAkgCRwJIAjkCRwI5AjgCCwL8AXUBCwJ1ARoCCwIMAvwBCwIaAgwCKQJ1ATgCKQIaAnUBKQIqAhoCKQI5AioCKQI4AjkClAGVAYcBlAGjAZUBOwB1AZMBOwCUAYcBOwCTAZQB3wHRAdAB3wHgAdEB3wHvAeAB3wHuAe8BNAEkATMBNAElASQBNAEzAUIBNAFCAUMBNAFDATUBNAE1ASYBNAEmASUBPwHBAE4BPwEwAcEAIQESAcEAIQHBADABIQEiARMBIQETARIBMQEiASEBMQEhATABMQE/AUABMQEwAT8BMQEjASIBMQEyASMBMQFBATIBMQFAAUEBXQFOAcEAXQHBAGwBYAFRAVABYAFSAVEB5QDkAAYA5QAGAAgAtQDWALYA1QDUAOQA1QC1ALQA1QDWALUA1QDkAOUA1QDlANYAswC0AKQAswDVALQAswDUANUA4wACAOQA4wDkANQA4wAAAAIA4wDUANMApQCkALQApQCWAKQApQC0ALUApQCXAJYAbwFyAGIBUwFSAWIBUwFDAVIBUwFEAUMBUwFUAUQBUwFiAVQB4QHwAeIB4QHiAdMB4QHTAdIB4QHvAfAB4QHgAe8B4QHRAeAB4QHSAdEBwwHEAbQBwwG0AcIBwwHCAdIBwwHTAcQBwwHSAdMBHwEeAS4BHwEQAQ8BHwEPAR4BHwEgARABHwEvASABHwEuAS8BogCxABgAsACxAKIAcwFyAYIAcwFpAXIBqQC3ALgAqQC4ALkAqQC5AKoArQCeAKwArQC8AL0ArQC7ALwArQCsALsAjwCeAJAAjwCAAH8AjwCBAIAAjwCQAIEA3QHOAc0B3QHsAU0A3QFNAM4BvwG+Ac0BvwHNAc4BvwGwAb4BvwFNALABvwHOAU0A+wHsAfoB+wH6AQoC+wFNAOwB+wEKAk0ANwJGAk0ANwJFAkYCNwI2AkUCKAIYAicCKAInAjYCKAI2AjcCKAI3Ak0ACQL6AQgCCQIIAhgCCQIKAvoBCQIYAgoCBgIVAhYCBgIUAhUCBgIFAhQC+AEIAvkB+AH5AekB+AHpAegB2gHpAdsB2gHbAcwB2gHMAcsB2gHLAdkB2gHZAekB9gHoAecB9gEFAgYC9gH1AQUC9gHnAfUBIwIiAjICIwIyAiQCIwIkAhQCEwIUAgUCEwIFAgQCEwIjAhQCEwIiAiMCEwIEAgMCEwIhAiICTQJcAk4CTQJOAj4CTQJbAlwCLgIfAh4CLgIgAh8CXgJsAm0CXgJdAmwCXgJfAk8CXgJPAk4CXgJOAl0CXgJuAl8CXgJtAm4CWgJpAmoCWgJqAlsCWgJoAmkCWgJZAmgCFwEYAQgBFwEmARgBFwEIARYBFwEWASYBjgCNAJ0AjgB/AI0AjgCPAH8AjgCdAJ4AjgCeAI8ArAGeAZ0BrAGtAZ4BrAGrAbsBrAG7AbwBrAG8Aa0BrAGcAasBrAGdAZwBsgGxAcEBsgGzAaMBsgHBAcIBsgHCAbMBogGjAZQBogGUAZMBogGyAaMBogGxAbIBogGTAXUBogF1AbEBwAHPAcEBwAHBAbEBwAF1Ac8BwAGxAXUB3gHQAc8B3gHfAdAB3gHPAXUB3gHuAd8BTwFQAUABTwE/AU4BTwFAAT8B5gDlAAgA5gAIAPEA5gDxAOcApwC1ALYApwC2ALcAlADBAKMAlACjAKQAsgDBANMAsgCjAMEAsgDTANQAsgDUALMAsgCkAKMAsgCzAKQA4gAAAOMA4gDjANMA4gDBAAAA4gDTAMEApgCXAKUApgClALUApgC1AKcAYQFiAVIBYQFSAWAB8AD1ABgA8AAYAOEA8ADvAPUA8ADhAO8AwAAYALEAwADhABgAwACxALAAkQCQAJ8AkQCCAIEAkQCBAJAAoACRAJ8AagFcAVsBagFrAVwBagFpAXMBagF0AWsBagFzAXQBagFbAVoBagFaAWkBkwAYAIQAkwCiABgAfAB9AHIA3AHrAewB3AHsAd0B3AHdAc0B3AHbAesB3AHNAcwB3AHMAdsBGQIKAhgCGQIYAigCGQJNAAoCGQIoAk0ABwIWAggCBwIIAvgBBwIGAhYCBwL4AQYC9wH4AegB9wEGAvgB9wHoAfYB9wH2AQYCEgIDAhECEgITAgMCEgIRAiECEgIhAhMCPQJNAj4CPQI+Ai4CLQIuAh4CLQI8Aj0CLQI9Ai4CLQI7AjwCLQIsAjsCLQIdAiwCLQIeAh0CLwIuAj4CLwIgAi4CLwI+AjACLwIwAiACSgI8AjsCSgJZAloCSgJJAlgCSgJYAlkCSgI6AkkCSgI7AjoC7QF1AfwB7QHeAXUB7QH8Ae4B7QHuAd4BXgFdAWwBXgFOAV0BXgFPAU4BXgFQAU8B1wDnANgA1wDmAOcA1wDYALcA1wC3ALYA1wC2ANYA1wDWAOUA1wDlAOYAhQCUAIYAhQB2AMEAhQDBAJQAlQCUAKQAlQCGAJQAlQCkAJYAhwCVAJYAhwCGAJUAhwCWAJcAhwCXAIgAhwCIAHkAhwB5AHgAcAB5AG4BcAB4AHkAcABuAWABcQBgAW4BcQBhAWABcQB5AHoAcQBuAXkAcQBvAWIBcQBiAWEB4ADvAOEA4ADhAMAA4ADuAO8A4ADfAO4AkgCiAJMArgCtAL0ArgCfAJ4ArgCeAK0ArwCwAKAArwCuAL0ArwCgAJ8ArwCfAK4AjACNAH0ATAJbAk0CTAJNAj0CdwBsAXYAdwB2AIUAdwCFAIYAdwCGAIcAdwCHAHgAmACXAKYAmACmAKcAmACZAIoAmACIAJcAqAC3AKkAqACpAJkAqACnALcAqACYAKcAqACZAJgAXwFgAVABXwFwAGABXwFQAV4BvwDAALAAvwDgAMAAvwDfAOAAoQCgALAAoQCwAKIAoQCiAJIAoQCRAKAAoQCSAJEAgwBzAYIAgwCCAJEAgwCRAJIAgwCEAHQBgwB0AXMBgwCTAIQAgwCSAJMAvgC9AN8AvgCvAL0AvgDfAL8AvgCwAK8AvgC/ALAAmwCcAI0AmwCNAIwAmwCrAJwAmwCqAKsAmwCpAKoASwJaAlsCSwJbAkwCSwI8AkoCSwJKAloCSwI9AjwCSwJMAj0CbQF4AHAAbQF3AHgAbQFfAV4BbQFwAF8BbQFeAWwBbQFsAXcAewBxAHoAewBvAXEAewByAG8BewB8AHIAiwB9AHwAiwCMAH0AiwB8AHsAiwB7AIoAiwCKAJkAiwCbAIwAiQCYAIoAiQB7AHoAiQCKAHsAiQCIAJgAiQB6AHkAiQB5AIgAmgCZAKkAmgCLAJkAmgCpAJsAmgCbAIsASwAUABIASwASAEkASwAWABQASwCPARYA+wB0AmQA+wBkACsA+wB2AnQC+wAtAHYCiwEMAIkBiwEOAAwAiwFHAPMAiwHzAA4AXgDBAPcAXgB1AcEAXgD3APkAXgD5AGAAKQBgAPkAKQBiAGAAKQArAGQAKQBkAGIAPQAGAAQAPQA/AAYAPQAEAAIAPQACAIcBCAAGAD8ACAA/AEEACABBAEMACABDAPEAagBoAP0AagD9AP8AagA1AGwAagD/ADUAkQEWAI8BkQH1ABYAkQFNABgAkQEYAPUAjQHzAEcAjQEQAPMAjQFJABIAjQESABAANwBsADUANwBuAGwANwA5AHwCNwB8Am4ACgDxAEMACgBDAEUACgCJAQwACgBFAIkBfgJ8AjkAfgI5AAEBfgIYAE0AfgIBARgAZgD9AGgAZgAzAP0AZgB6AjEAZgAxADMALwB2Ai0ALwB4AnYCLwAxAHoCLwB6AngCOwCHAQIAOwACAAAAOwDBAHUBOwAAAMEA";function dA(){let A=atob(BA),r=new Uint8Array(A.length);for(let s=0;s<A.length;s++)r[s]=A.charCodeAt(s);let n=Yt*3,a=new Int16Array(r.buffer,0,n),l=new Int16Array(r.buffer,n*2,n),g=new Uint16Array(r.buffer.slice(n*4,n*4+$t*2)),o=new Float32Array(n),i=new Float32Array(n),f=[1/0,1/0,1/0],v=[-1/0,-1/0,-1/0];for(let s=0;s<Yt;s++){for(let d=0;d<3;d++){let w=a[s*3+d]/32767*fA[d]*$e[d];o[s*3+d]=w,w<f[d]&&(f[d]=w),w>v[d]&&(v[d]=w)}let h=l[s*3]/32767/$e[0],m=l[s*3+1]/32767/$e[1],C=l[s*3+2]/32767/$e[2],p=Math.hypot(h,m,C)||1;h/=p,m/=p,C/=p,i[s*3]=h,i[s*3+1]=m,i[s*3+2]=C}return{positions:o,normals:i,indices:g,boxMin:f,boxMax:v,width:v[0]-f[0],halfLength:Math.max(Math.abs(f[2]),v[2])}}var ge={spacing:2.2,pitch:.62,innerClearance:1.1,thetaOffset:Math.PI,fit:1.9,tintWrap:10},Pt={sensitivity:.005,lerp:5},kt=.3,Bt=45,et=5,Jt=8,ye={simRes:128,curlStrength:.2,splatRadius:.6,splatForce:20,pressureIterations:1,velocityDissipation:.93,pressureDissipation:.97,idleSleepAfter:2.5},Ot=.28,gA=.6,vA=.9*1.5,EA=3,Xt=.25,mA=1/20,tt=200,CA=8,wA=3,zt=.5,pA=3,eA=`
vec3 srgbToLinear(vec3 c) {
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
}
`,Wt=`
precision highp float;
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,hA=`
precision highp float;
uniform vec3 u_color;
varying vec2 vUv;
${eA}
void main() {
    float t = smoothstep(0.0, 1.0, vUv.y * 0.6 + vUv.x * 0.4);
    vec3 floorColor = u_color;
    vec3 topColor = u_color;
    vec3 color = mix(floorColor, topColor, t);
    gl_FragColor = vec4(linearToSrgb(color), 1.0);
}
`,RA=`
precision highp float;
uniform sampler2D u_tSource;
uniform vec2 u_step;
varying vec2 vUv;
void main() {
    vec4 sum = texture2D(u_tSource, vUv) * 0.2270270270;
    sum += (texture2D(u_tSource, vUv + u_step * 1.3846153846)
          + texture2D(u_tSource, vUv - u_step * 1.3846153846)) * 0.3162162162;
    sum += (texture2D(u_tSource, vUv + u_step * 3.2307692308)
          + texture2D(u_tSource, vUv - u_step * 3.2307692308)) * 0.0702702703;
    gl_FragColor = sum;
}
`,xA=`
precision highp float;

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec3 aPos;
attribute vec4 aRot;
attribute float aTintOffset;
attribute float aStrikeTime;

uniform mat4 u_projectionMatrix;
uniform mat4 u_viewMatrix;
uniform mat4 u_modelMatrix;
uniform mat3 u_normalMatrix;

uniform vec2 u_ndcOffset;
uniform float u_time;
uniform float u_swingScale;
uniform vec3 u_swingAxis;

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec2 vScreenUv;
varying float vTintU;
varying vec3 vTangent;

const float TINT_WRAP = ${ge.tintWrap.toFixed(1)};

const float SWING_AMP = 0.58;
const float SWING_FREQ = 16.0;
const float SWING_DECAY = 4.5;

vec3 rotateByQuat(vec3 v, vec4 q) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}

vec4 qmul(vec4 a, vec4 b) {
    return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz));
}

void main() {
    vec4 rot = aRot;

    float dt = u_time - aStrikeTime;
    float env = step(0.0, dt) * exp(-dt * SWING_DECAY);
    float ang = env * SWING_AMP * sin(dt * SWING_FREQ) * u_swingScale;
    float halfAng = ang * 0.5;
    vec4 swing = vec4(normalize(u_swingAxis) * sin(halfAng), cos(halfAng));
    rot = qmul(rot, swing);

    vec3 transformedPos = aPos + rotateByQuat(aVertexPosition, rot);
    vec4 worldPos = u_modelMatrix * vec4(transformedPos, 1.0);
    vec3 rotatedNormal = rotateByQuat(aVertexNormal, rot);

    gl_Position = u_projectionMatrix * u_viewMatrix * worldPos;

    gl_Position.xy += u_ndcOffset * gl_Position.w;

    vWorldPos = worldPos.xyz;
    vNormal = normalize(u_normalMatrix * rotatedNormal);

    vScreenUv = gl_Position.xy / gl_Position.w * 0.5 + 0.5;

    vTangent = normalize(u_normalMatrix * rotateByQuat(vec3(0.0, 0.0, 1.0), rot));

    vTintU = fract(aTintOffset * TINT_WRAP);
}
`,_A=`
precision highp float;

uniform sampler2D u_tFluid;
uniform sampler2D u_tGradient;
uniform sampler2D u_tBackdrop;

uniform vec3 u_cameraPos;
uniform float u_fluidStrength;
uniform float u_tintStrength;
uniform float u_tintGlow;
uniform vec3 u_baseColor;
uniform float u_reflectStrength;
uniform float u_polish;
uniform float u_fresnelPower;

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec2 vScreenUv;
varying float vTintU;
varying vec3 vTangent;

const vec3 KEY_DIR = vec3(0.35, 1.0, 0.45);

const float STRIP_Y = 0.68;

const float FLUID_GATE_MAX = 0.08;
// Tint shown on every bar at rest (0 = only inside the hover wake).
const float IDLE_TINT = 0.7;
const float BODY_AMBIENT = 0.10;
const float BODY_SKY = 0.30;
const float RIM_LIFT = 0.35;
const float FRESNEL_ENV = 0.55;

const float REFLECT_DISTORT = 0.22;

const float SCREEN_ENV_MIX = 0.3;

const float WAKE_ENV_GAIN = 0.9;

const float BRUSH = 0.55 * 0.85;

${eA}

vec3 studioEnv(vec3 dir, float polish) {
    float y = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

    float edge = mix(0.30, 0.02, polish);
    float horizon = smoothstep(0.5 - edge, 0.5 + edge, y);
    vec3 base = mix(vec3(0.015, 0.017, 0.022), vec3(0.30, 0.32, 0.38), horizon);

    float strip = exp(-pow((y - STRIP_Y) / mix(0.20, 0.045, polish), 2.0));
    base += strip * mix(0.35, 0.95, polish);

    float key = pow(max(dot(dir, normalize(KEY_DIR)), 0.0), mix(4.0, 120.0, polish));
    return base + key * mix(0.5, 2.4, polish);
}

void main() {
    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;

    vec3 V = normalize(u_cameraPos - vWorldPos);
    vec3 T = normalize(vTangent);

    vec3 Nb = N - T * dot(N, T) * BRUSH;
    float nbLen = max(length(Nb), 1e-4);
    Nb /= nbLen;

    vec3 R = reflect(-V, Nb);

    vec2 euv = clamp(vScreenUv + R.xy * REFLECT_DISTORT, 0.0, 1.0);
    vec3 screenEnv = srgbToLinear(texture2D(u_tBackdrop, euv).rgb);
    vec3 env = mix(studioEnv(R, u_polish), screenEnv, SCREEN_ENV_MIX);

    float velocity = smoothstep(0.0, FLUID_GATE_MAX, length(texture2D(u_tFluid, vScreenUv).xy));
    float reveal = clamp(IDLE_TINT + velocity * u_fluidStrength, 0.0, 1.0);
    vec3 tint = srgbToLinear(texture2D(u_tGradient, vec2(clamp(vTintU, 0.0, 1.0), 0.5)).rgb);

    vec3 albedo = mix(u_baseColor, tint, reveal * u_tintStrength);
    env *= 1.0 + reveal * u_tintStrength * WAKE_ENV_GAIN;

    vec3 body = albedo * (BODY_AMBIENT + BODY_SKY * (Nb.y * 0.5 + 0.5));
    vec3 color = mix(body, env * albedo, u_reflectStrength);

    float fres = pow(clamp(1.0 - max(dot(Nb, V), 0.0), 0.0, 1.0), u_fresnelPower);
    color = mix(color, env, fres * FRESNEL_ENV * u_reflectStrength);
    color += fres * RIM_LIFT * albedo;

    color += tint * reveal * u_tintGlow;

    gl_FragColor = vec4(linearToSrgb(color), 1.0);
}
`,De=`
precision highp float;
attribute vec2 aPosition;
uniform vec2 u_texelSize;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(u_texelSize.x, 0.0);
    vR = vUv + vec2(u_texelSize.x, 0.0);
    vT = vUv + vec2(0.0, u_texelSize.y);
    vB = vUv - vec2(0.0, u_texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,IA=`
precision highp float;
uniform sampler2D u_tTarget;
uniform float u_aspectRatio;
uniform vec3 u_splatColor;
uniform vec2 u_splatPosition;
uniform vec2 u_prevPoint;
uniform float u_splatRadius;
varying vec2 vUv;
void main() {
    vec2 uv = vUv;
    vec2 a = u_prevPoint;
    vec2 b = u_splatPosition;

    uv.x *= u_aspectRatio;
    a.x *= u_aspectRatio;
    b.x *= u_aspectRatio;

    vec2 ab = b - a;
    float t = clamp(dot(uv - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
    vec2 p = uv - (a + t * ab);

    vec3 splat = exp(-dot(p, p) / (u_splatRadius / 50.0)) * u_splatColor;
    gl_FragColor = vec4(texture2D(u_tTarget, vUv).xyz + splat, 1.0);
}
`,yA=`
precision highp float;
uniform sampler2D u_tVelocity;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
    float L = texture2D(u_tVelocity, vL).y;
    float R = texture2D(u_tVelocity, vR).y;
    float T = texture2D(u_tVelocity, vT).x;
    float B = texture2D(u_tVelocity, vB).x;
    gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}
`,DA=`
precision highp float;
uniform sampler2D u_tVelocity;
uniform sampler2D u_tCurl;
uniform float u_curl;
uniform float u_dt;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
    float L = texture2D(u_tCurl, vL).x;
    float R = texture2D(u_tCurl, vR).x;
    float T = texture2D(u_tCurl, vT).x;
    float B = texture2D(u_tCurl, vB).x;
    float C = texture2D(u_tCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= u_curl * C;
    force.y *= -1.0;

    vec2 vel = texture2D(u_tVelocity, vUv).xy + force * u_dt;

    gl_FragColor = vec4(clamp(vel, -1000.0, 1000.0), 0.0, 1.0);
}
`,TA=`
precision highp float;
uniform sampler2D u_tVelocity;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
    float L = texture2D(u_tVelocity, vL).x;
    float R = texture2D(u_tVelocity, vR).x;
    float T = texture2D(u_tVelocity, vT).y;
    float B = texture2D(u_tVelocity, vB).y;
    gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}
`,bA=`
precision highp float;
uniform sampler2D u_tTexture;
uniform float u_value;
uniform float u_dt;
varying vec2 vUv;
void main() {
    gl_FragColor = vec4(pow(u_value, u_dt * 60.0) * texture2D(u_tTexture, vUv).rgb, 1.0);
}
`,FA=`
precision highp float;
uniform sampler2D u_tPressure;
uniform sampler2D u_tDivergence;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
    float L = texture2D(u_tPressure, vL).x;
    float R = texture2D(u_tPressure, vR).x;
    float T = texture2D(u_tPressure, vT).x;
    float B = texture2D(u_tPressure, vB).x;
    float divergence = texture2D(u_tDivergence, vUv).x;
    gl_FragColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
}
`,UA=`
precision highp float;
uniform sampler2D u_tPressure;
uniform sampler2D u_tVelocity;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
void main() {
    float L = texture2D(u_tPressure, vL).x;
    float R = texture2D(u_tPressure, vR).x;
    float T = texture2D(u_tPressure, vT).x;
    float B = texture2D(u_tPressure, vB).x;
    vec2 velocity = texture2D(u_tVelocity, vUv).xy - vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
}
`,QA=`
precision highp float;
uniform sampler2D u_tVelocity;
uniform sampler2D u_tSource;
uniform vec2 u_texelSize;
uniform float u_dt;
uniform float u_dissipation;
varying vec2 vUv;

vec4 bilerp(sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
}

void main() {
    vec2 coord = vUv - u_dt * bilerp(u_tVelocity, vUv, u_texelSize).xy * u_texelSize;
    vec4 result = bilerp(u_tSource, coord, u_texelSize);
    gl_FragColor = vec4(result.rgb * pow(u_dissipation, u_dt * 60.0), 1.0);
}
`;function MA(A,r,n,a,l){let g=1/Math.tan(A*Math.PI/360),o=1/(n-a);return l.fill(0),l[0]=g/r,l[5]=g,l[10]=(a+n)*o,l[11]=-1,l[14]=2*a*n*o,l}function SA(A,r){return r.fill(0),r[0]=r[5]=r[10]=r[15]=1,r[14]=A,r}function LA(A,r,n,a){let l=Math.cos(A),g=Math.sin(A),o=Math.cos(r),i=Math.sin(r);return a.fill(0),a[0]=o*n,a[1]=l*i*n,a[2]=g*i*n,a[4]=-i*n,a[5]=l*o*n,a[6]=g*o*n,a[8]=0,a[9]=-g*n,a[10]=l*n,a[15]=1,a}function HA(A,r){for(let n=0;n<3;n++)for(let a=0;a<3;a++)r[n*3+a]=A[n*4+a];return r}function ft(A,r,n,a,l){let g=Math.cos(A/2),o=Math.cos(r/2),i=Math.cos(n/2),f=Math.sin(A/2),v=Math.sin(r/2),s=Math.sin(n/2);a[l]=f*o*i+g*v*s,a[l+1]=g*v*i-f*o*s,a[l+2]=g*o*s-f*v*i,a[l+3]=g*o*i+f*v*s}function dt(A,r){return(A%r+r)%r}function NA(A,r,n){let a=A*r*ge.spacing/(2*Math.PI),l=r*ge.innerClearance/(2*Math.sin(Math.PI/A)*Math.cos(ge.pitch));return Math.max(.001,a,n+l)}function GA(A,r,n,a,l){let g=2*Math.PI/r;for(let o=0;o<r;o++){let i=dt(o+A,r)*g+ge.thetaOffset;a[o*3]=n*Math.cos(i),a[o*3+1]=0,a[o*3+2]=n*Math.sin(i),ft(0,Math.PI/2-i,ge.pitch,l,o*4)}}var Ye={helixRadius:0,helixRise:1,helixTwist:.09,helixTiltFalloff:2,helixBend:1.4,golden:Math.PI*(3-Math.sqrt(5))};function YA(A,r){return Math.max(1,Math.round(A*r/(2*Math.PI)))*2*Math.PI/A}function tA(A,r){let n=new Float32Array(24),a=0;for(let l=0;l<8;l++)n[a++]=l&1?r[0]:A[0],n[a++]=l&2?r[1]:A[1],n[a++]=l&4?r[2]:A[2];return n}function Kt(A,r,n){let a=new Float32Array(A*3),l=new Float32Array(A*4);n(0,a,l);let g=tA(r.boxMin,r.boxMax),o=0;for(let i=0;i<A;i++){let f=a[i*3],v=a[i*3+1],s=a[i*3+2],h=l[i*4],m=l[i*4+1],C=l[i*4+2],p=l[i*4+3];for(let d=0;d<8;d++){let w=g[d*3],Q=g[d*3+1],R=g[d*3+2],b=m*R-C*Q+p*w,B=C*w-h*R+p*Q,M=h*Q-m*w+p*R,_=f+w+2*(m*M-C*B),e=v+Q+2*(C*b-h*M),L=s+R+2*(h*B-m*b),H=_*_+e*e+L*L;H>o&&(o=H)}}return Math.max(.001,Math.sqrt(o))}function lt(A,r,n){let a=n.halfLength,l=n.boxMax[1]-n.boxMin[1];if(A==="helix"){let o=a*Ye.helixRadius,i=l*Ye.helixRise,f=YA(r,Ye.helixTwist),v=o>0?Math.atan2(i,o*Ye.helixTiltFalloff):0,s=Ye.helixBend/(r*i),h=(m,C,p)=>{for(let d=0;d<r;d++){let w=dt(d+m,r)*f+ge.thetaOffset,Q=(d-(r-1)/2)*i,R=Q*s,b=Math.cos(-R),B=Math.sin(-R),M=o*Math.cos(w),_=Math.abs(s)>1e-9?(1-Math.cos(R))/s:0,e=Math.abs(s)>1e-9?Math.sin(R)/s:Q;C[d*3]=_+M*b,C[d*3+1]=e+M*B,C[d*3+2]=o*Math.sin(w);let L=d*4;ft(v,-w,0,p,L);let H=p[L],F=p[L+1],K=p[L+2],V=p[L+3],J=Math.sin(-R/2),D=Math.cos(-R/2);p[L]=D*H-J*F,p[L+1]=D*F+J*H,p[L+2]=D*K+J*V,p[L+3]=D*V-J*K}};return{extent:Kt(r,n,h),write:h}}if(A==="sphere"){let o=new Float64Array(r*3);for(let m=0;m<r;m++){let C=1-2*(m+.5)/r,p=Math.sqrt(Math.max(0,1-C*C)),d=m*Ye.golden;o[m*3]=p*Math.cos(d),o[m*3+1]=C,o[m*3+2]=p*Math.sin(d)}let i=-1;for(let m=0;m<r;m++)for(let C=m+1;C<r;C++){let p=o[m*3]*o[C*3]+o[m*3+1]*o[C*3+1]+o[m*3+2]*o[C*3+2];p>i&&(i=p)}let f=Math.acos(Math.min(1,Math.max(-1,i))),s=Math.hypot(n.width,l)*ge.innerClearance/Math.max(2*Math.sin(f/2),1e-4)+a,h=(m,C,p)=>{let d=m/r*2*Math.PI,w=Math.cos(d),Q=Math.sin(d);for(let R=0;R<r;R++){let b=o[R*3+1],B=o[R*3]*w+o[R*3+2]*Q,M=-o[R*3]*Q+o[R*3+2]*w;C[R*3]=B*s,C[R*3+1]=b*s,C[R*3+2]=M*s,ft(-Math.asin(Math.max(-1,Math.min(1,b))),Math.atan2(B,M),0,p,R*4)}};return{extent:Kt(r,n,h),write:h}}let g=NA(r,n.width,a);return{extent:g+a,write:(o,i,f)=>GA(o,r,g,i,f)}}function PA(A,r,n,a,l,g,o,i,f,v){let s=Math.tan(Bt*Math.PI/360),h=Math.cos(l),m=Math.sin(l),C=Math.cos(g),p=Math.sin(g),d=1/0,w=-1/0,Q=1/0,R=-1/0;for(let b=0;b<n;b++){let B=A[b*3],M=A[b*3+1],_=A[b*3+2],e=r[b*4],L=r[b*4+1],H=r[b*4+2],F=r[b*4+3];for(let K=0;K<8;K++){let V=f[K*3],J=f[K*3+1],D=f[K*3+2],X=L*D-H*J+F*V,W=H*V-e*D+F*J,S=e*J-L*V+F*D,z=V+2*(L*S-H*W),$=J+2*(H*X-e*S),ee=D+2*(e*W-L*X),oe=(B+z)*a,ae=(M+$)*a,ie=(_+ee)*a,xe=C*oe-p*ae,Ee=p*oe+C*ae,be=h*Ee-m*ie,me=m*Ee+h*ie-o;if(me>-.05)continue;let re=xe/(-me*i*s),x=be/(-me*s);Math.abs(re)>Jt||Math.abs(x)>Jt||(re<d&&(d=re),re>w&&(w=re),x<Q&&(Q=x),x>R&&(R=x))}}return d>w||Q>R?(v[0]=0,v[1]=0,v):(v[0]=-(d+w)/2,v[1]=-(Q+R)/2,v)}function kA(A,r,n,a,l,g,o,i,f,v,s,h){let m=Math.tan(Bt*Math.PI/360),C=0,p=0,d=a,w=A*n*m,Q=r*m,R=-1,b=Math.cos(l),B=Math.sin(l),M=Math.cos(g),_=Math.sin(g),e=1/o;{let F=b*p+B*d,K=-B*p+b*d,V=M*C+_*F,J=-_*C+M*F;C=V*e,p=J*e,d=K*e}{let F=b*Q+B*R,K=-B*Q+b*R,V=M*w+_*F,J=-_*w+M*F;w=V*e,Q=J*e,R=K*e}let L=-1,H=1/0;for(let F=0;F<v;F++){let K=f[F*4],V=f[F*4+1],J=f[F*4+2],D=f[F*4+3],X=-K,W=-V,S=-J,z=C-i[F*3],$=p-i[F*3+1],ee=d-i[F*3+2],oe=W*ee-S*$+D*z,ae=S*z-X*ee+D*$,ie=X*$-W*z+D*ee,xe=z+2*(W*ie-S*ae),Ee=$+2*(S*oe-X*ie),be=ee+2*(X*ae-W*oe);z=w,$=Q,ee=R,oe=W*ee-S*$+D*z,ae=S*z-X*ee+D*$,ie=X*$-W*z+D*ee;let Fe=z+2*(W*ie-S*ae),me=$+2*(S*oe-X*ie),re=ee+2*(X*ae-W*oe),x=-1/0,se=1/0,ue=!1;for(let ne=0;ne<3;ne++){let le=ne===0?xe:ne===1?Ee:be,Ce=ne===0?Fe:ne===1?me:re,Qe=s[ne],Pe=h[ne];if(Math.abs(Ce)<1e-12){if(le<Qe||le>Pe){ue=!0;break}continue}let Me=1/Ce,_e=(Qe-le)*Me,we=(Pe-le)*Me;if(_e>we){let te=_e;_e=we,we=te}if(_e>x&&(x=_e),we<se&&(se=we),x>se){ue=!0;break}}if(ue||se<0)continue;let Ue=x>=0?x:0;Ue<H&&(H=Ue,L=F)}return L}function Vt(A,r,n){let a=A.createShader(r);return a?(A.shaderSource(a,n),A.compileShader(a),A.getShaderParameter(a,A.COMPILE_STATUS)?a:(console.error("[XylophoneHelix] shader compile failed:",A.getShaderInfoLog(a)),A.deleteShader(a),null)):null}function de(A,r,n,a,l){let g=Vt(A,A.VERTEX_SHADER,r),o=Vt(A,A.FRAGMENT_SHADER,n);if(!g||!o)return null;let i=A.createProgram();if(!i)return null;A.attachShader(i,g),A.attachShader(i,o);for(let s=0;s<l.length;s++)A.bindAttribLocation(i,s,l[s]);if(A.linkProgram(i),A.deleteShader(g),A.deleteShader(o),!A.getProgramParameter(i,A.LINK_STATUS))return console.error("[XylophoneHelix] link failed:",A.getProgramInfoLog(i)),A.deleteProgram(i),null;let f={};for(let s of a){let h=A.getUniformLocation(i,s);h===null&&console.warn(`[XylophoneHelix] no uniform location for ${s}`),f[s]=h}let v={};for(let s of l)v[s]=A.getAttribLocation(i,s);for(let s of l)v[s]<0&&console.warn(`[XylophoneHelix] attribute ${s} was optimised out`);return{program:i,uniforms:f,attribs:v}}function Te(A,r,n,a,l,g,o){let i=A.createTexture();A.bindTexture(A.TEXTURE_2D,i),A.texImage2D(A.TEXTURE_2D,0,a,r,n,0,l,g,null),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MIN_FILTER,o),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MAG_FILTER,o),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_S,A.CLAMP_TO_EDGE),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_T,A.CLAMP_TO_EDGE);let f=A.createFramebuffer();return A.bindFramebuffer(A.FRAMEBUFFER,f),A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,i,0),A.bindFramebuffer(A.FRAMEBUFFER,null),{fbo:f,texture:i,width:r,height:n}}var At=256;function JA(A){let r=A.createTexture();return A.bindTexture(A.TEXTURE_2D,r),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MIN_FILTER,A.LINEAR),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_MAG_FILTER,A.LINEAR),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_S,A.CLAMP_TO_EDGE),A.texParameteri(A.TEXTURE_2D,A.TEXTURE_WRAP_T,A.CLAMP_TO_EDGE),r}function OA(A){let r=A.length>0?A:gt,n=o=>{let i=o<=.0031308?o*12.92:1.055*Math.pow(o,.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(i*255)))},a=r.map(o=>{let i=rt(o,[0,0,0]);return[n(i[0]),n(i[1]),n(i[2])]}),l=a.length,g=new Uint8Array(At*4);for(let o=0;o<At;o++){let i=o/(At-1)*l,f=Math.min(l-1,Math.floor(i)),v=i-f,s=a[f],h=a[(f+1)%l];g[o*4]=s[0]+(h[0]-s[0])*v,g[o*4+1]=s[1]+(h[1]-s[1])*v,g[o*4+2]=s[2]+(h[2]-s[2])*v,g[o*4+3]=255}return g}function jt(A,r,n){A.bindTexture(A.TEXTURE_2D,r),A.texImage2D(A.TEXTURE_2D,0,A.RGBA,At,1,0,A.RGBA,A.UNSIGNED_BYTE,OA(n))}function rt(A,r){if(!A)return r;let n=f=>f<=.04045?f/12.92:Math.pow((f+.055)/1.055,2.4),a=A.trim(),l=a.match(/^#([0-9a-f]{3,8})$/i);if(l){let f=l[1];(f.length===3||f.length===4)&&(f=f.split("").map(m=>m+m).join(""));let v=parseInt(f.slice(0,2),16)/255,s=parseInt(f.slice(2,4),16)/255,h=parseInt(f.slice(4,6),16)/255;return[n(v),n(s),n(h)]}let g=a.match(/^rgba?\(([^)]+)\)$/i);if(g){let f=g[1].split(/[,/\s]+/).filter(Boolean),v=s=>s.endsWith("%")?parseFloat(s)/100:parseFloat(s)/255;if(f.length>=3)return[n(v(f[0])),n(v(f[1])),n(v(f[2]))]}let o=a.match(/^hsla?\(([^)]+)\)$/i);if(o){let f=o[1].split(/[,/\s]+/).filter(Boolean);if(f.length>=3){let v=(parseFloat(f[0])%360+360)%360/360,s=parseFloat(f[1])/100,h=parseFloat(f[2])/100,m=h<.5?h*(1+s):h+s-h*s,C=2*h-m,p=d=>{let w=d;return w<0&&(w+=1),w>1&&(w-=1),w<1/6?C+(m-C)*6*w:w<1/2?m:w<2/3?C+(m-C)*(2/3-w)*6:C};return[n(p(v+1/3)),n(p(v)),n(p(v-1/3))]}}let i=a.match(/var\([^,]+,\s*(.+)\)$/i);return i?rt(i[1].trim(),r):r}var XA={reflect:85,polish:100},gt=["#1d2740","#7f93b5","#ffffff","#c9a97f"];var zA={colors:gt,strength:100,tint:100,glow:30},WA={tilt:47,sideTilt:0},KA="#c4c7ce",qt=[.55,.57,.62],VA="#000000",Zt=[0,0,0];function jA(A){let{background:r=VA,baseColor:n=KA,bars:a=44,shape:l="sphere",speed:g=100,drag:o=100,scale:i=55,metal:f,hover:v,camera:s,width:h="100%",height:m="100%",className:C,style:p}=A,d={...XA,...f??{}},w={...zA,...v??{}},Q={...WA,...s??{}},R=Ze(null),b=Ze(null),B=Ze({backgroundLinear:Zt,baseColorLinear:qt,bars:44,shape:"sphere",spinSpeed:kt,dragTurns:zt,scaleFactor:1,tiltRad:0,rollRad:0,reflect:.85,polish:1,fluidStrength:1,tintStrength:1,tintGlow:.3,hoverColors:gt});return B.current.backgroundLinear=rt(r,Zt),B.current.baseColorLinear=rt(n,qt),B.current.bars=Math.max(2,Math.round(a)),B.current.shape=l,B.current.spinSpeed=g/50*kt,B.current.dragTurns=o/50*zt,B.current.scaleFactor=Math.max(1,i)/100,B.current.tiltRad=Q.tilt*Math.PI/180,B.current.rollRad=Q.sideTilt*Math.PI/180,B.current.reflect=d.reflect/100,B.current.polish=d.polish/100,B.current.fluidStrength=w.strength/100,B.current.tintStrength=w.tint/100,B.current.tintGlow=w.glow/100,B.current.hoverColors=w.colors,Gt(()=>{let M=b.current,_=R.current;if(!M||!_)return;let e=M.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!e){console.warn("[XylophoneHelix] WebGL2 unavailable \u2014 rendering the backdrop only");return}let H=e.getExtension("EXT_color_buffer_float")!==null;H||console.warn("[XylophoneHelix] EXT_color_buffer_float unavailable \u2014 hover wake disabled");let K=(window.matchMedia?.("(pointer: coarse)").matches??!1)&&Math.min(window.innerWidth,window.innerHeight)<900?1.5:2,V=Math.min(K,window.devicePixelRatio||1),J=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,D=dA(),X=de(e,Wt,hA,["u_color"],["aPosition"]),W=de(e,Wt,RA,["u_tSource","u_step"],["aPosition"]),S=de(e,xA,_A,["u_projectionMatrix","u_viewMatrix","u_modelMatrix","u_normalMatrix","u_ndcOffset","u_time","u_swingScale","u_swingAxis","u_tFluid","u_tGradient","u_tBackdrop","u_cameraPos","u_fluidStrength","u_tintStrength","u_tintGlow","u_baseColor","u_reflectStrength","u_polish","u_fresnelPower"],["aVertexPosition","aVertexNormal","aPos","aRot","aTintOffset","aStrikeTime"]),z=H?{splat:de(e,De,IA,["u_texelSize","u_tTarget","u_aspectRatio","u_splatColor","u_splatPosition","u_prevPoint","u_splatRadius"],["aPosition"]),curl:de(e,De,yA,["u_texelSize","u_tVelocity"],["aPosition"]),vorticity:de(e,De,DA,["u_texelSize","u_tVelocity","u_tCurl","u_curl","u_dt"],["aPosition"]),divergence:de(e,De,TA,["u_texelSize","u_tVelocity"],["aPosition"]),clear:de(e,De,bA,["u_texelSize","u_tTexture","u_value","u_dt"],["aPosition"]),pressure:de(e,De,FA,["u_texelSize","u_tPressure","u_tDivergence"],["aPosition"]),gradientSubtract:de(e,De,UA,["u_texelSize","u_tPressure","u_tVelocity"],["aPosition"]),advection:de(e,De,QA,["u_texelSize","u_tVelocity","u_tSource","u_dt","u_dissipation"],["aPosition"])}:null;if(!X||!W||!S)return;let $=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,$),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let ee=e.createVertexArray();e.bindVertexArray(ee),e.bindBuffer(e.ARRAY_BUFFER,$),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null);let oe=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,oe),e.bufferData(e.ARRAY_BUFFER,D.positions,e.STATIC_DRAW);let ae=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,ae),e.bufferData(e.ARRAY_BUFFER,D.normals,e.STATIC_DRAW);let ie=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,ie),e.bufferData(e.ELEMENT_ARRAY_BUFFER,D.indices,e.STATIC_DRAW);let xe=e.createBuffer(),Ee=e.createBuffer(),be=e.createBuffer(),Fe=e.createBuffer(),me=e.createVertexArray();e.bindVertexArray(me),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,ie);let re=(u,c,E,T)=>{c<0||(e.bindBuffer(e.ARRAY_BUFFER,u),e.enableVertexAttribArray(c),e.vertexAttribPointer(c,E,e.FLOAT,!1,0,0),e.vertexAttribDivisor(c,T))};re(oe,S.attribs.aVertexPosition,3,0),re(ae,S.attribs.aVertexNormal,3,0),re(xe,S.attribs.aPos,3,1),re(Ee,S.attribs.aRot,4,1),re(be,S.attribs.aTintOffset,1,1),re(Fe,S.attribs.aStrikeTime,1,1),e.bindVertexArray(null);let x=B.current.bars,se=B.current.shape,ue=lt(se,x,D),Ue=ge.fit/ue.extent,ne=Ue,le=new Float32Array(x*3),Ce=new Float32Array(x*4),Qe=new Float32Array(x),Pe=u=>{x=u,ue=lt(se,x,D),Ue=ge.fit/ue.extent,le=new Float32Array(x*3),Ce=new Float32Array(x*4),Qe=new Float32Array(x).fill(-1e9);let c=new Float32Array(x);for(let E=0;E<x;E++)c[E]=E/x;ue.write(0,le,Ce),e.bindBuffer(e.ARRAY_BUFFER,xe),e.bufferData(e.ARRAY_BUFFER,le,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,Ee),e.bufferData(e.ARRAY_BUFFER,Ce,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,be),e.bufferData(e.ARRAY_BUFFER,c,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,Fe),e.bufferData(e.ARRAY_BUFFER,Qe,e.DYNAMIC_DRAW)};Pe(x);let Me=JA(e),_e=B.current.hoverColors.join("|");jt(e,Me,B.current.hoverColors);let we=e.createTexture();e.bindTexture(e.TEXTURE_2D,we),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);let te=ye.simRes,Ne=e.RGBA16F,j=H?[Te(e,te,te,Ne,e.RGBA,e.HALF_FLOAT,e.LINEAR),Te(e,te,te,Ne,e.RGBA,e.HALF_FLOAT,e.LINEAR)]:null,Se=H?[Te(e,te,te,Ne,e.RGBA,e.HALF_FLOAT,e.NEAREST),Te(e,te,te,Ne,e.RGBA,e.HALF_FLOAT,e.NEAREST)]:null,Je=H?Te(e,te,te,Ne,e.RGBA,e.HALF_FLOAT,e.NEAREST):null,Oe=H?Te(e,te,te,Ne,e.RGBA,e.HALF_FLOAT,e.NEAREST):null,P=0,pe=0,Le=[],Xe=1,ze=1,Ct=()=>{for(let u of Le)e.deleteFramebuffer(u.fbo),e.deleteTexture(u.texture);Le=[]},rA=(u,c)=>{Ct(),Xe=Math.max(1,Math.round(u*Xt)),ze=Math.max(1,Math.round(c*Xt)),Le=[Te(e,Xe,ze,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,e.LINEAR),Te(e,Xe,ze,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,e.LINEAR)]},Ie=0,ce=0,wt=()=>{let u=M.clientWidth||_.clientWidth||1,c=M.clientHeight||_.clientHeight||1,E=Math.max(1,Math.round(u*V)),T=Math.max(1,Math.round(c*V));E===Ie&&T===ce||(Ie=E,ce=T,M.width=E,M.height=T,rA(E,T))};wt();let pt=new ResizeObserver(wt);pt.observe(_);let O={ndcX:0,ndcY:0,screenX:.5,screenY:.5,deltaScrollY:0,deltaSpinX:0,hasPointer:!1},I={startX:0,startY:0,prevX:0,prevY:0,axis:"none",width:1,pointerId:-1},ht=u=>{I.width<=0||(O.deltaSpinX+=u/I.width)},nt=(u,c)=>{let E=_.getBoundingClientRect();if(E.width<=0||E.height<=0)return;let T=(u-E.left)/E.width,U=(c-E.top)/E.height;O.ndcX=T*2-1,O.ndcY=1-U*2,O.screenX=T,O.screenY=1-U,O.hasPointer=!0},Rt=u=>nt(u.clientX,u.clientY),xt=u=>{if(u.pointerType==="touch")return;let c=_.getBoundingClientRect();c.width<=0||(I.pointerId=u.pointerId,I.prevX=u.clientX,I.width=c.width)},_t=u=>{I.pointerId===u.pointerId&&(ht(u.clientX-I.prevX),I.prevX=u.clientX)},We=u=>{I.pointerId===u.pointerId&&(I.pointerId=-1)},It=()=>{O.hasPointer=!1,ke=-1},yt=u=>{u.preventDefault();let c=u.deltaY;u.deltaMode===1?c*=16:u.deltaMode===2&&(c*=_.clientHeight||800),O.deltaScrollY+=Math.max(-tt,Math.min(tt,c))},Dt=u=>{let c=u.touches[0];if(!c)return;let E=_.getBoundingClientRect();I.startX=c.clientX,I.startY=c.clientY,I.prevX=c.clientX,I.prevY=c.clientY,I.axis="none",I.width=E.width>0?E.width:1,nt(c.clientX,c.clientY)},Tt=u=>{let c=u.touches[0]??u.changedTouches[0];if(!c)return;if(nt(c.clientX,c.clientY),I.axis==="none"){let T=c.clientX-I.startX,U=c.clientY-I.startY;if(Math.hypot(T,U)<CA)return;I.axis=Math.abs(U)>Math.abs(T)?"y":"x",I.prevX=c.clientX,I.prevY=c.clientY}if(I.axis==="x"){ht(c.clientX-I.prevX),I.prevX=c.clientX;return}let E=(I.prevY-c.clientY)*wA;O.deltaScrollY+=Math.max(-tt,Math.min(tt,E)),I.prevY=c.clientY},Ke=()=>{I.axis="none"};_.addEventListener("pointerdown",xt,{passive:!0}),window.addEventListener("pointermove",_t,{passive:!0}),window.addEventListener("pointerup",We,{passive:!0}),window.addEventListener("pointercancel",We,{passive:!0}),_.addEventListener("pointermove",Rt,{passive:!0}),_.addEventListener("pointerleave",It,{passive:!0}),_.addEventListener("wheel",yt,{passive:!1}),_.addEventListener("touchstart",Dt,{passive:!0}),_.addEventListener("touchmove",Tt,{passive:!0}),window.addEventListener("touchend",Ke,{passive:!0}),window.addEventListener("touchcancel",Ke,{passive:!0});let nA=tA(D.boxMin,D.boxMax),He=new Float32Array(2),Ve="",ot=0,at=0,it=0,je=0,ke=-1,st=0,he=0,bt=performance.now(),Ft=0,y={x:.5,y:.5,prevX:.5,prevY:.5,lastUpdate:0,lastSplat:0,velocity:0},Ut=-1/0,Qt=new Float32Array(16),Mt=new Float32Array(16),ut=new Float32Array(16),St=new Float32Array(9),fe=()=>{e.bindVertexArray(ee),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null)},ve=u=>{e.bindFramebuffer(e.FRAMEBUFFER,u?u.fbo:null),e.viewport(0,0,u?u.width:Ie,u?u.height:ce)},q=1/te,oA=()=>{if(!z?.splat||!j||(O.hasPointer?(y.x=O.screenX,y.y=O.screenY):(y.x=.5+Math.cos(st)*Ot,y.y=.5+Math.sin(st)*Ot),he-y.lastUpdate<.016))return;let u=y.x-y.prevX,c=y.y-y.prevY,E=Math.hypot(u,c);if(y.velocity=Math.min(1,y.velocity+E*2),E>0){E>.001&&(Ut=he);let T=he-y.lastSplat>.15,U=ce>0?Ie/ce:1,Z=T?0:ye.splatForce,N=z.splat;e.useProgram(N.program),e.uniform2f(N.uniforms.u_texelSize,q,q),e.uniform1f(N.uniforms.u_aspectRatio,U),e.uniform2f(N.uniforms.u_splatPosition,y.x,y.y),e.uniform2f(N.uniforms.u_prevPoint,T?y.x:y.prevX,T?y.y:y.prevY),e.uniform3f(N.uniforms.u_splatColor,u*U*Z,c*Z,0),e.uniform1f(N.uniforms.u_splatRadius,ye.splatRadius*y.velocity),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,j[P].texture),e.uniform1i(N.uniforms.u_tTarget,0),ve(j[1-P]),fe(),P=1-P,y.lastSplat=he}y.lastUpdate=he,y.prevX=y.x,y.prevY=y.y,y.velocity*=.9,y.velocity=Math.min(1,y.velocity)},aA=u=>{if(!z||!j||!Se||!Je||!Oe)return;let{curl:c,vorticity:E,divergence:T,clear:U,pressure:Z,gradientSubtract:N,advection:Be}=z;if(!c||!E||!T||!U||!Z||!N||!Be||(oA(),he-Ut>ye.idleSleepAfter))return;let Ae=(Ge,ct,G,qe)=>{e.activeTexture(e.TEXTURE0+qe),e.bindTexture(e.TEXTURE_2D,G),e.uniform1i(Ge.uniforms[ct],qe)};e.useProgram(c.program),e.uniform2f(c.uniforms.u_texelSize,q,q),Ae(c,"u_tVelocity",j[P].texture,0),ve(Oe),fe(),e.useProgram(E.program),e.uniform2f(E.uniforms.u_texelSize,q,q),e.uniform1f(E.uniforms.u_curl,ye.curlStrength),e.uniform1f(E.uniforms.u_dt,u),Ae(E,"u_tVelocity",j[P].texture,0),Ae(E,"u_tCurl",Oe.texture,1),ve(j[1-P]),fe(),P=1-P,e.useProgram(T.program),e.uniform2f(T.uniforms.u_texelSize,q,q),Ae(T,"u_tVelocity",j[P].texture,0),ve(Je),fe(),e.useProgram(U.program),e.uniform2f(U.uniforms.u_texelSize,q,q),e.uniform1f(U.uniforms.u_value,ye.pressureDissipation),e.uniform1f(U.uniforms.u_dt,u),Ae(U,"u_tTexture",Se[pe].texture,0),ve(Se[1-pe]),fe(),pe=1-pe,e.useProgram(Z.program),e.uniform2f(Z.uniforms.u_texelSize,q,q),Ae(Z,"u_tDivergence",Je.texture,1);for(let Ge=0;Ge<ye.pressureIterations;Ge++)Ae(Z,"u_tPressure",Se[pe].texture,0),ve(Se[1-pe]),fe(),pe=1-pe;e.useProgram(N.program),e.uniform2f(N.uniforms.u_texelSize,q,q),Ae(N,"u_tPressure",Se[pe].texture,0),Ae(N,"u_tVelocity",j[P].texture,1),ve(j[1-P]),fe(),P=1-P,e.useProgram(Be.program),e.uniform2f(Be.uniforms.u_texelSize,q,q),e.uniform1f(Be.uniforms.u_dt,u),e.uniform1f(Be.uniforms.u_dissipation,ye.velocityDissipation),Ae(Be,"u_tVelocity",j[P].texture,0),Ae(Be,"u_tSource",j[P].texture,1),ve(j[1-P]),fe(),P=1-P},iA=()=>{let[u,c,E]=B.current.backgroundLinear;e.disable(e.DEPTH_TEST),e.useProgram(X.program),e.uniform3f(X.uniforms.u_color,u,c,E),ve(Le[0]),fe();let T=vA;e.useProgram(W.program),e.activeTexture(e.TEXTURE0),e.uniform1i(W.uniforms.u_tSource,0);let U=0;for(let Z=0;Z<EA;Z++)for(let N=0;N<2;N++){let Be=N===0?T/Xe:0,Ae=N===0?0:T/ze;e.uniform2f(W.uniforms.u_step,Be,Ae),e.bindTexture(e.TEXTURE_2D,Le[U].texture),ve(Le[1-U]),fe(),U=1-U}return Le[U]},sA=(u,c)=>{ot+=O.deltaScrollY*Pt.sensitivity,ot-=O.deltaSpinX*B.current.dragTurns*x,at+=(ot-at)*(1-Math.exp(-Pt.lerp*u)),O.deltaScrollY=0,O.deltaSpinX=0,it=dt(it+c*u,2*Math.PI);let E=at+it*x/(2*Math.PI);Math.abs(E-je)<=1e-5||(ue.write(E,le,Ce),e.bindBuffer(e.ARRAY_BUFFER,xe),e.bufferSubData(e.ARRAY_BUFFER,0,le),e.bindBuffer(e.ARRAY_BUFFER,Ee),e.bufferSubData(e.ARRAY_BUFFER,0,Ce),je=E)},uA=()=>{if(!O.hasPointer)return;let u=ce>0?Ie/ce:1,c=kA(O.ndcX-He[0],O.ndcY-He[1],u,et,B.current.tiltRad,B.current.rollRad,ne,le,Ce,x,D.boxMin,D.boxMax);c!==-1&&c!==ke&&(Qe[c]=he,e.bindBuffer(e.ARRAY_BUFFER,Fe),e.bufferSubData(e.ARRAY_BUFFER,c*4,Qe.subarray(c,c+1))),ke=c},Lt=()=>{Ft=requestAnimationFrame(Lt);let u=performance.now(),c=Math.min((u-bt)/1e3,mA);bt=u,he+=c,J||(st+=c*gA),B.current.shape!==se&&(se=B.current.shape,ue=lt(se,x,D),Ue=ge.fit/ue.extent,je=1/0,ke=-1),B.current.bars!==x&&(Pe(B.current.bars),je=1/0,ke=-1);let E=B.current.hoverColors.join("|");E!==_e&&(_e=E,jt(e,Me,B.current.hoverColors)),ne=Ue*B.current.scaleFactor;let T=J?0:B.current.spinSpeed;sA(c,T);let U=ce>0?Ie/ce:1,Z=`${se}|${x}|${ne}|${B.current.tiltRad}|${B.current.rollRad}|${U}`;if(Z!==Ve&&se==="helix")Ve=Z,He[0]=0,He[1]=0;else if(Z!==Ve){Ve=Z;let Ht=new Float32Array(x*3),Nt=new Float32Array(x*4);ue.write(0,Ht,Nt),PA(Ht,Nt,x,ne,B.current.tiltRad,B.current.rollRad,et,U,nA,He)}uA(),H&&aA(c);let N=iA();e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Ie,ce),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.useProgram(X.program);let[Be,Ae,Ge]=B.current.backgroundLinear;e.uniform3f(X.uniforms.u_color,Be,Ae,Ge),fe(),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.disable(e.CULL_FACE);let ct=ce>0?Ie/ce:1;LA(B.current.tiltRad,B.current.rollRad,ne,ut),HA(ut,St),MA(Bt,ct,.1,200,Qt),SA(-et,Mt),e.useProgram(S.program);let G=S.uniforms;e.uniformMatrix4fv(G.u_projectionMatrix,!1,Qt),e.uniformMatrix4fv(G.u_viewMatrix,!1,Mt),e.uniformMatrix4fv(G.u_modelMatrix,!1,ut),e.uniformMatrix3fv(G.u_normalMatrix,!1,St),e.uniform2f(G.u_ndcOffset,He[0],He[1]),e.uniform1f(G.u_time,he),e.uniform1f(G.u_swingScale,J?0:1),e.uniform3f(G.u_swingAxis,0,1,0),e.uniform3f(G.u_cameraPos,0,0,et),e.uniform1f(G.u_fluidStrength,B.current.fluidStrength),e.uniform1f(G.u_tintStrength,B.current.tintStrength),e.uniform1f(G.u_tintGlow,B.current.tintGlow);let[qe,cA,lA]=B.current.baseColorLinear;e.uniform3f(G.u_baseColor,qe,cA,lA),e.uniform1f(G.u_reflectStrength,B.current.reflect),e.uniform1f(G.u_polish,B.current.polish),e.uniform1f(G.u_fresnelPower,pA),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,j?j[P].texture:we),e.uniform1i(G.u_tFluid,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,Me),e.uniform1i(G.u_tGradient,1),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,N.texture),e.uniform1i(G.u_tBackdrop,2),e.bindVertexArray(me),e.drawElementsInstanced(e.TRIANGLES,$t,e.UNSIGNED_SHORT,0,x),e.bindVertexArray(null)};return Lt(),()=>{cancelAnimationFrame(Ft),pt.disconnect(),_.removeEventListener("pointerdown",xt),window.removeEventListener("pointermove",_t),window.removeEventListener("pointerup",We),window.removeEventListener("pointercancel",We),_.removeEventListener("pointermove",Rt),_.removeEventListener("pointerleave",It),_.removeEventListener("wheel",yt),_.removeEventListener("touchstart",Dt),_.removeEventListener("touchmove",Tt),window.removeEventListener("touchend",Ke),window.removeEventListener("touchcancel",Ke),Ct();for(let u of[...j??[],...Se??[],Je,Oe])u&&(e.deleteFramebuffer(u.fbo),e.deleteTexture(u.texture));e.deleteTexture(Me),e.deleteTexture(we),e.deleteBuffer($),e.deleteBuffer(oe),e.deleteBuffer(ae),e.deleteBuffer(ie),e.deleteBuffer(xe),e.deleteBuffer(Ee),e.deleteBuffer(be),e.deleteBuffer(Fe),e.deleteVertexArray(ee),e.deleteVertexArray(me);for(let u of[X,W,S])e.deleteProgram(u.program);if(z)for(let u of Object.values(z))u&&e.deleteProgram(u.program)}},[]),Y("div",{ref:R,className:C,style:{width:h,height:m,position:"relative",overflow:"hidden",isolation:"isolate",background:r,touchAction:"none",userSelect:"none",WebkitUserSelect:"none",...p},children:Y("canvas",{ref:b,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",pointerEvents:"none"}})})}

var qA = {
  shape: "helix",
  scale: 159,
  metal: { polish: 100, reflect: 100 },
  hover: {
    glow: 48,
    tint: 47,
    colors: ["#FF0000", "#FF9900", "#FFEE00", "#33FF00", "#0099FF", "#9900FF"],
    strength: 142
  },
  camera: { tilt: 0, sideTilt: -6 }
};

export function XylophoneHelix(props: any) {
  return Y(jA, { ...qA, ...props });
}

export default XylophoneHelix;
