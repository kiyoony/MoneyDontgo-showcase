import{j as r,p as u}from"./theme-aYsoTmIm.js";import{r as v}from"./iframe-DrO_6qMv.js";import"./cashflow-sankey-DikPKB5l.js";import{V as p,A as h,u as T,f as W,M as P,S as z}from"./components-DhKlkdFM.js";import{u as I,d as D,a as R}from"./amount-display-preference-DWhYmSl3.js";import{v as S,b as k}from"./calendar-CBN9b8V9.js";import{e as K}from"./cancellation-B33q6obR.js";import{c as N,s as U}from"./card-billing-vaWBcwlE.js";import{l as $}from"./ledger-ui-BbuRKa3h.js";import"./preload-helper-DhRmtqSx.js";function Y(t,e){if(!S(e))throw new Error("기준 날짜를 확인해주세요.");return{from:e.slice(0,7)+"-01",to:N(e.slice(0,7),31)}}function A(t,e){if(!S(t)||!S(e)||t>e)return[];const n=[];for(let o=t;o<=e;o=U(o,1))n.push(o);return n}function q(t,e=1){if(!S(t))return[];const{from:n,to:o}=Y("month",t),c=(new Date(n+"T12:00:00Z").getUTCDay()+7-e)%7,i=[...Array(c).fill(null),...A(n,o)];for(;i.length%7;)i.push(null);return i}function G(t){return{income:t.filter(e=>e.kind==="income").reduce((e,n)=>e+n.amount,0),expense:t.reduce((e,n)=>e+K(n),0)}}function H(t,e){return t.filter(n=>k(n.occurredAt)===e)}function B(t){const e=Math.abs(t),n=e>=1e8?(e/1e8).toFixed(1).replace(/\.0$/,"")+"억":e>=1e4?(e/1e4).toFixed(1).replace(/\.0$/,"")+"만":e.toLocaleString("ko-KR");return(t<0?"−":"")+n}const J=["월","화","수","목","금","토","일"],E=["일",...J.slice(0,6)],M={backgroundColor:u.surface,borderColor:u.borderSubtle,borderWidth:1,borderRadius:16,paddingHorizontal:5,paddingBottom:4},C={width:100/7+"%",minWidth:0},w=68;function L({day:t,rows:e,selected:n,today:o,onSelect:c,weekday:i,planned:l}){const{preference:m}=I(),[d,a]=v.useState(!1),s=G(e),Z=t+" "+(l?"예정 지출 ":s.expense<0?"환급 초과 ":"지출 ")+W(Math.abs(s.expense))+(l?"":" 수입 "+W(s.income))+" "+e.length+"건"+(o?" 오늘":""),j={fontSize:10,lineHeight:12,fontVariant:["tabular-nums"],textAlign:"right"};return r.jsxs(P,{accessibilityRole:"button",accessibilityLabel:Z,accessibilityState:{selected:n},"aria-pressed":n,onPress:()=>c(t),onFocus:()=>a(!0),onBlur:()=>a(!1),style:({pressed:V})=>[{flex:1,minWidth:0,height:i?76:w,paddingVertical:4,paddingHorizontal:2,gap:2,borderRadius:0,borderWidth:1,borderColor:n?"#987549":u.borderSubtle,backgroundColor:n?"#fef2dc":u.surface},{flex:0,width:"100%",height:i?76:w,minHeight:i?76:w,borderWidth:0,paddingHorizontal:3,paddingVertical:3,gap:0,borderRadius:8,backgroundColor:n?"#FEF2DC":"transparent"},d&&$.focus,V&&{opacity:.7}],children:[null,r.jsxs(h,{style:[{textAlign:"right",fontSize:12,lineHeight:16,fontWeight:n||o?"700":"500"},{alignSelf:"flex-end",minWidth:21,height:18,textAlign:"center",borderRadius:6,lineHeight:18,marginBottom:2,...o?{color:u.surface,backgroundColor:"#242529"}:{}}],children:[Number(t.slice(8)),""]}),e.length?r.jsxs(r.Fragment,{children:[!l&&s.income!==0?r.jsx(h,{numberOfLines:1,style:[j,{color:R(m,"income")}],children:D(m,"income",s.income,B)}):null,s.expense!==0?r.jsx(h,{numberOfLines:1,style:[j,{color:R(m,"expense")}],children:D(m,"expense",s.expense,B)}):null,!l&&s.income!==0&&s.expense!==0?r.jsx(h,{numberOfLines:1,style:j,children:B(s.income-s.expense)}):null,s.expense===0&&s.income===0?r.jsxs(h,{style:T.helper,children:[e.length,"건"]}):null]}):null]})}function Q({date:t,from:e,to:n,rows:o,onSelect:c,planned:i=!1}){const[l,m]=v.useState(0),d=k(new Date);return r.jsxs(p,{style:M,accessibilityLabel:"주간 날짜 요약",children:[r.jsx(_,{days:A(e,n).map(a=>E[new Date(a+"T12:00:00Z").getUTCDay()])}),r.jsx(p,{style:{flexDirection:"row",borderTopWidth:1,borderColor:u.borderSubtle},children:A(e,n).map(a=>r.jsx(p,{style:C,children:r.jsx(L,{day:a,rows:H(o,a),selected:a===t,today:a===d,weekday:"week",planned:i,onSelect:c})},a))})]})}function _({days:t}){return r.jsx(p,{style:{flexDirection:"row"},children:t.map((e,n)=>r.jsx(h,{style:[T.helper,C,{textAlign:"right",fontWeight:"600",paddingRight:7,paddingTop:8,paddingBottom:6}],children:e},n))})}function F({date:t,selectedDate:e=t,rows:n,onSelect:o,planned:c=!1}){const i=k(new Date);{const l=q(t,0);return r.jsxs(p,{style:M,accessibilityLabel:"월간 거래 달력",children:[r.jsx(_,{days:E}),Array.from({length:l.length/7},(m,d)=>r.jsx(p,{style:{flexDirection:"row",minHeight:w,borderTopWidth:1,borderColor:u.borderSubtle},children:l.slice(d*7,d*7+7).map((a,s)=>r.jsx(p,{style:C,children:a?r.jsx(L,{day:a,rows:H(n,a),selected:a===e,today:a===i,planned:c,onSelect:o}):null},a??s))},d))]})}}const{expect:g,fn:X}=__STORYBOOK_MODULE_TEST__,O=[{id:"calendar-expense",householdId:"example",kind:"expense",amount:33333,merchant:"합성 가전",toAccountId:"card",occurredAt:"2026-11-18T03:00:00Z",createdAt:"2026-11-18T03:00:00Z",updatedAt:"2026-11-18T03:00:00Z",createdBy:"owner",updatedBy:"owner"},{id:"calendar-income",householdId:"example",kind:"income",amount:25e5,merchant:"합성 급여",toAccountId:"bank",occurredAt:"2026-11-17T03:00:00Z",createdAt:"2026-11-17T03:00:00Z",updatedAt:"2026-11-17T03:00:00Z",createdBy:"owner",updatedBy:"owner"}],de={title:"Features/Transactions/PeriodCalendar",component:F,args:{date:"2026-11-18",rows:O,onSelect:X(),planned:!1},decorators:[t=>r.jsx(z,{children:r.jsx(t,{})})]},f={render:t=>{const[e,n]=v.useState(t.date);return r.jsx(F,{...t,date:e,onSelect:o=>{t.onSelect(o),n(o)}})},play:async({args:t,canvas:e,userEvent:n})=>{const o=e.getByRole("button",{name:/^2026-11-17 지출 0원 수입 2,500,000원 1건/});await n.click(o),await g(t.onSelect).toHaveBeenCalledWith("2026-11-17"),await g(o).toHaveAttribute("aria-pressed","true"),await g(e.getByRole("button",{name:/^2026-11-30 /})).toBeVisible()}},x={args:{rows:[]}},b={args:{planned:!0,rows:O.filter(t=>t.kind==="expense")}},y={render:t=>r.jsx(Q,{...t,from:"2026-11-16",to:"2026-11-22"}),play:async({args:t,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:/^2026-11-18 지출 33,333원/})),await g(t.onSelect).toHaveBeenCalledWith("2026-11-18"),await g(e.getAllByRole("button")).toHaveLength(7)}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...x.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    planned: true,
    rows: rows.filter(row => row.kind === 'expense')
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};const ue=["MonthSelection","EmptyMonth","PlannedMonth","WeekNavigation"];export{x as EmptyMonth,f as MonthSelection,b as PlannedMonth,y as WeekNavigation,ue as __namedExportsOrder,de as default};
