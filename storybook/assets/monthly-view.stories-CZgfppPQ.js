import{c as je,a as Be}from"./book-scenarios-BilDDxww.js";import{b as ce,c as we}from"./category-B3c2Fc3d.js";import{e as Ce}from"./cancellation-B33q6obR.js";import{a as oe,v as L,b as Re}from"./calendar-CBN9b8V9.js";import{r as O}from"./iframe-CTNVygaa.js";import{p as f,j as t,s as x}from"./theme-aYsoTmIm.js";import{S as Se}from"./design-motion-ChzNCXb7.js";import{u as te,a as H,d as $}from"./amount-display-preference-qk5niXF2.js";import{V as p,A as r,f as ne,C as W,u as g,M as F,a as I,s as ae,S as ke,g as de,h as ue}from"./components-CddxmjsD.js";import{C as Me}from"./cashflow-sankey-BY4XyzKp.js";import{a as Te,l as ee}from"./ledger-ui-B97RoQEc.js";import{S as me}from"./app-symbol.web-pOSvVX53.js";import{C as Ve}from"./choice-field.web-jECosC_v.js";import{D as he}from"./date-field.web-Btulczqp.js";import{s as pe}from"./card-billing-vaWBcwlE.js";import"./preload-helper-DhRmtqSx.js";import"./index-Ds-UUEkI.js";import"./index-CI3lUxau.js";function ge(e,a,s){const l=new Map(a.map(c=>[c.id,c])),i=new Map;for(const c of e){if(c.kind!==s&&!(s==="expense"&&c.kind==="reversal"))continue;const o=c.categoryId??`uncategorized-${s}`,m=o.startsWith("uncategorized-")?o:we(a,o).at(0)?.id??o;i.set(m,(i.get(m)??0)+(s==="expense"?Ce(c):c.amount))}return[...i.entries()].map(([c,o])=>({id:c,label:l.get(c)?.name??"미분류",amount:o})).sort((c,o)=>o.amount-c.amount||c.label.localeCompare(o.label,"ko"))}function Ae(e,a,s){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(s))throw new Error("월은 YYYY-MM 형식이어야 합니다.");const l=e.filter(i=>oe(i.occurredAt)===s);return le(l,a,s)}function le(e,a,s){const l=ge(e,a,"income"),i=ge(e,a,"expense"),c=[...ce(e,a,"income"),...ce(e,a,"expense")],o=l.reduce((n,d)=>n+d.amount,0),m=i.reduce((n,d)=>n+d.amount,0),B=e.filter(n=>n.kind==="reversal").reduce((n,d)=>n+d.amount,0),u=i.filter(n=>n.amount<0),R=i.filter(n=>n.amount>0),y=o-m,v=Math.max(o-u.reduce((n,d)=>n+d.amount,0),R.reduce((n,d)=>n+d.amount,0)),C=n=>v===0?0:n/v,S=l.map(n=>({...n,share:C(n.amount),kind:"income"}));for(const n of u)S.push({id:`refund-${n.id}`,label:`${n.label} 취소 환급`,amount:-n.amount,share:C(-n.amount),kind:"funding"});y<0&&S.push({id:"funding-gap",label:"이월·부족분",amount:-y,share:C(-y),kind:"funding"});const M=R.map(n=>({...n,share:C(n.amount),kind:"expense"}));return y>0&&M.push({id:"remainder",label:"남은 돈",amount:y,share:C(y),kind:"remainder"}),{month:s,totalIncome:o,totalExpense:m,totalRefund:B,netCashFlow:y,totalFlow:v,inflows:S,outflows:M,categorySummaries:c}}function P(e){return{month:e,expandedCategoryIds:new Set,view:"composition",otherOpen:!1,detailsOpen:!1}}function Ie(e,a){const[s=0,l=1]=e.split("-").map(Number),i=new Date(Date.UTC(s,l-1+a,1));return`${i.getUTCFullYear()}-${String(i.getUTCMonth()+1).padStart(2,"0")}`}function De(e,a,s,l){const i=l&&L(l.from)&&L(l.to)&&l.from<=l.to?l:void 0,o=i?((n,d)=>a.filter(k=>{const h=Re(k.occurredAt);return h>=n&&h<=d}))(i.from,i.to):void 0,m=o?le(o,s,e):Ae(a,s,e),B=Ie(e,-1),u=void 0,R=a.filter(n=>oe(n.occurredAt)===B),y=le(R,s,B),v=n=>n.kind==="income"||n.kind==="expense"||n.kind==="reversal",C=m.categorySummaries.filter(n=>n.kind==="expense"),S=new Map(C.map(n=>[n.id,we(s,n.id).slice(0,-1).map(d=>d.id)])),M=new Set([...S.values()].flat());return{report:m,expenseSummaries:C,expenseAncestors:S,hasChildren:n=>M.has(n),expenseRoots:C.filter(n=>n.depth===1).sort((n,d)=>d.aggregateAmount-n.aggregateAmount||n.label.localeCompare(d.label,"ko")),hasNegativeCategory:C.some(n=>n.aggregateAmount<0||n.directAmount<0),hasRecords:o?o.some(v):a.some(n=>v(n)&&oe(n.occurredAt)===e),customRange:i,previousRange:u,comparison:{month:B,hasRecords:R.some(v),income:y.totalIncome,expense:y.totalExpense,net:y.netCashFlow,incomeChange:m.totalIncome-y.totalIncome,expenseChange:m.totalExpense-y.totalExpense,netChange:m.netCashFlow-y.netCashFlow},topExpenses:m.outflows.filter(n=>n.kind==="expense").slice(0,3)}}function Oe(e,a){const{report:s,expenseSummaries:l,expenseAncestors:i,...c}=a;return{...s,...c,view:e.view,otherOpen:e.otherOpen,detailsOpen:e.detailsOpen,visibleSummaries:l.filter(o=>i.get(o.id)?.every(m=>e.expandedCategoryIds.has(m))),isExpanded:o=>e.expandedCategoryIds.has(o)}}function E(e,a,s,l){return Oe(e,De(e.month,a,s,l))}const We="svg",ye="path",Fe="circle",D=[f.expenseStrong,f.chartAccent,f.warning,f.chart];function xe({amounts:e,donut:a=!1}){const s=e.reduce((o,m)=>o+m,0);if(s<=0||e.some(o=>o<0))return null;let l=-Math.PI/2;const i=o=>`${110+100*Math.cos(o)} ${110+100*Math.sin(o)}`,c=a?110:220;return t.jsxs(p,{style:{alignItems:"center",justifyContent:"center",width:a?c:void 0},children:[t.jsxs(We,{width:c,height:c,viewBox:"0 0 220 220",role:"img","aria-label":"지출 구성비. 분류 목록에서 금액과 비중을 확인하세요.",children:[e.map((o,m)=>{const B=l;if(l+=o/s*Math.PI*2,!o)return null;const u=D[m%D.length];return o===s?t.jsx(ye,{d:"M 110 10 A 100 100 0 1 1 110 210 A 100 100 0 1 1 110 10 Z",fill:u},m):t.jsx(ye,{d:`M 110 110 L ${i(B)} A 100 100 0 ${l-B>Math.PI?1:0} 1 ${i(l)} Z`,fill:u},m)}),a?t.jsx(Fe,{cx:110,cy:110,r:73,fill:f.surface}):null]}),a?t.jsx(r,{adjustsFontSizeToFit:!0,numberOfLines:1,style:{position:"absolute",maxWidth:70,fontSize:11,fontWeight:"800",fontVariant:["tabular-nums"],textAlign:"center"},children:ne(s)}):null]})}function Pe({report:e,dispatch:a}){const{preference:s}=te(),l={color:H(s,"expense")},i=e.expenseRoots.filter(n=>n.aggregateAmount>0),c=e.totalExpense>0&&!e.hasNegativeCategory,o=c&&i.length>4,m=o?i.slice(0,3):c?i:e.expenseRoots,B=o?i.slice(3):[],u=B.reduce((n,d)=>n+d.aggregateAmount,0),R=Math.max(1,...e.expenseRoots.map(n=>Math.abs(n.aggregateAmount)),u),y=[...m.map(n=>n.aggregateAmount),...o?[u]:[]],v=n=>(n<0?"환급 초과 ":"")+$(s,"expense",n),C=n=>c?`${(n/e.totalExpense*100).toFixed(1)}%`:"",S=(n,d)=>e.view==="amount"?t.jsx(p,{style:j.track,children:t.jsx(p,{style:[j.fill,{width:`${Math.abs(n)/R*100}%`,backgroundColor:d}]})}):null;function M(n,d){const k=D[d%D.length],h=t.jsxs(t.Fragment,{children:[t.jsxs(p,{style:j.heading,children:[t.jsx(p,{style:[j.dot,{backgroundColor:k}]}),t.jsx(r,{style:[g.value,j.label],children:n.label}),t.jsx(r,{style:[j.amount,l],children:v(n.aggregateAmount)})]}),t.jsxs(p,{style:j.heading,children:[S(n.aggregateAmount,k),c?t.jsx(r,{style:g.helper,children:C(n.aggregateAmount)}):null]})]});return t.jsx(p,{style:j.row,children:h},n.id)}if(e.view==="composition"&&c){const n=(d,k,h,T)=>t.jsxs(p,{style:j.legendRow,children:[t.jsx(p,{style:[j.dot,{backgroundColor:D[T%D.length]}]}),t.jsx(r,{style:j.legendName,children:k}),t.jsx(r,{style:j.legendValue,children:C(h)})]},d);return t.jsxs(W,{style:j.donutCard,children:[t.jsx(r,{accessibilityRole:"header",style:g.value,children:"지출 구성비"}),t.jsxs(p,{style:{flexDirection:"row",alignItems:"center",gap:12},children:[t.jsx(xe,{amounts:y,donut:!0}),t.jsxs(p,{style:{flex:1,minWidth:0,gap:5},children:[m.map((d,k)=>n(d.id,d.label,d.aggregateAmount,k)),o?t.jsx(F,{accessibilityRole:"button",accessibilityLabel:`기타 ${B.length}개 분류, ${v(u)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>a({type:"toggleOther"}),style:{minHeight:44,justifyContent:"center"},children:n("other",e.otherOpen?"기타 ▴":"기타 ▾",u,3)}):null]})]}),e.otherOpen&&o?t.jsxs(p,{style:j.other,children:[t.jsx(r,{style:g.helper,children:"기타에 포함된 실제 분류"}),B.map((d,k)=>M(d,k+3)),t.jsx(I,{label:"기타 접기",variant:"quiet",onPress:()=>a({type:"toggleOther"})})]}):null]})}return t.jsxs(p,{style:{gap:x.sm},children:[t.jsx(r,{accessibilityRole:"header",style:g.value,children:e.view==="composition"?"지출 구성비":"분류별 금액 비교"}),c?e.view==="composition"?t.jsx(r,{style:g.helper,children:"지출 합계 대비 분류별 비중"}):null:t.jsx(r,{style:g.helper,children:e.hasNegativeCategory?"환급 초과가 포함되어 구성비 대신 분류 순액을 표시합니다.":e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),c&&e.view==="composition"?t.jsx(xe,{amounts:y}):null,m.length?t.jsxs(W,{style:j.list,children:[m.map(M),o?t.jsxs(t.Fragment,{children:[t.jsxs(F,{accessibilityRole:"button",accessibilityLabel:`기타 ${B.length}개 분류, ${v(u)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>a({type:"toggleOther"}),style:({pressed:n})=>[j.row,n&&{backgroundColor:f.primarySoft}],children:[t.jsxs(p,{style:j.heading,children:[t.jsx(p,{style:[j.dot,{backgroundColor:D[3]}]}),t.jsxs(r,{style:[g.value,j.label],children:["기타 · ",B.length,"개 분류"]}),t.jsx(r,{style:[j.amount,l],children:v(u)})]}),t.jsxs(p,{style:j.heading,children:[S(u,D[3]),t.jsxs(r,{style:g.helper,children:[C(u)," · ",e.otherOpen?"접기":"펼치기"]})]})]}),e.otherOpen?t.jsxs(p,{style:j.other,children:[t.jsx(r,{style:g.helper,children:"기타에 포함된 실제 분류"}),B.map((n,d)=>M(n,d+3)),t.jsx(I,{label:"기타 접기",variant:"quiet",onPress:()=>a({type:"toggleOther"})})]}):null]}):null]}):null]})}const j=ae.create({donutCard:{backgroundColor:f.surface,borderWidth:1,borderColor:f.borderSubtle,borderRadius:16,padding:12},legendRow:{flexDirection:"row",alignItems:"center",gap:5},legendName:{flex:1,minWidth:0,fontSize:12},legendValue:{fontSize:12,fontWeight:"700",fontVariant:["tabular-nums"]},list:{paddingVertical:0},row:{minHeight:56,paddingVertical:x.sm,gap:x.xs,borderBottomWidth:1,borderBottomColor:f.borderSubtle},heading:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:x.sm},label:{flexGrow:1,flexShrink:1,flexBasis:100,minWidth:0},amount:{color:f.expenseStrong,fontSize:15,fontWeight:"600",fontVariant:["tabular-nums"],textAlign:"right"},dot:{width:8,height:8,borderRadius:4},track:{flex:1,minWidth:40,height:5,backgroundColor:f.borderSubtle,borderRadius:3},fill:{height:5,borderRadius:3},other:{paddingLeft:x.sm,gap:x.xs,borderLeftWidth:2,borderLeftColor:f.border}});function Ee({label:e,value:a,options:s,onChange:l,disabled:i=!1}){const[c,o]=O.useState(null),m=s.some(u=>u.value===a),B=t.jsx(p,{accessibilityRole:"radiogroup",accessibilityLabel:e,style:A.group,children:s.map((u,R)=>{const y=u.value===a;return t.jsx(F,{accessibilityRole:"radio",accessibilityLabel:u.accessibilityLabel??u.label,disabled:i,accessibilityState:{checked:y,disabled:i},"aria-checked":y,tabIndex:!i&&(y||!m&&R===0)?0:-1,onFocus:()=>o(u.value),onBlur:()=>o(null),onPress:()=>l(u.value),style:({pressed:v})=>[A.chip,y&&A.selected,c===u.value&&A.focused,v&&A.pressed,i&&A.disabled],children:t.jsx(r,{style:[A.label,y&&A.selectedLabel],children:u.label})},u.value)})});return t.jsx(Te,{children:B})}const A=ae.create({group:{flexDirection:"row",alignItems:"center",flexWrap:"wrap",gap:5},chip:{minHeight:44,minWidth:44,maxWidth:"100%",paddingHorizontal:8,paddingVertical:8,justifyContent:"center",alignItems:"center",borderRadius:999,backgroundColor:"#f2eee7"},selected:{backgroundColor:"#212227"},label:{color:"#212227",fontSize:12,lineHeight:16,fontWeight:"700",textAlign:"center"},selectedLabel:{color:"#fff"},focused:{outlineColor:f.ink,outlineWidth:2,outlineOffset:0,outlineStyle:"solid"},pressed:{opacity:.75},disabled:{opacity:.55}}),be=[{value:"composition",label:"구성비"},{value:"amount",label:"금액 비교"},{value:"flow",label:"돈의 흐름"},{value:"comparison",label:"전월 비교"}];function Le({value:e,onChange:a,custom:s=!1}){return t.jsx(Ee,{label:"통계 분석 보기",value:e,options:s?be.map(l=>l.value==="comparison"?{...l,label:"직전 기간 비교"}:l):be,onChange:a})}function He({report:e,dispatch:a,onRangeChange:s}){const{preference:l}=te(),[i,c]=e.month.split("-"),o=e.customRange?e.customRange.from+" ~ "+e.customRange.to:i+"년 "+Number(c)+"월",m=O.useRef(null),[B,u]=O.useState(!1),[R,y]=O.useState("month"),[v,C]=O.useState(e.month),[S,M]=O.useState(e.customRange?.from??`${e.month}-01`),[n,d]=O.useState(e.customRange?.to??`${e.month}-01`),k=h=>{if(e.customRange&&s){const T=Math.round((Date.parse(e.customRange.to)-Date.parse(e.customRange.from))/864e5)+1;s({from:pe(e.customRange.from,h*T),to:pe(e.customRange.to,h*T)})}else a({type:h===-1?"previousMonth":"nextMonth"})};return t.jsxs(ke,{scrollRef:m,children:[t.jsx(Le,{value:e.view,custom:!!e.customRange,onChange:h=>{a({type:"selectView",view:h}),m.current?.scrollTo({y:0,animated:!1})}}),t.jsxs(p,{style:ee.periodFrame,children:[t.jsx(F,{accessibilityRole:"button",accessibilityLabel:e.customRange?"이전 기간":"이전 달",style:({pressed:h})=>[b.monthButton,{width:44,height:44,borderWidth:0,backgroundColor:"transparent"},h&&b.pressed],onPress:()=>k(-1),children:t.jsx(me,{name:{ios:"chevron.left",android:"chevron_left",web:"chevron_left"},tintColor:f.ink,size:20})}),t.jsx(F,{accessibilityRole:"button",accessibilityLabel:"조회 기간 선택",disabled:!s,style:b.monthTitle,onPress:()=>{y(e.customRange?"custom":"month"),C(e.month),M(e.customRange?.from??e.month+"-01"),d(e.customRange?.to??e.month+"-01"),u(!0)},children:t.jsx(r,{style:{fontSize:14,fontWeight:"700",textAlign:"center"},children:o})}),t.jsx(F,{accessibilityRole:"button",accessibilityLabel:e.customRange?"다음 기간":"다음 달",style:({pressed:h})=>[b.monthButton,{width:44,height:44,borderWidth:0,backgroundColor:"transparent"},h&&b.pressed],onPress:()=>k(1),children:t.jsx(me,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:f.ink,size:20})})]}),s?t.jsxs(Se,{visible:B,onClose:()=>u(!1),dismissLabel:"조회 기간 닫기",sheetStyle:{backgroundColor:f.surface,padding:x.md,gap:x.sm},children:[t.jsx(r,{accessibilityRole:"header",style:g.value,children:"조회 기간"}),t.jsxs(p,{style:{flexDirection:"row",gap:x.sm},children:[t.jsx(I,{label:"월 선택",variant:"outlined",toggled:R==="month",onPress:()=>y("month")}),t.jsx(I,{label:"직접 지정",variant:"outlined",toggled:R==="custom",onPress:()=>y("custom")})]}),R==="month"?t.jsxs(t.Fragment,{children:[t.jsxs(p,{style:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},children:[t.jsx(I,{label:"이전 해",variant:"quiet",onPress:()=>C(String(Number(v.slice(0,4))-1)+v.slice(4))}),t.jsxs(r,{style:g.value,children:[v.slice(0,4),"년"]}),t.jsx(I,{label:"다음 해",variant:"quiet",onPress:()=>C(String(Number(v.slice(0,4))+1)+v.slice(4))})]}),t.jsx(Ve,{label:"조회 월",value:v.slice(5,7),options:Array.from({length:12},(h,T)=>({label:T+1+"월",value:String(T+1).padStart(2,"0")})),onChange:h=>C(v.slice(0,5)+h)})]}):t.jsxs(t.Fragment,{children:[t.jsx(he,{label:"시작일",value:S,onChange:M}),t.jsx(he,{label:"종료일",value:n,onChange:d})]}),t.jsx(I,{label:"적용",disabled:R==="month"?!L(v+"-01"):!L(S)||!L(n)||S>n,onPress:()=>{R==="month"?s(void 0,v):s({from:S,to:n}),u(!1)}})]}):null,t.jsxs(W,{style:ee.metricFrame,children:[t.jsx(se,{label:"수입",amount:e.totalIncome,kind:"income"}),t.jsx(se,{label:e.totalExpense<0?"환급 초과":"지출",amount:e.totalExpense,kind:"expense"}),t.jsx(se,{label:"차액",amount:e.netCashFlow})]}),!e.hasRecords&&e.view!=="comparison"?t.jsxs(W,{children:[t.jsx(r,{style:g.helper,children:"이 기간에 거래가 없어요"}),t.jsx(r,{style:g.helper,children:"위에서 다른 기간을 선택해 볼 수 있어요."})]}):null,e.view==="comparison"?t.jsx($e,{comparison:e.comparison,customRange:e.customRange,previousRange:e.previousRange}):null,e.hasRecords&&(e.view==="composition"||e.view==="amount")?t.jsx(Pe,{report:e,dispatch:a}):null,e.hasRecords&&e.view==="flow"?t.jsxs(p,{style:b.section,children:[t.jsx(de,{title:"돈의 흐름"}),t.jsx(r,{style:g.helper,children:"수입원에서 지출·잔액으로 이어지는 월 전체 흐름입니다. 개별 결제의 자금 출처를 뜻하지 않습니다."}),e.inflows.some(h=>h.id==="funding-gap")?t.jsx(r,{style:g.helper,children:"이월·부족분은 흐름 보정을 위한 가상 유입이며 실제 수입이 아닙니다."}):null,t.jsx(W,{children:e.totalFlow===0&&e.totalRefund>0?t.jsx(r,{style:g.subtitle,children:"승인과 취소가 상쇄되어 순현금흐름이 없습니다."}):t.jsx(Me,{inflows:e.inflows,outflows:e.outflows,totalFlow:e.totalFlow})})]}):null,e.hasRecords&&e.view!=="comparison"?t.jsx(I,{label:e.detailsOpen?"분류별 상세 접기":"분류별 상세",accessibilityLabel:e.detailsOpen?"분류별 상세 접기":"분류별 상세 펼치기",variant:"quiet",expanded:e.detailsOpen,onPress:()=>a({type:"toggleDetails"})}):null,e.detailsOpen&&e.view!=="comparison"?t.jsx(t.Fragment,{children:e.hasRecords&&(e.visibleSummaries.length>0||e.totalRefund>0)?t.jsxs(p,{style:b.section,children:[t.jsx(de,{title:"지출 통계"}),t.jsx(W,{style:b.breakdownCard,children:e.visibleSummaries.map((h,T)=>t.jsxs(p,{style:[b.breakdownRow,T>0&&b.divider],children:[t.jsx(F,{disabled:!e.hasChildren(h.id),accessibilityRole:e.hasChildren(h.id)?"button":void 0,accessibilityLabel:`통계 분류 ${h.path}`,style:b.breakdownLabel,onPress:()=>a({type:"toggleCategory",id:h.id}),children:t.jsx(r,{style:g.value,children:h.label})}),t.jsx(r,{style:[b.breakdownAmount,{color:H(l,"expense")}],children:$(l,"expense",h.aggregateAmount)})]},h.id))})]}):null}):null,e.totalRefund>0?t.jsxs(r,{style:g.helper,children:["카드 승인 취소 ",ne(e.totalRefund),"를 취소 발생월 지출에서 차감했습니다. 총수입에는 포함하지 않습니다."]}):null]})}ae.create({brief:{flexDirection:"row",flexWrap:"wrap",gap:x.sm,alignItems:"baseline"}});function $e({comparison:e,customRange:a,previousRange:s}){const{preference:l}=te(),i=[{label:"수입",previous:$(l,"income",e.income),color:H(l,"income"),delta:e.incomeChange},{label:"지출",previous:(e.expense<0?"환급 초과 ":"")+$(l,"expense",e.expense),color:H(l,"expense"),delta:e.expenseChange},{label:"순현금흐름",previous:ne(e.net),delta:e.netChange}],c=e.expense>0?e.expenseChange/e.expense*100:null;return t.jsxs(W,{style:b.comparison,children:[t.jsx(r,{accessibilityRole:"header",style:g.value,children:a?"직전 기간 비교":"전월 비교"}),a&&s?t.jsxs(r,{children:[a.from," ~ ",a.to," / ",s.from," ~ ",s.to]}):null,e.hasRecords?t.jsxs(t.Fragment,{children:[t.jsxs(p,{role:"table",accessibilityLabel:"지난달과 비교",children:[t.jsxs(p,{role:"row",style:b.compareRow,children:[t.jsx(r,{role:"columnheader",style:[g.label,b.compareName],children:"항목"}),t.jsx(r,{role:"columnheader",style:[g.label,b.compareValue],children:"전월"}),t.jsx(r,{role:"columnheader",style:[g.label,b.compareDelta],children:"증감"})]}),i.map(o=>t.jsxs(p,{role:"row",style:[b.compareRow,b.divider],children:[t.jsx(r,{role:"rowheader",style:[b.compareText,b.compareName],children:o.label}),t.jsx(r,{role:"cell",style:[b.compareText,b.compareValue,o.color?{color:o.color}:void 0],children:o.previous}),t.jsx(ue,{role:"cell",value:o.delta,style:[b.compareText,b.compareDelta]})]},o.label))]}),c===null?t.jsx(r,{style:g.helper,children:e.expense===0?"전월 지출이 0원이므로 증감률은 계산하지 않습니다.":"전월 순지출이 음수이므로 증감률은 계산하지 않습니다."}):t.jsxs(p,{style:[g.row,{gap:x.xs}],children:[t.jsx(r,{style:g.helper,children:"지출 증감률"}),t.jsx(ue,{value:c,unit:"%",context:"지출 증감률",style:g.helper})]})]}):t.jsx(r,{style:g.subtitle,children:"비교할 기록이 부족해요"})]})}function se({label:e,amount:a,kind:s}){const{preference:l}=te(),i=s?H(l,s):f.ink;return t.jsxs(p,{style:[ee.metricCell,{paddingHorizontal:8,paddingLeft:s==="income"?0:8,paddingRight:s?8:0},s!=="income"&&ee.metricDivider],children:[t.jsx(r,{style:g.label,children:e}),t.jsx(r,{style:[b.metricAmount,{fontSize:14,fontWeight:"700",textAlign:"right"},{color:i}],children:s?$(l,s,a):ne(a)})]})}const b=ae.create({rangeLink:{minHeight:44,justifyContent:"center",alignSelf:"flex-start"},monthPicker:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:x.md},monthTitle:{flex:1,alignItems:"center",gap:x.xs},monthButton:{width:48,height:48,alignItems:"center",justifyContent:"center",backgroundColor:f.surface,borderColor:f.border,borderWidth:1,borderRadius:8},monthButtonText:{color:f.ink,fontSize:32,lineHeight:34,fontWeight:"700"},pressed:{opacity:.76},summaryGrid:{flexDirection:"row",flexWrap:"wrap",gap:x.sm},metric:{flexGrow:1,flexBasis:80,gap:x.xs},metricAmount:{fontSize:16,fontWeight:"600",fontVariant:["tabular-nums"]},recordsLink:{alignItems:"flex-end"},comparison:{gap:x.sm},compareRow:{flexDirection:"row",alignItems:"baseline",gap:x.xs,paddingVertical:x.sm},compareText:{fontSize:13,lineHeight:19,color:f.ink},compareName:{flex:.8,minWidth:0},compareValue:{flex:1,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},compareDelta:{flex:1.25,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},rankRow:{minHeight:52,justifyContent:"center",gap:x.xs,paddingVertical:x.sm},rankHeading:{flexDirection:"row",alignItems:"center",gap:x.sm},rankLabel:{flex:1},rankTrack:{flex:1,height:5,borderRadius:3,backgroundColor:f.borderSubtle},rankFill:{height:5,borderRadius:3,backgroundColor:f.expenseStrong},section:{gap:x.md},breakdownCard:{paddingVertical:0},breakdownRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",minHeight:56,paddingVertical:x.md},breakdownLabel:{minHeight:44,flex:1,flexDirection:"row",alignItems:"center",gap:x.sm},breakdownAmount:{color:f.expenseStrong,fontSize:15,fontWeight:"600"},divider:{borderTopWidth:1,borderTopColor:f.border},dot:{width:10,height:10,borderRadius:5},empty:{gap:x.xs,paddingVertical:x.lg}}),{expect:w,fn:qe}=__STORYBOOK_MODULE_TEST__,V=je(),fe=Be(),q=E(P("2026-08"),V.transactions,V.categories),it={title:"Screens/Monthly",component:He,args:{report:q,dispatch:qe()},argTypes:{report:{control:!1},dispatch:{control:!1}}},z={args:{report:{...q,detailsOpen:!0}},play:async({args:e,canvas:a,userEvent:s})=>{await w(a.getByRole("img",{name:/지출 구성비/})).toBeVisible();const[l]=a.queryAllByRole("button",{name:/통계 분류/});l&&(await s.click(l),await w(e.dispatch).toHaveBeenCalledWith(w.objectContaining({type:"toggleCategory"})))}},N={args:{report:{...q,view:"amount"}},play:async({canvas:e})=>{await w(e.getByText("분류별 금액 비교")).toBeVisible(),await w(e.queryByRole("img",{name:/지출 구성비/})).not.toBeInTheDocument()}},_={args:{report:{...q,view:"flow"}},play:async({canvas:e})=>{await w(e.getByRole("img",{name:/월 총 현금흐름/})).toBeVisible()}},G={args:{report:{...q,view:"comparison"}}},Y={args:{report:E(P("2026-08"),fe.transactions,fe.categories)},play:async({canvas:e})=>{await w(e.getByText("이 기간에 거래가 없어요")).toBeVisible(),await w(e.queryByRole("img",{name:/월 총 현금흐름/})).not.toBeInTheDocument(),await w(e.queryByText("지출 통계")).not.toBeInTheDocument(),await w(e.queryByRole("table",{name:"지난달과 비교"})).not.toBeInTheDocument()}},U={args:{report:E({...P("2026-09"),view:"comparison"},V.transactions,V.categories)},play:async({canvas:e})=>{await w(e.getByRole("columnheader",{name:"증감"})).toBeVisible(),await w(e.getByRole("table",{name:"지난달과 비교"})).toBeVisible()}},Z={play:async({args:e,canvas:a,userEvent:s})=>{await s.click(a.getByRole("button",{name:"이전 달"})),await w(e.dispatch).toHaveBeenCalledWith({type:"previousMonth"})}},K={args:{report:E(P("2026-08"),V.transactions.filter(e=>e.kind==="expense"),V.categories)},play:async({canvas:e})=>{await w(e.getByText("-183,400원")).toBeVisible()}},re=V.transactions.find(e=>e.kind==="expense"),{fromAccountId:ct,toAccountId:dt,...ze}=re,J={args:{report:E(P("2026-09"),[{...ze,id:"refund-only",kind:"reversal",reversalOfId:re.id,fromAccountId:"card",amount:3e3,occurredAt:"2026-09-01T03:00:00Z"}],V.categories)},play:async({canvas:e})=>{await w(e.getByText("환급 초과",{exact:!0})).toBeVisible(),await w(e.getAllByText("3,000원",{exact:!0})[0]).toBeVisible(),await w(e.queryByText("-3,000원",{exact:!0})).not.toBeInTheDocument(),await w(e.getByText("수입",{exact:!0})).toBeVisible(),await w(e.getByText(/카드 승인 취소 3,000원/)).toBeVisible()}},ie=Array.from({length:6},(e,a)=>({...V.categories.find(s=>s.kind==="expense"),id:"review-root-"+a,name:"분류 "+a,parentCategoryId:void 0})),ve=ie.map((e,a)=>({...re,id:"review-expense-"+a,categoryId:e.id,amount:(6-a)*1e3})),Q={args:{report:E({...P("2026-08"),otherOpen:!0},ve,ie)},play:async({canvas:e,userEvent:a,args:s})=>{await w(e.getByText("기타에 포함된 실제 분류")).toBeVisible(),await w(e.getByText("분류 4",{exact:!0})).toBeVisible(),await w(e.queryByRole("button",{name:/^분류 거래 분류 4,/})).not.toBeInTheDocument(),await a.click(e.getByRole("radio",{name:"금액 비교"})),await w(s.dispatch).toHaveBeenCalledWith({type:"selectView",view:"amount"})}},X={args:{report:E(P("2026-08"),ve,ie)},play:async({canvas:e,userEvent:a,args:s})=>{await w(e.queryByText("기타에 포함된 실제 분류")).not.toBeInTheDocument(),await a.click(e.getByRole("button",{name:/기타 3개 분류/})),await w(s.dispatch).toHaveBeenCalledWith({type:"toggleOther"})}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      detailsOpen: true
    }
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByRole('img', {
      name: /지출 구성비/
    })).toBeVisible();
    const [category] = canvas.queryAllByRole('button', {
      name: /통계 분류/
    });
    if (category) {
      await userEvent.click(category);
      await expect(args.dispatch).toHaveBeenCalledWith(expect.objectContaining({
        type: 'toggleCategory'
      }));
    }
  }
}`,...z.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      view: 'amount'
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('분류별 금액 비교')).toBeVisible();
    await expect(canvas.queryByRole('img', {
      name: /지출 구성비/
    })).not.toBeInTheDocument();
  }
}`,...N.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      view: 'flow'
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('img', {
      name: /월 총 현금흐름/
    })).toBeVisible();
  }
}`,..._.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      view: 'comparison'
    }
  }
}`,...G.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), empty.transactions, empty.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('이 기간에 거래가 없어요')).toBeVisible();
    await expect(canvas.queryByRole('img', {
      name: /월 총 현금흐름/
    })).not.toBeInTheDocument();
    await expect(canvas.queryByText('지출 통계')).not.toBeInTheDocument();
    await expect(canvas.queryByRole('table', {
      name: '지난달과 비교'
    })).not.toBeInTheDocument();
  }
}`,...Y.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel({
      ...createMonthlyState('2026-09'),
      view: 'comparison'
    }, active.transactions, active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('columnheader', {
      name: '증감'
    })).toBeVisible();
    await expect(canvas.getByRole('table', {
      name: '지난달과 비교'
    })).toBeVisible();
  }
}`,...U.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '이전 달'
    }));
    await expect(args.dispatch).toHaveBeenCalledWith({
      type: 'previousMonth'
    });
  }
}`,...Z.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), active.transactions.filter(item => item.kind === 'expense'), active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('-183,400원')).toBeVisible();
  }
}`,...K.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-09'), [{
      ...approvalFields,
      id: 'refund-only',
      kind: 'reversal',
      reversalOfId: approval.id,
      fromAccountId: 'card',
      amount: 3000,
      occurredAt: '2026-09-01T03:00:00Z'
    }], active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('환급 초과', {
      exact: true
    })).toBeVisible();
    await expect(canvas.getAllByText('3,000원', {
      exact: true
    })[0]!).toBeVisible();
    await expect(canvas.queryByText('-3,000원', {
      exact: true
    })).not.toBeInTheDocument();
    await expect(canvas.getByText('수입', {
      exact: true
    })).toBeVisible();
    await expect(canvas.getByText(/카드 승인 취소 3,000원/)).toBeVisible();
  }
}`,...J.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel({
      ...createMonthlyState('2026-08'),
      otherOpen: true
    }, manyTransactions, manyCategories)
  },
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    await expect(canvas.getByText('기타에 포함된 실제 분류')).toBeVisible();
    await expect(canvas.getByText('분류 4', {
      exact: true
    })).toBeVisible();
    await expect(canvas.queryByRole('button', {
      name: /^분류 거래 분류 4,/
    })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('radio', {
      name: '금액 비교'
    }));
    await expect(args.dispatch).toHaveBeenCalledWith({
      type: 'selectView',
      view: 'amount'
    });
  }
}`,...Q.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), manyTransactions, manyCategories)
  },
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    await expect(canvas.queryByText('기타에 포함된 실제 분류')).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: /기타 3개 분류/
    }));
    await expect(args.dispatch).toHaveBeenCalledWith({
      type: 'toggleOther'
    });
  }
}`,...X.parameters?.docs?.source}}};const ut=["Populated","AmountComparison","Flow","Comparison","Empty","EmptyWithPrevious","PreviousMonth","NegativeCashFlow","RefundOnly","OtherCategories","OtherCategoriesCollapsed"];export{N as AmountComparison,G as Comparison,Y as Empty,U as EmptyWithPrevious,_ as Flow,K as NegativeCashFlow,Q as OtherCategories,X as OtherCategoriesCollapsed,z as Populated,Z as PreviousMonth,J as RefundOnly,ut as __namedExportsOrder,it as default};
