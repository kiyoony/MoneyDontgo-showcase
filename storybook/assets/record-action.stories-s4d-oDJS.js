import{R as o}from"./navigation-actions-CEhEQ-iq.js";import"./theme-aYsoTmIm.js";import"./app-symbol.web-pOSvVX53.js";import"./cashflow-sankey-DDP7Nz7L.js";import"./components-_G9wHPKn.js";import"./iframe-PHCKgtFX.js";import"./preload-helper-DhRmtqSx.js";const{expect:r,fn:s}=__STORYBOOK_MODULE_TEST__,g={title:"Components/Navigation/RecordAction",component:o,args:{onPress:s()},argTypes:{onPress:{control:!1}}},e={play:async({args:a,canvas:t,userEvent:n})=>{await n.click(t.getByRole("button",{name:"거래 기록하기"})),await r(a.onPress).toHaveBeenCalledOnce()}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '거래 기록하기'
    }));
    await expect(args.onPress).toHaveBeenCalledOnce();
  }
}`,...e.parameters?.docs?.source}}};const _=["Default"];export{e as Default,_ as __namedExportsOrder,g as default};
