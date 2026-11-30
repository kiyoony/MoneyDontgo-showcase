import{c as me,a as ge}from"./book-scenarios-C5IhzNz1.js";import{b as ae,c as J}from"./category-B3c2Fc3d.js";import{e as xe}from"./cancellation-B33q6obR.js";import{a as de}from"./calendar-DHZANot5.js";import{r as Q}from"./iframe-B128I4x9.js";import{p,j as t,s as m,r as se}from"./theme-CYcJBn36.js";import{V as g,A as l,u,C as E,M as T,e as X,s as U,f as R,S as ye,g as ee,d as oe}from"./components-BEobR2Ur.js";import{C as be}from"./cashflow-sankey-pn8OLIvs.js";import{L as we}from"./ledger-key-group.web-CiFf83ng.js";import{S as Z}from"./app-symbol.web-CfdoGwbl.js";import"./preload-helper-DhRmtqSx.js";function le(e,a,s){const r=new Map(a.map(o=>[o.id,o])),i=new Map;for(const o of e){if(o.kind!==s&&!(s==="expense"&&o.kind==="reversal"))continue;const n=o.categoryId??`uncategorized-${s}`,y=n.startsWith("uncategorized-")?n:J(a,n).at(0)?.id??n;i.set(y,(i.get(y)??0)+(s==="expense"?xe(o):o.amount))}return[...i.entries()].map(([o,n])=>({id:o,label:r.get(o)?.name??"미분류",amount:n})).sort((o,n)=>n.amount-o.amount||o.label.localeCompare(n.label,"ko"))}function re(e,a,s){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(s))throw new Error("월은 YYYY-MM 형식이어야 합니다.");const r=e.filter(d=>de(d.occurredAt)===s),i=le(r,a,"income"),o=le(r,a,"expense"),n=[...ae(r,a,"income"),...ae(r,a,"expense")],y=i.reduce((d,v)=>d+v.amount,0),j=o.reduce((d,v)=>d+v.amount,0),b=r.filter(d=>d.kind==="reversal").reduce((d,v)=>d+v.amount,0),f=o.filter(d=>d.amount<0),k=o.filter(d=>d.amount>0),B=y-j,I=Math.max(y-f.reduce((d,v)=>d+v.amount,0),k.reduce((d,v)=>d+v.amount,0)),M=d=>I===0?0:d/I,c=i.map(d=>({...d,share:M(d.amount),kind:"income"}));for(const d of f)c.push({id:`refund-${d.id}`,label:`${d.label} 취소 환급`,amount:-d.amount,share:M(-d.amount),kind:"funding"});B<0&&c.push({id:"funding-gap",label:"이월·부족분",amount:-B,share:M(-B),kind:"funding"});const C=k.map(d=>({...d,share:M(d.amount),kind:"expense"}));return B>0&&C.push({id:"remainder",label:"남은 돈",amount:B,share:M(B),kind:"remainder"}),{month:s,totalIncome:y,totalExpense:j,totalRefund:b,netCashFlow:B,totalFlow:I,inflows:c,outflows:C,categorySummaries:n}}function A(e){return{month:e,expandedCategoryIds:new Set,view:"composition",otherOpen:!1,detailsOpen:!1}}function fe(e,a){const[s=0,r=1]=e.split("-").map(Number),i=new Date(Date.UTC(s,r-1+a,1));return`${i.getUTCFullYear()}-${String(i.getUTCMonth()+1).padStart(2,"0")}`}function V(e,a,s){const r=re(a,s,e.month),i=fe(e.month,-1),o=re(a,s,i),n=b=>a.some(f=>de(f.occurredAt)===b&&(f.kind==="income"||f.kind==="expense"||f.kind==="reversal")),y=r.categorySummaries.filter(b=>b.kind==="expense"),j=b=>y.some(f=>J(s,f.id).slice(0,-1).some(k=>k.id===b));return{...r,view:e.view,otherOpen:e.otherOpen,detailsOpen:e.detailsOpen,expenseRoots:y.filter(b=>b.depth===1).sort((b,f)=>f.aggregateAmount-b.aggregateAmount||b.label.localeCompare(f.label,"ko")),hasNegativeCategory:y.some(b=>b.aggregateAmount<0||b.directAmount<0),hasRecords:n(e.month),comparison:{month:i,hasRecords:n(i),income:o.totalIncome,expense:o.totalExpense,net:o.netCashFlow,incomeChange:r.totalIncome-o.totalIncome,expenseChange:r.totalExpense-o.totalExpense,netChange:r.netCashFlow-o.netCashFlow},topExpenses:r.outflows.filter(b=>b.kind==="expense").slice(0,3),month:e.month,visibleSummaries:y.filter(b=>J(s,b.id).slice(0,-1).every(f=>e.expandedCategoryIds.has(f.id))),hasChildren:j,isExpanded:b=>e.expandedCategoryIds.has(b)}}const ve="svg",ie="path",W=[p.expenseStrong,p.primary,p.warning,p.chart];function je({amounts:e}){const a=e.reduce((i,o)=>i+o,0);if(a<=0||e.some(i=>i<0))return null;let s=-Math.PI/2;const r=i=>`${110+100*Math.cos(i)} ${110+100*Math.sin(i)}`;return t.jsx(g,{style:{alignItems:"center"},children:t.jsx(ve,{width:220,height:220,viewBox:"0 0 220 220",role:"img","aria-label":"지출 구성비. 아래 목록에서 분류별 금액과 비중을 확인하세요.",children:e.map((i,o)=>{const n=s;if(s+=i/a*Math.PI*2,!i)return null;const y=W[o%W.length];return i===a?t.jsx(ie,{d:"M 110 10 A 100 100 0 1 1 110 210 A 100 100 0 1 1 110 10 Z",fill:y},o):t.jsx(ie,{d:`M 110 110 L ${r(n)} A 100 100 0 ${s-n>Math.PI?1:0} 1 ${r(s)} Z`,fill:y},o)})})})}function Be({report:e,dispatch:a,onRecords:s}){const r=e.expenseRoots.filter(c=>c.aggregateAmount>0),i=e.totalExpense>0&&!e.hasNegativeCategory,o=i&&r.length>4,n=o?r.slice(0,3):i?r:e.expenseRoots,y=o?r.slice(3):[],j=y.reduce((c,C)=>c+C.aggregateAmount,0),b=Math.max(1,...e.expenseRoots.map(c=>Math.abs(c.aggregateAmount)),j),f=[...n.map(c=>c.aggregateAmount),...o?[j]:[]],k=c=>(c<0?"환급 초과 ":"")+R(Math.abs(c)),B=c=>i?`${(c/e.totalExpense*100).toFixed(1)}%`:"",I=(c,C)=>e.view==="amount"?t.jsx(g,{style:w.track,children:t.jsx(g,{style:[w.fill,{width:`${Math.abs(c)/b*100}%`,backgroundColor:C}]})}):null;function M(c,C){const d=W[C%W.length],v=t.jsxs(t.Fragment,{children:[t.jsxs(g,{style:w.heading,children:[t.jsx(g,{style:[w.dot,{backgroundColor:d}]}),t.jsx(l,{style:[u.value,w.label],children:c.label}),t.jsx(l,{style:w.amount,children:k(c.aggregateAmount)})]}),t.jsxs(g,{style:w.heading,children:[I(c.aggregateAmount,d),i?t.jsx(l,{style:u.helper,children:B(c.aggregateAmount)}):null]})]});return s?t.jsx(T,{accessibilityRole:"button",accessibilityLabel:`분류 거래 ${c.path}, ${k(c.aggregateAmount)}${i?", "+B(c.aggregateAmount):""}`,onPress:()=>s(e.month,c.id),style:({pressed:pe})=>[w.row,pe&&{backgroundColor:p.primarySoft}],children:v},c.id):t.jsx(g,{style:w.row,children:v},c.id)}return t.jsxs(g,{style:{gap:m.sm},children:[t.jsx(l,{accessibilityRole:"header",style:u.value,children:e.view==="composition"?"지출 구성비":"분류별 금액 비교"}),i?e.view==="composition"?t.jsx(l,{style:u.helper,children:"지출 합계 대비 분류별 비중"}):null:t.jsx(l,{style:u.helper,children:e.hasNegativeCategory?"환급 초과가 포함되어 구성비 대신 분류 순액을 표시합니다.":e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),i&&e.view==="composition"?t.jsx(je,{amounts:f}):null,n.length?t.jsxs(E,{style:w.list,children:[n.map(M),o?t.jsxs(t.Fragment,{children:[t.jsxs(T,{accessibilityRole:"button",accessibilityLabel:`기타 ${y.length}개 분류, ${k(j)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>a({type:"toggleOther"}),style:({pressed:c})=>[w.row,c&&{backgroundColor:p.primarySoft}],children:[t.jsxs(g,{style:w.heading,children:[t.jsx(g,{style:[w.dot,{backgroundColor:W[3]}]}),t.jsxs(l,{style:[u.value,w.label],children:["기타 · ",y.length,"개 분류"]}),t.jsx(l,{style:w.amount,children:k(j)})]}),t.jsxs(g,{style:w.heading,children:[I(j,W[3]),t.jsxs(l,{style:u.helper,children:[B(j)," · ",e.otherOpen?"접기":"펼치기"]})]})]}),e.otherOpen?t.jsxs(g,{style:w.other,children:[t.jsx(l,{style:u.helper,children:"기타에 포함된 실제 분류"}),y.map((c,C)=>M(c,C+3)),t.jsx(X,{label:"기타 접기",variant:"quiet",onPress:()=>a({type:"toggleOther"})})]}):null]}):null]}):null]})}const w=U.create({list:{paddingVertical:0},row:{minHeight:56,paddingVertical:m.sm,gap:m.xs,borderBottomWidth:1,borderBottomColor:p.borderSubtle},heading:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:m.sm},label:{flexGrow:1,flexShrink:1,flexBasis:100,minWidth:0},amount:{color:p.expenseStrong,fontSize:15,fontWeight:"600",fontVariant:["tabular-nums"],textAlign:"right"},dot:{width:8,height:8,borderRadius:4},track:{flex:1,minWidth:40,height:5,backgroundColor:p.borderSubtle,borderRadius:3},fill:{height:5,borderRadius:3},other:{paddingLeft:m.sm,gap:m.xs,borderLeftWidth:2,borderLeftColor:p.border}}),Ce=[{value:"composition",label:"구성비"},{value:"amount",label:"금액 비교"},{value:"flow",label:"돈의 흐름"},{value:"comparison",label:"전월 비교"}];function Re({value:e,onChange:a}){const[s,r]=Q.useState(0),[i,o]=Q.useState(null);return t.jsx(we,{children:t.jsx(g,{accessibilityRole:"radiogroup",accessibilityLabel:"결산 분석 보기",onLayout:n=>r(n.nativeEvent.layout.width),style:D.group,children:Ce.map(n=>t.jsx(T,{accessibilityRole:"radio",accessibilityLabel:n.label,accessibilityState:{checked:e===n.value},"aria-checked":e===n.value,tabIndex:e===n.value?0:-1,onFocus:()=>o(n.value),onBlur:()=>o(null),onPress:()=>a(n.value),style:({pressed:y})=>[D.option,{flexBasis:s>=320?"22%":"45%"},e===n.value&&D.selected,i===n.value&&D.focused,y&&{opacity:.75}],children:t.jsx(l,{style:[{color:e===n.value?p.primary:p.muted,fontWeight:e===n.value?"700":"500"}],children:n.label})},n.value))})})}const D=U.create({group:{flexDirection:"row",flexWrap:"wrap",gap:m.xs,padding:m.xs,borderWidth:1,borderColor:p.border,borderRadius:se.md,backgroundColor:p.surface},option:{flexGrow:1,minWidth:0,minHeight:44,paddingVertical:m.sm,paddingHorizontal:m.xs,justifyContent:"center",alignItems:"center",borderRadius:se.sm},selected:{backgroundColor:p.primarySoft},focused:{outlineColor:p.primary,outlineWidth:2,outlineOffset:0,outlineStyle:"solid"}});function ke({report:e,dispatch:a,onRecords:s}){const[r,i]=e.month.split("-"),o=Q.useRef(null);return t.jsxs(ye,{scrollRef:o,children:[t.jsxs(g,{style:h.monthPicker,children:[t.jsx(T,{accessibilityRole:"button",accessibilityLabel:"이전 달",style:({pressed:n})=>[h.monthButton,n&&h.pressed],onPress:()=>a({type:"previousMonth"}),children:t.jsx(Z,{name:{ios:"chevron.left",android:"chevron_left",web:"chevron_left"},tintColor:p.primary,size:20})}),t.jsx(g,{style:h.monthTitle,children:t.jsxs(l,{style:u.screenHeading,children:[r,"년 ",Number(i),"월"]})}),t.jsx(T,{accessibilityRole:"button",accessibilityLabel:"다음 달",style:({pressed:n})=>[h.monthButton,n&&h.pressed],onPress:()=>a({type:"nextMonth"}),children:t.jsx(Z,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:p.primary,size:20})})]}),t.jsxs(E,{style:h.summaryGrid,children:[t.jsx(K,{label:"총수입",amount:e.totalIncome,color:p.income}),t.jsx(K,{label:e.totalExpense<0?"환급 초과":"총지출",amount:Math.abs(e.totalExpense),color:p.expenseStrong}),t.jsx(K,{label:"순현금흐름",amount:e.netCashFlow,color:p.ink})]}),t.jsxs(g,{style:Se.brief,children:[t.jsx(l,{style:u.helper,children:"전월 지출 대비"}),e.comparison.hasRecords?t.jsx(ee,{value:e.comparison.expenseChange,context:"전월 지출 대비",style:u.helper}):t.jsx(l,{style:u.helper,children:"비교 자료 없음"})]}),t.jsx(Re,{value:e.view,onChange:n=>{a({type:"selectView",view:n}),o.current?.scrollTo({y:0,animated:!1})}}),e.hasRecords?null:t.jsx(E,{children:t.jsx(l,{style:u.helper,children:"이달의 수입·지출 기록이 없습니다."})}),e.view==="comparison"?t.jsx(Me,{comparison:e.comparison}):null,e.hasRecords&&(e.view==="composition"||e.view==="amount")?t.jsx(Be,{report:e,dispatch:a,onRecords:s}):null,e.hasRecords&&e.view==="flow"?t.jsxs(g,{style:h.section,children:[t.jsx(oe,{title:"돈의 흐름"}),t.jsx(l,{style:u.helper,children:"수입원에서 지출·잔액으로 이어지는 월 전체 흐름입니다. 개별 결제의 자금 출처를 뜻하지 않습니다."}),e.inflows.some(n=>n.id==="funding-gap")?t.jsx(l,{style:u.helper,children:"이월·부족분은 흐름 보정을 위한 가상 유입이며 실제 수입이 아닙니다."}):null,t.jsx(E,{children:e.totalFlow===0&&e.totalRefund>0?t.jsx(l,{style:u.subtitle,children:"승인과 취소가 상쇄되어 순현금흐름이 없습니다."}):t.jsx(be,{inflows:e.inflows,outflows:e.outflows,totalFlow:e.totalFlow})})]}):null,e.hasRecords&&e.view!=="comparison"?t.jsx(X,{label:e.detailsOpen?"분류별 상세 접기":"분류별 상세",accessibilityLabel:e.detailsOpen?"분류별 상세 접기":"분류별 상세 펼치기",variant:"quiet",expanded:e.detailsOpen,onPress:()=>a({type:"toggleDetails"})}):null,e.detailsOpen&&e.view!=="comparison"?t.jsx(t.Fragment,{children:e.hasRecords&&(e.visibleSummaries.length>0||e.totalRefund>0)?t.jsxs(g,{style:h.section,children:[t.jsx(oe,{title:"지출 결산"}),s?t.jsx(l,{style:u.helper,children:"화살표가 있는 분류를 펼치거나 금액을 눌러 거래를 확인하세요."}):null,t.jsxs(E,{style:h.breakdownCard,children:[e.visibleSummaries.map((n,y)=>t.jsxs(g,{style:[h.breakdownRow,y>0&&h.divider],children:[t.jsxs(T,{disabled:!e.hasChildren(n.id),accessibilityRole:e.hasChildren(n.id)?"button":void 0,accessibilityState:e.hasChildren(n.id)?{expanded:e.isExpanded(n.id)}:void 0,accessibilityLabel:`결산 카테고리 ${n.path}`,style:h.breakdownLabel,onPress:()=>{e.hasChildren(n.id)&&a({type:"toggleCategory",id:n.id})},children:[t.jsx(g,{style:[h.dot,{backgroundColor:p.expense,opacity:.7}]}),t.jsxs(g,{style:{flex:1,minWidth:0},children:[t.jsxs(g,{style:{flexDirection:"row",alignItems:"center",gap:m.xs,paddingLeft:Math.max(0,n.depth-1)*m.md},children:[t.jsx(g,{style:{width:16},children:e.hasChildren(n.id)?t.jsx(Z,{name:{ios:e.isExpanded(n.id)?"chevron.down":"chevron.right",android:e.isExpanded(n.id)?"expand_more":"chevron_right",web:e.isExpanded(n.id)?"expand_more":"chevron_right"},size:16,tintColor:p.primary}):null}),t.jsx(l,{style:[u.value,{flex:1}],children:n.label})]}),n.directAmount!==0&&n.directAmount!==n.aggregateAmount?t.jsxs(l,{style:u.label,children:["직접 ",n.directAmount<0?"환급 초과 ":"",R(Math.abs(n.directAmount))]}):null]})]}),s?t.jsx(T,{accessibilityRole:"button",accessibilityLabel:`거래 보기 ${n.path}`,onPress:()=>s(e.month,n.id),style:{minHeight:44,justifyContent:"center",alignItems:"flex-end",paddingLeft:m.sm},children:t.jsxs(l,{style:h.breakdownAmount,children:[n.aggregateAmount<0?"환급 초과 ":"",R(Math.abs(n.aggregateAmount))]})}):t.jsx(l,{style:h.breakdownAmount,children:R(Math.abs(n.aggregateAmount))})]},n.id)),e.totalExpense===0?t.jsxs(g,{style:h.empty,children:[t.jsx(l,{style:u.value,children:e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),t.jsx(l,{style:u.subtitle,children:e.totalRefund>0?"원 승인과 취소 기록은 이달 거래에서 확인할 수 있습니다.":"거래를 추가하면 카테고리별 결산이 표시됩니다."})]}):null]})]}):null}):null,s?t.jsx(g,{style:h.recordsLink,children:t.jsx(X,{label:"이달 거래 보기",variant:"quiet",onPress:()=>s(e.month)})}):null,e.totalRefund>0?t.jsxs(l,{style:u.helper,children:["카드 승인 취소 ",R(e.totalRefund),"를 취소 발생월 지출에서 차감했습니다. 총수입에는 포함하지 않습니다."]}):null]})}const Se=U.create({brief:{flexDirection:"row",flexWrap:"wrap",gap:m.sm,alignItems:"baseline"}});function Me({comparison:e}){const a=[{label:"수입",previous:R(e.income),delta:e.incomeChange},{label:"지출",previous:e.expense<0?"환급 초과 "+R(Math.abs(e.expense)):R(e.expense),delta:e.expenseChange},{label:"순현금흐름",previous:R(e.net),delta:e.netChange}],s=e.expense>0?e.expenseChange/e.expense*100:null;return t.jsxs(E,{style:h.comparison,children:[t.jsx(l,{accessibilityRole:"header",style:u.value,children:"지난달과 비교"}),e.hasRecords?t.jsxs(t.Fragment,{children:[t.jsxs(g,{role:"table",accessibilityLabel:"지난달과 비교",children:[t.jsxs(g,{role:"row",style:h.compareRow,children:[t.jsx(l,{role:"columnheader",style:[u.label,h.compareName],children:"항목"}),t.jsx(l,{role:"columnheader",style:[u.label,h.compareValue],children:"전월"}),t.jsx(l,{role:"columnheader",style:[u.label,h.compareDelta],children:"증감"})]}),a.map(r=>t.jsxs(g,{role:"row",style:[h.compareRow,h.divider],children:[t.jsx(l,{role:"rowheader",style:[h.compareText,h.compareName],children:r.label}),t.jsx(l,{role:"cell",style:[h.compareText,h.compareValue],children:r.previous}),t.jsx(ee,{role:"cell",value:r.delta,style:[h.compareText,h.compareDelta]})]},r.label))]}),s===null?t.jsx(l,{style:u.helper,children:e.expense===0?"전월 지출이 0원이므로 증감률은 계산하지 않습니다.":"전월 순지출이 음수이므로 증감률은 계산하지 않습니다."}):t.jsxs(g,{style:[u.row,{gap:m.xs}],children:[t.jsx(l,{style:u.helper,children:"지출 증감률"}),t.jsx(ee,{value:s,unit:"%",context:"지출 증감률",style:u.helper})]})]}):t.jsxs(l,{style:u.subtitle,children:["지난달(",e.month,") 수입·지출 기록이 없습니다."]})]})}function K({label:e,amount:a,color:s}){return t.jsxs(g,{style:h.metric,children:[t.jsx(l,{style:u.label,children:e}),t.jsx(l,{style:[h.metricAmount,{color:s}],children:R(a)})]})}const h=U.create({monthPicker:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:m.md},monthTitle:{flex:1,alignItems:"center",gap:m.xs},monthButton:{width:48,height:48,alignItems:"center",justifyContent:"center",backgroundColor:p.surface,borderColor:p.border,borderWidth:1,borderRadius:8},monthButtonText:{color:p.primary,fontSize:32,lineHeight:34,fontWeight:"700"},pressed:{opacity:.76},summaryGrid:{flexDirection:"row",flexWrap:"wrap",gap:m.sm},metric:{flexGrow:1,flexBasis:80,gap:m.xs},metricAmount:{fontSize:16,fontWeight:"600",fontVariant:["tabular-nums"]},recordsLink:{alignItems:"flex-end"},comparison:{gap:m.sm},compareRow:{flexDirection:"row",alignItems:"baseline",gap:m.xs,paddingVertical:m.sm},compareText:{fontSize:13,lineHeight:19,color:p.ink},compareName:{flex:.8,minWidth:0},compareValue:{flex:1,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},compareDelta:{flex:1.25,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},rankRow:{minHeight:52,justifyContent:"center",gap:m.xs,paddingVertical:m.sm},rankHeading:{flexDirection:"row",alignItems:"center",gap:m.sm},rankLabel:{flex:1},rankTrack:{flex:1,height:5,borderRadius:3,backgroundColor:p.borderSubtle},rankFill:{height:5,borderRadius:3,backgroundColor:p.expenseStrong},section:{gap:m.md},breakdownCard:{paddingVertical:0},breakdownRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",minHeight:56,paddingVertical:m.md},breakdownLabel:{minHeight:44,flex:1,flexDirection:"row",alignItems:"center",gap:m.sm},breakdownAmount:{color:p.expenseStrong,fontSize:15,fontWeight:"600"},divider:{borderTopWidth:1,borderTopColor:p.border},dot:{width:10,height:10,borderRadius:5},empty:{gap:m.xs,paddingVertical:m.lg}}),{expect:x,fn:he}=__STORYBOOK_MODULE_TEST__,S=me(),ce=ge(),O=V(A("2026-08"),S.transactions,S.categories),$e={title:"Screens/Monthly",component:ke,args:{report:O,dispatch:he()},argTypes:{report:{control:!1},dispatch:{control:!1}}},P={args:{report:{...O,detailsOpen:!0}},play:async({args:e,canvas:a,userEvent:s})=>{await x(a.getByRole("img",{name:/지출 구성비/})).toBeVisible();const[r]=a.queryAllByRole("button",{name:/결산 카테고리/});r&&(await s.click(r),await x(e.dispatch).toHaveBeenCalledWith(x.objectContaining({type:"toggleCategory"})))}},F={args:{report:{...O,view:"amount"}},play:async({canvas:e})=>{await x(e.getByText("분류별 금액 비교")).toBeVisible(),await x(e.queryByRole("img",{name:/지출 구성비/})).not.toBeInTheDocument()}},L={args:{report:{...O,view:"flow"}},play:async({canvas:e})=>{await x(e.getByRole("img",{name:/월 총 현금흐름/})).toBeVisible()}},H={args:{report:{...O,view:"comparison"}}},$={args:{report:V(A("2026-08"),ce.transactions,ce.categories)},play:async({canvas:e})=>{await x(e.getByText("이달의 수입·지출 기록이 없습니다.")).toBeVisible(),await x(e.queryByRole("img",{name:/월 총 현금흐름/})).not.toBeInTheDocument(),await x(e.queryByText("지출 결산")).not.toBeInTheDocument(),await x(e.queryByRole("table",{name:"지난달과 비교"})).not.toBeInTheDocument()}},_={args:{report:V({...A("2026-09"),view:"comparison"},S.transactions,S.categories)},play:async({canvas:e})=>{await x(e.getByText("이달의 수입·지출 기록이 없습니다.")).toBeVisible(),await x(e.getByRole("table",{name:"지난달과 비교"})).toBeVisible()}},q={play:async({args:e,canvas:a,userEvent:s})=>{await s.click(a.getByRole("button",{name:"이전 달"})),await x(e.dispatch).toHaveBeenCalledWith({type:"previousMonth"})}},N={args:{report:V(A("2026-08"),S.transactions.filter(e=>e.kind==="expense"),S.categories)},play:async({canvas:e})=>{await x(e.getByText("-183,400원")).toBeVisible()}},te=S.transactions.find(e=>e.kind==="expense"),{fromAccountId:_e,toAccountId:qe,...Te}=te,z={args:{report:V(A("2026-09"),[{...Te,id:"refund-only",kind:"reversal",reversalOfId:te.id,fromAccountId:"card",amount:3e3,occurredAt:"2026-09-01T03:00:00Z"}],S.categories)},play:async({canvas:e})=>{await x(e.getByText("환급 초과",{exact:!0})).toBeVisible(),await x(e.getAllByText("3,000원",{exact:!0})[0]).toBeVisible(),await x(e.queryByText("-3,000원",{exact:!0})).not.toBeInTheDocument(),await x(e.getByText("총수입",{exact:!0})).toBeVisible(),await x(e.getByText(/카드 승인 취소 3,000원/)).toBeVisible()}},ne=Array.from({length:6},(e,a)=>({...S.categories.find(s=>s.kind==="expense"),id:"review-root-"+a,name:"분류 "+a,parentCategoryId:void 0})),ue=ne.map((e,a)=>({...te,id:"review-expense-"+a,categoryId:e.id,amount:(6-a)*1e3})),G={args:{report:V({...A("2026-08"),otherOpen:!0},ue,ne),onRecords:he()},play:async({canvas:e,userEvent:a,args:s})=>{await x(e.getByText("기타에 포함된 실제 분류")).toBeVisible(),await a.click(e.getByRole("button",{name:/^분류 거래 분류 4,/})),await x(s.onRecords).toHaveBeenCalledWith("2026-08","review-root-4"),await a.click(e.getByRole("radio",{name:"금액 비교"})),await x(s.dispatch).toHaveBeenCalledWith({type:"selectView",view:"amount"})}},Y={args:{report:V(A("2026-08"),ue,ne)},play:async({canvas:e,userEvent:a,args:s})=>{await x(e.queryByText("기타에 포함된 실제 분류")).not.toBeInTheDocument(),await a.click(e.getByRole("button",{name:/기타 3개 분류/})),await x(s.dispatch).toHaveBeenCalledWith({type:"toggleOther"})}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    report: {
      ...populatedReport,
      view: 'comparison'
    }
  }
}`,...H.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), empty.transactions, empty.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('이달의 수입·지출 기록이 없습니다.')).toBeVisible();
    await expect(canvas.queryByRole('img', {
      name: /월 총 현금흐름/
    })).not.toBeInTheDocument();
    await expect(canvas.queryByText('지출 결산')).not.toBeInTheDocument();
    await expect(canvas.queryByRole('table', {
      name: '지난달과 비교'
    })).not.toBeInTheDocument();
  }
}`,...$.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel({
      ...createMonthlyState('2026-09'),
      view: 'comparison'
    }, active.transactions, active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('이달의 수입·지출 기록이 없습니다.')).toBeVisible();
    await expect(canvas.getByRole('table', {
      name: '지난달과 비교'
    })).toBeVisible();
  }
}`,..._.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), active.transactions.filter(item => item.kind === 'expense'), active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('-183,400원')).toBeVisible();
  }
}`,...N.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel({
      ...createMonthlyState('2026-08'),
      otherOpen: true
    }, manyTransactions, manyCategories),
    onRecords: fn()
  },
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    await expect(canvas.getByText('기타에 포함된 실제 분류')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: /^분류 거래 분류 4,/
    }));
    await expect(args.onRecords).toHaveBeenCalledWith('2026-08', 'review-root-4');
    await userEvent.click(canvas.getByRole('radio', {
      name: '금액 비교'
    }));
    await expect(args.dispatch).toHaveBeenCalledWith({
      type: 'selectView',
      view: 'amount'
    });
  }
}`,...G.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}};const Ne=["Populated","AmountComparison","Flow","Comparison","Empty","EmptyWithPrevious","PreviousMonth","NegativeCashFlow","RefundOnly","OtherCategories","OtherCategoriesCollapsed"];export{F as AmountComparison,H as Comparison,$ as Empty,_ as EmptyWithPrevious,L as Flow,N as NegativeCashFlow,G as OtherCategories,Y as OtherCategoriesCollapsed,P as Populated,q as PreviousMonth,z as RefundOnly,Ne as __namedExportsOrder,$e as default};
