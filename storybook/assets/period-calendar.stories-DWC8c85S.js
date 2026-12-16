import{j as o,p as h}from"./theme-aYsoTmIm.js";import{r as w}from"./iframe-CFDMXAsg.js";import"./cashflow-sankey-BhhOATzZ.js";import{V as g,A as x,u as E,f as R,M as I,S as K}from"./components-DD_bi_FF.js";import{u as N,d as T,a as H}from"./amount-display-preference-BNsyiJDv.js";import{v as D,b as W}from"./calendar-CBN9b8V9.js";import{e as U}from"./cancellation-B33q6obR.js";import{c as $,s as Y}from"./card-billing-vaWBcwlE.js";import{l as q}from"./ledger-ui-C2zBJxi0.js";import"./preload-helper-DhRmtqSx.js";function G(t,e){if(!D(e))throw new Error("기준 날짜를 확인해주세요.");return{from:e.slice(0,7)+"-01",to:$(e.slice(0,7),31)}}function C(t,e){if(!D(t)||!D(e)||t>e)return[];const n=[];for(let r=t;r<=e;r=Y(r,1))n.push(r);return n}function J(t,e=1){if(!D(t))return[];const{from:n,to:r}=G("month",t),c=(new Date(n+"T12:00:00Z").getUTCDay()+7-e)%7,s=[...Array(c).fill(null),...C(n,r)];for(;s.length%7;)s.push(null);return s}function Q(t){return{income:t.filter(e=>e.kind==="income").reduce((e,n)=>e+n.amount,0),expense:t.reduce((e,n)=>e+U(n),0)}}function L(t){const e=new Map;for(const n of t){const r=W(n.occurredAt),c=e.get(r);c?c.push(n):e.set(r,[n])}return e}function k(t){const e=Math.abs(t),n=e>=1e8?(e/1e8).toFixed(1).replace(/\.0$/,"")+"억":e>=1e4?(e/1e4).toFixed(1).replace(/\.0$/,"")+"만":e.toLocaleString("ko-KR");return(t<0?"−":"")+n}const X=["월","화","수","목","금","토","일"],_=["일",...X.slice(0,6)],F={backgroundColor:h.surface,borderColor:h.borderSubtle,borderWidth:1,borderRadius:16,paddingHorizontal:5,paddingBottom:4},M={width:100/7+"%",minWidth:0},y=68;function O({day:t,rows:e,selected:n,today:r,onSelect:c,weekday:s,planned:p,height:d}){const{preference:l}=N(),[f,i]=w.useState(!1),a=Q(e),u=t+" "+(p?"예정 지출 ":a.expense<0?"환급 초과 ":"지출 ")+R(Math.abs(a.expense))+(p?"":" 수입 "+R(a.income))+" "+e.length+"건"+(r?" 오늘":""),m=d!==void 0&&d<60,v={fontSize:m?9:10,lineHeight:m?9:12,fontVariant:["tabular-nums"],textAlign:"right"};return o.jsxs(I,{accessibilityRole:"button",accessibilityLabel:u,accessibilityState:{selected:n},"aria-pressed":n,onPress:()=>c(t),onFocus:()=>i(!0),onBlur:()=>i(!1),style:({pressed:z})=>[{flex:1,minWidth:0,height:d??(s?76:y),paddingVertical:4,paddingHorizontal:2,gap:2,borderRadius:0,borderWidth:1,borderColor:n?"#987549":h.borderSubtle,backgroundColor:n?"#fef2dc":h.surface},{flex:0,width:"100%",height:d??(s?76:y),minHeight:d??(s?76:y),borderWidth:0,paddingHorizontal:3,paddingVertical:3,gap:0,borderRadius:8,backgroundColor:n?"#FEF2DC":"transparent"},f&&q.focus,z&&{opacity:.7}],children:[null,o.jsxs(x,{style:[{textAlign:"right",fontSize:12,lineHeight:16,fontWeight:n||r?"700":"500"},{alignSelf:"flex-end",minWidth:21,height:m?12:18,textAlign:"center",borderRadius:6,lineHeight:m?12:18,marginBottom:m?0:2,...r?{color:h.surface,backgroundColor:"#242529"}:{}}],children:[Number(t.slice(8)),""]}),e.length?o.jsxs(o.Fragment,{children:[!p&&a.income!==0?o.jsx(x,{numberOfLines:1,style:[v,{color:H(l,"income")}],children:T(l,"income",a.income,k)}):null,a.expense!==0?o.jsx(x,{numberOfLines:1,style:[v,{color:H(l,"expense")}],children:T(l,"expense",a.expense,k)}):null,!p&&a.income!==0&&a.expense!==0?o.jsx(x,{numberOfLines:1,style:v,children:k(a.income-a.expense)}):null,a.expense===0&&a.income===0?o.jsxs(x,{style:E.helper,children:[e.length,"건"]}):null]}):null]})}function ee({date:t,from:e,to:n,rows:r,onSelect:c,planned:s=!1}){const[p,d]=w.useState(0),l=W(new Date),f=w.useMemo(()=>L(r),[r]);return o.jsxs(g,{style:F,accessibilityLabel:"주간 날짜 요약",children:[o.jsx(Z,{days:C(e,n).map(i=>_[new Date(i+"T12:00:00Z").getUTCDay()])}),o.jsx(g,{style:{flexDirection:"row",borderTopWidth:1,borderColor:h.borderSubtle},children:C(e,n).map(i=>o.jsx(g,{style:M,children:o.jsx(O,{day:i,rows:f.get(i)??[],selected:i===t,today:i===l,weekday:"week",planned:s,onSelect:c})},i))})]})}function Z({days:t}){return o.jsx(g,{style:{flexDirection:"row"},children:t.map((e,n)=>o.jsx(x,{style:[E.helper,M,{textAlign:"right",fontWeight:"600",paddingRight:7,paddingTop:8,paddingBottom:6}],children:e},n))})}function V({date:t,selectedDate:e=t,rows:n,onSelect:r,planned:c=!1,availableHeight:s}){const p=W(new Date),d=w.useMemo(()=>L(n),[n]);{const l=J(t,0),f=s?Math.min(y,Math.max(40,Math.floor((s-44)/(l.length/7)))):y;return o.jsxs(g,{style:F,accessibilityLabel:"월간 거래 달력",children:[o.jsx(Z,{days:_}),Array.from({length:l.length/7},(i,a)=>o.jsx(g,{style:{flexDirection:"row",minHeight:f,borderTopWidth:1,borderColor:h.borderSubtle},children:l.slice(a*7,a*7+7).map((u,m)=>o.jsx(g,{style:M,children:u?o.jsx(O,{height:f,day:u,rows:d.get(u)??[],selected:u===e,today:u===p,planned:c,onSelect:r}):null},u??m))},a))]})}}const{expect:b,fn:te}=__STORYBOOK_MODULE_TEST__,P=[{id:"calendar-expense",householdId:"example",kind:"expense",amount:33333,merchant:"합성 가전",toAccountId:"card",occurredAt:"2026-11-18T03:00:00Z",createdAt:"2026-11-18T03:00:00Z",updatedAt:"2026-11-18T03:00:00Z",createdBy:"owner",updatedBy:"owner"},{id:"calendar-income",householdId:"example",kind:"income",amount:25e5,merchant:"합성 급여",toAccountId:"bank",occurredAt:"2026-11-17T03:00:00Z",createdAt:"2026-11-17T03:00:00Z",updatedAt:"2026-11-17T03:00:00Z",createdBy:"owner",updatedBy:"owner"}],pe={title:"Features/Transactions/PeriodCalendar",component:V,args:{date:"2026-11-18",rows:P,onSelect:te(),planned:!1},decorators:[t=>o.jsx(K,{children:o.jsx(t,{})})]},S={render:t=>{const[e,n]=w.useState(t.date);return o.jsx(V,{...t,date:e,onSelect:r=>{t.onSelect(r),n(r)}})},play:async({args:t,canvas:e,userEvent:n})=>{const r=e.getByRole("button",{name:/^2026-11-17 지출 0원 수입 2,500,000원 1건/});await n.click(r),await b(t.onSelect).toHaveBeenCalledWith("2026-11-17"),await b(r).toHaveAttribute("aria-pressed","true"),await b(e.getByRole("button",{name:/^2026-11-30 /})).toBeVisible()}},B={args:{rows:[]}},j={args:{planned:!0,rows:P.filter(t=>t.kind==="expense")}},A={render:t=>o.jsx(ee,{...t,from:"2026-11-16",to:"2026-11-22"}),play:async({args:t,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:/^2026-11-18 지출 33,333원/})),await b(t.onSelect).toHaveBeenCalledWith("2026-11-18"),await b(e.getAllByRole("button")).toHaveLength(7)}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [date, setDate] = useState(args.date);
    return <MonthCalendar {...args} date={date} onSelect={value => {
      args.onSelect(value);
      setDate(value);
    }} />;
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const target = canvas.getByRole('button', {
      name: /^2026-11-17 지출 0원 수입 2,500,000원 1건/
    });
    await userEvent.click(target);
    await expect(args.onSelect).toHaveBeenCalledWith('2026-11-17');
    await expect(target).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('button', {
      name: /^2026-11-30 /
    })).toBeVisible();
  }
}`,...S.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    planned: true,
    rows: rows.filter(row => row.kind === 'expense')
  }
}`,...j.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <WeekStrip {...args} from="2026-11-16" to="2026-11-22" />,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /^2026-11-18 지출 33,333원/
    }));
    await expect(args.onSelect).toHaveBeenCalledWith('2026-11-18');
    await expect(canvas.getAllByRole('button')).toHaveLength(7);
  }
}`,...A.parameters?.docs?.source}}};const me=["MonthSelection","EmptyMonth","PlannedMonth","WeekNavigation"];export{B as EmptyMonth,S as MonthSelection,j as PlannedMonth,A as WeekNavigation,me as __namedExportsOrder,pe as default};
