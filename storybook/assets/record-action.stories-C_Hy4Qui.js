import{R as o}from"./navigation-actions-BS_YUV59.js";import"./theme-aYsoTmIm.js";import"./app-symbol.web-DkengsfB.js";import"./cashflow-sankey-C3Yh8PTq.js";import"./components-CBsZfVuu.js";import"./iframe-Ce6kGsJM.js";import"./preload-helper-DhRmtqSx.js";import"./ledger-ui-C3LLClCA.js";import"./ledger-key-group.web-BJssC9gc.js";const{expect:r,fn:s}=__STORYBOOK_MODULE_TEST__,v={title:"Components/Navigation/RecordAction",component:o,args:{onPress:s()},argTypes:{onPress:{control:!1}}},e={play:async({args:t,canvas:a,userEvent:n})=>{await n.click(a.getByRole("button",{name:"거래 기록하기"})),await r(t.onPress).toHaveBeenCalledOnce()}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};const y=["Default"];export{e as Default,y as __namedExportsOrder,v as default};
