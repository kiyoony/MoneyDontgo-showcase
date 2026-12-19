import{j as r,p as g}from"./theme-aYsoTmIm.js";import{r as S}from"./iframe-CfInkIGD.js";import"./cashflow-sankey-C-yySN-a.js";import{V as m,A as f,u as E,f as H,M as I,S as K}from"./components-BDbUB2qc.js";import{u as N,d as R,a as T}from"./amount-display-preference-GSZNj35Y.js";import{v as A,b as M}from"./calendar-CBN9b8V9.js";import{e as U}from"./cancellation-B33q6obR.js";import{c as $,s as Y}from"./card-billing-vaWBcwlE.js";import{l as q}from"./ledger-ui-ByLaY9Lb.js";import"./preload-helper-DhRmtqSx.js";function G(t,e){if(!A(e))throw new Error("기준 날짜를 확인해주세요.");return{from:e.slice(0,7)+"-01",to:$(e.slice(0,7),31)}}function W(t,e){if(!A(t)||!A(e)||t>e)return[];const n=[];for(let o=t;o<=e;o=Y(o,1))n.push(o);return n}function J(t,e=1){if(!A(t))return[];const{from:n,to:o}=G("month",t),d=(new Date(n+"T12:00:00Z").getUTCDay()+7-e)%7,i=[...Array(d).fill(null),...W(n,o)];for(;i.length%7;)i.push(null);return i}const b=68,Q=6,X=58,ee=40,te=44,ne=1;function re(t,e,n=ee){return!e||e<=0?b:Math.min(b,Math.max(n,Math.floor((e-te)/t)-ne))}function oe(t){return{income:t.filter(e=>e.kind==="income").reduce((e,n)=>e+n.amount,0),expense:t.reduce((e,n)=>e+U(n),0)}}function L(t){const e=new Map;for(const n of t){const o=M(n.occurredAt),d=e.get(o);d?d.push(n):e.set(o,[n])}return e}function D(t){const e=Math.abs(t),n=e>=1e8?(e/1e8).toFixed(1).replace(/\.0$/,"")+"억":e>=1e4?(e/1e4).toFixed(1).replace(/\.0$/,"")+"만":e.toLocaleString("ko-KR");return(t<0?"−":"")+n}const ae=["월","화","수","목","금","토","일"],_=["일",...ae.slice(0,6)],F={backgroundColor:g.surface,borderColor:g.borderSubtle,borderWidth:1,borderRadius:16,paddingHorizontal:5,paddingBottom:4},v={width:100/7+"%",minWidth:0};function O({day:t,rows:e,selected:n,today:o,onSelect:d,weekday:i,planned:p,height:u}){const{preference:l}=N(),[h,a]=S.useState(!1),s=oe(e),x=t+" "+(p?"예정 지출 ":s.expense<0?"환급 초과 ":"지출 ")+H(Math.abs(s.expense))+(p?"":" 수입 "+H(s.income))+" "+e.length+"건"+(o?" 오늘":""),c=u!==void 0&&u<65,y={fontSize:c?9:10,lineHeight:13,flexShrink:0,fontVariant:["tabular-nums"],textAlign:"right"};return r.jsxs(I,{accessibilityRole:"button",accessibilityLabel:x,accessibilityState:{selected:n},"aria-pressed":n,onPress:()=>d(t),onFocus:()=>a(!0),onBlur:()=>a(!1),style:({pressed:z})=>[{flex:1,minWidth:0,height:u??(i?76:b),paddingVertical:4,paddingHorizontal:2,gap:2,borderRadius:0,borderWidth:1,borderColor:n?"#987549":g.borderSubtle,backgroundColor:n?"#fef2dc":g.surface},{flex:0,width:"100%",height:u??(i?76:b),minHeight:u??(i?76:b),borderWidth:0,paddingHorizontal:3,paddingVertical:3,gap:0,borderRadius:8,backgroundColor:n?"#FEF2DC":"transparent"},h&&q.focus,z&&{opacity:.7}],children:[null,r.jsxs(f,{style:[{textAlign:"right",fontSize:12,lineHeight:16,fontWeight:n||o?"700":"500"},{alignSelf:"flex-end",minWidth:21,height:c?12:18,textAlign:"center",borderRadius:6,lineHeight:c?12:18,marginBottom:c?0:2,...o?{color:g.surface,backgroundColor:"#242529"}:{}}],children:[Number(t.slice(8)),""]}),e.length?r.jsxs(r.Fragment,{children:[!p&&s.income!==0?r.jsx(f,{numberOfLines:1,style:[y,{color:T(l,"income")}],children:R(l,"income",s.income,D)}):null,s.expense!==0?r.jsx(f,{numberOfLines:1,style:[y,{color:T(l,"expense")}],children:R(l,"expense",s.expense,D)}):null,!p&&s.income!==0&&s.expense!==0?r.jsx(f,{numberOfLines:1,style:y,children:D(s.income-s.expense)}):null,s.expense===0&&s.income===0?r.jsxs(f,{style:E.helper,children:[e.length,"건"]}):null]}):null]})}function se({date:t,from:e,to:n,rows:o,onSelect:d,planned:i=!1}){const[p,u]=S.useState(0),l=M(new Date),h=S.useMemo(()=>L(o),[o]);return r.jsxs(m,{style:F,accessibilityLabel:"주간 날짜 요약",children:[r.jsx(Z,{days:W(e,n).map(a=>_[new Date(a+"T12:00:00Z").getUTCDay()])}),r.jsx(m,{style:{flexDirection:"row",borderTopWidth:1,borderColor:g.borderSubtle},children:W(e,n).map(a=>r.jsx(m,{style:v,children:r.jsx(O,{day:a,rows:h.get(a)??[],selected:a===t,today:a===l,weekday:"week",planned:i,onSelect:d})},a))})]})}function Z({days:t}){return r.jsx(m,{style:{flexDirection:"row"},children:t.map((e,n)=>r.jsx(f,{style:[E.helper,v,{textAlign:"right",fontWeight:"600",paddingRight:7,paddingTop:8,paddingBottom:6}],children:e},n))})}function V({date:t,selectedDate:e=t,rows:n,onSelect:o,planned:d=!1,availableHeight:i}){const p=M(new Date),u=S.useMemo(()=>L(n),[n]);{const l=J(t,0),h=Q,a=re(h,i,X);return r.jsxs(m,{style:F,accessibilityLabel:"월간 거래 달력",children:[r.jsx(Z,{days:_}),Array.from({length:l.length/7},(s,x)=>r.jsx(m,{style:{flexDirection:"row",minHeight:a,borderTopWidth:1,borderColor:g.borderSubtle},children:l.slice(x*7,x*7+7).map((c,y)=>r.jsx(m,{style:v,children:c?r.jsx(O,{height:a,day:c,rows:u.get(c)??[],selected:c===e,today:c===p,planned:d,onSelect:o}):null},c??y))},x)),h>l.length/7?r.jsx(m,{"aria-hidden":!0,style:{height:(h-l.length/7)*(a+1)}}):null]})}}const{expect:w,fn:ie}=__STORYBOOK_MODULE_TEST__,P=[{id:"calendar-expense",householdId:"example",kind:"expense",amount:33333,merchant:"합성 가전",toAccountId:"card",occurredAt:"2026-11-18T03:00:00Z",createdAt:"2026-11-18T03:00:00Z",updatedAt:"2026-11-18T03:00:00Z",createdBy:"owner",updatedBy:"owner"},{id:"calendar-income",householdId:"example",kind:"income",amount:25e5,merchant:"합성 급여",toAccountId:"bank",occurredAt:"2026-11-17T03:00:00Z",createdAt:"2026-11-17T03:00:00Z",updatedAt:"2026-11-17T03:00:00Z",createdBy:"owner",updatedBy:"owner"}],ye={title:"Features/Transactions/PeriodCalendar",component:V,args:{date:"2026-11-18",rows:P,onSelect:ie(),planned:!1},decorators:[t=>r.jsx(K,{children:r.jsx(t,{})})]},C={render:t=>{const[e,n]=S.useState(t.date);return r.jsx(V,{...t,date:e,onSelect:o=>{t.onSelect(o),n(o)}})},play:async({args:t,canvas:e,userEvent:n})=>{const o=e.getByRole("button",{name:/^2026-11-17 지출 0원 수입 2,500,000원 1건/});await n.click(o),await w(t.onSelect).toHaveBeenCalledWith("2026-11-17"),await w(o).toHaveAttribute("aria-pressed","true"),await w(e.getByRole("button",{name:/^2026-11-30 /})).toBeVisible()}},B={args:{rows:[]}},j={args:{planned:!0,rows:P.filter(t=>t.kind==="expense")}},k={render:t=>r.jsx(se,{...t,from:"2026-11-16",to:"2026-11-22"}),play:async({args:t,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:/^2026-11-18 지출 33,333원/})),await w(t.onSelect).toHaveBeenCalledWith("2026-11-18"),await w(e.getAllByRole("button")).toHaveLength(7)}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    planned: true,
    rows: rows.filter(row => row.kind === 'expense')
  }
}`,...j.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};const be=["MonthSelection","EmptyMonth","PlannedMonth","WeekNavigation"];export{B as EmptyMonth,C as MonthSelection,j as PlannedMonth,k as WeekNavigation,be as __namedExportsOrder,ye as default};
