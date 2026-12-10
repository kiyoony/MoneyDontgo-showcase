import{j as i}from"./theme-aYsoTmIm.js";import{V as l}from"./components-D2QtCjiz.js";import{C as g}from"./navigation-actions-_2dNA6oN.js";import"./iframe-CDx3j3AY.js";import"./preload-helper-DhRmtqSx.js";import"./app-symbol.web-pOSvVX53.js";import"./cashflow-sankey-BJvitVGu.js";const{expect:r,fn:d}=__STORYBOOK_MODULE_TEST__,x={title:"Components/Navigation/CompactPrimaryHeader",component:g,decorators:[t=>i.jsx(l,{style:{width:"100%",height:64},children:i.jsx(t,{})})],args:{name:"내 장부",title:"결산",onRecord:d()},argTypes:{name:{control:"text"},title:{control:"text"},onRecord:{control:!1}}},n={},a={args:{title:void 0},play:async({args:t,canvas:e,userEvent:s})=>{await s.click(e.getByRole("button",{name:"거래 기록하기"})),await r(t.onRecord).toHaveBeenCalledOnce()}},o={args:{name:"우리 가족의 아주 긴 공동 생활비 장부 이름",title:"자산 현황"},play:async({args:t,canvas:e})=>{const s=e.getByTestId("header-book-name").getBoundingClientRect();await r(e.queryByRole("button",{name:t.name+" 장부 메뉴 열기"})).not.toBeInTheDocument();const c=e.getByRole("heading",{name:"자산 현황"}).getBoundingClientRect(),m=e.getByRole("button",{name:"거래 기록하기"}).getBoundingClientRect();await r(s.right).toBeLessThanOrEqual(c.left),await r(c.right).toBeLessThanOrEqual(m.left)}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '거래 기록하기'
    }));
    await expect(args.onRecord).toHaveBeenCalledOnce();
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: '우리 가족의 아주 긴 공동 생활비 장부 이름',
    title: '자산 현황'
  },
  play: async ({
    args,
    canvas
  }) => {
    const manage = canvas.getByTestId('header-book-name').getBoundingClientRect();
    await expect(canvas.queryByRole('button', {
      name: args.name + ' 장부 메뉴 열기'
    })).not.toBeInTheDocument();
    const title = canvas.getByRole('heading', {
      name: '자산 현황'
    }).getBoundingClientRect();
    const record = canvas.getByRole('button', {
      name: '거래 기록하기'
    }).getBoundingClientRect();
    await expect(manage.right).toBeLessThanOrEqual(title.left);
    await expect(title.right).toBeLessThanOrEqual(record.left);
  }
}`,...o.parameters?.docs?.source}}};const w=["Default","Home","LongBookName"];export{n as Default,a as Home,o as LongBookName,w as __namedExportsOrder,x as default};
