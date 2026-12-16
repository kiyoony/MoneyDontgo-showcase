import{c as Z,a as ee}from"./book-scenarios-BilDDxww.js";import{j as t}from"./theme-aYsoTmIm.js";import{u as te,A as ne,S as re}from"./design-motion-D_JBkEWN.js";import{u as ae,d as P,a as H}from"./amount-display-preference-P3yJGZ_r.js";import{r as k}from"./iframe-DSjSyxQ3.js";import{_ as ie,V as p,e as oe,s as q,S as K,A as m,f as $,M as T,F}from"./components-YS68s6Fz.js";import"./cashflow-sankey-C5HQrxL-.js";import{S as se}from"./app-symbol.web-pOSvVX53.js";import{a as C,b as G}from"./calendar-CBN9b8V9.js";import{e as U}from"./cancellation-B33q6obR.js";import"./index-DoAZEk1Q.js";import"./index-BkO5RKNC.js";import"./preload-helper-DhRmtqSx.js";var ce=["animating","color","hidesWhenStopped","size","style"],Y=e=>k.createElement("circle",{cx:"16",cy:"16",fill:"none",r:"14",strokeWidth:"4",style:e}),Q=k.forwardRef((e,s)=>{var c=e.animating,u=c===void 0?!0:c,l=e.color,i=l===void 0?"#1976D2":l,g=e.hidesWhenStopped,y=g===void 0?!0:g,x=e.size,f=x===void 0?"small":x,b=e.style,w=ie(e,ce),R=k.createElement("svg",{height:"100%",viewBox:"0 0 32 32",width:"100%"},Y({stroke:i,opacity:.2}),Y({stroke:i,strokeDasharray:80,strokeDashoffset:60}));return k.createElement(p,oe({},w,{"aria-valuemax":1,"aria-valuemin":0,ref:s,role:"progressbar",style:[A.container,b]}),k.createElement(p,{children:R,style:[typeof f=="number"?{height:f,width:f}:le[f],A.animation,!u&&A.animationPause,!u&&y&&A.hidesWhenStopped]}))});Q.displayName="ActivityIndicator";var A=q.create({container:{alignItems:"center",justifyContent:"center"},hidesWhenStopped:{visibility:"hidden"},animation:{animationDuration:"0.75s",animationKeyframes:[{"0%":{transform:"rotate(0deg)"},"100%":{transform:"rotate(360deg)"}}],animationTimingFunction:"linear",animationIterationCount:"infinite"},animationPause:{animationPlayState:"paused"}}),le=q.create({small:{width:20,height:20},large:{width:36,height:36}});const de=new Set(["cash","bank","investment","real-estate","other-asset"]),W=new Set(["credit-card","loan","other-liability"]);function ue(e){if(!Number.isSafeInteger(e)||e<=0)throw new Error("금액은 0보다 큰 원 단위 정수여야 합니다.")}function me(e){const s=[];try{ue(e.amount)}catch(c){s.push(c instanceof Error?c.message:"금액이 올바르지 않습니다.")}return e.kind==="income"&&!e.toAccountId&&s.push("수입에는 입금 계정이 필요합니다."),e.kind==="expense"&&!e.fromAccountId&&!e.toAccountId&&s.push("지출에는 현금 출금 계정 또는 카드 부채 계정이 필요합니다."),(e.kind==="transfer"||e.kind==="card-payment")&&(!e.fromAccountId||!e.toAccountId)&&s.push("이체와 카드납부에는 출금·입금 계정이 모두 필요합니다."),e.fromAccountId&&e.toAccountId&&e.fromAccountId===e.toAccountId&&s.push("출금 계정과 입금 계정은 달라야 합니다."),e.kind==="reversal"&&(!e.reversalOfId||!e.fromAccountId||e.toAccountId)&&s.push("취소에는 원 승인과 카드 계정이 필요합니다."),s}function he(e,s){const c=new Map(e.map(i=>[i.id,i])),u=Object.fromEntries(e.map(i=>[i.id,i.openingBalance])),l=(i,g)=>{!i||!c.has(i)||(u[i]=(u[i]??0)+g)};for(const i of s){if(me(i).length>0)continue;const g=i.fromAccountId?c.get(i.fromAccountId):void 0,y=i.toAccountId?c.get(i.toAccountId):void 0;switch(i.kind){case"income":l(i.toAccountId,i.amount);break;case"expense":y&&W.has(y.kind)?l(y.id,i.amount):l(i.fromAccountId,-i.amount);break;case"transfer":l(g?.id,W.has(g?.kind??"cash")?i.amount:-i.amount),l(y?.id,W.has(y?.kind??"cash")?-i.amount:i.amount);break;case"reversal":l(g?.id,-i.amount);break;case"card-payment":l(g?.id,-i.amount),l(y?.id,-i.amount);break}}return u}function pe(e,s){return e.reduce((c,u)=>{const l=s[u.id]??0;return de.has(u.kind)?c+l:W.has(u.kind)?c-l:c},0)}function ge(e,s,c){return e.filter(u=>(u.kind==="expense"||u.kind==="reversal")&&C(u.occurredAt)===s&&!0).reduce((u,l)=>u+U(l),0)}function ye({model:e,localReady:s}){const{preference:c}=ae(),[u,l]=k.useState(null),[i,g]=k.useState([]),[y,x]=k.useState([]),[f,b]=k.useState(!1);k.useEffect(()=>{l(null),x([]),b(!1)},[e.bookId]);const w=te(s,!e.isEmpty&&e.categoryExpenses.some(r=>r.current>0),e.bookId);if(!s)return t.jsx(K,{children:t.jsx(Q,{accessibilityLabel:"장부 준비 중"})});const R=e.categoryExpenses.filter(r=>u===null||u.includes(r.id)),B=[];let S=R;for(const r of y){const d=S.find(j=>j.id===r&&j.children.length);if(!d)break;B.push(d),S=d.children}const a=B.map(r=>r.id),o=e.chartScale,h=()=>{g(u??e.categoryExpenses.map(r=>r.id)),b(!0)};return t.jsxs(K,{children:[t.jsx(m,{accessibilityRole:"header",style:n.heading,children:"홈"}),t.jsxs(p,{style:n.card,children:[t.jsxs(m,{style:n.title,children:[Number(e.month.slice(5)),"월 수입·지출"]}),t.jsx(m,{style:n.caption,children:"이번 달 차액"}),t.jsx(m,{style:n.amount,children:$(e.income-e.expense)}),t.jsx(p,{style:n.divider}),t.jsxs(p,{style:n.metrics,children:[t.jsxs(p,{style:n.metric,children:[t.jsx(m,{style:n.caption,children:"수입"}),t.jsx(m,{style:[n.value,{color:H(c,"income")}],children:P(c,"income",e.income)})]}),t.jsxs(p,{style:[n.metric,n.metricBorder],children:[t.jsx(m,{style:n.caption,children:e.expense<0?"환급 초과":"지출"}),t.jsx(m,{style:[n.value,{color:H(c,"expense")}],children:P(c,"expense",e.expense)})]})]})]}),t.jsxs(p,{style:n.card,testID:"home-expense-card",children:[t.jsxs(p,{style:n.row,children:[t.jsx(m,{accessibilityRole:"header",style:n.title,children:"분류별 지출"}),e.isEmpty?null:t.jsx(T,{accessibilityRole:"button",accessibilityLabel:"표시할 분류 선택",onPress:h,style:n.iconButton,children:t.jsx(se,{name:{ios:"slider.horizontal.3",android:"tune",web:"tune"},tintColor:"#212227",size:20})})]}),e.isEmpty?t.jsxs(p,{style:n.empty,children:[t.jsx(m,{style:n.emptyTitle,children:"아직 기록한 거래가 없어요"}),t.jsx(m,{style:n.caption,children:"오른쪽 위 +에서 첫 거래를 기록해 보세요."})]}):t.jsxs(t.Fragment,{children:[e.expense===0?t.jsx(m,{style:n.caption,children:"이번 달 지출이 없어요"}):null,S.length?t.jsxs(t.Fragment,{children:[t.jsx(F,{horizontal:!0,showsHorizontalScrollIndicator:!1,style:n.crumbs,contentContainerStyle:n.crumbContent,children:B.length?t.jsxs(t.Fragment,{children:[t.jsx(T,{accessibilityRole:"button",onPress:()=>x([]),style:n.crumb,children:t.jsx(m,{style:n.crumbText,children:"전체 분류"})}),B.map((r,d)=>t.jsxs(p,{style:n.crumbGroup,children:[t.jsx(m,{style:n.chevron,importantForAccessibility:"no",children:"›"}),d===B.length-1?t.jsx(m,{style:n.activeCrumb,children:r.name}):t.jsx(T,{accessibilityRole:"button",onPress:()=>x(a.slice(0,d+1)),style:n.crumb,children:t.jsx(m,{style:n.crumbText,children:r.name})})]},r.id))]}):t.jsx(m,{style:n.activeCrumb,children:"전체 분류"})}),t.jsxs(m,{style:n.caption,children:["이번 달과 ",e.averageRange?"최근 "+e.averageRange+"개월":"전체 기간"," 월평균 비교"]}),t.jsx(F,{testID:"home-expense-list",accessibilityLabel:"분류별 지출 목록",style:n.chartViewport,contentContainerStyle:n.chart,nestedScrollEnabled:!0,children:S.map(r=>{const d=r.current-r.average,j=r.children.length>0,I=t.jsxs(t.Fragment,{children:[t.jsxs(p,{style:n.row,children:[t.jsxs(p,{style:n.categoryLabel,children:[t.jsx(m,{style:n.category,children:r.name}),j?t.jsx(m,{accessibilityElementsHidden:!0,importantForAccessibility:"no",style:n.chevron,children:"›"}):null]}),t.jsxs(m,{style:n.value,children:[t.jsx(m,{style:{color:H(c,"expense")},children:P(c,"expense",r.current)})," (",d<0?"−":"+",$(Math.abs(d)),")"]})]}),t.jsxs(p,{style:n.bar,children:[t.jsx(ne.View,{testID:"home-expense-fill",style:[n.fill,{opacity:r.current>0?w:1,width:Math.max(0,Math.min(100,r.current/o*100))+"%"}]}),t.jsx(p,{style:[n.marker,{left:Math.max(0,Math.min(100,r.average/o*100))+"%"}]})]})]});return j?t.jsx(T,{style:n.chartRow,accessibilityRole:"button",accessibilityLabel:r.name+" 하위 분류 보기",onPress:()=>x([...a,r.id]),children:I},r.id):t.jsx(p,{style:n.chartRow,children:I},r.direct?"direct:"+r.id:r.id)})},JSON.stringify(a))]}):t.jsx(p,{style:n.empty,children:t.jsx(m,{style:n.emptyTitle,children:"표시할 지출이 없어요"})})]})]}),t.jsxs(re,{visible:f,onClose:()=>b(!1),dismissLabel:"분류 선택 닫기",sheetStyle:n.sheet,children:[t.jsx(m,{accessibilityRole:"header",style:n.title,children:"표시할 분류"}),t.jsx(F,{children:e.categoryExpenses.map(r=>{const d=i.includes(r.id);return t.jsxs(T,{accessibilityRole:"checkbox",accessibilityState:{checked:d},"aria-checked":d,onPress:()=>g(d?i.filter(j=>j!==r.id):[...i,r.id]),style:[n.checkRow,d&&n.checked],children:[t.jsx(m,{style:n.checkbox,children:d?"☑":"☐"}),t.jsx(m,{style:n.category,children:r.name})]},r.id)})}),t.jsx(T,{accessibilityRole:"button",onPress:()=>{l(i),x([]),b(!1)},style:n.apply,children:t.jsx(m,{style:n.applyText,children:"적용"})})]})]})}const n=q.create({heading:{color:"#212227",fontSize:24,fontWeight:"700"},card:{backgroundColor:"#fff",borderColor:"#e7e1d8",borderWidth:1,borderRadius:16,padding:16,gap:8},title:{color:"#212227",fontSize:18,fontWeight:"700",flexShrink:1},caption:{color:"#565b63",fontSize:12},amount:{color:"#212227",fontSize:32,fontWeight:"800",fontVariant:["tabular-nums"]},divider:{height:1,backgroundColor:"#e7e1d8",marginVertical:4},metrics:{flexDirection:"row"},metric:{flex:1,alignItems:"flex-end",paddingHorizontal:8,gap:3},metricBorder:{borderLeftWidth:1,borderLeftColor:"#e7e1d8"},value:{color:"#212227",fontSize:12,fontWeight:"700",textAlign:"right",fontVariant:["tabular-nums"],flexShrink:1},row:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:8},category:{color:"#212227",fontSize:14,flexShrink:1},iconButton:{width:44,height:44,alignItems:"center",justifyContent:"center"},empty:{paddingVertical:14,gap:5},emptyTitle:{color:"#212227",fontWeight:"700",fontSize:14},chartViewport:{height:"clamp(132px, 38svh, 216px)",flexGrow:0,marginTop:2},chart:{gap:8,paddingVertical:4},chartRow:{minHeight:44,justifyContent:"center",paddingVertical:4},categoryLabel:{flexDirection:"row",alignItems:"center",gap:3,flexShrink:1},chevron:{color:"#565b63",fontSize:16},crumbs:{height:44,flexGrow:0},crumbContent:{alignItems:"center"},crumbGroup:{flexDirection:"row",alignItems:"center",gap:6,marginLeft:6},crumb:{minHeight:44,minWidth:32,justifyContent:"center",paddingHorizontal:3},crumbText:{fontSize:14,color:"#565b63"},activeCrumb:{color:"#212227",fontWeight:"700",fontSize:14},bar:{height:7,borderRadius:999,backgroundColor:"#f2eee7",marginTop:5},fill:{height:7,borderRadius:999,backgroundColor:"#fed054"},marker:{position:"absolute",top:-3,height:13,width:2,backgroundColor:"#212227"},sheet:{backgroundColor:"#fff",borderTopLeftRadius:20,borderTopRightRadius:20,padding:16,maxHeight:"83%"},checkRow:{minHeight:44,flexDirection:"row",alignItems:"center",gap:9,paddingHorizontal:4},checked:{backgroundColor:"#fef2dc"},checkbox:{fontSize:18,color:"#212227"},apply:{minHeight:44,backgroundColor:"#fed054",borderRadius:12,alignItems:"center",justifyContent:"center",marginTop:8},applyText:{color:"#212227",fontSize:14,fontWeight:"700"}});function fe(e,s,c,u){const l=new Map(s.map(a=>[a.id,a])),i=a=>Number(a.slice(0,4))*12+Number(a.slice(5,7)),g=i(c)-u+1,y=new Map,x=a=>{const o=y.get(a);if(o)return o;const h=[a],r=new Set(h);let d=l.get(a)?.parentCategoryId;for(;d&&l.has(d)&&!r.has(d);)h.unshift(d),r.add(d),d=l.get(d)?.parentCategoryId;return y.set(a,h),h},f=new Map,b=(a,o,h)=>a.set(o,(a.get(o)??0)+h);for(const a of e){if(a.kind!=="expense"&&a.kind!=="reversal")continue;const o=a.categoryId??"__uncategorized",h=C(a.occurredAt),r=U(a);let d=f;for(const j of x(o)){let I=d.get(j);I||(I={id:j,children:new Map,amounts:new Map,direct:new Map},d.set(j,I)),b(I.amounts,h,r),j===o&&b(I.direct,h,r),d=I.children}}const w=a=>{const o=a.get(c)??0;let h=0;for(const[r,d]of a)i(r)>=g&&(h+=d);return{current:o,sum:h,average:Math.round(h/u)}},R=(a,o)=>o.current-a.current||o.sum-a.sum||a.name.localeCompare(o.name,"ko");function B(a){const o=[...a.children.values()].map(B).filter(r=>r.current||r.sum||r.children.length).sort(R),h=w(a.direct);return o.length&&(h.current||h.sum)&&o.push({id:a.id,name:"이 분류에 직접 기록",...h,children:[],direct:!0}),{id:a.id,name:l.get(a.id)?.name??"미분류",...w(a.amounts),children:o}}let S=1;for(const a of f.values())for(const o of a.amounts.values())S=Math.max(S,o);return{categoryExpenses:[...f.values()].map(B).filter(a=>a.current||a.sum||a.children.length),chartScale:S}}function X(e,s,c,u,l,i,g=[],y=0){const x=s?e.filter(o=>o.householdId===s):[],f=c.filter(o=>(!s||o.householdId===s)&&G(o.occurredAt)<=i&&C(o.occurredAt)<=l),b=he(x,c.filter(o=>(!s||o.householdId===s)&&G(o.occurredAt)<=i)),w=f.map(o=>C(o.occurredAt)).sort()[0],R=o=>Number(o.slice(0,4))*12+Number(o.slice(5,7)),B=w?Math.max(1,Math.min(y||1/0,R(l)-R(w)+1)):1,{categoryExpenses:S,chartScale:a}=fe(f,g,l,B);return{signedIn:u,demo:s==="demo-active",isEmpty:f.length===0,netWorth:pe(x,b),income:f.filter(o=>o.kind==="income"&&C(o.occurredAt)===l).reduce((o,h)=>o+h.amount,0),expense:ge(f,l),month:l,bookId:s,averageRange:y,chartScale:a,categoryExpenses:S,bankBalance:b.bank??0,cardBalance:b.card??0}}const{expect:v,fn:J}=__STORYBOOK_MODULE_TEST__,N=Z(),O=ee(),L=X(N.accounts,N.book.id,N.transactions,!0,"2026-08","2026-08-31"),xe=X(O.accounts,O.book.id,O.transactions,!1,"2026-08","2026-08-31"),Me={title:"Screens/Home",component:ye,args:{model:L,localReady:!0,onCapture:J(),onMonthly:J()},argTypes:{model:{control:"object"},localReady:{control:"boolean"},onCapture:{control:!1},onMonthly:{control:!1}}},E={play:async({canvas:e})=>{await v(e.getByRole("heading",{name:"분류별 지출"})).toBeVisible(),await v(e.getByRole("button",{name:"표시할 분류 선택"})).toBeVisible()}},M={args:{model:xe},play:async({canvas:e})=>{await v(e.getByText("아직 기록한 거래가 없어요")).toBeVisible(),await v(e.getByText(/오른쪽 위 \+/)).toBeVisible(),await v(e.queryByRole("button",{name:"표시할 분류 선택"})).not.toBeInTheDocument()}},_={args:{localReady:!1}},V={args:{model:{...L,signedIn:!1,demo:!1}}},D={args:{model:{...L,averageRange:3}},play:async({canvas:e})=>{await v(e.getByText("이번 달과 최근 3개월 월평균 비교")).toBeVisible(),await v(e.queryByText("이번 달과 전체 기간 월평균 비교")).not.toBeInTheDocument()}},z={args:{model:{...L,expense:3e4,chartScale:3e4,categoryExpenses:[{id:"food",name:"식비",current:3e4,average:14e3,children:[{id:"eat",name:"외식",current:2e4,average:6667,children:[{id:"kr",name:"한식",current:2e4,average:6667,children:[]}]},{id:"grocery",name:"장보기",current:0,average:4e3,children:[]},{id:"food",name:"이 분류에 직접 기록",current:1e4,average:3333,direct:!0,children:[]}]},...["교통","생활","주거","통신","의류","문화"].map((e,s)=>({id:String(s),name:e,current:0,average:1e3,children:[]}))]}},play:async({canvas:e,userEvent:s})=>{const c=e.getByTestId("home-expense-card"),u=c.getBoundingClientRect().height;await s.click(e.getByRole("button",{name:"식비 하위 분류 보기"})),await v(e.getByText("이 분류에 직접 기록")).toBeVisible(),await v(e.queryByRole("button",{name:/장보기/})).not.toBeInTheDocument(),await v(c.getBoundingClientRect().height).toBeCloseTo(u,1),await s.click(e.getByRole("button",{name:"외식 하위 분류 보기"})),await v(e.getByText("한식")).toBeVisible(),await v(c.getBoundingClientRect().height).toBeCloseTo(u,1),await s.click(e.getByRole("button",{name:"전체 분류"})),await v(e.getByRole("button",{name:"식비 하위 분류 보기"})).toBeVisible()}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('heading', {
      name: '분류별 지출'
    })).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: '표시할 분류 선택'
    })).toBeVisible();
  }
}`,...E.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    model: emptyModel
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('아직 기록한 거래가 없어요')).toBeVisible();
    await expect(canvas.getByText(/오른쪽 위 \\+/)).toBeVisible();
    await expect(canvas.queryByRole('button', {
      name: '표시할 분류 선택'
    })).not.toBeInTheDocument();
  }
}`,...M.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    localReady: false
  }
}`,..._.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    model: {
      ...populatedModel,
      signedIn: false,
      demo: false
    }
  }
}`,...V.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    model: {
      ...populatedModel,
      averageRange: 3
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('이번 달과 최근 3개월 월평균 비교')).toBeVisible();
    await expect(canvas.queryByText('이번 달과 전체 기간 월평균 비교')).not.toBeInTheDocument();
  }
}`,...D.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    model: {
      ...populatedModel,
      expense: 30_000,
      chartScale: 30_000,
      categoryExpenses: [{
        id: 'food',
        name: '식비',
        current: 30_000,
        average: 14_000,
        children: [{
          id: 'eat',
          name: '외식',
          current: 20_000,
          average: 6_667,
          children: [{
            id: 'kr',
            name: '한식',
            current: 20_000,
            average: 6_667,
            children: []
          }]
        }, {
          id: 'grocery',
          name: '장보기',
          current: 0,
          average: 4_000,
          children: []
        }, {
          id: 'food',
          name: '이 분류에 직접 기록',
          current: 10_000,
          average: 3_333,
          direct: true,
          children: []
        }]
      }, ...['교통', '생활', '주거', '통신', '의류', '문화'].map((name, index) => ({
        id: String(index),
        name,
        current: 0,
        average: 1_000,
        children: []
      }))]
    }
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    const card = canvas.getByTestId('home-expense-card');
    const height = card.getBoundingClientRect().height;
    await userEvent.click(canvas.getByRole('button', {
      name: '식비 하위 분류 보기'
    }));
    await expect(canvas.getByText('이 분류에 직접 기록')).toBeVisible();
    await expect(canvas.queryByRole('button', {
      name: /장보기/
    })).not.toBeInTheDocument();
    await expect(card.getBoundingClientRect().height).toBeCloseTo(height, 1);
    await userEvent.click(canvas.getByRole('button', {
      name: '외식 하위 분류 보기'
    }));
    await expect(canvas.getByText('한식')).toBeVisible();
    await expect(card.getBoundingClientRect().height).toBeCloseTo(height, 1);
    await userEvent.click(canvas.getByRole('button', {
      name: '전체 분류'
    }));
    await expect(canvas.getByRole('button', {
      name: '식비 하위 분류 보기'
    })).toBeVisible();
  }
}`,...z.parameters?.docs?.source}}};const _e=["Populated","Empty","Loading","LocalPopulated","RecentAverageWindow","ExpenseDrilldown"];export{M as Empty,z as ExpenseDrilldown,_ as Loading,V as LocalPopulated,E as Populated,D as RecentAverageWindow,_e as __namedExportsOrder,Me as default};
