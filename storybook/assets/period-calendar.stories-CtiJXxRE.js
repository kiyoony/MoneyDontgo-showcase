import{j as a,s as b,p as d}from"./theme-aYsoTmIm.js";import{r as A}from"./iframe-BKRSonve.js";import"./cashflow-sankey-BAJOIDfA.js";import{V as u,A as i,u as B,F,f as M,M as _,S as L}from"./components-_hkrLnbS.js";import{v as w,b as k}from"./calendar-CBN9b8V9.js";import{e as V}from"./cancellation-B33q6obR.js";import{c as Z,s as I}from"./card-billing-vaWBcwlE.js";import{l as P}from"./ledger-ui-DwjKMXne.js";import"./preload-helper-DhRmtqSx.js";import"./ledger-key-group.web-BJssC9gc.js";function O(t,e){if(!w(e))throw new Error("기준 날짜를 확인해주세요.");return{from:e.slice(0,7)+"-01",to:Z(e.slice(0,7),31)}}function C(t,e){if(!w(t)||!w(e)||t>e)return[];const n=[];for(let o=t;o<=e;o=I(o,1))n.push(o);return n}function z(t){if(!w(t))return[];const{from:e,to:n}=O("month",t),o=(new Date(e+"T12:00:00Z").getUTCDay()+6)%7,c=[...Array(o).fill(null),...C(e,n)];for(;c.length%7;)c.push(null);return c}function N(t){return{income:t.filter(e=>e.kind==="income").reduce((e,n)=>e+n.amount,0),expense:t.reduce((e,n)=>e+V(n),0)}}function D(t,e){return t.filter(n=>k(n.occurredAt)===e)}function v(t){const e=Math.abs(t),n=e>=1e8?(e/1e8).toFixed(1).replace(/\.0$/,"")+"억":e>=1e4?(e/1e4).toFixed(1).replace(/\.0$/,"")+"만":String(e);return(t<0?"−":"")+n}const W=["월","화","수","목","금","토","일"],K=68;function E({day:t,rows:e,selected:n,today:o,onSelect:c,weekday:l,planned:s}){const[p,h]=A.useState(!1),r=N(e),S=t+" "+(s?"예정 지출 ":r.expense<0?"환급 초과 ":"지출 ")+M(Math.abs(r.expense))+(s?"":" 수입 "+M(r.income))+" "+e.length+"건"+(o?" 오늘":""),j={fontSize:10,textAlign:"right"};return a.jsxs(_,{accessibilityRole:"button",accessibilityLabel:S,accessibilityState:{selected:n},"aria-pressed":n,onPress:()=>c(t),onFocus:()=>h(!0),onBlur:()=>h(!1),style:({pressed:T})=>[{flex:1,minWidth:0,minHeight:l?76:64,paddingVertical:4,paddingHorizontal:3,gap:2,borderRadius:0,borderWidth:1,borderColor:n?"#987549":d.borderSubtle,backgroundColor:n?"#fef2dc":d.surface},p&&P.focus,T&&{opacity:.7}],children:[l?a.jsx(i,{style:[B.helper,{textAlign:"center"}],children:l}):null,a.jsxs(i,{style:{textAlign:"right",fontWeight:n||o?"700":"500"},children:[Number(t.slice(8)),o?"·":""]}),e.length?a.jsxs(a.Fragment,{children:[!s&&r.income!==0?a.jsxs(i,{style:[j,{color:d.income}],children:["+",v(r.income)]}):null,r.expense!==0?a.jsxs(i,{style:[j,{color:s?d.muted:d.expenseStrong}],children:[r.expense<0?"+":"−",v(Math.abs(r.expense))]}):null,!s&&r.income!==0&&r.expense!==0?a.jsxs(i,{style:j,children:[r.income-r.expense<0?"−":"+",v(Math.abs(r.income-r.expense))]}):null,r.expense===0&&r.income===0?a.jsxs(i,{style:B.helper,children:[e.length,"건"]}):null]}):null]})}function U({date:t,from:e,to:n,rows:o,onSelect:c,planned:l=!1}){const[s,p]=A.useState(0),h=k(new Date);return a.jsx(u,{onLayout:r=>p(r.nativeEvent.layout.width),style:{gap:b.sm},children:a.jsx(F,{horizontal:!0,showsHorizontalScrollIndicator:!0,contentContainerStyle:{gap:b.xs},accessibilityLabel:"주간 날짜 요약",children:C(e,n).map((r,S)=>a.jsx(u,{style:{width:Math.max(44,Math.floor((s-24)/7))},children:a.jsx(E,{day:r,rows:D(o,r),selected:r===t,today:r===h,weekday:W[S],planned:l,onSelect:c})},r))})})}function R({date:t,selectedDate:e=t,rows:n,onSelect:o,planned:c=!1}){const l=k(new Date);return a.jsxs(u,{style:{gap:b.sm},accessibilityLabel:"월간 거래 달력",children:[a.jsx(u,{style:{flexDirection:"row"},children:W.map(s=>a.jsx(i,{style:[B.helper,{width:"14.2857%",textAlign:"center",paddingVertical:b.sm}],children:s},s))}),a.jsx(u,{style:{flexDirection:"row",flexWrap:"wrap"},children:z(t).map((s,p)=>a.jsx(u,{style:{width:"14.2857%",minWidth:0},children:s?a.jsx(E,{day:s,rows:D(n,s),selected:s===e,today:s===l,planned:c,onSelect:o}):a.jsx(u,{style:{flex:1,minHeight:K,borderWidth:1,borderColor:d.borderSubtle,backgroundColor:d.surfaceMuted}})},s??"blank-"+p))})]})}const{expect:m,fn:$}=__STORYBOOK_MODULE_TEST__,H=[{id:"calendar-expense",householdId:"example",kind:"expense",amount:33333,merchant:"합성 가전",toAccountId:"card",occurredAt:"2026-11-18T03:00:00Z",createdAt:"2026-11-18T03:00:00Z",updatedAt:"2026-11-18T03:00:00Z",createdBy:"owner",updatedBy:"owner"},{id:"calendar-income",householdId:"example",kind:"income",amount:25e5,merchant:"합성 급여",toAccountId:"bank",occurredAt:"2026-11-17T03:00:00Z",createdAt:"2026-11-17T03:00:00Z",updatedAt:"2026-11-17T03:00:00Z",createdBy:"owner",updatedBy:"owner"}],ae={title:"Features/Transactions/PeriodCalendar",component:R,args:{date:"2026-11-18",rows:H,onSelect:$(),planned:!1},decorators:[t=>a.jsx(L,{children:a.jsx(t,{})})]},x={render:t=>{const[e,n]=A.useState(t.date);return a.jsx(R,{...t,date:e,onSelect:o=>{t.onSelect(o),n(o)}})},play:async({args:t,canvas:e,userEvent:n})=>{const o=e.getByRole("button",{name:/^2026-11-17 지출 0원 수입 2,500,000원 1건/});await n.click(o),await m(t.onSelect).toHaveBeenCalledWith("2026-11-17"),await m(o).toHaveAttribute("aria-pressed","true"),await m(e.getByRole("button",{name:/^2026-11-30 /})).toBeVisible()}},g={args:{rows:[]}},f={args:{planned:!0,rows:H.filter(t=>t.kind==="expense")}},y={render:t=>a.jsx(U,{...t,from:"2026-11-16",to:"2026-11-22"}),play:async({args:t,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:/^2026-11-18 지출 33,333원/})),await m(t.onSelect).toHaveBeenCalledWith("2026-11-18"),await m(e.getAllByRole("button")).toHaveLength(7)}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    planned: true,
    rows: rows.filter(row => row.kind === 'expense')
  }
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};const oe=["MonthSelection","EmptyMonth","PlannedMonth","WeekNavigation"];export{g as EmptyMonth,x as MonthSelection,f as PlannedMonth,y as WeekNavigation,oe as __namedExportsOrder,ae as default};
