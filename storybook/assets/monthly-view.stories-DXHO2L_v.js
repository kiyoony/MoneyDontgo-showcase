import{c as ve,a as je}from"./book-scenarios-BilDDxww.js";import{b as re,c as ee}from"./category-DOA_tZpg.js";import{e as Be}from"./cancellation-B33q6obR.js";import{a as te,v as K,b as ie}from"./calendar-CBN9b8V9.js";import{s as ce}from"./card-billing-vaWBcwlE.js";import{r as D}from"./iframe-PHCKgtFX.js";import{p as w,j as t,s as y}from"./theme-aYsoTmIm.js";import{S as Ce}from"./design-motion-TWEWhyow.js";import{u as J,a as W,d as F}from"./amount-display-preference-Ba5lDUXX.js";import{V as x,A as d,u as p,C as A,M as E,a as O,s as Q,S as Re,g as de,f as ae,h as ue}from"./components-_G9wHPKn.js";import{C as ke}from"./cashflow-sankey-DDP7Nz7L.js";import{L as Se}from"./ledger-key-group.web-BJssC9gc.js";import{S as me}from"./app-symbol.web-pOSvVX53.js";import{D as pe}from"./date-field.web-DXMNAThI.js";import"./preload-helper-DhRmtqSx.js";import"./index-LhOnzfCG.js";import"./index-DEOFNThw.js";function he(e,n,o){const l=new Map(n.map(i=>[i.id,i])),s=new Map;for(const i of e){if(i.kind!==o&&!(o==="expense"&&i.kind==="reversal"))continue;const r=i.categoryId??`uncategorized-${o}`,f=r.startsWith("uncategorized-")?r:ee(n,r).at(0)?.id??r;s.set(f,(s.get(f)??0)+(o==="expense"?Be(i):i.amount))}return[...s.entries()].map(([i,r])=>({id:i,label:l.get(i)?.name??"미분류",amount:r})).sort((i,r)=>r.amount-i.amount||i.label.localeCompare(r.label,"ko"))}function ge(e,n,o){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(o))throw new Error("월은 YYYY-MM 형식이어야 합니다.");const l=e.filter(s=>te(s.occurredAt)===o);return ne(l,n,o)}function ne(e,n,o){const l=he(e,n,"income"),s=he(e,n,"expense"),i=[...re(e,n,"income"),...re(e,n,"expense")],r=l.reduce((a,B)=>a+B.amount,0),f=s.reduce((a,B)=>a+B.amount,0),v=e.filter(a=>a.kind==="reversal").reduce((a,B)=>a+B.amount,0),m=s.filter(a=>a.amount<0),k=s.filter(a=>a.amount>0),b=r-f,C=Math.max(r-m.reduce((a,B)=>a+B.amount,0),k.reduce((a,B)=>a+B.amount,0)),h=a=>C===0?0:a/C,c=l.map(a=>({...a,share:h(a.amount),kind:"income"}));for(const a of m)c.push({id:`refund-${a.id}`,label:`${a.label} 취소 환급`,amount:-a.amount,share:h(-a.amount),kind:"funding"});b<0&&c.push({id:"funding-gap",label:"이월·부족분",amount:-b,share:h(-b),kind:"funding"});const j=k.map(a=>({...a,share:h(a.amount),kind:"expense"}));return b>0&&j.push({id:"remainder",label:"남은 돈",amount:b,share:h(b),kind:"remainder"}),{month:o,totalIncome:r,totalExpense:f,totalRefund:v,netCashFlow:b,totalFlow:C,inflows:c,outflows:j,categorySummaries:i}}function M(e){return{month:e,expandedCategoryIds:new Set,view:"composition",otherOpen:!1,detailsOpen:!1}}function Te(e,n){const[o=0,l=1]=e.split("-").map(Number),s=new Date(Date.UTC(o,l-1+n,1));return`${s.getUTCFullYear()}-${String(s.getUTCMonth()+1).padStart(2,"0")}`}function V(e,n,o,l){const s=l&&K(l.from)&&K(l.to)&&l.from<=l.to?l:void 0,i=(c,j)=>n.filter(a=>ie(a.occurredAt)>=c&&ie(a.occurredAt)<=j),r=s?ne(i(s.from,s.to),o,e.month):ge(n,o,e.month),f=Te(e.month,-1),v=s?{from:ce(s.from,-0),to:ce(s.from,-1)}:void 0,m=v?i(v.from,v.to):n.filter(c=>te(c.occurredAt)===f),k=v?ne(m,o,f):ge(n,o,f),b=c=>n.some(j=>te(j.occurredAt)===c&&(j.kind==="income"||j.kind==="expense"||j.kind==="reversal")),C=r.categorySummaries.filter(c=>c.kind==="expense"),h=c=>C.some(j=>ee(o,j.id).slice(0,-1).some(a=>a.id===c));return{...r,view:e.view,otherOpen:e.otherOpen,detailsOpen:e.detailsOpen,expenseRoots:C.filter(c=>c.depth===1).sort((c,j)=>j.aggregateAmount-c.aggregateAmount||c.label.localeCompare(j.label,"ko")),hasNegativeCategory:C.some(c=>c.aggregateAmount<0||c.directAmount<0),hasRecords:s?i(s.from,s.to).some(c=>c.kind==="income"||c.kind==="expense"||c.kind==="reversal"):b(e.month),customRange:s,previousRange:v,comparison:{month:f,hasRecords:m.some(c=>c.kind==="income"||c.kind==="expense"||c.kind==="reversal"),income:k.totalIncome,expense:k.totalExpense,net:k.netCashFlow,incomeChange:r.totalIncome-k.totalIncome,expenseChange:r.totalExpense-k.totalExpense,netChange:r.netCashFlow-k.netCashFlow},topExpenses:r.outflows.filter(c=>c.kind==="expense").slice(0,3),month:e.month,visibleSummaries:C.filter(c=>ee(o,c.id).slice(0,-1).every(j=>e.expandedCategoryIds.has(j.id))),hasChildren:h,isExpanded:c=>e.expandedCategoryIds.has(c)}}const Me="svg",ye="path",I=[w.expenseStrong,w.chartAccent,w.warning,w.chart];function Ve({amounts:e}){const n=e.reduce((s,i)=>s+i,0);if(n<=0||e.some(s=>s<0))return null;let o=-Math.PI/2;const l=s=>`${110+100*Math.cos(s)} ${110+100*Math.sin(s)}`;return t.jsx(x,{style:{alignItems:"center"},children:t.jsx(Me,{width:220,height:220,viewBox:"0 0 220 220",role:"img","aria-label":"지출 구성비. 아래 목록에서 분류별 금액과 비중을 확인하세요.",children:e.map((s,i)=>{const r=o;if(o+=s/n*Math.PI*2,!s)return null;const f=I[i%I.length];return s===n?t.jsx(ye,{d:"M 110 10 A 100 100 0 1 1 110 210 A 100 100 0 1 1 110 10 Z",fill:f},i):t.jsx(ye,{d:`M 110 110 L ${l(r)} A 100 100 0 ${o-r>Math.PI?1:0} 1 ${l(o)} Z`,fill:f},i)})})})}function Ae({report:e,dispatch:n}){const{preference:o}=J(),l={color:W(o,"expense")},s=e.expenseRoots.filter(a=>a.aggregateAmount>0),i=e.totalExpense>0&&!e.hasNegativeCategory,r=i&&s.length>4,f=r?s.slice(0,3):i?s:e.expenseRoots,v=r?s.slice(3):[],m=v.reduce((a,B)=>a+B.aggregateAmount,0),k=Math.max(1,...e.expenseRoots.map(a=>Math.abs(a.aggregateAmount)),m),b=[...f.map(a=>a.aggregateAmount),...r?[m]:[]],C=a=>(a<0?"환급 초과 ":"")+F(o,"expense",a),h=a=>i?`${(a/e.totalExpense*100).toFixed(1)}%`:"",c=(a,B)=>e.view==="amount"?t.jsx(x,{style:R.track,children:t.jsx(x,{style:[R.fill,{width:`${Math.abs(a)/k*100}%`,backgroundColor:B}]})}):null;function j(a,B){const le=I[B%I.length],we=t.jsxs(t.Fragment,{children:[t.jsxs(x,{style:R.heading,children:[t.jsx(x,{style:[R.dot,{backgroundColor:le}]}),t.jsx(d,{style:[p.value,R.label],children:a.label}),t.jsx(d,{style:[R.amount,l],children:C(a.aggregateAmount)})]}),t.jsxs(x,{style:R.heading,children:[c(a.aggregateAmount,le),i?t.jsx(d,{style:p.helper,children:h(a.aggregateAmount)}):null]})]});return t.jsx(x,{style:R.row,children:we},a.id)}return t.jsxs(x,{style:{gap:y.sm},children:[t.jsx(d,{accessibilityRole:"header",style:p.value,children:e.view==="composition"?"지출 구성비":"분류별 금액 비교"}),i?e.view==="composition"?t.jsx(d,{style:p.helper,children:"지출 합계 대비 분류별 비중"}):null:t.jsx(d,{style:p.helper,children:e.hasNegativeCategory?"환급 초과가 포함되어 구성비 대신 분류 순액을 표시합니다.":e.totalRefund>0?"승인과 취소가 상쇄되어 순지출이 없습니다.":"이달의 지출이 없습니다."}),i&&e.view==="composition"?t.jsx(Ve,{amounts:b}):null,f.length?t.jsxs(A,{style:R.list,children:[f.map(j),r?t.jsxs(t.Fragment,{children:[t.jsxs(E,{accessibilityRole:"button",accessibilityLabel:`기타 ${v.length}개 분류, ${C(m)}`,accessibilityState:{expanded:e.otherOpen},onPress:()=>n({type:"toggleOther"}),style:({pressed:a})=>[R.row,a&&{backgroundColor:w.primarySoft}],children:[t.jsxs(x,{style:R.heading,children:[t.jsx(x,{style:[R.dot,{backgroundColor:I[3]}]}),t.jsxs(d,{style:[p.value,R.label],children:["기타 · ",v.length,"개 분류"]}),t.jsx(d,{style:[R.amount,l],children:C(m)})]}),t.jsxs(x,{style:R.heading,children:[c(m,I[3]),t.jsxs(d,{style:p.helper,children:[h(m)," · ",e.otherOpen?"접기":"펼치기"]})]})]}),e.otherOpen?t.jsxs(x,{style:R.other,children:[t.jsx(d,{style:p.helper,children:"기타에 포함된 실제 분류"}),v.map((a,B)=>j(a,B+3)),t.jsx(O,{label:"기타 접기",variant:"quiet",onPress:()=>n({type:"toggleOther"})})]}):null]}):null]}):null]})}const R=Q.create({list:{paddingVertical:0},row:{minHeight:56,paddingVertical:y.sm,gap:y.xs,borderBottomWidth:1,borderBottomColor:w.borderSubtle},heading:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:y.sm},label:{flexGrow:1,flexShrink:1,flexBasis:100,minWidth:0},amount:{color:w.expenseStrong,fontSize:15,fontWeight:"600",fontVariant:["tabular-nums"],textAlign:"right"},dot:{width:8,height:8,borderRadius:4},track:{flex:1,minWidth:40,height:5,backgroundColor:w.borderSubtle,borderRadius:3},fill:{height:5,borderRadius:3},other:{paddingLeft:y.sm,gap:y.xs,borderLeftWidth:2,borderLeftColor:w.border}});function Ie({label:e,value:n,options:o,onChange:l,disabled:s=!1}){const[i,r]=D.useState(null),f=o.some(m=>m.value===n),v=t.jsx(x,{accessibilityRole:"radiogroup",accessibilityLabel:e,style:T.group,children:o.map((m,k)=>{const b=m.value===n;return t.jsx(E,{accessibilityRole:"radio",accessibilityLabel:m.accessibilityLabel??m.label,disabled:s,accessibilityState:{checked:b,disabled:s},"aria-checked":b,tabIndex:!s&&(b||!f&&k===0)?0:-1,onFocus:()=>r(m.value),onBlur:()=>r(null),onPress:()=>l(m.value),style:({pressed:C})=>[T.chip,b&&T.selected,i===m.value&&T.focused,C&&T.pressed,s&&T.disabled],children:t.jsx(d,{style:[T.label,b&&T.selectedLabel],children:m.label})},m.value)})});return t.jsx(Se,{children:v})}const T=Q.create({group:{flexDirection:"row",alignItems:"center",flexWrap:"wrap",gap:5},chip:{minHeight:44,minWidth:44,maxWidth:"100%",paddingHorizontal:8,paddingVertical:8,justifyContent:"center",alignItems:"center",borderRadius:999,backgroundColor:"#f2eee7"},selected:{backgroundColor:"#212227"},label:{color:"#212227",fontSize:12,lineHeight:16,fontWeight:"700",textAlign:"center"},selectedLabel:{color:"#fff"},focused:{outlineColor:w.ink,outlineWidth:2,outlineOffset:0,outlineStyle:"solid"},pressed:{opacity:.75},disabled:{opacity:.55}}),xe=[{value:"composition",label:"구성비"},{value:"amount",label:"금액 비교"},{value:"flow",label:"돈의 흐름"},{value:"comparison",label:"전월 비교"}];function De({value:e,onChange:n,custom:o=!1}){return t.jsx(Ie,{label:"통계 분석 보기",value:e,options:o?xe.map(l=>l.value==="comparison"?{...l,label:"직전 기간 비교"}:l):xe,onChange:n})}function Oe({report:e,dispatch:n,onRangeChange:o}){const{preference:l}=J(),[s,i]=e.month.split("-"),r=D.useRef(null),[f,v]=D.useState(!1),[m,k]=D.useState(e.customRange?.from??`${e.month}-01`),[b,C]=D.useState(e.customRange?.to??`${e.month}-01`);return t.jsxs(Re,{scrollRef:r,children:[t.jsx(De,{value:e.view,custom:!!e.customRange,onChange:h=>{n({type:"selectView",view:h}),r.current?.scrollTo({y:0,animated:!1})}}),e.customRange?null:t.jsxs(x,{style:u.monthPicker,children:[t.jsx(E,{accessibilityRole:"button",accessibilityLabel:"이전 달",style:({pressed:h})=>[u.monthButton,h&&u.pressed],onPress:()=>n({type:"previousMonth"}),children:t.jsx(me,{name:{ios:"chevron.left",android:"chevron_left",web:"chevron_left"},tintColor:w.ink,size:20})}),t.jsx(x,{style:u.monthTitle,children:t.jsxs(d,{style:p.screenHeading,children:[s,"년 ",Number(i),"월"]})}),t.jsx(E,{accessibilityRole:"button",accessibilityLabel:"다음 달",style:({pressed:h})=>[u.monthButton,h&&u.pressed],onPress:()=>n({type:"nextMonth"}),children:t.jsx(me,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:w.ink,size:20})})]}),o?t.jsxs(t.Fragment,{children:[t.jsx(O,{label:e.customRange?"월간으로 돌아가기":"기간 직접 지정",variant:"quiet",onPress:()=>{e.customRange?o():v(!0)}}),t.jsxs(Ce,{visible:f,onClose:()=>v(!1),dismissLabel:"기간 직접 지정 닫기",sheetStyle:{backgroundColor:"#fff",padding:16,gap:12},children:[t.jsx(d,{accessibilityRole:"header",style:p.value,children:"기간 직접 지정"}),t.jsx(pe,{label:"시작일",value:m,onChange:k}),t.jsx(pe,{label:"종료일",value:b,onChange:C}),t.jsx(O,{label:"적용",disabled:!K(m)||!K(b)||m>b,onPress:()=>{o({from:m,to:b}),v(!1)}}),t.jsx(O,{label:"취소",variant:"secondary",onPress:()=>v(!1)})]}),e.customRange?t.jsxs(d,{children:[e.customRange.from," ~ ",e.customRange.to]}):null]}):null,t.jsxs(A,{style:u.summaryGrid,children:[t.jsx(X,{label:"총수입",amount:e.totalIncome,kind:"income"}),t.jsx(X,{label:e.totalExpense<0?"환급 초과":"총지출",amount:e.totalExpense,kind:"expense"}),t.jsx(X,{label:"순현금흐름",amount:e.netCashFlow})]}),!e.hasRecords&&e.view!=="comparison"?t.jsxs(A,{children:[t.jsx(d,{style:p.helper,children:"이 기간에 거래가 없어요"}),t.jsx(d,{style:p.helper,children:"위에서 다른 기간을 선택해 볼 수 있어요."})]}):null,e.view==="comparison"?t.jsx(Ee,{comparison:e.comparison,customRange:e.customRange,previousRange:e.previousRange}):null,e.hasRecords&&(e.view==="composition"||e.view==="amount")?t.jsx(Ae,{report:e,dispatch:n}):null,e.hasRecords&&e.view==="flow"?t.jsxs(x,{style:u.section,children:[t.jsx(de,{title:"돈의 흐름"}),t.jsx(d,{style:p.helper,children:"수입원에서 지출·잔액으로 이어지는 월 전체 흐름입니다. 개별 결제의 자금 출처를 뜻하지 않습니다."}),e.inflows.some(h=>h.id==="funding-gap")?t.jsx(d,{style:p.helper,children:"이월·부족분은 흐름 보정을 위한 가상 유입이며 실제 수입이 아닙니다."}):null,t.jsx(A,{children:e.totalFlow===0&&e.totalRefund>0?t.jsx(d,{style:p.subtitle,children:"승인과 취소가 상쇄되어 순현금흐름이 없습니다."}):t.jsx(ke,{inflows:e.inflows,outflows:e.outflows,totalFlow:e.totalFlow})})]}):null,e.hasRecords&&e.view!=="comparison"?t.jsx(O,{label:e.detailsOpen?"분류별 상세 접기":"분류별 상세",accessibilityLabel:e.detailsOpen?"분류별 상세 접기":"분류별 상세 펼치기",variant:"quiet",expanded:e.detailsOpen,onPress:()=>n({type:"toggleDetails"})}):null,e.detailsOpen&&e.view!=="comparison"?t.jsx(t.Fragment,{children:e.hasRecords&&(e.visibleSummaries.length>0||e.totalRefund>0)?t.jsxs(x,{style:u.section,children:[t.jsx(de,{title:"지출 통계"}),t.jsx(A,{style:u.breakdownCard,children:e.visibleSummaries.map((h,c)=>t.jsxs(x,{style:[u.breakdownRow,c>0&&u.divider],children:[t.jsx(E,{disabled:!e.hasChildren(h.id),accessibilityRole:e.hasChildren(h.id)?"button":void 0,accessibilityLabel:`통계 분류 ${h.path}`,style:u.breakdownLabel,onPress:()=>n({type:"toggleCategory",id:h.id}),children:t.jsx(d,{style:p.value,children:h.label})}),t.jsx(d,{style:[u.breakdownAmount,{color:W(l,"expense")}],children:F(l,"expense",h.aggregateAmount)})]},h.id))})]}):null}):null,e.totalRefund>0?t.jsxs(d,{style:p.helper,children:["카드 승인 취소 ",ae(e.totalRefund),"를 취소 발생월 지출에서 차감했습니다. 총수입에는 포함하지 않습니다."]}):null]})}Q.create({brief:{flexDirection:"row",flexWrap:"wrap",gap:y.sm,alignItems:"baseline"}});function Ee({comparison:e,customRange:n,previousRange:o}){const{preference:l}=J(),s=[{label:"수입",previous:F(l,"income",e.income),color:W(l,"income"),delta:e.incomeChange},{label:"지출",previous:(e.expense<0?"환급 초과 ":"")+F(l,"expense",e.expense),color:W(l,"expense"),delta:e.expenseChange},{label:"순현금흐름",previous:ae(e.net),delta:e.netChange}],i=e.expense>0?e.expenseChange/e.expense*100:null;return t.jsxs(A,{style:u.comparison,children:[t.jsx(d,{accessibilityRole:"header",style:p.value,children:n?"직전 기간 비교":"전월 비교"}),n&&o?t.jsxs(d,{children:[n.from," ~ ",n.to," / ",o.from," ~ ",o.to]}):null,e.hasRecords?t.jsxs(t.Fragment,{children:[t.jsxs(x,{role:"table",accessibilityLabel:"지난달과 비교",children:[t.jsxs(x,{role:"row",style:u.compareRow,children:[t.jsx(d,{role:"columnheader",style:[p.label,u.compareName],children:"항목"}),t.jsx(d,{role:"columnheader",style:[p.label,u.compareValue],children:"전월"}),t.jsx(d,{role:"columnheader",style:[p.label,u.compareDelta],children:"증감"})]}),s.map(r=>t.jsxs(x,{role:"row",style:[u.compareRow,u.divider],children:[t.jsx(d,{role:"rowheader",style:[u.compareText,u.compareName],children:r.label}),t.jsx(d,{role:"cell",style:[u.compareText,u.compareValue,r.color?{color:r.color}:void 0],children:r.previous}),t.jsx(ue,{role:"cell",value:r.delta,style:[u.compareText,u.compareDelta]})]},r.label))]}),i===null?t.jsx(d,{style:p.helper,children:e.expense===0?"전월 지출이 0원이므로 증감률은 계산하지 않습니다.":"전월 순지출이 음수이므로 증감률은 계산하지 않습니다."}):t.jsxs(x,{style:[p.row,{gap:y.xs}],children:[t.jsx(d,{style:p.helper,children:"지출 증감률"}),t.jsx(ue,{value:i,unit:"%",context:"지출 증감률",style:p.helper})]})]}):t.jsx(d,{style:p.subtitle,children:"비교할 기록이 부족해요"})]})}function X({label:e,amount:n,kind:o}){const{preference:l}=J(),s=o?W(l,o):w.ink;return t.jsxs(x,{style:u.metric,children:[t.jsx(d,{style:p.label,children:e}),t.jsx(d,{style:[u.metricAmount,{color:s}],children:o?F(l,o,n):ae(n)})]})}const u=Q.create({monthPicker:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:y.md},monthTitle:{flex:1,alignItems:"center",gap:y.xs},monthButton:{width:48,height:48,alignItems:"center",justifyContent:"center",backgroundColor:w.surface,borderColor:w.border,borderWidth:1,borderRadius:8},monthButtonText:{color:w.ink,fontSize:32,lineHeight:34,fontWeight:"700"},pressed:{opacity:.76},summaryGrid:{flexDirection:"row",flexWrap:"wrap",gap:y.sm},metric:{flexGrow:1,flexBasis:80,gap:y.xs},metricAmount:{fontSize:16,fontWeight:"600",fontVariant:["tabular-nums"]},recordsLink:{alignItems:"flex-end"},comparison:{gap:y.sm},compareRow:{flexDirection:"row",alignItems:"baseline",gap:y.xs,paddingVertical:y.sm},compareText:{fontSize:13,lineHeight:19,color:w.ink},compareName:{flex:.8,minWidth:0},compareValue:{flex:1,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},compareDelta:{flex:1.25,minWidth:0,textAlign:"right",fontVariant:["tabular-nums"]},rankRow:{minHeight:52,justifyContent:"center",gap:y.xs,paddingVertical:y.sm},rankHeading:{flexDirection:"row",alignItems:"center",gap:y.sm},rankLabel:{flex:1},rankTrack:{flex:1,height:5,borderRadius:3,backgroundColor:w.borderSubtle},rankFill:{height:5,borderRadius:3,backgroundColor:w.expenseStrong},section:{gap:y.md},breakdownCard:{paddingVertical:0},breakdownRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",minHeight:56,paddingVertical:y.md},breakdownLabel:{minHeight:44,flex:1,flexDirection:"row",alignItems:"center",gap:y.sm},breakdownAmount:{color:w.expenseStrong,fontSize:15,fontWeight:"600"},divider:{borderTopWidth:1,borderTopColor:w.border},dot:{width:10,height:10,borderRadius:5},empty:{gap:y.xs,paddingVertical:y.lg}}),{expect:g,fn:We}=__STORYBOOK_MODULE_TEST__,S=ve(),be=je(),P=V(M("2026-08"),S.transactions,S.categories),tt={title:"Screens/Monthly",component:Oe,args:{report:P,dispatch:We()},argTypes:{report:{control:!1},dispatch:{control:!1}}},L={args:{report:{...P,detailsOpen:!0}},play:async({args:e,canvas:n,userEvent:o})=>{await g(n.getByRole("img",{name:/지출 구성비/})).toBeVisible();const[l]=n.queryAllByRole("button",{name:/통계 분류/});l&&(await o.click(l),await g(e.dispatch).toHaveBeenCalledWith(g.objectContaining({type:"toggleCategory"})))}},H={args:{report:{...P,view:"amount"}},play:async({canvas:e})=>{await g(e.getByText("분류별 금액 비교")).toBeVisible(),await g(e.queryByRole("img",{name:/지출 구성비/})).not.toBeInTheDocument()}},$={args:{report:{...P,view:"flow"}},play:async({canvas:e})=>{await g(e.getByRole("img",{name:/월 총 현금흐름/})).toBeVisible()}},q={args:{report:{...P,view:"comparison"}}},_={args:{report:V(M("2026-08"),be.transactions,be.categories)},play:async({canvas:e})=>{await g(e.getByText("이 기간에 거래가 없어요")).toBeVisible(),await g(e.queryByRole("img",{name:/월 총 현금흐름/})).not.toBeInTheDocument(),await g(e.queryByText("지출 통계")).not.toBeInTheDocument(),await g(e.queryByRole("table",{name:"지난달과 비교"})).not.toBeInTheDocument()}},N={args:{report:V({...M("2026-09"),view:"comparison"},S.transactions,S.categories)},play:async({canvas:e})=>{await g(e.getByRole("columnheader",{name:"증감"})).toBeVisible(),await g(e.getByRole("table",{name:"지난달과 비교"})).toBeVisible()}},z={play:async({args:e,canvas:n,userEvent:o})=>{await o.click(n.getByRole("button",{name:"이전 달"})),await g(e.dispatch).toHaveBeenCalledWith({type:"previousMonth"})}},G={args:{report:V(M("2026-08"),S.transactions.filter(e=>e.kind==="expense"),S.categories)},play:async({canvas:e})=>{await g(e.getByText("-183,400원")).toBeVisible()}},oe=S.transactions.find(e=>e.kind==="expense"),{fromAccountId:nt,toAccountId:at,...Fe}=oe,Y={args:{report:V(M("2026-09"),[{...Fe,id:"refund-only",kind:"reversal",reversalOfId:oe.id,fromAccountId:"card",amount:3e3,occurredAt:"2026-09-01T03:00:00Z"}],S.categories)},play:async({canvas:e})=>{await g(e.getByText("환급 초과",{exact:!0})).toBeVisible(),await g(e.getAllByText("3,000원",{exact:!0})[0]).toBeVisible(),await g(e.queryByText("-3,000원",{exact:!0})).not.toBeInTheDocument(),await g(e.getByText("총수입",{exact:!0})).toBeVisible(),await g(e.getByText(/카드 승인 취소 3,000원/)).toBeVisible()}},se=Array.from({length:6},(e,n)=>({...S.categories.find(o=>o.kind==="expense"),id:"review-root-"+n,name:"분류 "+n,parentCategoryId:void 0})),fe=se.map((e,n)=>({...oe,id:"review-expense-"+n,categoryId:e.id,amount:(6-n)*1e3})),U={args:{report:V({...M("2026-08"),otherOpen:!0},fe,se)},play:async({canvas:e,userEvent:n,args:o})=>{await g(e.getByText("기타에 포함된 실제 분류")).toBeVisible(),await g(e.getByText("분류 4",{exact:!0})).toBeVisible(),await g(e.queryByRole("button",{name:/^분류 거래 분류 4,/})).not.toBeInTheDocument(),await n.click(e.getByRole("radio",{name:"금액 비교"})),await g(o.dispatch).toHaveBeenCalledWith({type:"selectView",view:"amount"})}},Z={args:{report:V(M("2026-08"),fe,se)},play:async({canvas:e,userEvent:n,args:o})=>{await g(e.queryByText("기타에 포함된 실제 분류")).not.toBeInTheDocument(),await n.click(e.getByRole("button",{name:/기타 3개 분류/})),await g(o.dispatch).toHaveBeenCalledWith({type:"toggleOther"})}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    report: createMonthlyViewModel(createMonthlyState('2026-08'), active.transactions.filter(item => item.kind === 'expense'), active.categories)
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('-183,400원')).toBeVisible();
  }
}`,...G.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}};const ot=["Populated","AmountComparison","Flow","Comparison","Empty","EmptyWithPrevious","PreviousMonth","NegativeCashFlow","RefundOnly","OtherCategories","OtherCategoriesCollapsed"];export{H as AmountComparison,q as Comparison,_ as Empty,N as EmptyWithPrevious,$ as Flow,G as NegativeCashFlow,U as OtherCategories,Z as OtherCategoriesCollapsed,L as Populated,z as PreviousMonth,Y as RefundOnly,ot as __namedExportsOrder,tt as default};
