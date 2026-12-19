import{j as s,s as p}from"./theme-aYsoTmIm.js";import"./cashflow-sankey-C-yySN-a.js";import{V as f,a as R,A as r,b as d,S as w}from"./components-BDbUB2qc.js";import{r as k}from"./iframe-CfInkIGD.js";import"./preload-helper-DhRmtqSx.js";function b(e,n={accounts:{},categories:{}}){const o={income:"수입",expense:"지출",transfer:"이체","card-payment":"카드대금 납부"},l=[e.fromAccountId&&`출금: ${n.accounts[e.fromAccountId]??e.fromAccountId}`,e.toAccountId&&`입금: ${n.accounts[e.toAccountId]??e.toAccountId}`,e.categoryId&&`분류: ${n.categories[e.categoryId]??e.categoryId}`].filter(Boolean).join(" · ");return`${e.occurredAt.slice(0,10)} · ${o[e.kind]??e.kind} · ${e.amount.toLocaleString("ko-KR")}원 · ${e.merchant||"내용 없음"}${l?`
${l}`:""}${e.note?`
메모: ${e.note}`:""}`}function S({writes:e,review:n,keep:o,discard:l,copy:E}){const[a,i]=k.useState(),[c,I]=k.useState(!1),[B,h]=k.useState(),g=e.filter(t=>t.state==="conflict"||t.state==="reset"||t.state==="revoked");if(!g.length)return null;const u=async t=>{if(!c){I(!0),h(void 0);try{await t()}catch(A){h(A instanceof Error?A.message:"대기 거래를 처리하지 못했습니다.")}finally{I(!1)}}};return s.jsxs(f,{style:{gap:p.sm,padding:p.sm},children:[s.jsx(R,{title:"확인이 필요한 대기 거래",tone:"danger",children:`${g.length}건은 사용자가 확인할 때까지 전송하지 않습니다.`}),B?s.jsx(R,{title:"대기 거래 확인",children:B}):null,g.map(t=>s.jsxs(f,{style:{gap:p.xs},children:[s.jsx(r,{children:b(t.transaction)}),s.jsx(r,{children:t.state==="revoked"?"원래 장부의 접근 권한이 종료됐습니다.":t.state==="reset"?"장부가 초기화되어 확인이 필요합니다.":"서버의 거래가 변경됐습니다."}),t.state==="revoked"?s.jsx(d,{label:"거래 내용 복사",variant:"secondary",disabled:c,onPress:()=>{u(async()=>{await E(t),h("거래 내용을 복사했습니다.")})}}):s.jsx(d,{label:"서버 내용과 비교",variant:"secondary",disabled:c,onPress:()=>{u(async()=>i(await n(t)))}}),a?.write.version===t.version&&a.write.transactionId===t.transactionId&&a.write.userId===t.userId&&a.write.householdId===t.householdId&&a.write.projectId===t.projectId?s.jsxs(f,{style:{gap:p.xs},children:[s.jsx(r,{children:"내 기기의 내용"}),s.jsx(r,{children:b(t.transaction,a.names)}),s.jsx(r,{children:"서버의 내용"}),s.jsx(r,{children:a.server?b(a.server,a.names):"서버에 거래가 없습니다."}),s.jsx(d,{label:a.server?"내 내용으로 저장":t.kind==="delete"?"삭제 유지":"새 거래로 저장",disabled:c,onPress:()=>{u(async()=>{await o(a),i(void 0)})}}),s.jsx(d,{label:"서버 내용 유지",variant:"secondary",disabled:c,onPress:()=>{u(async()=>{await l(t),i(void 0)})}}),s.jsx(d,{label:"닫기",variant:"quiet",disabled:c,onPress:()=>i(void 0)})]}):null]},`${t.householdId}:${t.transactionId}`))]})}const{expect:j,fn:y}=__STORYBOOK_MODULE_TEST__,$={id:"synthetic",householdId:"book",kind:"expense",amount:1200,fromAccountId:"cash",merchant:"기기 합성 거래",occurredAt:"2026-12-01T00:00:00Z",createdAt:"2026-12-01T00:00:00Z",updatedAt:"2026-12-01T00:00:00Z",createdBy:"user",updatedBy:"user"},x={projectId:"project",userId:"user",householdId:"book",transactionId:"synthetic",version:"1",resetEpoch:{reset:null,clear:null},kind:"update",baseRevision:1,state:"conflict",transaction:$},H={title:"Components/OfflineRecovery",component:S,args:{writes:[x],review:y(async()=>({write:x,server:{...$,amount:2e3,merchant:"서버 합성 거래"},revision:2,resetEpoch:x.resetEpoch})),keep:y(async()=>{}),discard:y(async()=>{}),copy:y(async()=>{})},decorators:[e=>s.jsx(w,{children:s.jsx(e,{})})]},m={play:async({args:e,canvas:n,userEvent:o})=>{await o.click(n.getByRole("button",{name:"서버 내용과 비교"})),await j(n.getByText("서버 합성 거래",{exact:!1})).toBeVisible(),await o.click(n.getByRole("button",{name:"내 내용으로 저장"})),await j(e.keep).toHaveBeenCalledOnce()}},v={args:{writes:[{...x,state:"revoked"}]},play:async({args:e,canvas:n,userEvent:o})=>{await o.click(n.getByRole("button",{name:"거래 내용 복사"})),await j(e.copy).toHaveBeenCalledOnce()}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '서버 내용과 비교'
    }));
    await expect(canvas.getByText('서버 합성 거래', {
      exact: false
    })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: '내 내용으로 저장'
    }));
    await expect(args.keep).toHaveBeenCalledOnce();
  }
}`,...m.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    writes: [{
      ...write,
      state: 'revoked'
    }]
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '거래 내용 복사'
    }));
    await expect(args.copy).toHaveBeenCalledOnce();
  }
}`,...v.parameters?.docs?.source}}};const V=["Conflict","Revoked"];export{m as Conflict,v as Revoked,V as __namedExportsOrder,H as default};
