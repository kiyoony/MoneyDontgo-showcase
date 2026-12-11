import{j as r,s as y,p as b}from"./theme-aYsoTmIm.js";import{r as B}from"./iframe-PHCKgtFX.js";import"./cashflow-sankey-DDP7Nz7L.js";import{V as p,A as u,u as A,F as _,f as C,M as Z,S as I}from"./components-_G9wHPKn.js";import{u as P,d as D,a as M}from"./amount-display-preference-Ba5lDUXX.js";import{v as w,b as k}from"./calendar-CBN9b8V9.js";import{e as z}from"./cancellation-B33q6obR.js";import{c as K,s as N}from"./card-billing-vaWBcwlE.js";import{l as U}from"./ledger-ui-C6Ywvm-o.js";import"./preload-helper-DhRmtqSx.js";import"./ledger-key-group.web-BJssC9gc.js";function $(t,e){if(!w(e))throw new Error("기준 날짜를 확인해주세요.");return{from:e.slice(0,7)+"-01",to:K(e.slice(0,7),31)}}function R(t,e){if(!w(t)||!w(e)||t>e)return[];const n=[];for(let a=t;a<=e;a=N(a,1))n.push(a);return n}function Y(t){if(!w(t))return[];const{from:e,to:n}=$("month",t),a=(new Date(e+"T12:00:00Z").getUTCDay()+6)%7,i=[...Array(a).fill(null),...R(e,n)];for(;i.length%7;)i.push(null);return i}function q(t){return{income:t.filter(e=>e.kind==="income").reduce((e,n)=>e+n.amount,0),expense:t.reduce((e,n)=>e+z(n),0)}}function W(t,e){return t.filter(n=>k(n.occurredAt)===e)}function v(t){const e=Math.abs(t),n=e>=1e8?(e/1e8).toFixed(1).replace(/\.0$/,"")+"억":e>=1e4?(e/1e4).toFixed(1).replace(/\.0$/,"")+"만":e.toLocaleString("ko-KR");return(t<0?"−":"")+n}const E=["월","화","수","목","금","토","일"],H=68;function T({day:t,rows:e,selected:n,today:a,onSelect:i,weekday:d,planned:o}){const{preference:c}=P(),[S,l]=B.useState(!1),s=q(e),O=t+" "+(o?"예정 지출 ":s.expense<0?"환급 초과 ":"지출 ")+C(Math.abs(s.expense))+(o?"":" 수입 "+C(s.income))+" "+e.length+"건"+(a?" 오늘":""),j={fontSize:10,lineHeight:12,fontVariant:["tabular-nums"],textAlign:"right"};return r.jsxs(Z,{accessibilityRole:"button",accessibilityLabel:O,accessibilityState:{selected:n},"aria-pressed":n,onPress:()=>i(t),onFocus:()=>l(!0),onBlur:()=>l(!1),style:({pressed:V})=>[{flex:1,minWidth:0,height:d?76:H,paddingVertical:4,paddingHorizontal:2,gap:2,borderRadius:0,borderWidth:1,borderColor:n?"#987549":b.borderSubtle,backgroundColor:n?"#fef2dc":b.surface},S&&U.focus,V&&{opacity:.7}],children:[d?r.jsx(u,{style:[A.helper,{textAlign:"center"}],children:d}):null,r.jsxs(u,{style:{textAlign:"right",fontSize:12,lineHeight:16,fontWeight:n||a?"700":"500"},children:[Number(t.slice(8)),a?"·":""]}),e.length?r.jsxs(r.Fragment,{children:[!o&&s.income!==0?r.jsx(u,{numberOfLines:1,style:[j,{color:M(c,"income")}],children:D(c,"income",s.income,v)}):null,s.expense!==0?r.jsx(u,{numberOfLines:1,style:[j,{color:M(c,"expense")}],children:D(c,"expense",s.expense,v)}):null,!o&&s.income!==0&&s.expense!==0?r.jsx(u,{numberOfLines:1,style:j,children:v(s.income-s.expense)}):null,s.expense===0&&s.income===0?r.jsxs(u,{style:A.helper,children:[e.length,"건"]}):null]}):null]})}function G({date:t,from:e,to:n,rows:a,onSelect:i,planned:d=!1}){const[o,c]=B.useState(0),S=k(new Date);return r.jsx(p,{onLayout:l=>c(l.nativeEvent.layout.width),style:{gap:y.sm},children:r.jsx(_,{horizontal:!0,showsHorizontalScrollIndicator:!0,contentContainerStyle:{gap:y.xs},accessibilityLabel:"주간 날짜 요약",children:R(e,n).map((l,s)=>r.jsx(p,{style:{width:Math.max(44,Math.floor((o-24)/7))},children:r.jsx(T,{day:l,rows:W(a,l),selected:l===t,today:l===S,weekday:E[s],planned:d,onSelect:i})},l))})})}function L({date:t,selectedDate:e=t,rows:n,onSelect:a,planned:i=!1}){const d=k(new Date);return r.jsxs(p,{style:{gap:y.sm},accessibilityLabel:"월간 거래 달력",children:[r.jsx(p,{style:{flexDirection:"row"},children:E.map(o=>r.jsx(u,{style:[A.helper,{width:"14.2857%",textAlign:"center",paddingVertical:y.sm}],children:o},o))}),r.jsx(p,{style:{flexDirection:"row",flexWrap:"wrap"},children:Y(t).map((o,c)=>r.jsx(p,{style:{width:"14.2857%",minWidth:0},children:o?r.jsx(T,{day:o,rows:W(n,o),selected:o===e,today:o===d,planned:i,onSelect:a}):r.jsx(p,{style:{flex:1,height:H,borderWidth:1,borderColor:b.borderSubtle,backgroundColor:b.surfaceMuted}})},o??"blank-"+c))})]})}const{expect:m,fn:J}=__STORYBOOK_MODULE_TEST__,F=[{id:"calendar-expense",householdId:"example",kind:"expense",amount:33333,merchant:"합성 가전",toAccountId:"card",occurredAt:"2026-11-18T03:00:00Z",createdAt:"2026-11-18T03:00:00Z",updatedAt:"2026-11-18T03:00:00Z",createdBy:"owner",updatedBy:"owner"},{id:"calendar-income",householdId:"example",kind:"income",amount:25e5,merchant:"합성 급여",toAccountId:"bank",occurredAt:"2026-11-17T03:00:00Z",createdAt:"2026-11-17T03:00:00Z",updatedAt:"2026-11-17T03:00:00Z",createdBy:"owner",updatedBy:"owner"}],ce={title:"Features/Transactions/PeriodCalendar",component:L,args:{date:"2026-11-18",rows:F,onSelect:J(),planned:!1},decorators:[t=>r.jsx(I,{children:r.jsx(t,{})})]},h={render:t=>{const[e,n]=B.useState(t.date);return r.jsx(L,{...t,date:e,onSelect:a=>{t.onSelect(a),n(a)}})},play:async({args:t,canvas:e,userEvent:n})=>{const a=e.getByRole("button",{name:/^2026-11-17 지출 0원 수입 2,500,000원 1건/});await n.click(a),await m(t.onSelect).toHaveBeenCalledWith("2026-11-17"),await m(a).toHaveAttribute("aria-pressed","true"),await m(e.getByRole("button",{name:/^2026-11-30 /})).toBeVisible()}},x={args:{rows:[]}},g={args:{planned:!0,rows:F.filter(t=>t.kind==="expense")}},f={render:t=>r.jsx(G,{...t,from:"2026-11-16",to:"2026-11-22"}),play:async({args:t,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:/^2026-11-18 지출 33,333원/})),await m(t.onSelect).toHaveBeenCalledWith("2026-11-18"),await m(e.getAllByRole("button")).toHaveLength(7)}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    planned: true,
    rows: rows.filter(row => row.kind === 'expense')
  }
}`,...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};const de=["MonthSelection","EmptyMonth","PlannedMonth","WeekNavigation"];export{x as EmptyMonth,h as MonthSelection,g as PlannedMonth,f as WeekNavigation,de as __namedExportsOrder,ce as default};
