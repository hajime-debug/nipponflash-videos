#!/bin/bash
# Images de contrôle d'un short écrit avec un tableau PLANS (export const PLANS) : ./scripts/plans_tableau.sh <nom> "0.12 0.6" -> liste d'images ; durées sur stderr
cd "$(dirname "$0")/.."; T=$(mktemp -d)
node_modules/.bin/esbuild src/shorts/$1.tsx --bundle --platform=node --format=cjs --loader:.woff2=dataurl --outfile=$T/p.cjs --log-level=error
node -e 'const [p,fr]=process.argv.slice(1);const u=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:u,apply:()=>u,construct:()=>u,set:()=>true});globalThis.document={createElement:()=>u,createElementNS:()=>u};const P=require(p).PLANS,o=[];for(const [n,a,b] of P){console.error(n.padEnd(11),a,b,((b-a)/30).toFixed(2)+"s");for(const u of fr.split(" ").map(Number))o.push(Math.min(b-1,Math.round(a+(b-a)*u)))}console.log([...new Set(o)].join(","))' $T/p.cjs "${2:-0.15 0.7}"
