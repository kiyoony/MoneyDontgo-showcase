import{j as n,s as y}from"./theme-CYcJBn36.js";import{S as f,V as d,A as s,u as t,h as C,C as m,e as l,I as B,s as R}from"./components-DOSkCTxc.js";import"./cashflow-sankey-DGLXGT_f.js";import"./iframe-NpTWMdpl.js";import"./preload-helper-DhRmtqSx.js";const I=e=>({owner:"소유자",admin:"관리자",member:"구성원"})[e],P=e=>e.match(/.{1,8}/g)?.join(" ")??e;function k(e){const i=e.books.find(a=>a.id===e.currentBookId),c=i&&i.role!=="member";return n.jsxs(f,{children:[n.jsxs(d,{style:o.section,children:[n.jsx(s,{style:t.title,children:"장부 공유"}),n.jsx(s,{style:t.subtitle,children:"기존 기록을 유지하고 함께 사용해요."})]}),e.error?n.jsx(d,{accessibilityRole:"alert",accessibilityLiveRegion:"assertive",children:n.jsx(C,{title:"공유를 처리하지 못했어요",tone:"danger",children:e.error})}):null,e.busy?n.jsx(s,{accessibilityLiveRegion:"polite",children:"요청을 처리하고 있어요."}):null,e.notice?n.jsx(s,{accessibilityLiveRegion:"polite",children:e.notice}):null,e.signedIn?n.jsxs(n.Fragment,{children:[!e.confirmation&&!e.preview?n.jsxs(d,{style:o.section,children:[n.jsxs(s,{style:t.label,children:[e.displayName??"내 계정","의 장부"]}),e.loading?n.jsx(s,{accessibilityLiveRegion:"polite",children:"장부를 확인하고 있어요."}):e.books.length?e.books.map(a=>n.jsx(l,{label:`${a.name} · ${I(a.role)}${a.shared?" · 공동":""}`,accessibilityLabel:`장부 열기 · ${a.name}`,variant:a.id===e.currentBookId?"secondary":"quiet",disabled:e.busy,onPress:()=>e.onOpen(a.id)},a.id)):n.jsx(s,{style:t.subtitle,children:"아직 연결된 장부가 없어요. 내 계정에서 장부를 만들거나 아래에서 초대에 참여할 수 있어요."}),n.jsx(l,{label:"장부 목록 새로고침",variant:"quiet",disabled:e.busy||e.loading,onPress:e.onReload})]}):null,i&&!e.confirmation&&!e.preview?n.jsxs(m,{style:o.section,children:[n.jsx(s,{style:t.value,children:i.name}),n.jsx(s,{style:t.subtitle,children:i.shared?"참여한 구성원과 같은 기록을 사용합니다.":"아직 나만 사용하는 장부입니다."}),c?n.jsx(l,{label:i.shared?"구성원 초대":"함께 사용하기",disabled:e.busy,onPress:e.onRequestInvite}):n.jsx(s,{style:t.helper,children:"초대와 역할 관리는 소유자·관리자가 할 수 있어요."}),i.shared?n.jsxs(d,{style:o.section,children:[n.jsxs(s,{style:t.label,children:["구성원 ",e.members.length,"명"]}),e.members.map(a=>n.jsxs(d,{style:o.member,children:[n.jsxs(s,{children:[a.displayName||"구성원",a.userId===e.actorId?" · 나":""," · ",I(a.role)]}),a.role!=="owner"&&(c||a.userId===e.actorId)?n.jsxs(d,{style:o.actions,children:[c&&a.userId!==e.actorId?n.jsx(l,{label:a.role==="admin"?"일반 구성원으로":"관리자로 변경",variant:"quiet",disabled:e.busy,onPress:()=>e.onRole(a.userId,a.role==="admin"?"member":"admin")}):null,i.role==="owner"&&a.userId!==e.actorId?n.jsx(l,{label:"소유권 이전",variant:"quiet",disabled:e.busy,onPress:()=>e.onTransfer(a.userId)}):null,n.jsx(l,{label:a.userId===e.actorId?"장부 나가기":"구성원 제외",variant:"quiet",disabled:e.busy,onPress:()=>e.onRemove(a.userId)})]}):null]},a.userId))]}):null]}):!i&&!e.confirmation&&!e.preview&&e.books.length?n.jsx(s,{style:t.helper,children:"공유할 장부를 먼저 열어주세요."}):null,e.confirmation?n.jsxs(m,{style:o.section,children:[n.jsx(s,{accessibilityRole:"header",style:t.value,children:e.confirmation.title}),n.jsx(s,{children:e.confirmation.description}),n.jsx(l,{label:e.confirmation.label,loading:e.busy,onPress:e.onConfirm}),n.jsx(l,{label:"취소",variant:"quiet",disabled:e.busy,onPress:e.onCancelConfirmation})]}):null,e.issued&&!e.confirmation&&!e.preview?n.jsxs(m,{style:o.section,children:[n.jsx(s,{style:t.label,children:"초대 코드"}),n.jsx(s,{selectable:!0,children:P(e.issued)}),n.jsx(s,{style:t.helper,children:"로그인 후 1명만 참여할 수 있고, 7일 뒤 만료됩니다."}),n.jsx(l,{label:"초대 링크 복사",variant:"secondary",disabled:e.busy,onPress:()=>e.onCopy(e.issued)})]}):null,c&&!e.confirmation&&!e.preview&&e.invitations.length?n.jsxs(d,{style:o.section,children:[n.jsx(s,{style:t.label,children:"사용 전 초대"}),e.invitations.map(a=>n.jsxs(d,{style:o.member,children:[n.jsxs(s,{style:t.helper,children:[a.expires,"까지"]}),n.jsxs(d,{style:o.actions,children:[n.jsx(l,{label:"링크 복사",accessibilityLabel:`초대 링크 복사 · ${a.id.slice(0,8)}`,variant:"quiet",disabled:e.busy,onPress:()=>e.onCopy(a.id)}),n.jsx(l,{label:"초대 취소",accessibilityLabel:`초대 취소 · ${a.id.slice(0,8)}`,variant:"quiet",disabled:e.busy,onPress:()=>e.onCancelInvite(a.id)})]})]},a.id))]}):null]}):n.jsxs(m,{style:o.section,children:[n.jsx(s,{style:t.value,children:"내 계정으로 연결하기"}),n.jsx(s,{style:t.subtitle,children:"로그인한 계정끼리 장부를 공유합니다. 이 기기에만 저장한 기록은 공개되지 않아요."}),n.jsx(l,{label:"로그인하고 계속",onPress:e.onLogin})]}),e.confirmation?null:n.jsxs(m,{style:o.section,children:[n.jsx(s,{style:t.value,children:"초대받은 장부에 참여"}),n.jsx(B,{label:"초대 코드",value:e.code,onChangeText:e.onCode,autoCapitalize:"none",autoCorrect:!1,editable:!e.busy}),e.signedIn?e.preview?null:n.jsx(l,{label:"초대 확인",variant:"secondary",disabled:e.busy||!e.code.trim(),onPress:e.onPreview}):n.jsx(s,{style:t.helper,children:"코드를 입력한 뒤 로그인하면 계속할 수 있어요."}),e.preview?n.jsxs(d,{style:o.section,children:[n.jsx(s,{accessibilityRole:"header",style:t.value,children:e.preview.name}),n.jsxs(s,{children:[e.displayName??"현재 로그인한"," 계정으로 참여합니다."]}),n.jsxs(s,{children:["구성원으로 참여 · ",e.preview.expires,"까지"]}),n.jsx(s,{style:t.subtitle,children:"수락하면 기존 거래·계정·분류·메모·할부 정보를 함께 보고, 허용된 거래를 추가·수정할 수 있습니다."}),n.jsx(l,{label:"초대 수락",loading:e.busy,onPress:e.onAccept}),n.jsx(l,{label:"로그인 계정 확인",variant:"quiet",disabled:e.busy,onPress:e.onLogin}),n.jsx(l,{label:"참여 취소",variant:"quiet",disabled:e.busy,onPress:e.onCancelPreview})]}):null]}),!e.confirmation&&!e.preview?e.children:null]})}const o=R.create({section:{gap:y.sm},member:{gap:y.xs,paddingVertical:y.sm},actions:{flexDirection:"row",flexWrap:"wrap",gap:y.xs}}),{expect:u,fn:r}=__STORYBOOK_MODULE_TEST__,T={title:"Screens/SharedCloud",component:k,args:{signedIn:!0,displayName:"나",loading:!1,busy:!1,books:[{id:"personal-owner",name:"우리 가계부",role:"owner",shared:!1}],currentBookId:"personal-owner",members:[],invitations:[],code:"",actorId:"owner",onLogin:r(),onReload:r(),onOpen:r(),onRequestInvite:r(),onCode:r(),onPreview:r(),onAccept:r(),onCancelPreview:r(),onConfirm:r(),onCancelConfirmation:r(),onCopy:r(),onCancelInvite:r(),onRemove:r(),onRole:r(),onTransfer:r()}},b={play:async({args:e,canvas:i,userEvent:c})=>{await c.click(i.getByRole("button",{name:"함께 사용하기"})),await u(e.onRequestInvite).toHaveBeenCalledOnce()}},x={args:{signedIn:!1,books:[],currentBookId:void 0},play:async({args:e,canvas:i,userEvent:c})=>{await c.click(i.getByRole("button",{name:"로그인하고 계속"})),await u(e.onLogin).toHaveBeenCalledOnce()}},v={args:{confirmation:{title:"기존 기록을 함께 볼 수 있어요",description:"거래·계정·분류·메모·할부 정보 전체가 참여한 구성원에게 공개됩니다. 장부 ID와 데이터는 그대로 유지합니다.",label:"확인하고 초대 만들기"}},play:async({args:e,canvas:i,userEvent:c})=>{await c.click(i.getByRole("button",{name:"취소"})),await u(e.onCancelConfirmation).toHaveBeenCalledOnce(),await u(e.onConfirm).not.toHaveBeenCalled()}},g={args:{code:"a".repeat(64),preview:{name:"우리 가계부",expires:"2026. 12. 9."}},play:async({args:e,canvas:i,userEvent:c})=>{await c.click(i.getByRole("button",{name:"초대 수락"})),await u(e.onAccept).toHaveBeenCalledOnce()}},h={args:{actorId:"guest",books:[{id:"personal-owner",name:"우리 가계부",role:"member",shared:!0}],members:[{householdId:"personal-owner",userId:"guest",displayName:"나",role:"member",active:!0,joinedAt:"2026-12-02"}]},play:async({canvas:e})=>{await u(e.queryByRole("button",{name:"구성원 초대"})).not.toBeInTheDocument(),await u(e.getByRole("button",{name:"장부 나가기"})).toBeInTheDocument()}},j={args:{loading:!0,books:[],currentBookId:void 0}},w={args:{error:"장부를 확인하지 못했습니다. 연결을 확인하고 다시 시도해주세요."}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '함께 사용하기'
    }));
    await expect(args.onRequestInvite).toHaveBeenCalledOnce();
  }
}`,...b.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    signedIn: false,
    books: [],
    currentBookId: undefined
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '로그인하고 계속'
    }));
    await expect(args.onLogin).toHaveBeenCalledOnce();
  }
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    confirmation: {
      title: '기존 기록을 함께 볼 수 있어요',
      description: '거래·계정·분류·메모·할부 정보 전체가 참여한 구성원에게 공개됩니다. 장부 ID와 데이터는 그대로 유지합니다.',
      label: '확인하고 초대 만들기'
    }
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '취소'
    }));
    await expect(args.onCancelConfirmation).toHaveBeenCalledOnce();
    await expect(args.onConfirm).not.toHaveBeenCalled();
  }
}`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    code: 'a'.repeat(64),
    preview: {
      name: '우리 가계부',
      expires: '2026. 12. 9.'
    }
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '초대 수락'
    }));
    await expect(args.onAccept).toHaveBeenCalledOnce();
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    actorId: 'guest',
    books: [{
      id: 'personal-owner',
      name: '우리 가계부',
      role: 'member',
      shared: true
    }],
    members: [{
      householdId: 'personal-owner',
      userId: 'guest',
      displayName: '나',
      role: 'member',
      active: true,
      joinedAt: '2026-12-02'
    }]
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.queryByRole('button', {
      name: '구성원 초대'
    })).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: '장부 나가기'
    })).toBeInTheDocument();
  }
}`,...h.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    books: [],
    currentBookId: undefined
  }
}`,...j.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    error: '장부를 확인하지 못했습니다. 연결을 확인하고 다시 시도해주세요.'
  }
}`,...w.parameters?.docs?.source}}};const D=["PrivateBook","SignedOut","Disclosure","InvitationPreview","Member","Loading","Error"];export{v as Disclosure,w as Error,g as InvitationPreview,j as Loading,h as Member,b as PrivateBook,x as SignedOut,D as __namedExportsOrder,T as default};
