import{c as xe,a as be}from"./book-scenarios-C5IhzNz1.js";import{b as oe,c as Q}from"./category-DOA_tZpg.js";import{e as fe}from"./cancellation-B33q6obR.js";import{a as X,v as Z,b as se}from"./calendar-CBN9b8V9.js";import{s as le}from"./card-billing-vaWBcwlE.js";import{r as D}from"./iframe-BKRSonve.js";import{p as y,j as t,s as f}from"./theme-aYsoTmIm.js";import{V as g,A as c,u as h,C as I,M as O,b as E,s as K,f as T,F as we,S as ve,a as re,c as ie}from"./components-_hkrLnbS.js";import{C as je}from"./cashflow-sankey-BAJOIDfA.js";import{L as Be}from"./ledger-key-group.web-BJssC9gc.js";import{S as ce}from"./app-symbol.web-pOSvVX53.js";import{D as de}from"./date-field.web-Bp6V47qw.js";import{M as Ce}from"./index-5VdpBEi-.js";import"./preload-helper-DhRmtqSx.js";import"./index-a-CeIPCQ.js";function ue(e,n,o){const d=new Map(n.map(a=>[a.id,a])),s=new Map;for(const a of e){if(a.kind!==o&&!(o==="expense"&&a.kind==="reversal"))continue;const u=a.categoryId??`uncategorized-${o}`,b=u.startsWith("uncategorized-")?u:Q(n,u).at(0)?.id??u;s.set(b,(s.get(b)??0)+(o==="expense"?fe(a):a.amount))}return[...s.entries()].map(([a,u])=>({id:a,label:d.get(a)?.name??"미분류",amount:u})).sort((a,u)=>u.amount-a.amount||a.label.localeCompare(u.label,"ko"))}function me(e,n,o){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(o))throw new Error("월은 YYYY-MM 형식이어야 합니다.");const d=e.filter(s=>X(s.occurredAt)===o);return ee(d,n,o)}function ee(e,n,o){const d=ue(e,n,"income"),s=ue(e,n,"expense"),a=[...oe(e,n,"income"),...oe(e,n,"expense")],u=d.reduce((r,R)=>r+R.amount,0),b=s.reduce((r,R)=>r+R.amount,0),w=e.filter(r=>r.kind==="reversal").reduce((r,R)=>r+R.amount,0),k=s.filter(r=>r.amount<0),j=s.filter(r=>r.amount>0),B=u-b,p=Math.max(u-k.reduce((r,R)=>r+R.amount,0),j.reduce((r,R)=>r+R.amount,0)),C=r=>p===0?0:r/p,i=d.map(r=>({...r,share:C(r.amount),kind:"income"}));for(const r of k)i.push({id:`refund-${r.id}`,label:`${r.label} 취소 환급`,amount:-r.amount,share:C(-r.amount),kind:"funding"});B<0&&i.push({id:"funding-gap",label:"이월·부족분",amount:-B,share:C(-B),kind:"funding"});const l=j.map(r=>({...r,share:C(r.amount),kind:"expense"}));return B>0&&l.push({id:"remainder",label:"남은 돈",amount:B,share:C(B),kind:"remainder"}),{month:o,totalIncome:u,totalExpense:b,totalRefund:w,netCashFlow:B,totalFlow:p,inflows:i,outflows:l,categorySummaries:a}}function M(e){return{month:e,expandedCategoryIds:new Set,view:"composition",otherOpen:!1,detailsOpen:!1}}function Re(e,n){const[o=0,d=1]=e.split("-").map(Number),s=new Date(Date.UTC(o,d-1+n,1));return`${s.getUTCFullYear()}-${String(s.getUTCMonth()+1).padStart(2,"0")}`}function V(e,n,o,d){const s=d&&Z(d.from)&&Z(d.to)&&d.from<=d.to?d:void 0,a=(i,l)=>n.filter(r=>se(r.occurredAt)>=i&&se(r.occurredAt)<=l),u=s?ee(a(s.from,s.to),o,e.month):me(n,o,e.month),b=Re(e.month,-1),w=s?{from:le(s.from,-0),to:le(s.from,-1)}:void 0,k=w?a(w.from,w.to):n.filter(i=>X(i.occurredAt)===b),j=w?ee(k,o,b):me(n,o,b),B=i=>n.some(l=>X(l.occurredAt)===i&&(l.kind==="income"||l.kind==="expense"||l.kind==="reversal")),p=u.categorySummaries.filter(i=>i.kind==="expense"),C=i=>p.some(l=>Q(o,l.id).slice(0,-1).some(r=>r.id===i));return{...u,view:e.view,otherOpen:e.otherOpen,detailsOpen:e.detailsOpen,expenseRoots:p.filter(i=>i.depth===1).sort((i,l)=>l.aggregateAmount-i.aggregateAmount||i.label.localeCompare(l.label,"ko")),hasNegativeCategory:p.some(i=>i.aggregateAmount<0||i.directAmount<0),hasRecords:s?a(s.from,s.to).some(i=>i.kind==="income"||i.kind==="expense"||i.kind==="reversal"):B(e.month),customRange:s,previousRange:w,comparison:{month:b,hasRecords:k.some(i=>i.kind==="income"||i.kind==="expense"||i.kind==="reversal"),income:j.totalIncome,expense:j.totalExpense,net:j.netCashFlow,incomeChange:u.totalIncome-j.totalIncome,expenseChange:u.totalExpense-j.totalExpense,netChange:u.netCashFlow-j.netCashFlow},topExpenses:u.outflows.filter(i=>i.kind==="expense").slice(0,3),month:e.month,visibleSummaries:p.filter(i=>Q(o,i.id).slice(0,-1).every(l=>e.expandedCategoryIds.has(l.id))),hasChildren:C,isExpanded:i=>e.expandedCategoryIds.has(i)}}const ke="svg",pe="path",A=[y.expenseStrong,y.chartAccent,y.warning,y.chart];function Se({amounts:e}){const n=e.reduce((s,a)=>s+a,0);if(n<=0||e.some(s=>s<0))return null;let o=-Math.PI/2;const d=s=>`${110+100*Math.cos(s)} ${110+100*Math.sin(s)}`;return t.jsx(g,{style:{alignItems:"center"},children:t.jsx(ke,{width:220,height:220,viewBox:"0 0 220 220",role:"img","aria-label":"지출 구성비. 아래 목록에서 분류별 금액과 비중을 확인하세요.",children:e.map((s,a)=>{const u=o;if(o+=s/n*Math.PI*2,!s)return null;const b=A[a%A.length];return s===n?t.jsx(pe,{d:"M 110 10 A 100 100 0 1 1 110 210 A 100 100 0 1 1 110 10 Z",fill:b},a):t.jsx(pe,{d:`M 110 110 L ${d(u)} A 100 100 0 ${o-u>Math.PI?1:0} 1 ${d(o)} Z`,fill:b},a)})})})}function Te({report:e,dispatch:n,onRecords:o}){const d=e.expenseRoots.filter(l=>l.aggregateAmount>0),s=e.totalExpense>0&&!e.hasNegativeCategory,a=s&&d.length>4,u=a?d.slice(0,3):s?d:e.expenseRoots,b=a?d.slice(3):[],w=b.reduce((l,r)=>l+r.aggregateAmount,0),k=Math.max(1,...e.expenseRoots.map(l=>Math.abs(l.aggregateAmount)),w),j=[...u.map(l=>l.aggregateAmount),...a?[w]:[]],B=l=>(l<0?"환급 초과 ":"")+T(Math.abs(l)),p=l=>s?`${(l/e.totalExpense*100).toFixed(1)}%`:"",C=(l,r)=>e.view==="amount"?t.jsx(g,{style:v.track,children:t.jsx(g,{style:[v.fill,{width:`${Math.abs(l)/k*100}%`,backgroundColor:r}]})}):null;function i(l,r){const R=A[r%A.length],ae=t.jsxs(t.Fragment,{children:[t.jsxs(g,{style:v.heading,children:[t.jsx(g,{style:[v.dot,{backgroundColor:R}]}),t.jsx(c,{style:[h.value,v.label],children:l.label}),t.jsx(c,{style:v.amount,children:B(l.aggregateAmount)})]}),t.jsxs(g,{style:v.heading,children:[C(l.aggregateAmount,R),s?t.jsx(c,{style:h.helper,children:p(l.aggregateAmount)}):null]})]});return o?t.jsx(O,{accessibilityRole:"button",accessibilityLabel:`분류 거래 ${l.path}, ${B(l.aggregateAmount)}${s?", "+p(l.aggregateAmount):""}`,onPress:()=>o(e.month,l.id),style:({pressed:ye})=>[v.row,ye&&{backgroundColor:y.primarySoft}],children:ae},l.id):t.jsx(g,{style:v.row,children:ae},l.id)}return t.jsxs(g,{style:{gap:f.sm},children:[t.jsx(c,{accessibilityRole:"header",style:h.value,children:e.view==="composition"?"지출 구성비":"분류별 금액 비교"}),s?e.view==="composition"?t.jsx(c,{style:h.helper,children:"지출 합계 대비 분류별 비중"}):null:t.jsx(c,{style:h.helper,children:e.hasNegativeCategory?"환급 초과가 포함되어 구성비 대신 분류 순액을 표시합니다.":e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),s&&e.view==="composition"?t.jsx(Se,{amounts:j}):null,u.length?t.jsxs(I,{style:v.list,children:[u.map(i),a?t.jsxs(t.Fragment,{children:[t.jsxs(O,{accessibilityRole:"button",accessibilityLabel:`기타 ${b.length}개 분류, ${B(w)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>n({type:"toggleOther"}),style:({pressed:l})=>[v.row,l&&{backgroundColor:y.primarySoft}],children:[t.jsxs(g,{style:v.heading,children:[t.jsx(g,{style:[v.dot,{backgroundColor:A[3]}]}),t.jsxs(c,{style:[h.value,v.label],children:["기타 · ",b.length,"개 분류"]}),t.jsx(c,{style:v.amount,children:B(w)})]}),t.jsxs(g,{style:v.heading,children:[C(w,A[3]),t.jsxs(c,{style:h.helper,children:[p(w)," · ",e.otherOpen?"접기":"펼치기"]})]})]}),e.otherOpen?t.jsxs(g,{style:v.other,children:[t.jsx(c,{style:h.helper,children:"기타에 포함된 실제 분류"}),b.map((l,r)=>i(l,r+3)),t.jsx(E,{label:"기타 접기",variant:"quiet",onPress:()=>n({type:"toggleOther"})})]}):null]}):null]}):null]})}const v=K.create({list:{paddingVertical:0},row:{minHeight:56,paddingVertical:f.sm,gap:f.xs,borderBottomWidth:1,borderBottomColor:y.borderSubtle},heading:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:f.sm},label:{flexGrow:1,flexShrink:1,flexBasis:100,minWidth:0},amount:{color:y.expenseStrong,fontSize:15,fontWeight:"600",fontVariant:["tabular-nums"],textAlign:"right"},dot:{width:8,height:8,borderRadius:4},track:{flex:1,minWidth:40,height:5,backgroundColor:y.borderSubtle,borderRadius:3},fill:{height:5,borderRadius:3},other:{paddingLeft:f.sm,gap:f.xs,borderLeftWidth:2,borderLeftColor:y.border}}),Me=[{value:"composition",label:"구성비"},{value:"amount",label:"금액 비교"},{value:"flow",label:"돈의 흐름"},{value:"comparison",label:"전월 비교"}];function Ve({value:e,onChange:n,custom:o=!1}){const[d,s]=D.useState(null);return t.jsx(Be,{children:t.jsx(we,{horizontal:!0,showsHorizontalScrollIndicator:!1,children:t.jsx(g,{accessibilityRole:"radiogroup",accessibilityLabel:"통계 분석 보기",style:W.group,children:Me.map(a=>t.jsx(O,{accessibilityRole:"radio",accessibilityLabel:a.value==="comparison"&&o?"직전 기간 비교":a.label,accessibilityState:{checked:e===a.value},"aria-checked":e===a.value,tabIndex:e===a.value?0:-1,onFocus:()=>s(a.value),onBlur:()=>s(null),onPress:()=>n(a.value),style:({pressed:u})=>[W.option,e===a.value&&W.selected,d===a.value&&W.focused,u&&{opacity:.75}],children:t.jsx(c,{style:[{color:e===a.value?"#fff":y.ink,fontWeight:e===a.value?"700":"500",fontSize:12}],children:a.value==="comparison"&&o?"직전 기간 비교":a.label})},a.value))})})})}const W=K.create({group:{flexDirection:"row",flexWrap:"nowrap",gap:5},option:{minHeight:44,paddingHorizontal:8,justifyContent:"center",alignItems:"center",borderRadius:999,backgroundColor:"#f2eee7"},selected:{backgroundColor:"#212227"},focused:{outlineColor:y.ink,outlineWidth:2,outlineOffset:0,outlineStyle:"solid"}});function Ie({report:e,dispatch:n,onRangeChange:o}){const[d,s]=e.month.split("-"),a=D.useRef(null),[u,b]=D.useState(!1),[w,k]=D.useState(e.customRange?.from??`${e.month}-01`),[j,B]=D.useState(e.customRange?.to??`${e.month}-01`);return t.jsxs(ve,{scrollRef:a,children:[t.jsx(Ve,{value:e.view,custom:!!e.customRange,onChange:p=>{n({type:"selectView",view:p}),a.current?.scrollTo({y:0,animated:!1})}}),e.customRange?null:t.jsxs(g,{style:m.monthPicker,children:[t.jsx(O,{accessibilityRole:"button",accessibilityLabel:"이전 달",style:({pressed:p})=>[m.monthButton,p&&m.pressed],onPress:()=>n({type:"previousMonth"}),children:t.jsx(ce,{name:{ios:"chevron.left",android:"chevron_left",web:"chevron_left"},tintColor:y.ink,size:20})}),t.jsx(g,{style:m.monthTitle,children:t.jsxs(c,{style:h.screenHeading,children:[d,"년 ",Number(s),"월"]})}),t.jsx(O,{accessibilityRole:"button",accessibilityLabel:"다음 달",style:({pressed:p})=>[m.monthButton,p&&m.pressed],onPress:()=>n({type:"nextMonth"}),children:t.jsx(ce,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:y.ink,size:20})})]}),o?t.jsxs(t.Fragment,{children:[t.jsx(E,{label:e.customRange?"월간으로 돌아가기":"기간 직접 지정",variant:"quiet",onPress:()=>{e.customRange?o():b(!0)}}),t.jsx(Ce,{visible:u,transparent:!0,animationType:"slide",onRequestClose:()=>b(!1),children:t.jsx(g,{style:{flex:1,justifyContent:"flex-end",backgroundColor:"#21222755"},children:t.jsxs(g,{accessibilityViewIsModal:!0,style:{backgroundColor:"#fff",padding:16,gap:12},children:[t.jsx(c,{accessibilityRole:"header",style:h.value,children:"기간 직접 지정"}),t.jsx(de,{label:"시작일",value:w,onChange:k}),t.jsx(de,{label:"종료일",value:j,onChange:B}),t.jsx(E,{label:"적용",disabled:!Z(w)||!Z(j)||w>j,onPress:()=>{o({from:w,to:j}),b(!1)}}),t.jsx(E,{label:"취소",variant:"secondary",onPress:()=>b(!1)})]})})}),e.customRange?t.jsxs(c,{children:[e.customRange.from," ~ ",e.customRange.to]}):null]}):null,t.jsxs(I,{style:m.summaryGrid,children:[t.jsx(J,{label:"총수입",amount:e.totalIncome,color:y.income}),t.jsx(J,{label:e.totalExpense<0?"환급 초과":"총지출",amount:Math.abs(e.totalExpense),color:y.expenseStrong}),t.jsx(J,{label:"순현금흐름",amount:e.netCashFlow,color:y.ink})]}),!e.hasRecords&&e.view!=="comparison"?t.jsxs(I,{children:[t.jsx(c,{style:h.helper,children:"이 기간에 거래가 없어요"}),t.jsx(c,{style:h.helper,children:"위에서 다른 기간을 선택해 볼 수 있어요."})]}):null,e.view==="comparison"?t.jsx(Ae,{comparison:e.comparison,customRange:e.customRange,previousRange:e.previousRange}):null,e.hasRecords&&(e.view==="composition"||e.view==="amount")?t.jsx(Te,{report:e,dispatch:n}):null,e.hasRecords&&e.view==="flow"?t.jsxs(g,{style:m.section,children:[t.jsx(re,{title:"돈의 흐름"}),t.jsx(c,{style:h.helper,children:"수입원에서 지출·잔액으로 이어지는 월 전체 흐름입니다. 개별 결제의 자금 출처를 뜻하지 않습니다."}),e.inflows.some(p=>p.id==="funding-gap")?t.jsx(c,{style:h.helper,children:"이월·부족분은 흐름 보정을 위한 가상 유입이며 실제 수입이 아닙니다."}):null,t.jsx(I,{children:e.totalFlow===0&&e.totalRefund>0?t.jsx(c,{style:h.subtitle,children:"승인과 취소가 상쇄되어 순현금흐름이 없습니다."}):t.jsx(je,{inflows:e.inflows,outflows:e.outflows,totalFlow:e.totalFlow})})]}):null,e.hasRecords&&e.view!=="comparison"?t.jsx(E,{label:e.detailsOpen?"분류별 상세 접기":"분류별 상세",accessibilityLabel:e.detailsOpen?"분류별 상세 접기":"분류별 상세 펼치기",variant:"quiet",expanded:e.detailsOpen,onPress:()=>n({type:"toggleDetails"})}):null,e.detailsOpen&&e.view!=="comparison"?t.jsx(t.Fragment,{children:e.hasRecords&&(e.visibleSummaries.length>0||e.totalRefund>0)?t.jsxs(g,{style:m.section,children:[t.jsx(re,{title:"지출 결산"}),t.jsx(I,{style:m.breakdownCard,children:e.visibleSummaries.map((p,C)=>t.jsxs(g,{style:[m.breakdownRow,C>0&&m.divider],children:[t.jsx(O,{disabled:!e.hasChildren(p.id),accessibilityRole:e.hasChildren(p.id)?"button":void 0,accessibilityLabel:`결산 카테고리 ${p.path}`,style:m.breakdownLabel,onPress:()=>n({type:"toggleCategory",id:p.id}),children:t.jsx(c,{style:h.value,children:p.label})}),t.jsx(c,{style:m.breakdownAmount,children:T(p.aggregateAmount)})]},p.id))})]}):null}):null,e.totalRefund>0?t.jsxs(c,{style:h.helper,children:["카드 승인 취소 ",T(e.totalRefund),"를 취소 발생월 지출에서 차감했습니다. 총수입에는 포함하지 않습니다."]}):null]})}K.create({brief:{flexDirection:"row",flexWrap:"wrap",gap:f.sm,alignItems:"baseline"}});function Ae({comparison:e,customRange:n,previousRange:o}){const d=[{label:"수입",previous:T(e.income),delta:e.incomeChange},{label:"지출",previous:e.expense<0?"환급 초과 "+T(Math.abs(e.expense)):T(e.expense),delta:e.expenseChange},{label:"순현금흐름",previous:T(e.net),delta:e.netChange}],s=e.expense>0?e.expenseChange/e.expense*100:null;return t.jsxs(I,{style:m.comparison,children:[t.jsx(c,{accessibilityRole:"header",style:h.value,children:n?"직전 기간 비교":"전월 비교"}),n&&o?t.jsxs(c,{children:[n.from," ~ ",n.to," / ",o.from," ~ ",o.to]}):null,e.hasRecords?t.jsxs(t.Fragment,{children:[t.jsxs(g,{role:"table",accessibilityLabel:"지난달과 비교",children:[t.jsxs(g,{role:"row",style:m.compareRow,children:[t.jsx(c,{role:"columnheader",style:[h.label,m.compareName],children:"항목"}),t.jsx(c,{role:"columnheader",style:[h.label,m.compareValue],children:"전월"}),t.jsx(c,{role:"columnheader",style:[h.label,m.compareDelta],children:"증감"})]}),d.map(a=>t.jsxs(g,{role:"row",style:[m.compareRow,m.divider],children:[t.jsx(c,{role:"rowheader",style:[m.compareText,m.compareName],children:a.label}),t.jsx(c,{role:"cell",style:[m.compareText,m.compareValue],children:a.previous}),t.jsx(ie,{role:"cell",value:a.delta,style:[m.compareText,m.compareDelta]})]},a.label))]}),s===null?t.jsx(c,{style:h.helper,children:e.expense===0?"전월 지출이 0원이므로 증감률은 계산하지 않습니다.":"전월 순지출이 음수이므로 증감률은 계산하지 않습니다."}):t.jsxs(g,{style:[h.row,{gap:f.xs}],children:[t.jsx(c,{style:h.helper,children:"지출 증감률"}),t.jsx(ie,{value:s,unit:"%",context:"지출 증감률",style:h.helper})]})]}):t.jsx(c,{style:h.subtitle,children:"비교할 기록이 부족해요"})]})}function J({label:e,amount:n,color:o}){return t.jsxs(g,{style:m.metric,children:[t.jsx(c,{style:h.label,children:e}),t.jsx(c,{style:[m.metricAmount,{color:o}],children:T(n)})]})}const m=K.create({monthPicker:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:f.md},monthTitle:{flex:1,alignItems:"center",gap:f.xs},monthButton:{width:48,height:48,alignItems:"center",justifyContent:"center",backgroundColor:y.surface,borderColor:y.border,borderWidth:1,borderRadius:8},monthButtonText:{color:y.ink,fontSize:32,lineHeight:34,fontWeight:"700"},pressed:{opacity:.76},summaryGrid:{flexDirection:"row",flexWrap:"wrap",gap:f.sm},metric:{flexGrow:1,flexBasis:80,gap:f.xs},metricAmount:{fontSize:16,fontWeight:"600",fontVariant:["tabular-nums"]},recordsLink:{alignItems:"flex-end"},comparison:{gap:f.sm},compareRow:{flexDirection:"row",alignItems:"baseline",gap:f.xs,paddingVertical:f.sm},compareText:{fontSize:13,lineHeight:19,color:y.ink},compareName:{flex:.8,minWidth:0},compareValue:{flex:1,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},compareDelta:{flex:1.25,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},rankRow:{minHeight:52,justifyContent:"center",gap:f.xs,paddingVertical:f.sm},rankHeading:{flexDirection:"row",alignItems:"center",gap:f.sm},rankLabel:{flex:1},rankTrack:{flex:1,height:5,borderRadius:3,backgroundColor:y.borderSubtle},rankFill:{height:5,borderRadius:3,backgroundColor:y.expenseStrong},section:{gap:f.md},breakdownCard:{paddingVertical:0},breakdownRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",minHeight:56,paddingVertical:f.md},breakdownLabel:{minHeight:44,flex:1,flexDirection:"row",alignItems:"center",gap:f.sm},breakdownAmount:{color:y.expenseStrong,fontSize:15,fontWeight:"600"},divider:{borderTopWidth:1,borderTopColor:y.border},dot:{width:10,height:10,borderRadius:5},empty:{gap:f.xs,paddingVertical:f.lg}}),{expect:x,fn:Oe}=__STORYBOOK_MODULE_TEST__,S=xe(),he=be(),F=V(M("2026-08"),S.transactions,S.categories),Ke={title:"Screens/Monthly",component:Ie,args:{report:F,dispatch:Oe()},argTypes:{report:{control:!1},dispatch:{control:!1}}},P={args:{report:{...F,detailsOpen:!0}},play:async({args:e,canvas:n,userEvent:o})=>{await x(n.getByRole("img",{name:/지출 구성비/})).toBeVisible();const[d]=n.queryAllByRole("button",{name:/결산 카테고리/});d&&(await o.click(d),await x(e.dispatch).toHaveBeenCalledWith(x.objectContaining({type:"toggleCategory"})))}},$={args:{report:{...F,view:"amount"}},play:async({canvas:e})=>{await x(e.getByText("분류별 금액 비교")).toBeVisible(),await x(e.queryByRole("img",{name:/지출 구성비/})).not.toBeInTheDocument()}},q={args:{report:{...F,view:"flow"}},play:async({canvas:e})=>{await x(e.getByRole("img",{name:/월 총 현금흐름/})).toBeVisible()}},H={args:{report:{...F,view:"comparison"}}},L={args:{report:V(M("2026-08"),he.transactions,he.categories)},play:async({canvas:e})=>{await x(e.getByText("이 기간에 거래가 없어요")).toBeVisible(),await x(e.queryByRole("img",{name:/월 총 현금흐름/})).not.toBeInTheDocument(),await x(e.queryByText("지출 결산")).not.toBeInTheDocument(),await x(e.queryByRole("table",{name:"지난달과 비교"})).not.toBeInTheDocument()}},_={args:{report:V({...M("2026-09"),view:"comparison"},S.transactions,S.categories)},play:async({canvas:e})=>{await x(e.getByRole("columnheader",{name:"증감"})).toBeVisible(),await x(e.getByRole("table",{name:"지난달과 비교"})).toBeVisible()}},z={play:async({args:e,canvas:n,userEvent:o})=>{await o.click(n.getByRole("button",{name:"이전 달"})),await x(e.dispatch).toHaveBeenCalledWith({type:"previousMonth"})}},N={args:{report:V(M("2026-08"),S.transactions.filter(e=>e.kind==="expense"),S.categories)},play:async({canvas:e})=>{await x(e.getByText("-183,400원")).toBeVisible()}},te=S.transactions.find(e=>e.kind==="expense"),{fromAccountId:Je,toAccountId:Qe,...De}=te,G={args:{report:V(M("2026-09"),[{...De,id:"refund-only",kind:"reversal",reversalOfId:te.id,fromAccountId:"card",amount:3e3,occurredAt:"2026-09-01T03:00:00Z"}],S.categories)},play:async({canvas:e})=>{await x(e.getByText("환급 초과",{exact:!0})).toBeVisible(),await x(e.getAllByText("3,000원",{exact:!0})[0]).toBeVisible(),await x(e.queryByText("-3,000원",{exact:!0})).not.toBeInTheDocument(),await x(e.getByText("총수입",{exact:!0})).toBeVisible(),await x(e.getByText(/카드 승인 취소 3,000원/)).toBeVisible()}},ne=Array.from({length:6},(e,n)=>({...S.categories.find(o=>o.kind==="expense"),id:"review-root-"+n,name:"분류 "+n,parentCategoryId:void 0})),ge=ne.map((e,n)=>({...te,id:"review-expense-"+n,categoryId:e.id,amount:(6-n)*1e3})),Y={args:{report:V({...M("2026-08"),otherOpen:!0},ge,ne)},play:async({canvas:e,userEvent:n,args:o})=>{await x(e.getByText("기타에 포함된 실제 분류")).toBeVisible(),await x(e.getByText("분류 4",{exact:!0})).toBeVisible(),await x(e.queryByRole("button",{name:/^분류 거래 분류 4,/})).not.toBeInTheDocument(),await n.click(e.getByRole("radio",{name:"금액 비교"})),await x(o.dispatch).toHaveBeenCalledWith({type:"selectView",view:"amount"})}},U={args:{report:V(M("2026-08"),ge,ne)},play:async({canvas:e,userEvent:n,args:o})=>{await x(e.queryByText("기타에 포함된 실제 분류")).not.toBeInTheDocument(),await n.click(e.getByRole("button",{name:/기타 3개 분류/})),await x(o.dispatch).toHaveBeenCalledWith({type:"toggleOther"})}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      view: 'comparison'
    }
  }
}`,...H.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), active.transactions.filter(item => item.kind === 'expense'), active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('-183,400원')).toBeVisible();
  }
}`,...N.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}};const Xe=["Populated","AmountComparison","Flow","Comparison","Empty","EmptyWithPrevious","PreviousMonth","NegativeCashFlow","RefundOnly","OtherCategories","OtherCategoriesCollapsed"];export{$ as AmountComparison,H as Comparison,L as Empty,_ as EmptyWithPrevious,q as Flow,N as NegativeCashFlow,Y as OtherCategories,U as OtherCategoriesCollapsed,P as Populated,z as PreviousMonth,G as RefundOnly,Xe as __namedExportsOrder,Ke as default};
