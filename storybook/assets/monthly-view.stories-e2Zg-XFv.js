import{c as je,a as Be}from"./book-scenarios-C5IhzNz1.js";import{b as ce,c as te}from"./category-DOA_tZpg.js";import{e as Ce}from"./cancellation-B33q6obR.js";import{a as ne,v as J,b as de}from"./calendar-CBN9b8V9.js";import{s as ue}from"./card-billing-vaWBcwlE.js";import{r as O}from"./iframe-CDx3j3AY.js";import{p as f,j as t,s as y}from"./theme-aYsoTmIm.js";import{S as Re}from"./design-motion--gvr1wJj.js";import{u as Q,a as F,d as W}from"./amount-display-preference-D8ffJTo1.js";import{V as x,A as u,u as h,C as A,M as D,b as E,s as X,F as ke,S as Se,a as me,f as oe,c as pe}from"./components-D2QtCjiz.js";import{C as Te}from"./cashflow-sankey-BJvitVGu.js";import{L as Ve}from"./ledger-key-group.web-BJssC9gc.js";import{S as he}from"./app-symbol.web-pOSvVX53.js";import{D as ge}from"./date-field.web-C1VX_2oD.js";import"./preload-helper-DhRmtqSx.js";import"./index-0_7wxnUT.js";import"./index-CuMNNvPV.js";import"./index-CpmcbcX_.js";function ye(e,n,a){const c=new Map(n.map(o=>[o.id,o])),s=new Map;for(const o of e){if(o.kind!==a&&!(a==="expense"&&o.kind==="reversal"))continue;const r=o.categoryId??`uncategorized-${a}`,b=r.startsWith("uncategorized-")?r:te(n,r).at(0)?.id??r;s.set(b,(s.get(b)??0)+(a==="expense"?Ce(o):o.amount))}return[...s.entries()].map(([o,r])=>({id:o,label:c.get(o)?.name??"미분류",amount:r})).sort((o,r)=>r.amount-o.amount||o.label.localeCompare(r.label,"ko"))}function xe(e,n,a){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(a))throw new Error("월은 YYYY-MM 형식이어야 합니다.");const c=e.filter(s=>ne(s.occurredAt)===a);return ae(c,n,a)}function ae(e,n,a){const c=ye(e,n,"income"),s=ye(e,n,"expense"),o=[...ce(e,n,"income"),...ce(e,n,"expense")],r=c.reduce((d,i)=>d+i.amount,0),b=s.reduce((d,i)=>d+i.amount,0),B=e.filter(d=>d.kind==="reversal").reduce((d,i)=>d+i.amount,0),R=s.filter(d=>d.amount<0),v=s.filter(d=>d.amount>0),C=r-b,k=Math.max(r-R.reduce((d,i)=>d+i.amount,0),v.reduce((d,i)=>d+i.amount,0)),p=d=>k===0?0:d/k,l=c.map(d=>({...d,share:p(d.amount),kind:"income"}));for(const d of R)l.push({id:`refund-${d.id}`,label:`${d.label} 취소 환급`,amount:-d.amount,share:p(-d.amount),kind:"funding"});C<0&&l.push({id:"funding-gap",label:"이월·부족분",amount:-C,share:p(-C),kind:"funding"});const w=v.map(d=>({...d,share:p(d.amount),kind:"expense"}));return C>0&&w.push({id:"remainder",label:"남은 돈",amount:C,share:p(C),kind:"remainder"}),{month:a,totalIncome:r,totalExpense:b,totalRefund:B,netCashFlow:C,totalFlow:k,inflows:l,outflows:w,categorySummaries:o}}function V(e){return{month:e,expandedCategoryIds:new Set,view:"composition",otherOpen:!1,detailsOpen:!1}}function Me(e,n){const[a=0,c=1]=e.split("-").map(Number),s=new Date(Date.UTC(a,c-1+n,1));return`${s.getUTCFullYear()}-${String(s.getUTCMonth()+1).padStart(2,"0")}`}function M(e,n,a,c){const s=c&&J(c.from)&&J(c.to)&&c.from<=c.to?c:void 0,o=(l,w)=>n.filter(d=>de(d.occurredAt)>=l&&de(d.occurredAt)<=w),r=s?ae(o(s.from,s.to),a,e.month):xe(n,a,e.month),b=Me(e.month,-1),B=s?{from:ue(s.from,-0),to:ue(s.from,-1)}:void 0,R=B?o(B.from,B.to):n.filter(l=>ne(l.occurredAt)===b),v=B?ae(R,a,b):xe(n,a,b),C=l=>n.some(w=>ne(w.occurredAt)===l&&(w.kind==="income"||w.kind==="expense"||w.kind==="reversal")),k=r.categorySummaries.filter(l=>l.kind==="expense"),p=l=>k.some(w=>te(a,w.id).slice(0,-1).some(d=>d.id===l));return{...r,view:e.view,otherOpen:e.otherOpen,detailsOpen:e.detailsOpen,expenseRoots:k.filter(l=>l.depth===1).sort((l,w)=>w.aggregateAmount-l.aggregateAmount||l.label.localeCompare(w.label,"ko")),hasNegativeCategory:k.some(l=>l.aggregateAmount<0||l.directAmount<0),hasRecords:s?o(s.from,s.to).some(l=>l.kind==="income"||l.kind==="expense"||l.kind==="reversal"):C(e.month),customRange:s,previousRange:B,comparison:{month:b,hasRecords:R.some(l=>l.kind==="income"||l.kind==="expense"||l.kind==="reversal"),income:v.totalIncome,expense:v.totalExpense,net:v.netCashFlow,incomeChange:r.totalIncome-v.totalIncome,expenseChange:r.totalExpense-v.totalExpense,netChange:r.netCashFlow-v.netCashFlow},topExpenses:r.outflows.filter(l=>l.kind==="expense").slice(0,3),month:e.month,visibleSummaries:k.filter(l=>te(a,l.id).slice(0,-1).every(w=>e.expandedCategoryIds.has(w.id))),hasChildren:p,isExpanded:l=>e.expandedCategoryIds.has(l)}}const Ae="svg",fe="path",I=[f.expenseStrong,f.chartAccent,f.warning,f.chart];function Ie({amounts:e}){const n=e.reduce((s,o)=>s+o,0);if(n<=0||e.some(s=>s<0))return null;let a=-Math.PI/2;const c=s=>`${110+100*Math.cos(s)} ${110+100*Math.sin(s)}`;return t.jsx(x,{style:{alignItems:"center"},children:t.jsx(Ae,{width:220,height:220,viewBox:"0 0 220 220",role:"img","aria-label":"지출 구성비. 아래 목록에서 분류별 금액과 비중을 확인하세요.",children:e.map((s,o)=>{const r=a;if(a+=s/n*Math.PI*2,!s)return null;const b=I[o%I.length];return s===n?t.jsx(fe,{d:"M 110 10 A 100 100 0 1 1 110 210 A 100 100 0 1 1 110 10 Z",fill:b},o):t.jsx(fe,{d:`M 110 110 L ${c(r)} A 100 100 0 ${a-r>Math.PI?1:0} 1 ${c(a)} Z`,fill:b},o)})})})}function De({report:e,dispatch:n,onRecords:a}){const{preference:c}=Q(),s={color:F(c,"expense")},o=e.expenseRoots.filter(i=>i.aggregateAmount>0),r=e.totalExpense>0&&!e.hasNegativeCategory,b=r&&o.length>4,B=b?o.slice(0,3):r?o:e.expenseRoots,R=b?o.slice(3):[],v=R.reduce((i,T)=>i+T.aggregateAmount,0),C=Math.max(1,...e.expenseRoots.map(i=>Math.abs(i.aggregateAmount)),v),k=[...B.map(i=>i.aggregateAmount),...b?[v]:[]],p=i=>(i<0?"환급 초과 ":"")+W(c,"expense",i),l=i=>r?`${(i/e.totalExpense*100).toFixed(1)}%`:"",w=(i,T)=>e.view==="amount"?t.jsx(x,{style:j.track,children:t.jsx(x,{style:[j.fill,{width:`${Math.abs(i)/C*100}%`,backgroundColor:T}]})}):null;function d(i,T){const le=I[T%I.length],ie=t.jsxs(t.Fragment,{children:[t.jsxs(x,{style:j.heading,children:[t.jsx(x,{style:[j.dot,{backgroundColor:le}]}),t.jsx(u,{style:[h.value,j.label],children:i.label}),t.jsx(u,{style:[j.amount,s],children:p(i.aggregateAmount)})]}),t.jsxs(x,{style:j.heading,children:[w(i.aggregateAmount,le),r?t.jsx(u,{style:h.helper,children:l(i.aggregateAmount)}):null]})]});return a?t.jsx(D,{accessibilityRole:"button",accessibilityLabel:`분류 거래 ${i.path}, ${p(i.aggregateAmount)}${r?", "+l(i.aggregateAmount):""}`,onPress:()=>a(e.month,i.id),style:({pressed:ve})=>[j.row,ve&&{backgroundColor:f.primarySoft}],children:ie},i.id):t.jsx(x,{style:j.row,children:ie},i.id)}return t.jsxs(x,{style:{gap:y.sm},children:[t.jsx(u,{accessibilityRole:"header",style:h.value,children:e.view==="composition"?"지출 구성비":"분류별 금액 비교"}),r?e.view==="composition"?t.jsx(u,{style:h.helper,children:"지출 합계 대비 분류별 비중"}):null:t.jsx(u,{style:h.helper,children:e.hasNegativeCategory?"환급 초과가 포함되어 구성비 대신 분류 순액을 표시합니다.":e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),r&&e.view==="composition"?t.jsx(Ie,{amounts:k}):null,B.length?t.jsxs(A,{style:j.list,children:[B.map(d),b?t.jsxs(t.Fragment,{children:[t.jsxs(D,{accessibilityRole:"button",accessibilityLabel:`기타 ${R.length}개 분류, ${p(v)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>n({type:"toggleOther"}),style:({pressed:i})=>[j.row,i&&{backgroundColor:f.primarySoft}],children:[t.jsxs(x,{style:j.heading,children:[t.jsx(x,{style:[j.dot,{backgroundColor:I[3]}]}),t.jsxs(u,{style:[h.value,j.label],children:["기타 · ",R.length,"개 분류"]}),t.jsx(u,{style:[j.amount,s],children:p(v)})]}),t.jsxs(x,{style:j.heading,children:[w(v,I[3]),t.jsxs(u,{style:h.helper,children:[l(v)," · ",e.otherOpen?"접기":"펼치기"]})]})]}),e.otherOpen?t.jsxs(x,{style:j.other,children:[t.jsx(u,{style:h.helper,children:"기타에 포함된 실제 분류"}),R.map((i,T)=>d(i,T+3)),t.jsx(E,{label:"기타 접기",variant:"quiet",onPress:()=>n({type:"toggleOther"})})]}):null]}):null]}):null]})}const j=X.create({list:{paddingVertical:0},row:{minHeight:56,paddingVertical:y.sm,gap:y.xs,borderBottomWidth:1,borderBottomColor:f.borderSubtle},heading:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:y.sm},label:{flexGrow:1,flexShrink:1,flexBasis:100,minWidth:0},amount:{color:f.expenseStrong,fontSize:15,fontWeight:"600",fontVariant:["tabular-nums"],textAlign:"right"},dot:{width:8,height:8,borderRadius:4},track:{flex:1,minWidth:40,height:5,backgroundColor:f.borderSubtle,borderRadius:3},fill:{height:5,borderRadius:3},other:{paddingLeft:y.sm,gap:y.xs,borderLeftWidth:2,borderLeftColor:f.border}}),Oe=[{value:"composition",label:"구성비"},{value:"amount",label:"금액 비교"},{value:"flow",label:"돈의 흐름"},{value:"comparison",label:"전월 비교"}];function Ee({value:e,onChange:n,custom:a=!1}){const[c,s]=O.useState(null);return t.jsx(Ve,{children:t.jsx(ke,{horizontal:!0,showsHorizontalScrollIndicator:!1,children:t.jsx(x,{accessibilityRole:"radiogroup",accessibilityLabel:"통계 분석 보기",style:$.group,children:Oe.map(o=>t.jsx(D,{accessibilityRole:"radio",accessibilityLabel:o.value==="comparison"&&a?"직전 기간 비교":o.label,accessibilityState:{checked:e===o.value},"aria-checked":e===o.value,tabIndex:e===o.value?0:-1,onFocus:()=>s(o.value),onBlur:()=>s(null),onPress:()=>n(o.value),style:({pressed:r})=>[$.option,e===o.value&&$.selected,c===o.value&&$.focused,r&&{opacity:.75}],children:t.jsx(u,{style:[{color:e===o.value?"#fff":f.ink,fontWeight:e===o.value?"700":"500",fontSize:12}],children:o.value==="comparison"&&a?"직전 기간 비교":o.label})},o.value))})})})}const $=X.create({group:{flexDirection:"row",flexWrap:"nowrap",gap:5},option:{minHeight:44,paddingHorizontal:8,justifyContent:"center",alignItems:"center",borderRadius:999,backgroundColor:"#f2eee7"},selected:{backgroundColor:"#212227"},focused:{outlineColor:f.ink,outlineWidth:2,outlineOffset:0,outlineStyle:"solid"}});function Fe({report:e,dispatch:n,onRangeChange:a}){const{preference:c}=Q(),[s,o]=e.month.split("-"),r=O.useRef(null),[b,B]=O.useState(!1),[R,v]=O.useState(e.customRange?.from??`${e.month}-01`),[C,k]=O.useState(e.customRange?.to??`${e.month}-01`);return t.jsxs(Se,{scrollRef:r,children:[t.jsx(Ee,{value:e.view,custom:!!e.customRange,onChange:p=>{n({type:"selectView",view:p}),r.current?.scrollTo({y:0,animated:!1})}}),e.customRange?null:t.jsxs(x,{style:m.monthPicker,children:[t.jsx(D,{accessibilityRole:"button",accessibilityLabel:"이전 달",style:({pressed:p})=>[m.monthButton,p&&m.pressed],onPress:()=>n({type:"previousMonth"}),children:t.jsx(he,{name:{ios:"chevron.left",android:"chevron_left",web:"chevron_left"},tintColor:f.ink,size:20})}),t.jsx(x,{style:m.monthTitle,children:t.jsxs(u,{style:h.screenHeading,children:[s,"년 ",Number(o),"월"]})}),t.jsx(D,{accessibilityRole:"button",accessibilityLabel:"다음 달",style:({pressed:p})=>[m.monthButton,p&&m.pressed],onPress:()=>n({type:"nextMonth"}),children:t.jsx(he,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:f.ink,size:20})})]}),a?t.jsxs(t.Fragment,{children:[t.jsx(E,{label:e.customRange?"월간으로 돌아가기":"기간 직접 지정",variant:"quiet",onPress:()=>{e.customRange?a():B(!0)}}),t.jsxs(Re,{visible:b,onClose:()=>B(!1),dismissLabel:"기간 직접 지정 닫기",sheetStyle:{backgroundColor:"#fff",padding:16,gap:12},children:[t.jsx(u,{accessibilityRole:"header",style:h.value,children:"기간 직접 지정"}),t.jsx(ge,{label:"시작일",value:R,onChange:v}),t.jsx(ge,{label:"종료일",value:C,onChange:k}),t.jsx(E,{label:"적용",disabled:!J(R)||!J(C)||R>C,onPress:()=>{a({from:R,to:C}),B(!1)}}),t.jsx(E,{label:"취소",variant:"secondary",onPress:()=>B(!1)})]}),e.customRange?t.jsxs(u,{children:[e.customRange.from," ~ ",e.customRange.to]}):null]}):null,t.jsxs(A,{style:m.summaryGrid,children:[t.jsx(ee,{label:"총수입",amount:e.totalIncome,kind:"income"}),t.jsx(ee,{label:e.totalExpense<0?"환급 초과":"총지출",amount:e.totalExpense,kind:"expense"}),t.jsx(ee,{label:"순현금흐름",amount:e.netCashFlow})]}),!e.hasRecords&&e.view!=="comparison"?t.jsxs(A,{children:[t.jsx(u,{style:h.helper,children:"이 기간에 거래가 없어요"}),t.jsx(u,{style:h.helper,children:"위에서 다른 기간을 선택해 볼 수 있어요."})]}):null,e.view==="comparison"?t.jsx(We,{comparison:e.comparison,customRange:e.customRange,previousRange:e.previousRange}):null,e.hasRecords&&(e.view==="composition"||e.view==="amount")?t.jsx(De,{report:e,dispatch:n}):null,e.hasRecords&&e.view==="flow"?t.jsxs(x,{style:m.section,children:[t.jsx(me,{title:"돈의 흐름"}),t.jsx(u,{style:h.helper,children:"수입원에서 지출·잔액으로 이어지는 월 전체 흐름입니다. 개별 결제의 자금 출처를 뜻하지 않습니다."}),e.inflows.some(p=>p.id==="funding-gap")?t.jsx(u,{style:h.helper,children:"이월·부족분은 흐름 보정을 위한 가상 유입이며 실제 수입이 아닙니다."}):null,t.jsx(A,{children:e.totalFlow===0&&e.totalRefund>0?t.jsx(u,{style:h.subtitle,children:"승인과 취소가 상쇄되어 순현금흐름이 없습니다."}):t.jsx(Te,{inflows:e.inflows,outflows:e.outflows,totalFlow:e.totalFlow})})]}):null,e.hasRecords&&e.view!=="comparison"?t.jsx(E,{label:e.detailsOpen?"분류별 상세 접기":"분류별 상세",accessibilityLabel:e.detailsOpen?"분류별 상세 접기":"분류별 상세 펼치기",variant:"quiet",expanded:e.detailsOpen,onPress:()=>n({type:"toggleDetails"})}):null,e.detailsOpen&&e.view!=="comparison"?t.jsx(t.Fragment,{children:e.hasRecords&&(e.visibleSummaries.length>0||e.totalRefund>0)?t.jsxs(x,{style:m.section,children:[t.jsx(me,{title:"지출 결산"}),t.jsx(A,{style:m.breakdownCard,children:e.visibleSummaries.map((p,l)=>t.jsxs(x,{style:[m.breakdownRow,l>0&&m.divider],children:[t.jsx(D,{disabled:!e.hasChildren(p.id),accessibilityRole:e.hasChildren(p.id)?"button":void 0,accessibilityLabel:`결산 카테고리 ${p.path}`,style:m.breakdownLabel,onPress:()=>n({type:"toggleCategory",id:p.id}),children:t.jsx(u,{style:h.value,children:p.label})}),t.jsx(u,{style:[m.breakdownAmount,{color:F(c,"expense")}],children:W(c,"expense",p.aggregateAmount)})]},p.id))})]}):null}):null,e.totalRefund>0?t.jsxs(u,{style:h.helper,children:["카드 승인 취소 ",oe(e.totalRefund),"를 취소 발생월 지출에서 차감했습니다. 총수입에는 포함하지 않습니다."]}):null]})}X.create({brief:{flexDirection:"row",flexWrap:"wrap",gap:y.sm,alignItems:"baseline"}});function We({comparison:e,customRange:n,previousRange:a}){const{preference:c}=Q(),s=[{label:"수입",previous:W(c,"income",e.income),color:F(c,"income"),delta:e.incomeChange},{label:"지출",previous:(e.expense<0?"환급 초과 ":"")+W(c,"expense",e.expense),color:F(c,"expense"),delta:e.expenseChange},{label:"순현금흐름",previous:oe(e.net),delta:e.netChange}],o=e.expense>0?e.expenseChange/e.expense*100:null;return t.jsxs(A,{style:m.comparison,children:[t.jsx(u,{accessibilityRole:"header",style:h.value,children:n?"직전 기간 비교":"전월 비교"}),n&&a?t.jsxs(u,{children:[n.from," ~ ",n.to," / ",a.from," ~ ",a.to]}):null,e.hasRecords?t.jsxs(t.Fragment,{children:[t.jsxs(x,{role:"table",accessibilityLabel:"지난달과 비교",children:[t.jsxs(x,{role:"row",style:m.compareRow,children:[t.jsx(u,{role:"columnheader",style:[h.label,m.compareName],children:"항목"}),t.jsx(u,{role:"columnheader",style:[h.label,m.compareValue],children:"전월"}),t.jsx(u,{role:"columnheader",style:[h.label,m.compareDelta],children:"증감"})]}),s.map(r=>t.jsxs(x,{role:"row",style:[m.compareRow,m.divider],children:[t.jsx(u,{role:"rowheader",style:[m.compareText,m.compareName],children:r.label}),t.jsx(u,{role:"cell",style:[m.compareText,m.compareValue,r.color?{color:r.color}:void 0],children:r.previous}),t.jsx(pe,{role:"cell",value:r.delta,style:[m.compareText,m.compareDelta]})]},r.label))]}),o===null?t.jsx(u,{style:h.helper,children:e.expense===0?"전월 지출이 0원이므로 증감률은 계산하지 않습니다.":"전월 순지출이 음수이므로 증감률은 계산하지 않습니다."}):t.jsxs(x,{style:[h.row,{gap:y.xs}],children:[t.jsx(u,{style:h.helper,children:"지출 증감률"}),t.jsx(pe,{value:o,unit:"%",context:"지출 증감률",style:h.helper})]})]}):t.jsx(u,{style:h.subtitle,children:"비교할 기록이 부족해요"})]})}function ee({label:e,amount:n,kind:a}){const{preference:c}=Q(),s=a?F(c,a):f.ink;return t.jsxs(x,{style:m.metric,children:[t.jsx(u,{style:h.label,children:e}),t.jsx(u,{style:[m.metricAmount,{color:s}],children:a?W(c,a,n):oe(n)})]})}const m=X.create({monthPicker:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:y.md},monthTitle:{flex:1,alignItems:"center",gap:y.xs},monthButton:{width:48,height:48,alignItems:"center",justifyContent:"center",backgroundColor:f.surface,borderColor:f.border,borderWidth:1,borderRadius:8},monthButtonText:{color:f.ink,fontSize:32,lineHeight:34,fontWeight:"700"},pressed:{opacity:.76},summaryGrid:{flexDirection:"row",flexWrap:"wrap",gap:y.sm},metric:{flexGrow:1,flexBasis:80,gap:y.xs},metricAmount:{fontSize:16,fontWeight:"600",fontVariant:["tabular-nums"]},recordsLink:{alignItems:"flex-end"},comparison:{gap:y.sm},compareRow:{flexDirection:"row",alignItems:"baseline",gap:y.xs,paddingVertical:y.sm},compareText:{fontSize:13,lineHeight:19,color:f.ink},compareName:{flex:.8,minWidth:0},compareValue:{flex:1,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},compareDelta:{flex:1.25,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},rankRow:{minHeight:52,justifyContent:"center",gap:y.xs,paddingVertical:y.sm},rankHeading:{flexDirection:"row",alignItems:"center",gap:y.sm},rankLabel:{flex:1},rankTrack:{flex:1,height:5,borderRadius:3,backgroundColor:f.borderSubtle},rankFill:{height:5,borderRadius:3,backgroundColor:f.expenseStrong},section:{gap:y.md},breakdownCard:{paddingVertical:0},breakdownRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",minHeight:56,paddingVertical:y.md},breakdownLabel:{minHeight:44,flex:1,flexDirection:"row",alignItems:"center",gap:y.sm},breakdownAmount:{color:f.expenseStrong,fontSize:15,fontWeight:"600"},divider:{borderTopWidth:1,borderTopColor:f.border},dot:{width:10,height:10,borderRadius:5},empty:{gap:y.xs,paddingVertical:y.lg}}),{expect:g,fn:Pe}=__STORYBOOK_MODULE_TEST__,S=je(),be=Be(),P=M(V("2026-08"),S.transactions,S.categories),ot={title:"Screens/Monthly",component:Fe,args:{report:P,dispatch:Pe()},argTypes:{report:{control:!1},dispatch:{control:!1}}},L={args:{report:{...P,detailsOpen:!0}},play:async({args:e,canvas:n,userEvent:a})=>{await g(n.getByRole("img",{name:/지출 구성비/})).toBeVisible();const[c]=n.queryAllByRole("button",{name:/결산 카테고리/});c&&(await a.click(c),await g(e.dispatch).toHaveBeenCalledWith(g.objectContaining({type:"toggleCategory"})))}},H={args:{report:{...P,view:"amount"}},play:async({canvas:e})=>{await g(e.getByText("분류별 금액 비교")).toBeVisible(),await g(e.queryByRole("img",{name:/지출 구성비/})).not.toBeInTheDocument()}},q={args:{report:{...P,view:"flow"}},play:async({canvas:e})=>{await g(e.getByRole("img",{name:/월 총 현금흐름/})).toBeVisible()}},_={args:{report:{...P,view:"comparison"}}},z={args:{report:M(V("2026-08"),be.transactions,be.categories)},play:async({canvas:e})=>{await g(e.getByText("이 기간에 거래가 없어요")).toBeVisible(),await g(e.queryByRole("img",{name:/월 총 현금흐름/})).not.toBeInTheDocument(),await g(e.queryByText("지출 결산")).not.toBeInTheDocument(),await g(e.queryByRole("table",{name:"지난달과 비교"})).not.toBeInTheDocument()}},N={args:{report:M({...V("2026-09"),view:"comparison"},S.transactions,S.categories)},play:async({canvas:e})=>{await g(e.getByRole("columnheader",{name:"증감"})).toBeVisible(),await g(e.getByRole("table",{name:"지난달과 비교"})).toBeVisible()}},G={play:async({args:e,canvas:n,userEvent:a})=>{await a.click(n.getByRole("button",{name:"이전 달"})),await g(e.dispatch).toHaveBeenCalledWith({type:"previousMonth"})}},Y={args:{report:M(V("2026-08"),S.transactions.filter(e=>e.kind==="expense"),S.categories)},play:async({canvas:e})=>{await g(e.getByText("-183,400원")).toBeVisible()}},se=S.transactions.find(e=>e.kind==="expense"),{fromAccountId:st,toAccountId:rt,...$e}=se,U={args:{report:M(V("2026-09"),[{...$e,id:"refund-only",kind:"reversal",reversalOfId:se.id,fromAccountId:"card",amount:3e3,occurredAt:"2026-09-01T03:00:00Z"}],S.categories)},play:async({canvas:e})=>{await g(e.getByText("환급 초과",{exact:!0})).toBeVisible(),await g(e.getAllByText("3,000원",{exact:!0})[0]).toBeVisible(),await g(e.queryByText("-3,000원",{exact:!0})).not.toBeInTheDocument(),await g(e.getByText("총수입",{exact:!0})).toBeVisible(),await g(e.getByText(/카드 승인 취소 3,000원/)).toBeVisible()}},re=Array.from({length:6},(e,n)=>({...S.categories.find(a=>a.kind==="expense"),id:"review-root-"+n,name:"분류 "+n,parentCategoryId:void 0})),we=re.map((e,n)=>({...se,id:"review-expense-"+n,categoryId:e.id,amount:(6-n)*1e3})),Z={args:{report:M({...V("2026-08"),otherOpen:!0},we,re)},play:async({canvas:e,userEvent:n,args:a})=>{await g(e.getByText("기타에 포함된 실제 분류")).toBeVisible(),await g(e.getByText("분류 4",{exact:!0})).toBeVisible(),await g(e.queryByRole("button",{name:/^분류 거래 분류 4,/})).not.toBeInTheDocument(),await n.click(e.getByRole("radio",{name:"금액 비교"})),await g(a.dispatch).toHaveBeenCalledWith({type:"selectView",view:"amount"})}},K={args:{report:M(V("2026-08"),we,re)},play:async({canvas:e,userEvent:n,args:a})=>{await g(e.queryByText("기타에 포함된 실제 분류")).not.toBeInTheDocument(),await n.click(e.getByRole("button",{name:/기타 3개 분류/})),await g(a.dispatch).toHaveBeenCalledWith({type:"toggleOther"})}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}};const lt=["Populated","AmountComparison","Flow","Comparison","Empty","EmptyWithPrevious","PreviousMonth","NegativeCashFlow","RefundOnly","OtherCategories","OtherCategoriesCollapsed"];export{H as AmountComparison,_ as Comparison,z as Empty,N as EmptyWithPrevious,q as Flow,Y as NegativeCashFlow,Z as OtherCategories,K as OtherCategoriesCollapsed,L as Populated,G as PreviousMonth,U as RefundOnly,lt as __namedExportsOrder,ot as default};
