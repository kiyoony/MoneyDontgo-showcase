import{c as Be,a as Ce}from"./book-scenarios-C5IhzNz1.js";import{b as ce,c as te}from"./category-DOA_tZpg.js";import{e as Re}from"./cancellation-B33q6obR.js";import{a as ne,v as J,b as de}from"./calendar-CBN9b8V9.js";import{s as ue}from"./card-billing-vaWBcwlE.js";import{r as E}from"./iframe-C6GLGF4C.js";import{p as v,j as t,s as x}from"./theme-aYsoTmIm.js";import{S as ke}from"./design-motion-BRFGzO5n.js";import{u as Q,a as F,d as P}from"./amount-display-preference-l6xawMjT.js";import{V as b,A as u,u as h,C as I,M as O,b as W,s as X,S as Se,a as me,f as oe,c as pe}from"./components-CpAjMY7d.js";import{C as Te}from"./cashflow-sankey-B5dCXSo2.js";import{L as Me}from"./ledger-key-group.web-BJssC9gc.js";import{S as he}from"./app-symbol.web-pOSvVX53.js";import{D as ge}from"./date-field.web-BXOa5jLy.js";import"./preload-helper-DhRmtqSx.js";import"./index-0_7wxnUT.js";import"./index-CMKNPty8.js";import"./index-CNB8mnha.js";function ye(e,n,a){const l=new Map(n.map(c=>[c.id,c])),o=new Map;for(const c of e){if(c.kind!==a&&!(a==="expense"&&c.kind==="reversal"))continue;const s=c.categoryId??`uncategorized-${a}`,f=s.startsWith("uncategorized-")?s:te(n,s).at(0)?.id??s;o.set(f,(o.get(f)??0)+(a==="expense"?Re(c):c.amount))}return[...o.entries()].map(([c,s])=>({id:c,label:l.get(c)?.name??"미분류",amount:s})).sort((c,s)=>s.amount-c.amount||c.label.localeCompare(s.label,"ko"))}function xe(e,n,a){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(a))throw new Error("월은 YYYY-MM 형식이어야 합니다.");const l=e.filter(o=>ne(o.occurredAt)===a);return ae(l,n,a)}function ae(e,n,a){const l=ye(e,n,"income"),o=ye(e,n,"expense"),c=[...ce(e,n,"income"),...ce(e,n,"expense")],s=l.reduce((d,i)=>d+i.amount,0),f=o.reduce((d,i)=>d+i.amount,0),C=e.filter(d=>d.kind==="reversal").reduce((d,i)=>d+i.amount,0),g=o.filter(d=>d.amount<0),j=o.filter(d=>d.amount>0),w=s-f,k=Math.max(s-g.reduce((d,i)=>d+i.amount,0),j.reduce((d,i)=>d+i.amount,0)),p=d=>k===0?0:d/k,r=l.map(d=>({...d,share:p(d.amount),kind:"income"}));for(const d of g)r.push({id:`refund-${d.id}`,label:`${d.label} 취소 환급`,amount:-d.amount,share:p(-d.amount),kind:"funding"});w<0&&r.push({id:"funding-gap",label:"이월·부족분",amount:-w,share:p(-w),kind:"funding"});const B=j.map(d=>({...d,share:p(d.amount),kind:"expense"}));return w>0&&B.push({id:"remainder",label:"남은 돈",amount:w,share:p(w),kind:"remainder"}),{month:a,totalIncome:s,totalExpense:f,totalRefund:C,netCashFlow:w,totalFlow:k,inflows:r,outflows:B,categorySummaries:c}}function V(e){return{month:e,expandedCategoryIds:new Set,view:"composition",otherOpen:!1,detailsOpen:!1}}function Ve(e,n){const[a=0,l=1]=e.split("-").map(Number),o=new Date(Date.UTC(a,l-1+n,1));return`${o.getUTCFullYear()}-${String(o.getUTCMonth()+1).padStart(2,"0")}`}function A(e,n,a,l){const o=l&&J(l.from)&&J(l.to)&&l.from<=l.to?l:void 0,c=(r,B)=>n.filter(d=>de(d.occurredAt)>=r&&de(d.occurredAt)<=B),s=o?ae(c(o.from,o.to),a,e.month):xe(n,a,e.month),f=Ve(e.month,-1),C=o?{from:ue(o.from,-0),to:ue(o.from,-1)}:void 0,g=C?c(C.from,C.to):n.filter(r=>ne(r.occurredAt)===f),j=C?ae(g,a,f):xe(n,a,f),w=r=>n.some(B=>ne(B.occurredAt)===r&&(B.kind==="income"||B.kind==="expense"||B.kind==="reversal")),k=s.categorySummaries.filter(r=>r.kind==="expense"),p=r=>k.some(B=>te(a,B.id).slice(0,-1).some(d=>d.id===r));return{...s,view:e.view,otherOpen:e.otherOpen,detailsOpen:e.detailsOpen,expenseRoots:k.filter(r=>r.depth===1).sort((r,B)=>B.aggregateAmount-r.aggregateAmount||r.label.localeCompare(B.label,"ko")),hasNegativeCategory:k.some(r=>r.aggregateAmount<0||r.directAmount<0),hasRecords:o?c(o.from,o.to).some(r=>r.kind==="income"||r.kind==="expense"||r.kind==="reversal"):w(e.month),customRange:o,previousRange:C,comparison:{month:f,hasRecords:g.some(r=>r.kind==="income"||r.kind==="expense"||r.kind==="reversal"),income:j.totalIncome,expense:j.totalExpense,net:j.netCashFlow,incomeChange:s.totalIncome-j.totalIncome,expenseChange:s.totalExpense-j.totalExpense,netChange:s.netCashFlow-j.netCashFlow},topExpenses:s.outflows.filter(r=>r.kind==="expense").slice(0,3),month:e.month,visibleSummaries:k.filter(r=>te(a,r.id).slice(0,-1).every(B=>e.expandedCategoryIds.has(B.id))),hasChildren:p,isExpanded:r=>e.expandedCategoryIds.has(r)}}const Ae="svg",be="path",D=[v.expenseStrong,v.chartAccent,v.warning,v.chart];function Ie({amounts:e}){const n=e.reduce((o,c)=>o+c,0);if(n<=0||e.some(o=>o<0))return null;let a=-Math.PI/2;const l=o=>`${110+100*Math.cos(o)} ${110+100*Math.sin(o)}`;return t.jsx(b,{style:{alignItems:"center"},children:t.jsx(Ae,{width:220,height:220,viewBox:"0 0 220 220",role:"img","aria-label":"지출 구성비. 아래 목록에서 분류별 금액과 비중을 확인하세요.",children:e.map((o,c)=>{const s=a;if(a+=o/n*Math.PI*2,!o)return null;const f=D[c%D.length];return o===n?t.jsx(be,{d:"M 110 10 A 100 100 0 1 1 110 210 A 100 100 0 1 1 110 10 Z",fill:f},c):t.jsx(be,{d:`M 110 110 L ${l(s)} A 100 100 0 ${a-s>Math.PI?1:0} 1 ${l(a)} Z`,fill:f},c)})})})}function De({report:e,dispatch:n,onRecords:a}){const{preference:l}=Q(),o={color:F(l,"expense")},c=e.expenseRoots.filter(i=>i.aggregateAmount>0),s=e.totalExpense>0&&!e.hasNegativeCategory,f=s&&c.length>4,C=f?c.slice(0,3):s?c:e.expenseRoots,g=f?c.slice(3):[],j=g.reduce((i,M)=>i+M.aggregateAmount,0),w=Math.max(1,...e.expenseRoots.map(i=>Math.abs(i.aggregateAmount)),j),k=[...C.map(i=>i.aggregateAmount),...f?[j]:[]],p=i=>(i<0?"환급 초과 ":"")+P(l,"expense",i),r=i=>s?`${(i/e.totalExpense*100).toFixed(1)}%`:"",B=(i,M)=>e.view==="amount"?t.jsx(b,{style:R.track,children:t.jsx(b,{style:[R.fill,{width:`${Math.abs(i)/w*100}%`,backgroundColor:M}]})}):null;function d(i,M){const re=D[M%D.length],ie=t.jsxs(t.Fragment,{children:[t.jsxs(b,{style:R.heading,children:[t.jsx(b,{style:[R.dot,{backgroundColor:re}]}),t.jsx(u,{style:[h.value,R.label],children:i.label}),t.jsx(u,{style:[R.amount,o],children:p(i.aggregateAmount)})]}),t.jsxs(b,{style:R.heading,children:[B(i.aggregateAmount,re),s?t.jsx(u,{style:h.helper,children:r(i.aggregateAmount)}):null]})]});return a?t.jsx(O,{accessibilityRole:"button",accessibilityLabel:`분류 거래 ${i.path}, ${p(i.aggregateAmount)}${s?", "+r(i.aggregateAmount):""}`,onPress:()=>a(e.month,i.id),style:({pressed:je})=>[R.row,je&&{backgroundColor:v.primarySoft}],children:ie},i.id):t.jsx(b,{style:R.row,children:ie},i.id)}return t.jsxs(b,{style:{gap:x.sm},children:[t.jsx(u,{accessibilityRole:"header",style:h.value,children:e.view==="composition"?"지출 구성비":"분류별 금액 비교"}),s?e.view==="composition"?t.jsx(u,{style:h.helper,children:"지출 합계 대비 분류별 비중"}):null:t.jsx(u,{style:h.helper,children:e.hasNegativeCategory?"환급 초과가 포함되어 구성비 대신 분류 순액을 표시합니다.":e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),s&&e.view==="composition"?t.jsx(Ie,{amounts:k}):null,C.length?t.jsxs(I,{style:R.list,children:[C.map(d),f?t.jsxs(t.Fragment,{children:[t.jsxs(O,{accessibilityRole:"button",accessibilityLabel:`기타 ${g.length}개 분류, ${p(j)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>n({type:"toggleOther"}),style:({pressed:i})=>[R.row,i&&{backgroundColor:v.primarySoft}],children:[t.jsxs(b,{style:R.heading,children:[t.jsx(b,{style:[R.dot,{backgroundColor:D[3]}]}),t.jsxs(u,{style:[h.value,R.label],children:["기타 · ",g.length,"개 분류"]}),t.jsx(u,{style:[R.amount,o],children:p(j)})]}),t.jsxs(b,{style:R.heading,children:[B(j,D[3]),t.jsxs(u,{style:h.helper,children:[r(j)," · ",e.otherOpen?"접기":"펼치기"]})]})]}),e.otherOpen?t.jsxs(b,{style:R.other,children:[t.jsx(u,{style:h.helper,children:"기타에 포함된 실제 분류"}),g.map((i,M)=>d(i,M+3)),t.jsx(W,{label:"기타 접기",variant:"quiet",onPress:()=>n({type:"toggleOther"})})]}):null]}):null]}):null]})}const R=X.create({list:{paddingVertical:0},row:{minHeight:56,paddingVertical:x.sm,gap:x.xs,borderBottomWidth:1,borderBottomColor:v.borderSubtle},heading:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:x.sm},label:{flexGrow:1,flexShrink:1,flexBasis:100,minWidth:0},amount:{color:v.expenseStrong,fontSize:15,fontWeight:"600",fontVariant:["tabular-nums"],textAlign:"right"},dot:{width:8,height:8,borderRadius:4},track:{flex:1,minWidth:40,height:5,backgroundColor:v.borderSubtle,borderRadius:3},fill:{height:5,borderRadius:3},other:{paddingLeft:x.sm,gap:x.xs,borderLeftWidth:2,borderLeftColor:v.border}});function Oe({label:e,value:n,options:a,onChange:l,disabled:o=!1}){const[c,s]=E.useState(null),f=a.some(g=>g.value===n),C=t.jsx(b,{accessibilityRole:"radiogroup",accessibilityLabel:e,style:T.group,children:a.map((g,j)=>{const w=g.value===n;return t.jsx(O,{accessibilityRole:"radio",accessibilityLabel:g.accessibilityLabel??g.label,disabled:o,accessibilityState:{checked:w,disabled:o},"aria-checked":w,tabIndex:!o&&(w||!f&&j===0)?0:-1,onFocus:()=>s(g.value),onBlur:()=>s(null),onPress:()=>l(g.value),style:({pressed:k})=>[T.chip,w&&T.selected,c===g.value&&T.focused,k&&T.pressed,o&&T.disabled],children:t.jsx(u,{style:[T.label,w&&T.selectedLabel],children:g.label})},g.value)})});return t.jsx(Me,{children:C})}const T=X.create({group:{flexDirection:"row",alignItems:"center",flexWrap:"wrap",gap:5},chip:{minHeight:44,minWidth:44,maxWidth:"100%",paddingHorizontal:8,paddingVertical:8,justifyContent:"center",alignItems:"center",borderRadius:999,backgroundColor:"#f2eee7"},selected:{backgroundColor:"#212227"},label:{color:"#212227",fontSize:12,lineHeight:16,fontWeight:"700",textAlign:"center"},selectedLabel:{color:"#fff"},focused:{outlineColor:v.ink,outlineWidth:2,outlineOffset:0,outlineStyle:"solid"},pressed:{opacity:.75},disabled:{opacity:.55}}),fe=[{value:"composition",label:"구성비"},{value:"amount",label:"금액 비교"},{value:"flow",label:"돈의 흐름"},{value:"comparison",label:"전월 비교"}];function Ee({value:e,onChange:n,custom:a=!1}){return t.jsx(Oe,{label:"통계 분석 보기",value:e,options:a?fe.map(l=>l.value==="comparison"?{...l,label:"직전 기간 비교"}:l):fe,onChange:n})}function We({report:e,dispatch:n,onRangeChange:a}){const{preference:l}=Q(),[o,c]=e.month.split("-"),s=E.useRef(null),[f,C]=E.useState(!1),[g,j]=E.useState(e.customRange?.from??`${e.month}-01`),[w,k]=E.useState(e.customRange?.to??`${e.month}-01`);return t.jsxs(Se,{scrollRef:s,children:[t.jsx(Ee,{value:e.view,custom:!!e.customRange,onChange:p=>{n({type:"selectView",view:p}),s.current?.scrollTo({y:0,animated:!1})}}),e.customRange?null:t.jsxs(b,{style:m.monthPicker,children:[t.jsx(O,{accessibilityRole:"button",accessibilityLabel:"이전 달",style:({pressed:p})=>[m.monthButton,p&&m.pressed],onPress:()=>n({type:"previousMonth"}),children:t.jsx(he,{name:{ios:"chevron.left",android:"chevron_left",web:"chevron_left"},tintColor:v.ink,size:20})}),t.jsx(b,{style:m.monthTitle,children:t.jsxs(u,{style:h.screenHeading,children:[o,"년 ",Number(c),"월"]})}),t.jsx(O,{accessibilityRole:"button",accessibilityLabel:"다음 달",style:({pressed:p})=>[m.monthButton,p&&m.pressed],onPress:()=>n({type:"nextMonth"}),children:t.jsx(he,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:v.ink,size:20})})]}),a?t.jsxs(t.Fragment,{children:[t.jsx(W,{label:e.customRange?"월간으로 돌아가기":"기간 직접 지정",variant:"quiet",onPress:()=>{e.customRange?a():C(!0)}}),t.jsxs(ke,{visible:f,onClose:()=>C(!1),dismissLabel:"기간 직접 지정 닫기",sheetStyle:{backgroundColor:"#fff",padding:16,gap:12},children:[t.jsx(u,{accessibilityRole:"header",style:h.value,children:"기간 직접 지정"}),t.jsx(ge,{label:"시작일",value:g,onChange:j}),t.jsx(ge,{label:"종료일",value:w,onChange:k}),t.jsx(W,{label:"적용",disabled:!J(g)||!J(w)||g>w,onPress:()=>{a({from:g,to:w}),C(!1)}}),t.jsx(W,{label:"취소",variant:"secondary",onPress:()=>C(!1)})]}),e.customRange?t.jsxs(u,{children:[e.customRange.from," ~ ",e.customRange.to]}):null]}):null,t.jsxs(I,{style:m.summaryGrid,children:[t.jsx(ee,{label:"총수입",amount:e.totalIncome,kind:"income"}),t.jsx(ee,{label:e.totalExpense<0?"환급 초과":"총지출",amount:e.totalExpense,kind:"expense"}),t.jsx(ee,{label:"순현금흐름",amount:e.netCashFlow})]}),!e.hasRecords&&e.view!=="comparison"?t.jsxs(I,{children:[t.jsx(u,{style:h.helper,children:"이 기간에 거래가 없어요"}),t.jsx(u,{style:h.helper,children:"위에서 다른 기간을 선택해 볼 수 있어요."})]}):null,e.view==="comparison"?t.jsx(Fe,{comparison:e.comparison,customRange:e.customRange,previousRange:e.previousRange}):null,e.hasRecords&&(e.view==="composition"||e.view==="amount")?t.jsx(De,{report:e,dispatch:n}):null,e.hasRecords&&e.view==="flow"?t.jsxs(b,{style:m.section,children:[t.jsx(me,{title:"돈의 흐름"}),t.jsx(u,{style:h.helper,children:"수입원에서 지출·잔액으로 이어지는 월 전체 흐름입니다. 개별 결제의 자금 출처를 뜻하지 않습니다."}),e.inflows.some(p=>p.id==="funding-gap")?t.jsx(u,{style:h.helper,children:"이월·부족분은 흐름 보정을 위한 가상 유입이며 실제 수입이 아닙니다."}):null,t.jsx(I,{children:e.totalFlow===0&&e.totalRefund>0?t.jsx(u,{style:h.subtitle,children:"승인과 취소가 상쇄되어 순현금흐름이 없습니다."}):t.jsx(Te,{inflows:e.inflows,outflows:e.outflows,totalFlow:e.totalFlow})})]}):null,e.hasRecords&&e.view!=="comparison"?t.jsx(W,{label:e.detailsOpen?"분류별 상세 접기":"분류별 상세",accessibilityLabel:e.detailsOpen?"분류별 상세 접기":"분류별 상세 펼치기",variant:"quiet",expanded:e.detailsOpen,onPress:()=>n({type:"toggleDetails"})}):null,e.detailsOpen&&e.view!=="comparison"?t.jsx(t.Fragment,{children:e.hasRecords&&(e.visibleSummaries.length>0||e.totalRefund>0)?t.jsxs(b,{style:m.section,children:[t.jsx(me,{title:"지출 결산"}),t.jsx(I,{style:m.breakdownCard,children:e.visibleSummaries.map((p,r)=>t.jsxs(b,{style:[m.breakdownRow,r>0&&m.divider],children:[t.jsx(O,{disabled:!e.hasChildren(p.id),accessibilityRole:e.hasChildren(p.id)?"button":void 0,accessibilityLabel:`결산 카테고리 ${p.path}`,style:m.breakdownLabel,onPress:()=>n({type:"toggleCategory",id:p.id}),children:t.jsx(u,{style:h.value,children:p.label})}),t.jsx(u,{style:[m.breakdownAmount,{color:F(l,"expense")}],children:P(l,"expense",p.aggregateAmount)})]},p.id))})]}):null}):null,e.totalRefund>0?t.jsxs(u,{style:h.helper,children:["카드 승인 취소 ",oe(e.totalRefund),"를 취소 발생월 지출에서 차감했습니다. 총수입에는 포함하지 않습니다."]}):null]})}X.create({brief:{flexDirection:"row",flexWrap:"wrap",gap:x.sm,alignItems:"baseline"}});function Fe({comparison:e,customRange:n,previousRange:a}){const{preference:l}=Q(),o=[{label:"수입",previous:P(l,"income",e.income),color:F(l,"income"),delta:e.incomeChange},{label:"지출",previous:(e.expense<0?"환급 초과 ":"")+P(l,"expense",e.expense),color:F(l,"expense"),delta:e.expenseChange},{label:"순현금흐름",previous:oe(e.net),delta:e.netChange}],c=e.expense>0?e.expenseChange/e.expense*100:null;return t.jsxs(I,{style:m.comparison,children:[t.jsx(u,{accessibilityRole:"header",style:h.value,children:n?"직전 기간 비교":"전월 비교"}),n&&a?t.jsxs(u,{children:[n.from," ~ ",n.to," / ",a.from," ~ ",a.to]}):null,e.hasRecords?t.jsxs(t.Fragment,{children:[t.jsxs(b,{role:"table",accessibilityLabel:"지난달과 비교",children:[t.jsxs(b,{role:"row",style:m.compareRow,children:[t.jsx(u,{role:"columnheader",style:[h.label,m.compareName],children:"항목"}),t.jsx(u,{role:"columnheader",style:[h.label,m.compareValue],children:"전월"}),t.jsx(u,{role:"columnheader",style:[h.label,m.compareDelta],children:"증감"})]}),o.map(s=>t.jsxs(b,{role:"row",style:[m.compareRow,m.divider],children:[t.jsx(u,{role:"rowheader",style:[m.compareText,m.compareName],children:s.label}),t.jsx(u,{role:"cell",style:[m.compareText,m.compareValue,s.color?{color:s.color}:void 0],children:s.previous}),t.jsx(pe,{role:"cell",value:s.delta,style:[m.compareText,m.compareDelta]})]},s.label))]}),c===null?t.jsx(u,{style:h.helper,children:e.expense===0?"전월 지출이 0원이므로 증감률은 계산하지 않습니다.":"전월 순지출이 음수이므로 증감률은 계산하지 않습니다."}):t.jsxs(b,{style:[h.row,{gap:x.xs}],children:[t.jsx(u,{style:h.helper,children:"지출 증감률"}),t.jsx(pe,{value:c,unit:"%",context:"지출 증감률",style:h.helper})]})]}):t.jsx(u,{style:h.subtitle,children:"비교할 기록이 부족해요"})]})}function ee({label:e,amount:n,kind:a}){const{preference:l}=Q(),o=a?F(l,a):v.ink;return t.jsxs(b,{style:m.metric,children:[t.jsx(u,{style:h.label,children:e}),t.jsx(u,{style:[m.metricAmount,{color:o}],children:a?P(l,a,n):oe(n)})]})}const m=X.create({monthPicker:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:x.md},monthTitle:{flex:1,alignItems:"center",gap:x.xs},monthButton:{width:48,height:48,alignItems:"center",justifyContent:"center",backgroundColor:v.surface,borderColor:v.border,borderWidth:1,borderRadius:8},monthButtonText:{color:v.ink,fontSize:32,lineHeight:34,fontWeight:"700"},pressed:{opacity:.76},summaryGrid:{flexDirection:"row",flexWrap:"wrap",gap:x.sm},metric:{flexGrow:1,flexBasis:80,gap:x.xs},metricAmount:{fontSize:16,fontWeight:"600",fontVariant:["tabular-nums"]},recordsLink:{alignItems:"flex-end"},comparison:{gap:x.sm},compareRow:{flexDirection:"row",alignItems:"baseline",gap:x.xs,paddingVertical:x.sm},compareText:{fontSize:13,lineHeight:19,color:v.ink},compareName:{flex:.8,minWidth:0},compareValue:{flex:1,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},compareDelta:{flex:1.25,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},rankRow:{minHeight:52,justifyContent:"center",gap:x.xs,paddingVertical:x.sm},rankHeading:{flexDirection:"row",alignItems:"center",gap:x.sm},rankLabel:{flex:1},rankTrack:{flex:1,height:5,borderRadius:3,backgroundColor:v.borderSubtle},rankFill:{height:5,borderRadius:3,backgroundColor:v.expenseStrong},section:{gap:x.md},breakdownCard:{paddingVertical:0},breakdownRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",minHeight:56,paddingVertical:x.md},breakdownLabel:{minHeight:44,flex:1,flexDirection:"row",alignItems:"center",gap:x.sm},breakdownAmount:{color:v.expenseStrong,fontSize:15,fontWeight:"600"},divider:{borderTopWidth:1,borderTopColor:v.border},dot:{width:10,height:10,borderRadius:5},empty:{gap:x.xs,paddingVertical:x.lg}}),{expect:y,fn:Pe}=__STORYBOOK_MODULE_TEST__,S=Be(),we=Ce(),L=A(V("2026-08"),S.transactions,S.categories),ot={title:"Screens/Monthly",component:We,args:{report:L,dispatch:Pe()},argTypes:{report:{control:!1},dispatch:{control:!1}}},$={args:{report:{...L,detailsOpen:!0}},play:async({args:e,canvas:n,userEvent:a})=>{await y(n.getByRole("img",{name:/지출 구성비/})).toBeVisible();const[l]=n.queryAllByRole("button",{name:/결산 카테고리/});l&&(await a.click(l),await y(e.dispatch).toHaveBeenCalledWith(y.objectContaining({type:"toggleCategory"})))}},H={args:{report:{...L,view:"amount"}},play:async({canvas:e})=>{await y(e.getByText("분류별 금액 비교")).toBeVisible(),await y(e.queryByRole("img",{name:/지출 구성비/})).not.toBeInTheDocument()}},q={args:{report:{...L,view:"flow"}},play:async({canvas:e})=>{await y(e.getByRole("img",{name:/월 총 현금흐름/})).toBeVisible()}},_={args:{report:{...L,view:"comparison"}}},N={args:{report:A(V("2026-08"),we.transactions,we.categories)},play:async({canvas:e})=>{await y(e.getByText("이 기간에 거래가 없어요")).toBeVisible(),await y(e.queryByRole("img",{name:/월 총 현금흐름/})).not.toBeInTheDocument(),await y(e.queryByText("지출 결산")).not.toBeInTheDocument(),await y(e.queryByRole("table",{name:"지난달과 비교"})).not.toBeInTheDocument()}},z={args:{report:A({...V("2026-09"),view:"comparison"},S.transactions,S.categories)},play:async({canvas:e})=>{await y(e.getByRole("columnheader",{name:"증감"})).toBeVisible(),await y(e.getByRole("table",{name:"지난달과 비교"})).toBeVisible()}},G={play:async({args:e,canvas:n,userEvent:a})=>{await a.click(n.getByRole("button",{name:"이전 달"})),await y(e.dispatch).toHaveBeenCalledWith({type:"previousMonth"})}},Y={args:{report:A(V("2026-08"),S.transactions.filter(e=>e.kind==="expense"),S.categories)},play:async({canvas:e})=>{await y(e.getByText("-183,400원")).toBeVisible()}},se=S.transactions.find(e=>e.kind==="expense"),{fromAccountId:st,toAccountId:lt,...Le}=se,U={args:{report:A(V("2026-09"),[{...Le,id:"refund-only",kind:"reversal",reversalOfId:se.id,fromAccountId:"card",amount:3e3,occurredAt:"2026-09-01T03:00:00Z"}],S.categories)},play:async({canvas:e})=>{await y(e.getByText("환급 초과",{exact:!0})).toBeVisible(),await y(e.getAllByText("3,000원",{exact:!0})[0]).toBeVisible(),await y(e.queryByText("-3,000원",{exact:!0})).not.toBeInTheDocument(),await y(e.getByText("총수입",{exact:!0})).toBeVisible(),await y(e.getByText(/카드 승인 취소 3,000원/)).toBeVisible()}},le=Array.from({length:6},(e,n)=>({...S.categories.find(a=>a.kind==="expense"),id:"review-root-"+n,name:"분류 "+n,parentCategoryId:void 0})),ve=le.map((e,n)=>({...se,id:"review-expense-"+n,categoryId:e.id,amount:(6-n)*1e3})),Z={args:{report:A({...V("2026-08"),otherOpen:!0},ve,le)},play:async({canvas:e,userEvent:n,args:a})=>{await y(e.getByText("기타에 포함된 실제 분류")).toBeVisible(),await y(e.getByText("분류 4",{exact:!0})).toBeVisible(),await y(e.queryByRole("button",{name:/^분류 거래 분류 4,/})).not.toBeInTheDocument(),await n.click(e.getByRole("radio",{name:"금액 비교"})),await y(a.dispatch).toHaveBeenCalledWith({type:"selectView",view:"amount"})}},K={args:{report:A(V("2026-08"),ve,le)},play:async({canvas:e,userEvent:n,args:a})=>{await y(e.queryByText("기타에 포함된 실제 분류")).not.toBeInTheDocument(),await n.click(e.getByRole("button",{name:/기타 3개 분류/})),await y(a.dispatch).toHaveBeenCalledWith({type:"toggleOther"})}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
      name: /결산 카테고리/
    });
    if (category) {
      await userEvent.click(category);
      await expect(args.dispatch).toHaveBeenCalledWith(expect.objectContaining({
        type: 'toggleCategory'
      }));
    }
  }
}`,...$.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      view: 'comparison'
    }
  }
}`,..._.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
    await expect(canvas.queryByText('지출 결산')).not.toBeInTheDocument();
    await expect(canvas.queryByRole('table', {
      name: '지난달과 비교'
    })).not.toBeInTheDocument();
  }
}`,...N.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}};const rt=["Populated","AmountComparison","Flow","Comparison","Empty","EmptyWithPrevious","PreviousMonth","NegativeCashFlow","RefundOnly","OtherCategories","OtherCategoriesCollapsed"];export{H as AmountComparison,_ as Comparison,N as Empty,z as EmptyWithPrevious,q as Flow,Y as NegativeCashFlow,Z as OtherCategories,K as OtherCategoriesCollapsed,$ as Populated,G as PreviousMonth,U as RefundOnly,rt as __namedExportsOrder,ot as default};
