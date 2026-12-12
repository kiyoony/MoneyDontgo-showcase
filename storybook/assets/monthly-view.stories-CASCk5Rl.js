import{c as Ce,a as Re}from"./book-scenarios-BilDDxww.js";import{b as ce,c as oe}from"./category-DOA_tZpg.js";import{e as Se}from"./cancellation-B33q6obR.js";import{a as se,v as J,b as de}from"./calendar-CBN9b8V9.js";import{s as ue}from"./card-billing-vaWBcwlE.js";import{r as D}from"./iframe-DrO_6qMv.js";import{p as w,j as t,s as j}from"./theme-aYsoTmIm.js";import{S as ke}from"./design-motion-BCqdPHzV.js";import{u as X,a as E,d as L}from"./amount-display-preference-DWhYmSl3.js";import{V as m,A as c,f as ee,C as A,u as p,M as I,a as F,s as te,S as Te,g as me,h as pe}from"./components-DhKlkdFM.js";import{C as Ve}from"./cashflow-sankey-DikPKB5l.js";import{a as Me,l as Q}from"./ledger-ui-BbuRKa3h.js";import{S as he}from"./app-symbol.web-pOSvVX53.js";import{D as ge}from"./date-field.web-DAdInm5R.js";import"./preload-helper-DhRmtqSx.js";import"./index-CiRNPXiX.js";import"./index-Cmv2hADo.js";function ye(e,n,o){const l=new Map(n.map(d=>[d.id,d])),r=new Map;for(const d of e){if(d.kind!==o&&!(o==="expense"&&d.kind==="reversal"))continue;const s=d.categoryId??`uncategorized-${o}`,y=s.startsWith("uncategorized-")?s:oe(n,s).at(0)?.id??s;r.set(y,(r.get(y)??0)+(o==="expense"?Se(d):d.amount))}return[...r.entries()].map(([d,s])=>({id:d,label:l.get(d)?.name??"미분류",amount:s})).sort((d,s)=>s.amount-d.amount||d.label.localeCompare(s.label,"ko"))}function xe(e,n,o){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(o))throw new Error("월은 YYYY-MM 형식이어야 합니다.");const l=e.filter(r=>se(r.occurredAt)===o);return le(l,n,o)}function le(e,n,o){const l=ye(e,n,"income"),r=ye(e,n,"expense"),d=[...ce(e,n,"income"),...ce(e,n,"expense")],s=l.reduce((a,x)=>a+x.amount,0),y=r.reduce((a,x)=>a+x.amount,0),b=e.filter(a=>a.kind==="reversal").reduce((a,x)=>a+x.amount,0),u=r.filter(a=>a.amount<0),S=r.filter(a=>a.amount>0),v=s-y,R=Math.max(s-u.reduce((a,x)=>a+x.amount,0),S.reduce((a,x)=>a+x.amount,0)),h=a=>R===0?0:a/R,i=l.map(a=>({...a,share:h(a.amount),kind:"income"}));for(const a of u)i.push({id:`refund-${a.id}`,label:`${a.label} 취소 환급`,amount:-a.amount,share:h(-a.amount),kind:"funding"});v<0&&i.push({id:"funding-gap",label:"이월·부족분",amount:-v,share:h(-v),kind:"funding"});const C=S.map(a=>({...a,share:h(a.amount),kind:"expense"}));return v>0&&C.push({id:"remainder",label:"남은 돈",amount:v,share:h(v),kind:"remainder"}),{month:o,totalIncome:s,totalExpense:y,totalRefund:b,netCashFlow:v,totalFlow:R,inflows:i,outflows:C,categorySummaries:d}}function O(e){return{month:e,expandedCategoryIds:new Set,view:"composition",otherOpen:!1,detailsOpen:!1}}function Ae(e,n){const[o=0,l=1]=e.split("-").map(Number),r=new Date(Date.UTC(o,l-1+n,1));return`${r.getUTCFullYear()}-${String(r.getUTCMonth()+1).padStart(2,"0")}`}function W(e,n,o,l){const r=l&&J(l.from)&&J(l.to)&&l.from<=l.to?l:void 0,d=(i,C)=>n.filter(a=>de(a.occurredAt)>=i&&de(a.occurredAt)<=C),s=r?le(d(r.from,r.to),o,e.month):xe(n,o,e.month),y=Ae(e.month,-1),b=r?{from:ue(r.from,-0),to:ue(r.from,-1)}:void 0,u=b?d(b.from,b.to):n.filter(i=>se(i.occurredAt)===y),S=b?le(u,o,y):xe(n,o,y),v=i=>n.some(C=>se(C.occurredAt)===i&&(C.kind==="income"||C.kind==="expense"||C.kind==="reversal")),R=s.categorySummaries.filter(i=>i.kind==="expense"),h=i=>R.some(C=>oe(o,C.id).slice(0,-1).some(a=>a.id===i));return{...s,view:e.view,otherOpen:e.otherOpen,detailsOpen:e.detailsOpen,expenseRoots:R.filter(i=>i.depth===1).sort((i,C)=>C.aggregateAmount-i.aggregateAmount||i.label.localeCompare(C.label,"ko")),hasNegativeCategory:R.some(i=>i.aggregateAmount<0||i.directAmount<0),hasRecords:r?d(r.from,r.to).some(i=>i.kind==="income"||i.kind==="expense"||i.kind==="reversal"):v(e.month),customRange:r,previousRange:b,comparison:{month:y,hasRecords:u.some(i=>i.kind==="income"||i.kind==="expense"||i.kind==="reversal"),income:S.totalIncome,expense:S.totalExpense,net:S.netCashFlow,incomeChange:s.totalIncome-S.totalIncome,expenseChange:s.totalExpense-S.totalExpense,netChange:s.netCashFlow-S.netCashFlow},topExpenses:s.outflows.filter(i=>i.kind==="expense").slice(0,3),month:e.month,visibleSummaries:R.filter(i=>oe(o,i.id).slice(0,-1).every(C=>e.expandedCategoryIds.has(C.id))),hasChildren:h,isExpanded:i=>e.expandedCategoryIds.has(i)}}const Ie="svg",fe="path",Oe="circle",M=[w.expenseStrong,w.chartAccent,w.warning,w.chart];function be({amounts:e,donut:n=!1}){const o=e.reduce((s,y)=>s+y,0);if(o<=0||e.some(s=>s<0))return null;let l=-Math.PI/2;const r=s=>`${110+100*Math.cos(s)} ${110+100*Math.sin(s)}`,d=n?110:220;return t.jsxs(m,{style:{alignItems:"center",justifyContent:"center",width:n?d:void 0},children:[t.jsxs(Ie,{width:d,height:d,viewBox:"0 0 220 220",role:"img","aria-label":"지출 구성비. 분류 목록에서 금액과 비중을 확인하세요.",children:[e.map((s,y)=>{const b=l;if(l+=s/o*Math.PI*2,!s)return null;const u=M[y%M.length];return s===o?t.jsx(fe,{d:"M 110 10 A 100 100 0 1 1 110 210 A 100 100 0 1 1 110 10 Z",fill:u},y):t.jsx(fe,{d:`M 110 110 L ${r(b)} A 100 100 0 ${l-b>Math.PI?1:0} 1 ${r(l)} Z`,fill:u},y)}),n?t.jsx(Oe,{cx:110,cy:110,r:73,fill:w.surface}):null]}),n?t.jsx(c,{adjustsFontSizeToFit:!0,numberOfLines:1,style:{position:"absolute",maxWidth:70,fontSize:11,fontWeight:"800",fontVariant:["tabular-nums"],textAlign:"center"},children:ee(o)}):null]})}function We({report:e,dispatch:n}){const{preference:o}=X(),l={color:E(o,"expense")},r=e.expenseRoots.filter(a=>a.aggregateAmount>0),d=e.totalExpense>0&&!e.hasNegativeCategory,s=d&&r.length>4,y=s?r.slice(0,3):d?r:e.expenseRoots,b=s?r.slice(3):[],u=b.reduce((a,x)=>a+x.aggregateAmount,0),S=Math.max(1,...e.expenseRoots.map(a=>Math.abs(a.aggregateAmount)),u),v=[...y.map(a=>a.aggregateAmount),...s?[u]:[]],R=a=>(a<0?"환급 초과 ":"")+L(o,"expense",a),h=a=>d?`${(a/e.totalExpense*100).toFixed(1)}%`:"",i=(a,x)=>e.view==="amount"?t.jsx(m,{style:B.track,children:t.jsx(m,{style:[B.fill,{width:`${Math.abs(a)/S*100}%`,backgroundColor:x}]})}):null;function C(a,x){const T=M[x%M.length],ne=t.jsxs(t.Fragment,{children:[t.jsxs(m,{style:B.heading,children:[t.jsx(m,{style:[B.dot,{backgroundColor:T}]}),t.jsx(c,{style:[p.value,B.label],children:a.label}),t.jsx(c,{style:[B.amount,l],children:R(a.aggregateAmount)})]}),t.jsxs(m,{style:B.heading,children:[i(a.aggregateAmount,T),d?t.jsx(c,{style:p.helper,children:h(a.aggregateAmount)}):null]})]});return t.jsx(m,{style:B.row,children:ne},a.id)}if(e.view==="composition"&&d){const a=(x,T,ne,Be)=>t.jsxs(m,{style:B.legendRow,children:[t.jsx(m,{style:[B.dot,{backgroundColor:M[Be%M.length]}]}),t.jsx(c,{style:B.legendName,children:T}),t.jsx(c,{style:B.legendValue,children:h(ne)})]},x);return t.jsxs(A,{style:B.donutCard,children:[t.jsx(c,{accessibilityRole:"header",style:p.value,children:"지출 구성비"}),t.jsxs(m,{style:{flexDirection:"row",alignItems:"center",gap:12},children:[t.jsx(be,{amounts:v,donut:!0}),t.jsxs(m,{style:{flex:1,minWidth:0,gap:5},children:[y.map((x,T)=>a(x.id,x.label,x.aggregateAmount,T)),s?t.jsx(I,{accessibilityRole:"button",accessibilityLabel:`기타 ${b.length}개 분류, ${R(u)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>n({type:"toggleOther"}),style:{minHeight:44,justifyContent:"center"},children:a("other",e.otherOpen?"기타 ▴":"기타 ▾",u,3)}):null]})]}),e.otherOpen&&s?t.jsxs(m,{style:B.other,children:[t.jsx(c,{style:p.helper,children:"기타에 포함된 실제 분류"}),b.map((x,T)=>C(x,T+3)),t.jsx(F,{label:"기타 접기",variant:"quiet",onPress:()=>n({type:"toggleOther"})})]}):null]})}return t.jsxs(m,{style:{gap:j.sm},children:[t.jsx(c,{accessibilityRole:"header",style:p.value,children:e.view==="composition"?"지출 구성비":"분류별 금액 비교"}),d?e.view==="composition"?t.jsx(c,{style:p.helper,children:"지출 합계 대비 분류별 비중"}):null:t.jsx(c,{style:p.helper,children:e.hasNegativeCategory?"환급 초과가 포함되어 구성비 대신 분류 순액을 표시합니다.":e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),d&&e.view==="composition"?t.jsx(be,{amounts:v}):null,y.length?t.jsxs(A,{style:B.list,children:[y.map(C),s?t.jsxs(t.Fragment,{children:[t.jsxs(I,{accessibilityRole:"button",accessibilityLabel:`기타 ${b.length}개 분류, ${R(u)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>n({type:"toggleOther"}),style:({pressed:a})=>[B.row,a&&{backgroundColor:w.primarySoft}],children:[t.jsxs(m,{style:B.heading,children:[t.jsx(m,{style:[B.dot,{backgroundColor:M[3]}]}),t.jsxs(c,{style:[p.value,B.label],children:["기타 · ",b.length,"개 분류"]}),t.jsx(c,{style:[B.amount,l],children:R(u)})]}),t.jsxs(m,{style:B.heading,children:[i(u,M[3]),t.jsxs(c,{style:p.helper,children:[h(u)," · ",e.otherOpen?"접기":"펼치기"]})]})]}),e.otherOpen?t.jsxs(m,{style:B.other,children:[t.jsx(c,{style:p.helper,children:"기타에 포함된 실제 분류"}),b.map((a,x)=>C(a,x+3)),t.jsx(F,{label:"기타 접기",variant:"quiet",onPress:()=>n({type:"toggleOther"})})]}):null]}):null]}):null]})}const B=te.create({donutCard:{backgroundColor:w.surface,borderWidth:1,borderColor:w.borderSubtle,borderRadius:16,padding:12},legendRow:{flexDirection:"row",alignItems:"center",gap:5},legendName:{flex:1,minWidth:0,fontSize:12},legendValue:{fontSize:12,fontWeight:"700",fontVariant:["tabular-nums"]},list:{paddingVertical:0},row:{minHeight:56,paddingVertical:j.sm,gap:j.xs,borderBottomWidth:1,borderBottomColor:w.borderSubtle},heading:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:j.sm},label:{flexGrow:1,flexShrink:1,flexBasis:100,minWidth:0},amount:{color:w.expenseStrong,fontSize:15,fontWeight:"600",fontVariant:["tabular-nums"],textAlign:"right"},dot:{width:8,height:8,borderRadius:4},track:{flex:1,minWidth:40,height:5,backgroundColor:w.borderSubtle,borderRadius:3},fill:{height:5,borderRadius:3},other:{paddingLeft:j.sm,gap:j.xs,borderLeftWidth:2,borderLeftColor:w.border}});function De({label:e,value:n,options:o,onChange:l,disabled:r=!1}){const[d,s]=D.useState(null),y=o.some(u=>u.value===n),b=t.jsx(m,{accessibilityRole:"radiogroup",accessibilityLabel:e,style:V.group,children:o.map((u,S)=>{const v=u.value===n;return t.jsx(I,{accessibilityRole:"radio",accessibilityLabel:u.accessibilityLabel??u.label,disabled:r,accessibilityState:{checked:v,disabled:r},"aria-checked":v,tabIndex:!r&&(v||!y&&S===0)?0:-1,onFocus:()=>s(u.value),onBlur:()=>s(null),onPress:()=>l(u.value),style:({pressed:R})=>[V.chip,v&&V.selected,d===u.value&&V.focused,R&&V.pressed,r&&V.disabled],children:t.jsx(c,{style:[V.label,v&&V.selectedLabel],children:u.label})},u.value)})});return t.jsx(Me,{children:b})}const V=te.create({group:{flexDirection:"row",alignItems:"center",flexWrap:"wrap",gap:5},chip:{minHeight:44,minWidth:44,maxWidth:"100%",paddingHorizontal:8,paddingVertical:8,justifyContent:"center",alignItems:"center",borderRadius:999,backgroundColor:"#f2eee7"},selected:{backgroundColor:"#212227"},label:{color:"#212227",fontSize:12,lineHeight:16,fontWeight:"700",textAlign:"center"},selectedLabel:{color:"#fff"},focused:{outlineColor:w.ink,outlineWidth:2,outlineOffset:0,outlineStyle:"solid"},pressed:{opacity:.75},disabled:{opacity:.55}}),we=[{value:"composition",label:"구성비"},{value:"amount",label:"금액 비교"},{value:"flow",label:"돈의 흐름"},{value:"comparison",label:"전월 비교"}];function Fe({value:e,onChange:n,custom:o=!1}){return t.jsx(De,{label:"통계 분석 보기",value:e,options:o?we.map(l=>l.value==="comparison"?{...l,label:"직전 기간 비교"}:l):we,onChange:n})}function Ee({report:e,dispatch:n,onRangeChange:o}){const{preference:l}=X(),[r,d]=e.month.split("-"),s=D.useRef(null),[y,b]=D.useState(!1),[u,S]=D.useState(e.customRange?.from??`${e.month}-01`),[v,R]=D.useState(e.customRange?.to??`${e.month}-01`);return t.jsxs(Te,{scrollRef:s,children:[t.jsx(Fe,{value:e.view,custom:!!e.customRange,onChange:h=>{n({type:"selectView",view:h}),s.current?.scrollTo({y:0,animated:!1})}}),e.customRange?null:t.jsxs(m,{style:Q.periodFrame,children:[t.jsx(I,{accessibilityRole:"button",accessibilityLabel:"이전 달",style:({pressed:h})=>[g.monthButton,{width:44,height:44,borderWidth:0,backgroundColor:"transparent"},h&&g.pressed],onPress:()=>n({type:"previousMonth"}),children:t.jsx(he,{name:{ios:"chevron.left",android:"chevron_left",web:"chevron_left"},tintColor:w.ink,size:20})}),t.jsx(m,{style:g.monthTitle,children:t.jsxs(c,{style:{fontSize:14,fontWeight:"700"},children:[r,"년 ",Number(d),"월"]})}),t.jsx(I,{accessibilityRole:"button",accessibilityLabel:"다음 달",style:({pressed:h})=>[g.monthButton,{width:44,height:44,borderWidth:0,backgroundColor:"transparent"},h&&g.pressed],onPress:()=>n({type:"nextMonth"}),children:t.jsx(he,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:w.ink,size:20})})]}),o?t.jsxs(t.Fragment,{children:[t.jsx(I,{accessibilityRole:"button",style:g.rangeLink,onPress:()=>{e.customRange?o():b(!0)},children:t.jsx(c,{style:{fontSize:12,textDecorationLine:"underline"},children:e.customRange?"월간으로 돌아가기":"기간 직접 지정"})}),t.jsxs(ke,{visible:y,onClose:()=>b(!1),dismissLabel:"기간 직접 지정 닫기",sheetStyle:{backgroundColor:"#fff",padding:16,gap:12},children:[t.jsx(c,{accessibilityRole:"header",style:p.value,children:"기간 직접 지정"}),t.jsx(ge,{label:"시작일",value:u,onChange:S}),t.jsx(ge,{label:"종료일",value:v,onChange:R}),t.jsx(F,{label:"적용",disabled:!J(u)||!J(v)||u>v,onPress:()=>{o({from:u,to:v}),b(!1)}}),t.jsx(F,{label:"취소",variant:"secondary",onPress:()=>b(!1)})]}),e.customRange?t.jsxs(c,{children:[e.customRange.from," ~ ",e.customRange.to]}):null]}):null,t.jsxs(A,{style:Q.metricFrame,children:[t.jsx(ae,{label:"총수입",amount:e.totalIncome,kind:"income"}),t.jsx(ae,{label:e.totalExpense<0?"환급 초과":"총지출",amount:e.totalExpense,kind:"expense"}),t.jsx(ae,{label:"순현금흐름",amount:e.netCashFlow})]}),!e.hasRecords&&e.view!=="comparison"?t.jsxs(A,{children:[t.jsx(c,{style:p.helper,children:"이 기간에 거래가 없어요"}),t.jsx(c,{style:p.helper,children:"위에서 다른 기간을 선택해 볼 수 있어요."})]}):null,e.view==="comparison"?t.jsx(Le,{comparison:e.comparison,customRange:e.customRange,previousRange:e.previousRange}):null,e.hasRecords&&(e.view==="composition"||e.view==="amount")?t.jsx(We,{report:e,dispatch:n}):null,e.hasRecords&&e.view==="flow"?t.jsxs(m,{style:g.section,children:[t.jsx(me,{title:"돈의 흐름"}),t.jsx(c,{style:p.helper,children:"수입원에서 지출·잔액으로 이어지는 월 전체 흐름입니다. 개별 결제의 자금 출처를 뜻하지 않습니다."}),e.inflows.some(h=>h.id==="funding-gap")?t.jsx(c,{style:p.helper,children:"이월·부족분은 흐름 보정을 위한 가상 유입이며 실제 수입이 아닙니다."}):null,t.jsx(A,{children:e.totalFlow===0&&e.totalRefund>0?t.jsx(c,{style:p.subtitle,children:"승인과 취소가 상쇄되어 순현금흐름이 없습니다."}):t.jsx(Ve,{inflows:e.inflows,outflows:e.outflows,totalFlow:e.totalFlow})})]}):null,e.hasRecords&&e.view!=="comparison"?t.jsx(F,{label:e.detailsOpen?"분류별 상세 접기":"분류별 상세",accessibilityLabel:e.detailsOpen?"분류별 상세 접기":"분류별 상세 펼치기",variant:"quiet",expanded:e.detailsOpen,onPress:()=>n({type:"toggleDetails"})}):null,e.detailsOpen&&e.view!=="comparison"?t.jsx(t.Fragment,{children:e.hasRecords&&(e.visibleSummaries.length>0||e.totalRefund>0)?t.jsxs(m,{style:g.section,children:[t.jsx(me,{title:"지출 통계"}),t.jsx(A,{style:g.breakdownCard,children:e.visibleSummaries.map((h,i)=>t.jsxs(m,{style:[g.breakdownRow,i>0&&g.divider],children:[t.jsx(I,{disabled:!e.hasChildren(h.id),accessibilityRole:e.hasChildren(h.id)?"button":void 0,accessibilityLabel:`통계 분류 ${h.path}`,style:g.breakdownLabel,onPress:()=>n({type:"toggleCategory",id:h.id}),children:t.jsx(c,{style:p.value,children:h.label})}),t.jsx(c,{style:[g.breakdownAmount,{color:E(l,"expense")}],children:L(l,"expense",h.aggregateAmount)})]},h.id))})]}):null}):null,e.totalRefund>0?t.jsxs(c,{style:p.helper,children:["카드 승인 취소 ",ee(e.totalRefund),"를 취소 발생월 지출에서 차감했습니다. 총수입에는 포함하지 않습니다."]}):null]})}te.create({brief:{flexDirection:"row",flexWrap:"wrap",gap:j.sm,alignItems:"baseline"}});function Le({comparison:e,customRange:n,previousRange:o}){const{preference:l}=X(),r=[{label:"수입",previous:L(l,"income",e.income),color:E(l,"income"),delta:e.incomeChange},{label:"지출",previous:(e.expense<0?"환급 초과 ":"")+L(l,"expense",e.expense),color:E(l,"expense"),delta:e.expenseChange},{label:"순현금흐름",previous:ee(e.net),delta:e.netChange}],d=e.expense>0?e.expenseChange/e.expense*100:null;return t.jsxs(A,{style:g.comparison,children:[t.jsx(c,{accessibilityRole:"header",style:p.value,children:n?"직전 기간 비교":"전월 비교"}),n&&o?t.jsxs(c,{children:[n.from," ~ ",n.to," / ",o.from," ~ ",o.to]}):null,e.hasRecords?t.jsxs(t.Fragment,{children:[t.jsxs(m,{role:"table",accessibilityLabel:"지난달과 비교",children:[t.jsxs(m,{role:"row",style:g.compareRow,children:[t.jsx(c,{role:"columnheader",style:[p.label,g.compareName],children:"항목"}),t.jsx(c,{role:"columnheader",style:[p.label,g.compareValue],children:"전월"}),t.jsx(c,{role:"columnheader",style:[p.label,g.compareDelta],children:"증감"})]}),r.map(s=>t.jsxs(m,{role:"row",style:[g.compareRow,g.divider],children:[t.jsx(c,{role:"rowheader",style:[g.compareText,g.compareName],children:s.label}),t.jsx(c,{role:"cell",style:[g.compareText,g.compareValue,s.color?{color:s.color}:void 0],children:s.previous}),t.jsx(pe,{role:"cell",value:s.delta,style:[g.compareText,g.compareDelta]})]},s.label))]}),d===null?t.jsx(c,{style:p.helper,children:e.expense===0?"전월 지출이 0원이므로 증감률은 계산하지 않습니다.":"전월 순지출이 음수이므로 증감률은 계산하지 않습니다."}):t.jsxs(m,{style:[p.row,{gap:j.xs}],children:[t.jsx(c,{style:p.helper,children:"지출 증감률"}),t.jsx(pe,{value:d,unit:"%",context:"지출 증감률",style:p.helper})]})]}):t.jsx(c,{style:p.subtitle,children:"비교할 기록이 부족해요"})]})}function ae({label:e,amount:n,kind:o}){const{preference:l}=X(),r=o?E(l,o):w.ink;return t.jsxs(m,{style:[Q.metricCell,{paddingHorizontal:8,paddingLeft:o==="income"?0:8,paddingRight:o?8:0},o!=="income"&&Q.metricDivider],children:[t.jsx(c,{style:p.label,children:e}),t.jsx(c,{style:[g.metricAmount,{fontSize:14,fontWeight:"700",textAlign:"right"},{color:r}],children:o?L(l,o,n):ee(n)})]})}const g=te.create({rangeLink:{minHeight:44,justifyContent:"center",alignSelf:"flex-start"},monthPicker:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:j.md},monthTitle:{flex:1,alignItems:"center",gap:j.xs},monthButton:{width:48,height:48,alignItems:"center",justifyContent:"center",backgroundColor:w.surface,borderColor:w.border,borderWidth:1,borderRadius:8},monthButtonText:{color:w.ink,fontSize:32,lineHeight:34,fontWeight:"700"},pressed:{opacity:.76},summaryGrid:{flexDirection:"row",flexWrap:"wrap",gap:j.sm},metric:{flexGrow:1,flexBasis:80,gap:j.xs},metricAmount:{fontSize:16,fontWeight:"600",fontVariant:["tabular-nums"]},recordsLink:{alignItems:"flex-end"},comparison:{gap:j.sm},compareRow:{flexDirection:"row",alignItems:"baseline",gap:j.xs,paddingVertical:j.sm},compareText:{fontSize:13,lineHeight:19,color:w.ink},compareName:{flex:.8,minWidth:0},compareValue:{flex:1,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},compareDelta:{flex:1.25,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},rankRow:{minHeight:52,justifyContent:"center",gap:j.xs,paddingVertical:j.sm},rankHeading:{flexDirection:"row",alignItems:"center",gap:j.sm},rankLabel:{flex:1},rankTrack:{flex:1,height:5,borderRadius:3,backgroundColor:w.borderSubtle},rankFill:{height:5,borderRadius:3,backgroundColor:w.expenseStrong},section:{gap:j.md},breakdownCard:{paddingVertical:0},breakdownRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",minHeight:56,paddingVertical:j.md},breakdownLabel:{minHeight:44,flex:1,flexDirection:"row",alignItems:"center",gap:j.sm},breakdownAmount:{color:w.expenseStrong,fontSize:15,fontWeight:"600"},divider:{borderTopWidth:1,borderTopColor:w.border},dot:{width:10,height:10,borderRadius:5},empty:{gap:j.xs,paddingVertical:j.lg}}),{expect:f,fn:Pe}=__STORYBOOK_MODULE_TEST__,k=Ce(),ve=Re(),P=W(O("2026-08"),k.transactions,k.categories),ot={title:"Screens/Monthly",component:Ee,args:{report:P,dispatch:Pe()},argTypes:{report:{control:!1},dispatch:{control:!1}}},H={args:{report:{...P,detailsOpen:!0}},play:async({args:e,canvas:n,userEvent:o})=>{await f(n.getByRole("img",{name:/지출 구성비/})).toBeVisible();const[l]=n.queryAllByRole("button",{name:/통계 분류/});l&&(await o.click(l),await f(e.dispatch).toHaveBeenCalledWith(f.objectContaining({type:"toggleCategory"})))}},$={args:{report:{...P,view:"amount"}},play:async({canvas:e})=>{await f(e.getByText("분류별 금액 비교")).toBeVisible(),await f(e.queryByRole("img",{name:/지출 구성비/})).not.toBeInTheDocument()}},z={args:{report:{...P,view:"flow"}},play:async({canvas:e})=>{await f(e.getByRole("img",{name:/월 총 현금흐름/})).toBeVisible()}},q={args:{report:{...P,view:"comparison"}}},_={args:{report:W(O("2026-08"),ve.transactions,ve.categories)},play:async({canvas:e})=>{await f(e.getByText("이 기간에 거래가 없어요")).toBeVisible(),await f(e.queryByRole("img",{name:/월 총 현금흐름/})).not.toBeInTheDocument(),await f(e.queryByText("지출 통계")).not.toBeInTheDocument(),await f(e.queryByRole("table",{name:"지난달과 비교"})).not.toBeInTheDocument()}},N={args:{report:W({...O("2026-09"),view:"comparison"},k.transactions,k.categories)},play:async({canvas:e})=>{await f(e.getByRole("columnheader",{name:"증감"})).toBeVisible(),await f(e.getByRole("table",{name:"지난달과 비교"})).toBeVisible()}},G={play:async({args:e,canvas:n,userEvent:o})=>{await o.click(n.getByRole("button",{name:"이전 달"})),await f(e.dispatch).toHaveBeenCalledWith({type:"previousMonth"})}},Y={args:{report:W(O("2026-08"),k.transactions.filter(e=>e.kind==="expense"),k.categories)},play:async({canvas:e})=>{await f(e.getByText("-183,400원")).toBeVisible()}},re=k.transactions.find(e=>e.kind==="expense"),{fromAccountId:st,toAccountId:lt,...He}=re,U={args:{report:W(O("2026-09"),[{...He,id:"refund-only",kind:"reversal",reversalOfId:re.id,fromAccountId:"card",amount:3e3,occurredAt:"2026-09-01T03:00:00Z"}],k.categories)},play:async({canvas:e})=>{await f(e.getByText("환급 초과",{exact:!0})).toBeVisible(),await f(e.getAllByText("3,000원",{exact:!0})[0]).toBeVisible(),await f(e.queryByText("-3,000원",{exact:!0})).not.toBeInTheDocument(),await f(e.getByText("총수입",{exact:!0})).toBeVisible(),await f(e.getByText(/카드 승인 취소 3,000원/)).toBeVisible()}},ie=Array.from({length:6},(e,n)=>({...k.categories.find(o=>o.kind==="expense"),id:"review-root-"+n,name:"분류 "+n,parentCategoryId:void 0})),je=ie.map((e,n)=>({...re,id:"review-expense-"+n,categoryId:e.id,amount:(6-n)*1e3})),Z={args:{report:W({...O("2026-08"),otherOpen:!0},je,ie)},play:async({canvas:e,userEvent:n,args:o})=>{await f(e.getByText("기타에 포함된 실제 분류")).toBeVisible(),await f(e.getByText("분류 4",{exact:!0})).toBeVisible(),await f(e.queryByRole("button",{name:/^분류 거래 분류 4,/})).not.toBeInTheDocument(),await n.click(e.getByRole("radio",{name:"금액 비교"})),await f(o.dispatch).toHaveBeenCalledWith({type:"selectView",view:"amount"})}},K={args:{report:W(O("2026-08"),je,ie)},play:async({canvas:e,userEvent:n,args:o})=>{await f(e.queryByText("기타에 포함된 실제 분류")).not.toBeInTheDocument(),await n.click(e.getByRole("button",{name:/기타 3개 분류/})),await f(o.dispatch).toHaveBeenCalledWith({type:"toggleOther"})}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      view: 'comparison'
    }
  }
}`,...q.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), active.transactions.filter(item => item.kind === 'expense'), active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('-183,400원')).toBeVisible();
  }
}`,...Y.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.getByText('총수입', {
      exact: true
    })).toBeVisible();
    await expect(canvas.getByText(/카드 승인 취소 3,000원/)).toBeVisible();
  }
}`,...U.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}};const rt=["Populated","AmountComparison","Flow","Comparison","Empty","EmptyWithPrevious","PreviousMonth","NegativeCashFlow","RefundOnly","OtherCategories","OtherCategoriesCollapsed"];export{$ as AmountComparison,q as Comparison,_ as Empty,N as EmptyWithPrevious,z as Flow,Y as NegativeCashFlow,Z as OtherCategories,K as OtherCategoriesCollapsed,H as Populated,G as PreviousMonth,U as RefundOnly,rt as __namedExportsOrder,ot as default};
