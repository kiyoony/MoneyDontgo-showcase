import{j as m}from"./theme-aYsoTmIm.js";import{V as p}from"./components-DwoxLu5Z.js";import{a as d}from"./navigation-actions-DTsVCOv7.js";import"./iframe-DfoJl0lX.js";import"./preload-helper-DhRmtqSx.js";import"./app-symbol.web-pOSvVX53.js";import"./cashflow-sankey-CHjDKlrQ.js";import"./ledger-ui-D5Dr2yyy.js";import"./ledger-key-group.web-BJssC9gc.js";const{expect:t,fn:o}=__STORYBOOK_MODULE_TEST__,x={title:"Components/Navigation/BookMenuSheet",component:d,decorators:[a=>m.jsx(p,{style:{position:"relative",width:"100%",height:740,overflow:"hidden"},children:m.jsx(a,{})})],args:{name:"내 장부",visible:!0,onDismiss:o(),onManage:o(),onBackupAndShare:o(),onSettings:o()},argTypes:{name:{control:"text"},visible:{control:"boolean"},onDismiss:{control:!1},onManage:{control:!1},onBackupAndShare:{control:!1},onSettings:{control:!1}}},s={},r={args:{demo:!0,onPersonalAccount:o()},play:async({args:a,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:"로그인 / 내 계정"})),await t(a.onPersonalAccount).toHaveBeenCalledOnce(),await t(e.queryByRole("button",{name:"Firebase 파일럿 장부 열기"})).not.toBeInTheDocument()}},c={play:async({args:a,canvas:e,userEvent:n})=>{const u=e.getByRole("dialog",{name:"장부 메뉴"});await t(u).toHaveAttribute("aria-modal","true"),u.focus(),await n.tab({shift:!0}),await t(e.getByRole("button",{name:"기록 연동"})).toHaveFocus(),await n.tab(),await t(e.getByRole("button",{name:"장부 메뉴 닫기"})).toHaveFocus(),await n.keyboard("{Escape}"),await t(a.onDismiss).toHaveBeenCalledOnce()}},i={play:async({args:a,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:"백업 및 공유"})),await t(a.onBackupAndShare).toHaveBeenCalledOnce()}},l={play:async({args:a,canvas:e,userEvent:n})=>{await n.click(e.getByRole("button",{name:"장부 메뉴 닫기"})),await t(a.onDismiss).toHaveBeenCalledOnce()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    demo: true,
    onPersonalAccount: fn()
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '로그인 / 내 계정'
    }));
    await expect(args.onPersonalAccount).toHaveBeenCalledOnce();
    await expect(canvas.queryByRole('button', {
      name: 'Firebase 파일럿 장부 열기'
    })).not.toBeInTheDocument();
  }
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const dialog = canvas.getByRole('dialog', {
      name: '장부 메뉴'
    });
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    dialog.focus();
    await userEvent.tab({
      shift: true
    });
    await expect(canvas.getByRole('button', {
      name: '기록 연동'
    })).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole('button', {
      name: '장부 메뉴 닫기'
    })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '백업 및 공유'
    }));
    await expect(args.onBackupAndShare).toHaveBeenCalledOnce();
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '장부 메뉴 닫기'
    }));
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  }
}`,...l.parameters?.docs?.source}}};const E=["Open","ShowcaseAccountEntry","Keyboard","SelectBackupAndShare","Dismiss"];export{l as Dismiss,c as Keyboard,s as Open,i as SelectBackupAndShare,r as ShowcaseAccountEntry,E as __namedExportsOrder,x as default};
